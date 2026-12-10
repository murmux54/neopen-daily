# Neopen Daily

Neo smartpen で書いた線を、ページ番号・位置・時刻と一緒にスマホ（AndroidのChrome）に保存する個人用Webアプリ。

- 段階1：ペン接続、線のリアルタイム表示、端末内（IndexedDB）への保存、今日の本数表示
- `neopen-sdk.js` は公式の [web_pen_sdk](https://www.npmjs.com/package/web_pen_sdk) 0.8.1 をesbuildでブラウザ用にまとめたもの

書いた内容はブラウザの中にだけ保存され、外部には送信しない。
