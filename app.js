// Neopen Daily — 段階1
// ペンにつなぐ → 書いた線を「ページ番号・位置・時刻」と一緒にスマホの中(IndexedDB)に保存 → 今日の本数を表示
(() => {
  "use strict";
  const { PenHelper, PenMessageType } = window.NeoPen;
  const DOWN = 0, MOVE = 1, UP = 2;

  const $ = (id) => document.getElementById(id);
  const statusEl = $("status"), logEl = $("log"), cv = $("cv"), ctx = cv.getContext("2d");

  function log(msg) {
    const t = new Date().toLocaleTimeString("ja-JP");
    logEl.textContent = `${t} ${msg}\n` + logEl.textContent;
  }
  function setStatus(text, cls = "") { statusEl.textContent = text; statusEl.className = cls; }
  window.addEventListener("error", (e) => log("エラー: " + e.message));
  window.addEventListener("unhandledrejection", (e) => log("エラー: " + (e.reason && e.reason.message || e.reason)));

  // ---------- 保存（IndexedDB） ----------
  const dbReady = new Promise((resolve, reject) => {
    const req = indexedDB.open("neopen-daily", 1);
    req.onupgradeneeded = () => {
      const st = req.result.createObjectStore("strokes", { keyPath: "id", autoIncrement: true });
      st.createIndex("start", "start");
      st.createIndex("pageKey", "pageKey");
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  async function tx(mode, fn) {
    const db = await dbReady;
    return new Promise((resolve, reject) => {
      const t = db.transaction("strokes", mode);
      const out = fn(t.objectStore("strokes"));
      t.oncomplete = () => resolve(out && out.result !== undefined ? out.result : out);
      t.onerror = () => reject(t.error);
    });
  }
  const saveStroke = (s) => tx("readwrite", (st) => st.add(s));
  const strokesOfPage = (key) => tx("readonly", (st) => st.index("pageKey").getAll(key));
  const deleteStroke = (id) => tx("readwrite", (st) => st.delete(id));
  // いちばん最後に保存した線（idが最大のもの）
  const lastStroke = async () => {
    const db = await dbReady;
    return new Promise((resolve, reject) => {
      const req = db.transaction("strokes").objectStore("strokes").openCursor(null, "prev");
      req.onsuccess = () => resolve(req.result ? req.result.value : null);
      req.onerror = () => reject(req.error);
    });
  };
  const strokesSince = (ms) => tx("readonly", (st) => st.index("start").getAll(IDBKeyRange.lowerBound(ms)));

  // ---------- 日付 ----------
  const startOfToday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  // ペンの時計がおかしい時(0や大昔)はスマホの時刻を使う
  const fixTime = (t) => (t && t > Date.UTC(2020, 0, 1) && t < Date.now() + 86400000 ? t : Date.now());

  // ---------- 線の組み立て ----------
  let current = null;       // 書いている途中の線
  let shownPageKey = null;  // 画面に出しているページ
  let pageStrokes = [];     // 画面に出しているページの線

  const validXY = (d) => d.x >= 0 && d.y >= 0;
  // 前のバージョンで保存した線には(-1,-1)の点が混ざっているので、読み込み時に取り除く
  const cleanStroke = (s) => ({ ...s, dots: s.dots.filter(([x, y]) => x >= 0 && y >= 0) });

  function pageKeyOf(d) {
    const p = d.pageInfo || d;
    return `${p.section}-${p.owner}-${p.book}-${p.page}`;
  }

  async function onDot(mac, dot) {
    if (dot.penTipType === 1) return; // 消しゴム側は今は無視
    const type = dot.dotType;
    const t = fixTime(dot.timeStamp);

    // ペンを紙に置いた瞬間(DOWN)の点は座標が(-1,-1)で、ページ情報もまだ前のまま。
    // なので線の開始だけ記録し、座標とページは最初のMOVEの点から取る。
    if (type === DOWN) { current = { start: t, end: t, dots: [] }; return; }
    if (type === MOVE && !validXY(dot)) return;
    if (type === MOVE && !current) current = { start: t, end: t, dots: [] };
    if (!current) return;

    if (type === MOVE && !current.pageKey) {
      const p = dot.pageInfo || dot;
      Object.assign(current, { pageKey: pageKeyOf(dot), section: p.section, owner: p.owner, book: p.book, page: p.page });
      // 待たずに進める（待っている間に次の点が届くため）
      if (current.pageKey !== shownPageKey) showPage(current.pageKey, p).catch((e) => log("表示エラー: " + e.message));
    }
    if (type === MOVE) {
      if (!current.dots.length) current.start = t;
      current.dots.push([+dot.x.toFixed(3), +dot.y.toFixed(3), dot.f, t]);
      current.end = t;
      drawLive(current);
    } else if (type === UP) {
      const s = current; current = null;
      if (s.dots.length < 2) return;
      if (s.pageKey === shownPageKey) pageStrokes.push(s);
      redraw();
      s.id = await saveStroke(s);
      refreshStats();
    }
  }

  // ---------- 描画 ----------
  let view = null; // {minX,minY,scale,ox,oy}
  function computeView(strokes) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const s of strokes) for (const [x, y] of s.dots) {
      if (x < minX) minX = x; if (y < minY) minY = y;
      if (x > maxX) maxX = x; if (y > maxY) maxY = y;
    }
    if (!isFinite(minX)) return null;
    // 書いた範囲に合わせて拡大（最低でも名刺くらいの範囲は確保）
    const w = Math.max(maxX - minX, 30), h = Math.max(maxY - minY, 30), pad = 40;
    const scale = Math.min((cv.width - pad * 2) / w, (cv.height - pad * 2) / h);
    return { minX, minY, scale, ox: pad, oy: pad };
  }
  const tx_ = (x) => view.ox + (x - view.minX) * view.scale;
  const ty_ = (y) => view.oy + (y - view.minY) * view.scale;

  function strokePath(s, color) {
    ctx.strokeStyle = color; if (color !== "#dc2626") ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    s.dots.forEach(([x, y], i) => (i ? ctx.lineTo(tx_(x), ty_(y)) : ctx.moveTo(tx_(x), ty_(y))));
    ctx.stroke();
  }
  function redraw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    const all = current ? pageStrokes.concat([current]) : pageStrokes;
    view = computeView(all);
    if (!view) return;
    const today = startOfToday();
    for (const s of pageStrokes) if (s !== selected) strokePath(s, s.start >= today ? "#111" : "#c9c4bb");
    if (selected) { ctx.save(); ctx.lineWidth = 5; strokePath(selected, "#dc2626"); ctx.restore(); }
    if (current) strokePath(current, "#111");
  }
  function drawLive(s) {
    // 範囲からはみ出したら全体を描き直す。普段は最後の1区間だけ足す
    const [x, y] = s.dots[s.dots.length - 1];
    if (!view || tx_(x) < 0 || ty_(y) < 0 || tx_(x) > cv.width || ty_(y) > cv.height || s.dots.length < 2) {
      redraw(); return;
    }
    const [px, py] = s.dots[s.dots.length - 2];
    ctx.strokeStyle = "#111"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(tx_(px), ty_(py)); ctx.lineTo(tx_(x), ty_(y)); ctx.stroke();
  }

  async function showPage(key, p) {
    shownPageKey = key;
    const loaded = (await strokesOfPage(key)).map(cleanStroke).filter((s) => s.dots.length >= 2);
    if (shownPageKey !== key) return; // 読み込み中に別ページへ移った
    // まだ保存が終わっていない線(idなし)は残す
    selected = null; $("btnDelete").disabled = true;
    pageStrokes = loaded.concat(pageStrokes.filter((s) => !s.id && s.pageKey === key));
    $("pageLabel").textContent = `ノート ${p.book} ／ ${p.page}ページ目（section ${p.section}・owner ${p.owner}）`;
    redraw();
  }

  // ---------- 今日の集計 ----------
  async function refreshStats() {
    const list = await strokesSince(startOfToday());
    $("todayCount").textContent = `${list.length}本`;
    const last = list.reduce((m, s) => Math.max(m, s.end), 0);
    $("lastTime").textContent = last ? new Date(last).toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" }) : "—";
  }

  // ---------- ペン接続 ----------
  let controller = null;
  PenHelper.dotCallback = (mac, dot) => { onDot(mac, dot).catch((e) => log("保存エラー: " + e.message)); };
  PenHelper.messageCallback = (mac, type, args) => {
    switch (type) {
      case PenMessageType.PEN_CONNECTION_SUCCESS:
        controller = PenHelper.getPenByMacAddress ? PenHelper.getPenByMacAddress(mac) : null;
        setStatus("接続しました。ノートに書いてみてください", "ok");
        $("btnConnect").disabled = true; $("btnDisconnect").disabled = false;
        log("接続: " + mac);
        break;
      case PenMessageType.PEN_AUTHORIZED:
        log("ペンの認証OK");
        break;
      case PenMessageType.PEN_SETTING_INFO:
        if (args && args.Battery !== undefined) {
          const b = args.Battery === 128 ? "充電中" : `電池 ${args.Battery}%`;
          setStatus(`接続中（${b}）`, "ok");
        }
        break;
      case PenMessageType.PEN_PASSWORD_REQUEST: {
        const c = controller || (PenHelper.getPenByMacAddress && PenHelper.getPenByMacAddress(mac));
        const retry = args && args.RetryCount ? args.RetryCount : 0;
        if (retry >= 8) {
          alert("パスワードを10回間違えるとペンの中のデータが初期化されます。ここで中止します。");
          if (c) PenHelper.disconnect(c);
          break;
        }
        const pw = prompt(`ペンのパスワード（4桁）を入力してください（${retry}回失敗）`);
        if (pw && c) c.InputPassword(pw); else if (c) PenHelper.disconnect(c);
        break;
      }
      case PenMessageType.PEN_DISCONNECTED:
        controller = null; current = null;
        setStatus("切断されました", "ng");
        $("btnConnect").disabled = false; $("btnDisconnect").disabled = true;
        log("切断");
        break;
      case PenMessageType.EVENT_LOW_BATTERY:
        log("ペンの電池が少なくなっています");
        break;
    }
  };

  $("btnConnect").addEventListener("click", async () => {
    if (!navigator.bluetooth) {
      setStatus("このブラウザはペン接続（Web Bluetooth）に対応していません。AndroidのChromeで開いてください", "ng");
      return;
    }
    setStatus("ペンを探しています…（一覧からペンを選んでください）");
    try { await PenHelper.scanPen(); }
    catch (e) { setStatus("接続できませんでした: " + e.message, "ng"); }
  });
  $("btnDisconnect").addEventListener("click", () => {
    const c = controller || (PenHelper.pens && PenHelper.pens[0]);
    if (c) PenHelper.disconnect(c);
  });

  if (!navigator.bluetooth) setStatus("このブラウザはペン接続に対応していません（AndroidのChromeで開いてください）", "ng");
  // ---------- 消す ----------
  let selected = null;
  function select(s) {
    selected = s;
    $("btnDelete").disabled = !s;
    redraw();
  }
  // 画面をタップ → いちばん近い線を選ぶ（指で押せる程度の距離まで）
  cv.addEventListener("click", (e) => {
    if (!view) return;
    const r = cv.getBoundingClientRect();
    const px = (e.clientX - r.left) * (cv.width / r.width);
    const py = (e.clientY - r.top) * (cv.height / r.height);
    let best = null, bestD = 40 * (cv.width / r.width); // 約40px以内
    for (const s of pageStrokes) {
      for (let i = 0; i < s.dots.length; i++) {
        const ax = tx_(s.dots[i][0]), ay = ty_(s.dots[i][1]);
        const b = s.dots[Math.min(i + 1, s.dots.length - 1)];
        const d = distToSeg(px, py, ax, ay, tx_(b[0]), ty_(b[1]));
        if (d < bestD) { bestD = d; best = s; }
      }
    }
    select(best === selected ? null : best);
  });
  function distToSeg(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    const t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0;
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }
  async function removeStroke(s) {
    await deleteStroke(s.id);
    pageStrokes = pageStrokes.filter((x) => x.id !== s.id);
    if (selected && selected.id === s.id) selected = null;
    $("btnDelete").disabled = !selected;
    redraw();
    refreshStats();
  }
  $("btnDelete").addEventListener("click", () => {
    if (selected && selected.id) removeStroke(selected).then(() => log("選んだ線を削除しました"));
  });
  $("btnUndo").addEventListener("click", async () => {
    const s = await lastStroke();
    if (!s) { log("消せる線がありません"); return; }
    if (s.pageKey !== shownPageKey) await showPage(s.pageKey, s);
    await removeStroke(s);
    log("最後の1本を取り消しました");
  });

  // ---------- Notionへ送る ----------
  const DEFAULT_BRIDGE = "https://hal.tailea5467.ts.net/halbridge";
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  $("bridgeUrl").value = store.get("bridgeUrl") || DEFAULT_BRIDGE;
  $("bridgeToken").value = store.get("bridgeToken") || "";
  if (!$("bridgeToken").value) $("settings").open = true;
  $("btnSaveSettings").addEventListener("click", () => {
    store.set("bridgeUrl", $("bridgeUrl").value.trim().replace(/\/+$/, ""));
    store.set("bridgeToken", $("bridgeToken").value.trim());
    $("settings").open = false;
    log("設定を保存しました");
  });
  const sendStatus = (t) => { $("sendStatus").textContent = t; };

  const localDate = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  // 今日の線を、ページごとに書いた範囲で切り抜いて縦に並べた白い画像にする
  async function renderTodayPng() {
    const list = (await strokesSince(startOfToday())).map(cleanStroke).filter((s) => s.dots.length >= 2);
    if (!list.length) return null;
    const groups = new Map();
    for (const s of list) {
      if (!groups.has(s.pageKey)) groups.set(s.pageKey, []);
      groups.get(s.pageKey).push(s);
    }
    const S = 12, PAD = 28, GAP = 36; // 1 Ncode単位(約2.4mm)=12px
    const boxes = [...groups.values()]
      .map((strokes) => {
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const s of strokes) for (const [x, y] of s.dots) {
          x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
        }
        const first = Math.min(...strokes.map((s) => s.start));
        return { strokes, x0, y0, w: (x1 - x0) * S + PAD * 2, h: (y1 - y0) * S + PAD * 2, first };
      })
      .sort((a, b) => a.first - b.first); // 書いた順
    const W = Math.min(1800, Math.ceil(Math.max(...boxes.map((b) => b.w))));
    const H = Math.ceil(boxes.reduce((sum, b) => sum + b.h, 0) + GAP * (boxes.length - 1));
    const c = document.createElement("canvas");
    c.width = W; c.height = Math.min(H, 16000);
    const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.lineCap = "round"; g.lineJoin = "round";
    let top = 0;
    boxes.forEach((b, i) => {
      if (i > 0) {
        g.strokeStyle = "#e5e5e5"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(PAD, top - GAP / 2); g.lineTo(W - PAD, top - GAP / 2); g.stroke();
      }
      const k = Math.min(1, (W - PAD * 2) / Math.max(1, b.w - PAD * 2)) * S; // 幅が大きすぎるときだけ縮める
      g.strokeStyle = "#111"; g.lineWidth = 2.6;
      for (const s of b.strokes) {
        g.beginPath();
        s.dots.forEach(([x, y], j) => {
          const px = PAD + (x - b.x0) * k, py = top + PAD + (y - b.y0) * k;
          j ? g.lineTo(px, py) : g.moveTo(px, py);
        });
        g.stroke();
      }
      top += b.h + GAP;
    });
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    return { blob, count: list.length };
  }

  const blobToBase64 = (blob) => new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1]);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

  $("btnSend").addEventListener("click", async () => {
    const url = (store.get("bridgeUrl") || DEFAULT_BRIDGE) + "/pen/daily";
    const token = store.get("bridgeToken");
    if (!token) { sendStatus("先に「Notion送信の設定」でトークンを保存してください"); $("settings").open = true; return; }
    const btn = $("btnSend");
    btn.disabled = true;
    try {
      sendStatus("画像を作っています…");
      const img = await renderTodayPng();
      if (!img) { sendStatus("今日はまだ何も書いていません"); return; }
      $("preview").src = URL.createObjectURL(img.blob);
      $("previewWrap").style.display = "block";
      const now = new Date();
      const caption = `${localDate(now).replace(/-/g, "/")}　${img.count}本（${now.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })} 送信）`;
      sendStatus("HALに送っています…");
      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ date: localDate(now), image_base64: await blobToBase64(img.blob), caption }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) sendStatus(data.replaced ? "Notionの今日のページを更新しました（前の画像と差し替え）" : "Notionの今日のページに貼りました");
      else if (res.status === 404) sendStatus("Notionに今日のDailyページがありません。先にページを作ってから送ってください");
      else if (res.status === 401) sendStatus("トークンが違います。設定を確認してください");
      else sendStatus(`送れませんでした（${res.status}）${data.detail ? "：" + data.detail : ""}`);
    } catch (e) {
      sendStatus("HALに届きませんでした。スマホのTailscaleがオンか、HALが動いているか確認してください");
      log("送信エラー: " + e.message);
    } finally {
      btn.disabled = false;
    }
  });

  // 開いたときは、最後に書いたページを表示しておく
  lastStroke().then((s) => { if (s && !shownPageKey) showPage(s.pageKey, s); });
  refreshStats();
  // 日付が変わったら集計を更新
  setInterval(refreshStats, 60000);
})();
