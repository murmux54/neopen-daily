(()=>{var Vn=Object.create;var ys=Object.defineProperty;var Wn=Object.getOwnPropertyDescriptor;var zn=Object.getOwnPropertyNames;var Hn=Object.getPrototypeOf,Xn=Object.prototype.hasOwnProperty;var Kn=(_=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(_,{get:(a,t)=>(typeof require<"u"?require:a)[t]}):_)(function(_){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+_+'" is not supported')});var le=(_,a)=>()=>{try{return a||_((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}};var $n=(_,a,t,u)=>{if(a&&typeof a=="object"||typeof a=="function")for(let g of zn(a))!Xn.call(_,g)&&g!==t&&ys(_,g,{get:()=>a[g],enumerable:!(u=Wn(a,g))||u.enumerable});return _};var ds=(_,a,t)=>(t=_!=null?Vn(Hn(_)):{},$n(a||!_||!_.__esModule?ys(t,"default",{value:_,enumerable:!0}):t,_));var ta=le(lr=>{"use strict";Object.defineProperty(lr,"__esModule",{value:!0});lr.toUTF8Array=Qn;lr.byteArrayToInt=Yn;lr.byteArrayToShort=Zn;lr.intToByteArray=Jn;lr.shortToByteArray=et;lr.byteArrayToLong=rt;lr.longToByteArray=at;function Qn(_){for(var a=[],t=0;t<_.length;t++){var u=_.charCodeAt(t);u<128?a.push(u):u<2048?a.push(192|u>>6,128|u&63):u<55296||u>=57344?a.push(224|u>>12,128|u>>6&63,128|u&63):(t++,u=65536+((u&1023)<<10|_.charCodeAt(t)&1023),a.push(240|u>>18,128|u>>12&63,128|u>>6&63,128|u&63))}return new Uint8Array(a)}function Yn(_){let a=new Uint8Array(_);return new DataView(a.buffer).getUint32(0,!0)}function Jn(_){let a=new Uint8Array(4);return new DataView(a.buffer).setUint32(0,_,!0),Uint8Array.from(a)}function Zn(_){let a=new Uint8Array(_);return new DataView(a.buffer).getUint16(0,!0)}function et(_){let a=new Uint8Array(2);return new DataView(a.buffer).setUint16(0,_,!0),Uint8Array.from(a)}function rt(_){var a=new Uint8Array(_),t=new DataView(a.buffer),u=t.getUint32(0,!0);let g=t.getUint32(4,!0);var m=u+g*4294967296;return m}function at(_){let a=_;for(var t=[0,0,0,0,0,0,0,0],u=0;u<t.length;u++){var g=a&255;t[u]=g,a=(a-g)/256}return Uint8Array.from(t)}});var Ca=le(so=>{"use strict";Object.defineProperty(so,"__esModule",{value:!0});var ot={PK_STX:192,PK_ETX:193,PK_DLE:125,PK_POS_CMD:1,PK_POS_RESULT:2,PK_POS_LENG1:2,PK_POS_LENG2:3,PK_HEADER_SIZE:3,DEF_LIMIT:1e3,DEF_GROWTH:1e3};so.default=ot});var Pa=le(Oe=>{"use strict";var st=Oe&&Oe.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),nt=Oe&&Oe.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),tt=Oe&&Oe.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&st(t,a,u[g]);return nt(t,a),t}})(),ut=Oe&&Oe.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(Oe,"__esModule",{value:!0});Oe.toHexString=ct;Oe.GetSectionOwnerByte=it;Oe.GetSectionOwner=gt;var Pr=tt(ta()),Ra=ut(Ca()),no=class{constructor(){this.mBuffer=[],this.mPosRead=0}get Size(){return this.mBuffer.length}Clear(){this.mPosRead=0,this.mBuffer=[]}PutByte(a){this.mBuffer.push(a)}Put(a,t=!0){if(t){let u=this.Escape(a),g=u.length;for(let m=0;m<g;++m)this.PutByte(u[m])}else this.PutByte(a);return this}PutArray(a,t){let u=a.slice();for(let g=0;g<t;++g)this.Put(u[g]);return this}PutNull(a){for(let t=0;t<a;++t)this.Put(0);return this}PutInt(a){let t=Pr.intToByteArray(a);return this.PutArray(t,t.length)}PutLong(a){let t=Pr.longToByteArray(a);return this.PutArray(t,t.length)}PutShort(a){let t=Pr.shortToByteArray(a);return this.PutArray(t,t.length)}GetBytes(a){let t=0;a?t=a:t=this.mBuffer.length-this.mPosRead;let u=this.mBuffer.slice(this.mPosRead,this.mPosRead+t);return this.mPosRead+=t,new Uint8Array(u)}GetByte(){return this.GetBytes(1)[0]}GetInt(){return Pr.byteArrayToInt(this.GetBytes(4))}GetShort(){return Pr.byteArrayToShort(this.GetBytes(2))}GetLong(){return Pr.byteArrayToLong(this.GetBytes(8))}GetString(a){let t=Array.from(this.GetBytes(a));return String.fromCharCode(...t).trim()}GetBytesWithOffset(a,t){let u=0;a+t>this.mBuffer.length?u=this.mBuffer.length-a:u=t;let g=this.mBuffer.slice(a,a+u);return new Uint8Array(g)}GetCheckSum(a){let t=this.mBuffer.slice(this.mPosRead,this.mPosRead+a),u=0,g=t.length;for(let m=0;m<g;++m)u+=t[m]&255;return u&255}GetCheckSumBF(){let a=0;for(let t=0;t<this.mBuffer.length;t++)a+=this.mBuffer[t]&255;return a&255}GetCheckSumData(a){let t=0;for(let u=0;u<a.length;u++)t+=a[u]&255;return t&255}ToU8Array(){return new Uint8Array(this.mBuffer)}Escape(a){return a===Ra.default.PK_STX||a===Ra.default.PK_ETX||a===Ra.default.PK_DLE?[Ra.default.PK_DLE,a^32]:[a]}};Oe.default=no;function ct(_){return Array.from(_).map(t=>t.toString(16).padStart(2,"0")).join("")}function it(_,a){let t=Pr.intToByteArray(a);return t[3]=_&255,t}function gt(_){let a=_[3]&255,t=_[0]+_[1]*256+_[2]*65536;return[a,t]}});var qr=le(Sr=>{"use strict";Object.defineProperty(Sr,"__esModule",{value:!0});Sr.debug=void 0;Sr.log=lt;Sr.setDebug=_t;var to=!0;Sr.debug=to;function lt(..._){to&&console.log(..._)}function _t(_){Sr.debug=to=_}});var ps=le(Ie=>{"use strict";var yt=Ie&&Ie.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),dt=Ie&&Ie.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),ms=Ie&&Ie.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&yt(t,a,u[g]);return dt(t,a),t}})();Object.defineProperty(Ie,"__esModule",{value:!0});Ie.PacketBuilder=Ie.Packet=void 0;var uo=ms(ta()),mt=ms(qr()),ua=class{constructor(){this.Cmd=0,this.Result=0,this.mIndex=0,this.Data=new Uint8Array(0),this.length=0}GetChecksum(){if(this.Data.length===0)return 0;let a=0;arguments.length===0?a=this.Data.length-this.mIndex:a=arguments[0];let t=this.Data.slice(this.mIndex,this.mIndex+a),u=0;return t.forEach(g=>u+=g&255),u&255}CheckMoreData(){return this.Data.length>this.mIndex}Move(a){this.mIndex+=a}GetByte(){return this.GetBytes(1)[0]}GetBytes(a){let t=0;a?t=a:t=this.Data.length-this.mIndex;let u=this.Data.slice(this.mIndex,this.mIndex+t);return u.length===0&&mt.log("zero data"),this.Move(t),u}GetInt(){return uo.byteArrayToInt(this.GetBytes(4))}GetShort(){let a=this.GetBytes(2);return uo.byteArrayToShort(a)}GetLong(){return uo.byteArrayToLong(this.GetBytes(8))}GetString(a){let u=this.GetBytes(a).filter(g=>g!==0);return new TextDecoder().decode(u)}};Ie.Packet=ua;var co=class{constructor(){this.mPacket=new ua}cmd(a){return this.mPacket.Cmd=a,this}result(a){return this.mPacket.Result=a,this}data(a){return this.mPacket.Data=a,this}length(a){return this.mPacket.length=a,this}Build(){return this.mPacket}};Ie.PacketBuilder=co;Ie.default=ua});var hs=le(go=>{"use strict";Object.defineProperty(go,"__esModule",{value:!0});var io=class{constructor(a,t,u,g){this.section=a,this.owner=t,this.book=u,this.page=g}};go.default=io});var lo=le(_r=>{"use strict";var pt=_r&&_r.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(_r,"__esModule",{value:!0});_r.DotTypes=_r.DotBuilder=void 0;var ht=pt(hs()),fs=Object.freeze({PEN_DOWN:0,PEN_MOVE:1,PEN_UP:2,PEN_HOVER:3,PEN_INFO:4,PEN_ERROR:5});_r.DotTypes=fs;var Sa=class _{constructor(){this.pageInfo=new ht.default(0,0,0,0),this.x=0,this.y=0,this.angle={tx:0,ty:0,twist:0},this.f=0,this.color=255,this.timeDiff=0,this.timeStamp=0,this.dotType=_.DotTypes.PEN_DOWN,this.penTipType=0}static MakeDot(a,t,u,g,m,f,x,S={tx:0,ty:0,twist:0}){let D=new Ea,T=parseFloat(t.toFixed(2)),I=parseFloat(u.toFixed(2));return D.owner(a.owner).section(a.section).note(a.note).page(a.page).timeDiff(a.TimeDiff).timeStamp(a.Time).coord(T,I).force(g).dotType(m).penTipType(f).color(x).angle(S),D.Build()}Clone(){let a=new _;return a.pageInfo=this.pageInfo,a.x=this.x,a.y=this.y,a.f=this.f,a.timeDiff=this.timeDiff,a.timeStamp=this.timeStamp,a.dotType=this.dotType,a.penTipType=this.penTipType,a.color=this.color,a.angle=this.angle,a}static get DotTypes(){return fs}},Ea=class{constructor(){this.mDot=new Sa}section(a){return this.mDot.pageInfo.section=a,this}owner(a){return this.mDot.pageInfo.owner=a,this}note(a){return this.mDot.pageInfo.book=a,this}page(a){return this.mDot.pageInfo.page=a,this}timeDiff(a){return this.mDot.timeDiff=a,this}timeStamp(a){return this.mDot.timeStamp=a,this}coord(a,t){return this.mDot.x=a,this.mDot.y=t,this}angle(a){return this.mDot.angle.tx=a.tx,this.mDot.angle.ty=a.ty,this.mDot.angle.twist=a.twist,this}tilt(a,t){return this.mDot.angle.tx=a,this.mDot.angle.ty=t,this}twist(a){return this.mDot.angle.twist=a,this}force(a){return this.mDot.f=a,this}dotType(a){return this.mDot.dotType=a,this}penTipType(a){return this.mDot.penTipType=a,this}color(a){return this.mDot.color=a,this}Build(){return this.mDot}};_r.DotBuilder=Ea;_r.default=Sa});var yo=le(_o=>{"use strict";Object.defineProperty(_o,"__esModule",{value:!0});var ft={VERSION_REQUEST:1,VERSION_RESPONSE:129,PASSWORD_REQUEST:2,PASSWORD_RESPONSE:130,PASSWORD_CHANGE_REQUEST:3,PASSWORD_CHANGE_RESPONSE:131,SETTING_INFO_REQUEST:4,SETTING_INFO_RESPONSE:132,LOW_BATTERY_EVENT:97,SHUTDOWN_EVENT:98,SETTING_CHANGE_REQUEST:5,SETTING_CHANGE_RESPONSE:133,ONLINE_DATA_REQUEST:17,ONLINE_DATA_RESPONSE:145,ONLINE_PEN_UPDOWN_EVENT:99,ONLINE_PAPER_INFO_EVENT:100,ONLINE_PEN_DOT_EVENT:101,ONLINE_PEN_ERROR_EVENT:104,ONLINE_NEW_PEN_DOWN_EVENT:105,ONLINE_NEW_PEN_UP_EVENT:106,ONLINE_NEW_PAPER_INFO_EVENT:107,ONLINE_NEW_PEN_DOT_EVENT:108,ONLINE_NEW_PEN_ERROR_EVENT:109,ONLINE_PEN_HOVER_EVENT:111,OFFLINE_NOTE_LIST_REQUEST:33,OFFLINE_NOTE_LIST_RESPONSE:161,OFFLINE_PAGE_LIST_REQUEST:34,OFFLINE_PAGE_LIST_RESPONSE:162,OFFLINE_DATA_REQUEST:35,OFFLINE_DATA_RESPONSE:163,OFFLINE_PACKET_REQUEST:36,OFFLINE_PACKET_RESPONSE:164,OFFLINE_DATA_DELETE_REQUEST:37,OFFLINE_DATA_DELETE_RESPONSE:165,FIRMWARE_UPLOAD_REQUEST:49,FIRMWARE_UPLOAD_RESPONSE:177,FIRMWARE_PACKET_REQUEST:50,FIRMWARE_PACKET_RESPONSE:178,PEN_PROFILE_REQUEST:65,PEN_PROFILE_RESPONSE:193,RES_PDS:115,REQ_LOG_INFO:116,RES_LOG_INFO:244,REQ_LOG_DATA:117,RES_LOG_DATA:245};_o.default=ft});var Er=le(Le=>{"use strict";Object.defineProperty(Le,"__esModule",{value:!0});Le.FirmwareStatusType=Le.ProfileType=Le.ErrorType=Le.PenTipType=Le.SettingType=void 0;var bt={PEN_AUTHORIZED:1,PEN_PASSWORD_REQUEST:2,PEN_DISCONNECTED:4,PEN_CONNECTION_SUCCESS:6,PEN_SETTING_INFO:17,PEN_SETUP_SUCCESS:18,PEN_SETUP_FAILURE:19,PEN_USING_NOTE_SET_RESULT:26,PASSWORD_SETUP_SUCCESS:82,PASSWORD_SETUP_FAILURE:83,PEN_ILLEGAL_PASSWORD_0000:84,EVENT_LOW_BATTERY:99,EVENT_POWER_OFF:100,PEN_FW_UPGRADE_STATUS:34,PEN_FW_UPGRADE_SUCCESS:35,PEN_FW_UPGRADE_FAILURE:36,PEN_FW_UPGRADE_SUSPEND:37,OFFLINE_DATA_NOTE_LIST:48,OFFLINE_DATA_PAGE_LIST:49,OFFLINE_DATA_SEND_START:50,OFFLINE_DATA_SEND_STATUS:51,OFFLINE_DATA_SEND_SUCCESS:52,OFFLINE_DATA_SEND_FAILURE:53,OFFLINE_DATA_DELETE_RESPONSE:165,PEN_CONNECTION_FAILURE_BTDUPLICATE:84,PEN_PROFILE:193,RES_PDS:115,EVENT_DOT_ERROR:104,EVENT_DOT_PUI:105,RES_LOG_INFO:244,RES_LOG_DATA:245};Le.default=bt;Le.SettingType={TimeStamp:1,AutoPowerOffTime:2,PenCapOff:3,AutoPowerOn:4,Beep:5,Hover:6,OfflineData:7,LedColor:8,Sensitivity:9,UsbMode:10,DownSampling:11,BtLocalName:12,FscSensitivity:13,DataTransmissionType:14,BeepAndLight:16,InitDisk:17};Le.PenTipType={Normal:0,Eraser:1};Le.ErrorType={MissingPenUp:1,MissingPenDown:2,InvalidTime:3,MissingPenDownPenMove:4,ImageProcessingError:5,InvalidEventCount:6,MissingPageChange:7,MissingPenMove:8};Le.ProfileType={CreateProfile:1,DeleteProfile:2,InfoProfile:3,WriteProfileValue:17,ReadProfileValue:18,DeleteProfileValue:19};Le.FirmwareStatusType={STATUS_START:0,STATUS_CONTINUE:1,STATUS_END:2,STATUS_ERROR:3}});var bs=le(He=>{"use strict";Object.defineProperty(He,"__esModule",{value:!0});He.ProfileData=void 0;He.VersionInfo=xt;He.SettingInfo=kt;He.SettingChange=vt;He.Password=wt;He.PasswordChange=Ct;He.PDS=Rt;He.NoteList=Pt;He.PageList=St;var Br=Er(),mo=Pa();function xt(_){let a=_.GetString(16),t=_.GetString(16),u=_.GetString(8),g=_.GetString(16),m=_.GetShort(),f=(0,mo.toHexString)(_.GetBytes(6)),x=_.GetByte(),S=0,D=0,T=0;_.Data.length-_.mIndex>=4&&(S=_.GetShort(),D=_.GetByte(),T=_.GetByte());let I=!1;return parseFloat(u)>=parseFloat("2.22")&&(I=_.GetByte()===1),{DeviceName:a,FirmwareVersion:t,ProtocolVersion:u,SubName:g,DeviceType:m,MacAddress:f,PressureSensorType:x,CompanyCode:S,ProductCode:D,ColorCode:T,IsSupportCompress:I}}function kt(_){let a=_.GetByte()===1,t=_.GetByte(),u=_.GetByte(),g=_.GetLong(),m=_.GetShort(),f=_.GetShort(),x=_.GetByte(),S=_.GetByte()===1,D=_.GetByte()===1,T=_.GetByte()===1,I=_.GetByte()===1,G=_.GetByte(),E=_.GetByte()===1,A=_.GetByte();return{Locked:a,ResetCount:t,RetryCount:u,TimeStamp:g,AutoShutdownTime:m,MaxForce:f,Battery:G,UsedMem:x,UseOfflineData:E,AutoPowerOn:D,PenCapPower:S,HoverMode:I,Beep:T,PenSensitivity:A}}function vt(_){let a=_.GetByte(),t=_.GetByte()===0;return{SettingType:a,result:t}}function wt(_){let a=_.GetByte(),t=_.GetByte(),u=_.GetByte();return{status:a,RetryCount:t,ResetCount:u}}function Ct(_){let a=_.GetByte(),t=_.GetByte(),u=_.GetByte();return{RetryCount:a,ResetCount:t,status:u}}function Rt(_){let a=_.GetInt(),t=_.GetInt(),u=_.GetInt(),g=_.GetInt(),m=_.GetInt(),f=_.GetInt(),x=_.GetShort(),S=_.GetShort();return{section:t,owner:a,note:u,page:g,x:m,y:f,fx:x,fy:S}}function Pt(_){let a=_.GetShort(),t=[];for(var u=0;u<a;u++){let g=_.GetBytes(4),[m,f]=(0,mo.GetSectionOwner)(g),x=_.GetInt();t.push({Section:m,Owner:f,Note:x})}return t}function St(_){let a=_.GetBytes(4),[t,u]=(0,mo.GetSectionOwner)(a),g=_.GetInt(),m=_.GetShort(),f=[];for(let S=0;S<m;S++)f.push(_.GetInt());return{Section:t,Owner:u,Note:g,Pages:f}}var Et=_=>{let a=_.GetString(8),t=_.GetByte(),u=0,g=0,m="",f=[],x={profileName:a,type:"0x"+t.toString(16)};switch(t){case Br.ProfileType.CreateProfile:u=_.GetByte(),x.status="0x"+u.toString(16);break;case Br.ProfileType.DeleteProfile:u=_.GetByte(),x.status="0x"+u.toString(16);break;case Br.ProfileType.InfoProfile:u=_.GetByte();let S=_.GetShort(),D=_.GetShort(),T=_.GetShort(),I=_.GetShort();x.status="0x"+u.toString(16),x.allSectorCount=S,x.sectorSize=D,x.usedSectorCount=T,x.usedKeySectorCount=I;break;case Br.ProfileType.WriteProfileValue:g=_.GetByte();for(let G=0;G<g;G++)m=_.GetString(16),u=_.GetByte(),f.push({key:m,status:"0x"+u.toString(16)});x.keyCount=g,x.values=f;break;case Br.ProfileType.ReadProfileValue:g=_.GetByte();for(let G=0;G<g;G++){m=_.GetString(16),u=_.GetByte();let E=_.GetShort(),A=_.GetBytes(E),re=String.fromCharCode(...A);f.push({key:m,status:"0x"+u.toString(16),dataLength:E,data:re})}x.keyCount=g,x.values=f;break;case Br.ProfileType.DeleteProfileValue:g=_.GetByte();for(let G=0;G<g;G++)m=_.GetString(16),u=_.GetByte(),f.push({key:m,status:"0x"+u.toString(16)});x.keyCount=g,x.values=f;break}return x};He.ProfileData=Et});var xs=le(yr=>{"use strict";var jt=yr&&yr.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),Tt=yr&&yr.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),Dt=yr&&yr.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&jt(t,a,u[g]);return Tt(t,a),t}})();Object.defineProperty(yr,"__esModule",{value:!0});var Pe=Dt(lo()),Nt=16384,At=262143,po=15070,ho=8480,fo=class{constructor(a){this.useFilter=!0,this.delta=10,this.dot1=new Pe.default,this.dot2=new Pe.default,this.makeDownDot=new Pe.default,this.makeMoveDot=new Pe.default,this.secondCheck=!0,this.thirdCheck=!0,this.put=t=>{this.filterProcess(t)},this.filterProcess=t=>{let u=t;if(this.validateCode(u)){if(u.dotType==Pe.DotTypes.PEN_ERROR||u.dotType==Pe.DotTypes.PEN_INFO)this.sendDot(u);else if(u.dotType==Pe.DotTypes.PEN_DOWN)this.dot1=u,this.sendDot(u);else if(u.dotType==Pe.DotTypes.PEN_MOVE)this.secondCheck?(this.dot2=u,this.secondCheck=!1):this.thirdCheck?(this.validateStartDot(this.dot1,this.dot2,u)?(this.sendDot(this.dot1),this.validateMiddleDot(this.dot1,this.dot2,u)?(this.sendDot(this.dot2),this.dot1=this.dot2,this.dot2=u):this.dot2=u):(this.dot1=this.dot2,this.dot2=u),this.thirdCheck=!1):this.validateMiddleDot(this.dot1,this.dot2,u)?(this.sendDot(this.dot2),this.dot1=this.dot2,this.dot2=u):this.dot2=u;else if(u.dotType==Pe.DotTypes.PEN_UP){var g=!0,m=!0;this.secondCheck&&(this.dot2=this.dot1),this.thirdCheck&&this.dot1.dotType==Pe.DotTypes.PEN_DOWN&&(this.validateStartDot(this.dot1,this.dot2,u)?this.sendDot(this.dot1):g=!1),this.validateMiddleDot(this.dot1,this.dot2,u)?(g||(this.makeDownDot=u,this.makeDownDot.dotType=Pe.DotTypes.PEN_DOWN,this.sendDot(this.makeDownDot)),this.sendDot(this.dot2)):m=!1,this.validateEndDot(this.dot1,this.dot2,u)?(!g&&!m&&(this.makeDownDot=u,this.makeDownDot.dotType=Pe.DotTypes.PEN_DOWN,this.sendDot(this.makeDownDot)),this.thirdCheck&&!m&&(this.makeMoveDot=u,this.makeMoveDot.dotType=Pe.DotTypes.PEN_MOVE,this.sendDot(this.makeMoveDot)),this.sendDot(u)):(this.dot2.dotType=Pe.DotTypes.PEN_UP,this.sendDot(this.dot2)),this.dot1=new Pe.default,this.dot2=new Pe.default,this.secondCheck=!0,this.thirdCheck=!0}}},this.validateCode=t=>!(Nt<t.pageInfo.book||At<t.pageInfo.page),this.validateStartDot=(t,u,g)=>{let m=t,f=u,x=g;if(m.x>po||m.x<1||m.y>ho||m.y<1)return!1;let S=x.x>m.x==f.x>m.x,D=Math.abs(x.x-m.x),T=Math.abs(m.x-f.x);if(S&&D>this.delta&&T>this.delta)return!1;let I=x.y>m.y==f.y>m.y,G=Math.abs(x.y-m.y),E=Math.abs(m.y-f.y);return!(I&&G>this.delta&&E>this.delta)},this.validateMiddleDot=(t,u,g)=>{let m=t,f=u,x=g;if(f.x>po||f.x<1||f.y>ho||f.y<1)return!1;let S=x.x>f.x==m.x>f.x,D=Math.abs(x.x-f.x),T=Math.abs(m.x-f.x);if(S&&D>this.delta&&T>this.delta)return!1;let I=m.y>f.y==x.y>f.y,G=Math.abs(x.y-f.y),E=Math.abs(m.y-f.y);return!(I&&G>this.delta&&E>this.delta)},this.validateEndDot=(t,u,g)=>{let m=t,f=u,x=g;return x.x>po||x.x<1||x.y>ho||x.y<1||x.x>m.x==x.x>f.x&&Math.abs(x.x-m.x)>this.delta&&Math.abs(x.x-f.x)>this.delta?!1:!(x.y>m.y==x.y>f.y&&Math.abs(x.y-m.y)>this.delta&&Math.abs(x.y-f.y)>this.delta)},this.sendDot=t=>{this.listener&&this.listener(t)},this.listener=a}};yr.default=fo});var vs=le((ks,ja)=>{(function(_,a){"use strict";typeof ja=="object"&&typeof ja.exports=="object"?ja.exports=_.document?a(_,!0):function(t){if(!t.document)throw new Error("jQuery requires a window with a document");return a(t)}:a(_)})(typeof window<"u"?window:ks,function(_,a){"use strict";var t=[],u=Object.getPrototypeOf,g=t.slice,m=t.flat?function(e){return t.flat.call(e)}:function(e){return t.concat.apply([],e)},f=t.push,x=t.indexOf,S={},D=S.toString,T=S.hasOwnProperty,I=T.toString,G=I.call(Object),E={},A=function(r){return typeof r=="function"&&typeof r.nodeType!="number"&&typeof r.item!="function"},re=function(r){return r!=null&&r===r.window},L=_.document,B={type:!0,src:!0,nonce:!0,noModule:!0};function X(e,r,o){o=o||L;var s,c,i=o.createElement("script");if(i.text=e,r)for(s in B)c=r[s]||r.getAttribute&&r.getAttribute(s),c&&i.setAttribute(s,c);o.head.appendChild(i).parentNode&&i.parentNode.removeChild(i)}function be(e){return e==null?e+"":typeof e=="object"||typeof e=="function"?S[D.call(e)]||"object":typeof e}var Se="3.8.0",Be=/HTML$/i,n=function(e,r){return new n.fn.init(e,r)};n.fn=n.prototype={jquery:Se,constructor:n,length:0,toArray:function(){return g.call(this)},get:function(e){return e==null?g.call(this):e<0?this[e+this.length]:this[e]},pushStack:function(e){var r=n.merge(this.constructor(),e);return r.prevObject=this,r},each:function(e){return n.each(this,e)},map:function(e){return this.pushStack(n.map(this,function(r,o){return e.call(r,o,r)}))},slice:function(){return this.pushStack(g.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(n.grep(this,function(e,r){return(r+1)%2}))},odd:function(){return this.pushStack(n.grep(this,function(e,r){return r%2}))},eq:function(e){var r=this.length,o=+e+(e<0?r:0);return this.pushStack(o>=0&&o<r?[this[o]]:[])},end:function(){return this.prevObject||this.constructor()}},n.extend=n.fn.extend=function(){var e,r,o,s,c,i,l=arguments[0]||{},p=1,d=arguments.length,b=!1;for(typeof l=="boolean"&&(b=l,l=arguments[p]||{},p++),typeof l!="object"&&!A(l)&&(l={}),p===d&&(l=this,p--);p<d;p++)if((e=arguments[p])!=null)for(r in e)s=e[r],!(r==="__proto__"||l===s)&&(b&&s&&(n.isPlainObject(s)||(c=Array.isArray(s)))?(o=l[r],c&&!Array.isArray(o)?i=[]:!c&&!n.isPlainObject(o)?i={}:i=o,c=!1,l[r]=n.extend(b,i,s)):s!==void 0&&(l[r]=s));return l},n.extend({expando:"jQuery"+(Se+Math.random()).replace(/\D/g,""),isReady:!0,error:function(e){throw new Error(e)},noop:function(){},isPlainObject:function(e){var r,o;return!e||D.call(e)!=="[object Object]"?!1:(r=u(e),r?(o=T.call(r,"constructor")&&r.constructor,typeof o=="function"&&I.call(o)===G):!0)},isEmptyObject:function(e){var r;for(r in e)return!1;return!0},globalEval:function(e,r,o){X(e,{nonce:r&&r.nonce},o)},each:function(e,r){var o,s=0;if(me(e))for(o=e.length;s<o&&r.call(e[s],s,e[s])!==!1;s++);else for(s in e)if(r.call(e[s],s,e[s])===!1)break;return e},text:function(e){var r,o="",s=0,c=e.nodeType;if(!c)for(;r=e[s++];)o+=n.text(r);return c===1||c===11?e.textContent:c===9?e.documentElement.textContent:c===3||c===4?e.nodeValue:o},makeArray:function(e,r){var o=r||[];return e!=null&&(me(Object(e))?n.merge(o,typeof e=="string"?[e]:e):f.call(o,e)),o},inArray:function(e,r,o){return r==null?-1:x.call(r,e,o)},isXMLDoc:function(e){var r=e&&e.namespaceURI,o=e&&(e.ownerDocument||e).documentElement;return!Be.test(r||o&&o.nodeName||"HTML")},merge:function(e,r){for(var o=+r.length,s=0,c=e.length;s<o;s++)e[c++]=r[s];return e.length=c,e},grep:function(e,r,o){for(var s,c=[],i=0,l=e.length,p=!o;i<l;i++)s=!r(e[i],i),s!==p&&c.push(e[i]);return c},map:function(e,r,o){var s,c,i=0,l=[];if(me(e))for(s=e.length;i<s;i++)c=r(e[i],i,o),c!=null&&l.push(c);else for(i in e)c=r(e[i],i,o),c!=null&&l.push(c);return m(l)},guid:1,support:E}),typeof Symbol=="function"&&(n.fn[Symbol.iterator]=t[Symbol.iterator]),n.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(e,r){S["[object "+r+"]"]=r.toLowerCase()});function me(e){var r=!!e&&"length"in e&&e.length,o=be(e);return A(e)||re(e)?!1:o==="array"||r===0||typeof r=="number"&&r>0&&r-1 in e}function oe(e,r){return e.nodeName&&e.nodeName.toLowerCase()===r.toLowerCase()}var jr=t.pop,Hr=t.sort,To=t.splice,ne="[\\x20\\t\\r\\n\\f]",Ge=new RegExp("^"+ne+"+|((?:^|[^\\\\])(?:\\\\.)*)"+ne+"+$","g");n.contains=function(e,r){var o=r&&r.parentNode;return e===o||!!(o&&o.nodeType===1&&(e.contains?e.contains(o):e.compareDocumentPosition&&e.compareDocumentPosition(o)&16))};var Ce=/^-$|([\0-\x1f\x7f]|^-?\d)|[^\x80-\uFFFF\w-]/g;function Ve(e,r){return r?e==="\0"?"\uFFFD":e.slice(0,-1)+"\\"+e.charCodeAt(e.length-1).toString(16)+" ":"\\"+e}n.escapeSelector=function(e){return(e+"").replace(Ce,Ve)};var ke=L,tr=f;(function(){var e,r,o,s,c,i=tr,l,p,d,b,C,P=n.expando,v=0,j=0,W=xa(),Y=xa(),K=xa(),ve=xa(),he=function(y,h){return y===h&&(c=!0),0},or="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",ba="\\\\[\\da-fA-F]{1,6}"+ne+"?|\\\\[^\\da-fA-F\\r\\n\\f]",$="(?:"+ba+"|[\\w-]|[^\\0-\\x7f])+",wr="\\["+ne+"*("+$+")(?:"+ne+"*([*^$|!~]?=)"+ne+`*(?:'((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)"|(`+$+"))|)"+ne+"*\\]",Q=":("+$+`)(?:\\((('((?:\\\\.|[^\\\\'])*)'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|`+wr+")*)|.*)\\)|)",ye=new RegExp(ne+"+","g"),aa=new RegExp("^"+ne+"*,"+ne+"*"),oa=new RegExp("^"+ne+"*([>+~]|"+ne+")"+ne+"*"),sr=new RegExp(ne+"|>"),sa=new RegExp(Q),Cr=new RegExp("^"+$+"$"),Qe={ID:new RegExp("^#("+$+")"),CLASS:new RegExp("^\\.("+$+")"),TAG:new RegExp("^("+$+"|[*])"),ATTR:new RegExp("^"+wr),PSEUDO:new RegExp("^"+Q),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+ne+"*(even|odd|(([+-]|)(\\d*)n|)"+ne+"*(?:([+-]|)"+ne+"*(\\d+)|))"+ne+"*\\)|)","i"),bool:new RegExp("^(?:"+or+")$","i"),needsContext:new RegExp("^"+ne+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+ne+"*((?:-\\d)?\\d*)"+ne+"*\\)|)(?=[^-]|$)","i")},pr=/^(?:input|select|textarea|button)$/i,Fe=/^h\d$/i,Fn=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Ja=/[+~]/,ir=new RegExp("\\\\[\\da-fA-F]{1,6}"+ne+"?|\\\\([^\\da-fA-F\\r\\n\\f])","g"),gr=function(y,h){var k="0x"+y.slice(1)-65536;return h||(k<0?String.fromCharCode(k+65536):String.fromCharCode(k>>10|55296,k&1023|56320))},In=function(){hr()},Ln=va(function(y){return y.disabled===!0&&oe(y,"fieldset")},{dir:"parentNode",next:"legend"});function Mn(){try{return l.activeElement}catch{}}try{i.apply(t=g.call(ke.childNodes),ke.childNodes),t[ke.childNodes.length].nodeType}catch{i={apply:function(h,k){tr.apply(h,g.call(k))},call:function(h){tr.apply(h,g.call(arguments,1))}}}function te(y,h,k,w){var R,N,O,M,F,Z,z,H=h&&h.ownerDocument,ee=h?h.nodeType:9;if(k=k||[],typeof y!="string"||!y||ee!==1&&ee!==9&&ee!==11)return k;if(!w&&(hr(h),h=h||l,d)){if(ee!==11&&(F=Fn.exec(y)))if(R=F[1]){if(ee===9)if(O=h.getElementById(R)){if(O.id===R)return i.call(k,O),k}else return k;else if(H&&(O=H.getElementById(R))&&te.contains(h,O)&&O.id===R)return i.call(k,O),k}else{if(F[2])return i.apply(k,h.getElementsByTagName(y)),k;if((R=F[3])&&h.getElementsByClassName)return i.apply(k,h.getElementsByClassName(R)),k}if(!ve[y+" "]&&(!b||!b.test(y))){if(z=y,H=h,ee===1&&(sr.test(y)||oa.test(y))){for(H=Ja.test(y)&&Za(h.parentNode)||h,(H!=h||!E.scope)&&((M=h.getAttribute("id"))?M=n.escapeSelector(M):h.setAttribute("id",M=P)),Z=na(y),N=Z.length;N--;)Z[N]=(M?"#"+M:":scope")+" "+ka(Z[N]);z=Z.join(",")}try{return i.apply(k,H.querySelectorAll(z)),k}catch{ve(y,!0)}finally{M===P&&h.removeAttribute("id")}}}return _s(y.replace(Ge,"$1"),h,k,w)}function xa(){var y=[];function h(k,w){return y.push(k+" ")>r.cacheLength&&delete h[y.shift()],h[k+" "]=w}return h}function Ye(y){return y[P]=!0,y}function Mr(y){var h=l.createElement("fieldset");try{return!!y(h)}catch{return!1}finally{h.parentNode&&h.parentNode.removeChild(h),h=null}}function Un(y){return function(h){return oe(h,"input")&&h.type===y}}function qn(y){return function(h){return(oe(h,"input")||oe(h,"button"))&&h.type===y}}function gs(y){return function(h){return"form"in h?h.parentNode&&h.disabled===!1?"label"in h?"label"in h.parentNode?h.parentNode.disabled===y:h.disabled===y:h.isDisabled===y||h.isDisabled!==!y&&Ln(h)===y:h.disabled===y:"label"in h?h.disabled===y:!1}}function Rr(y){return Ye(function(h){return h=+h,Ye(function(k,w){for(var R,N=y([],k.length,h),O=N.length;O--;)k[R=N[O]]&&(k[R]=!(w[R]=k[R]))})})}function Za(y){return y&&typeof y.getElementsByTagName<"u"&&y}function hr(y){var h,k=y?y.ownerDocument||y:ke;return k==l||k.nodeType!==9||!k.documentElement||(l=k,p=l.documentElement,d=!n.isXMLDoc(l),C=p.matches||p.webkitMatchesSelector||p.msMatchesSelector,p.msMatchesSelector&&ke!=l&&(h=l.defaultView)&&h.top!==h&&h.addEventListener("unload",In),E.getById=Mr(function(w){return p.appendChild(w).id=n.expando,!l.getElementsByName||!l.getElementsByName(n.expando).length}),E.disconnectedMatch=Mr(function(w){return C.call(w,"*")}),E.scope=Mr(function(){return l.querySelectorAll(":scope")}),E.cssHas=Mr(function(){try{return l.querySelector(":has(*,:jqfake)"),!1}catch{return!0}}),E.getById?(r.filter.ID=function(w){var R=w.replace(ir,gr);return function(N){return N.getAttribute("id")===R}},r.find.ID=function(w,R){if(typeof R.getElementById<"u"&&d){var N=R.getElementById(w);return N?[N]:[]}}):(r.filter.ID=function(w){var R=w.replace(ir,gr);return function(N){var O=typeof N.getAttributeNode<"u"&&N.getAttributeNode("id");return O&&O.value===R}},r.find.ID=function(w,R){if(typeof R.getElementById<"u"&&d){var N,O,M,F=R.getElementById(w);if(F){if(N=F.getAttributeNode("id"),N&&N.value===w)return[F];for(M=R.getElementsByName(w),O=0;F=M[O++];)if(N=F.getAttributeNode("id"),N&&N.value===w)return[F]}return[]}}),r.find.TAG=function(w,R){return typeof R.getElementsByTagName<"u"?R.getElementsByTagName(w):R.querySelectorAll(w)},r.find.CLASS=function(w,R){if(typeof R.getElementsByClassName<"u"&&d)return R.getElementsByClassName(w)},b=[],Mr(function(w){var R;p.appendChild(w).innerHTML="<a id='"+P+"' href='' disabled='disabled'></a><select id='"+P+"-\r\\' disabled='disabled'><option selected=''></option></select>",w.querySelectorAll("[selected]").length||b.push("\\["+ne+"*(?:value|"+or+")"),w.querySelectorAll("[id~="+P+"-]").length||b.push("~="),w.querySelectorAll("a#"+P+"+*").length||b.push(".#.+[+~]"),w.querySelectorAll(":checked").length||b.push(":checked"),R=l.createElement("input"),R.setAttribute("type","hidden"),w.appendChild(R).setAttribute("name","D"),p.appendChild(w).disabled=!0,w.querySelectorAll(":disabled").length!==2&&b.push(":enabled",":disabled"),R=l.createElement("input"),R.setAttribute("name",""),w.appendChild(R),w.querySelectorAll("[name='']").length||b.push("\\["+ne+"*name"+ne+"*="+ne+`*(?:''|"")`)}),E.cssHas||b.push(":has"),b=b.length&&new RegExp(b.join("|")),he=function(w,R){if(w==R)return c=!0,0;var N=!w.compareDocumentPosition-!R.compareDocumentPosition;return N||(N=(w.ownerDocument||w)==(R.ownerDocument||R)?w.compareDocumentPosition(R):1,N&1||!E.sortDetached&&R.compareDocumentPosition(w)===N?w==l||w.ownerDocument==ke&&te.contains(ke,w)?-1:R==l||R.ownerDocument==ke&&te.contains(ke,R)?1:s?x.call(s,w)-x.call(s,R):0:N&4?-1:1)}),l}te.matches=function(y,h){return te(y,null,null,h)},te.matchesSelector=function(y,h){if(hr(y),d&&!ve[h+" "]&&(!b||!b.test(h)))try{var k=C.call(y,h);if(k||E.disconnectedMatch||y.document&&y.document.nodeType!==11)return k}catch{ve(h,!0)}return te(h,l,null,[y]).length>0},te.contains=function(y,h){return(y.ownerDocument||y)!=l&&hr(y),n.contains(y,h)},te.attr=function(y,h){(y.ownerDocument||y)!=l&&hr(y);var k=r.attrHandle[h.toLowerCase()],w=k&&T.call(r.attrHandle,h.toLowerCase())?k(y,h,!d):void 0;return w!==void 0?w:y.getAttribute(h)},te.error=function(y){throw new Error("Syntax error, unrecognized expression: "+y)},n.uniqueSort=function(y){var h,k=[],w=0,R=0;if(c=!E.sortStable,s=!E.sortStable&&g.call(y,0),Hr.call(y,he),c){for(;h=y[R++];)h===y[R]&&(w=k.push(R));for(;w--;)To.call(y,k[w],1)}return s=null,y},n.fn.uniqueSort=function(){return this.pushStack(n.uniqueSort(g.apply(this)))},r=n.expr={cacheLength:50,createPseudo:Ye,match:Qe,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(y){return y[1]=y[1].replace(ir,gr),y[3]=(y[3]||y[4]||y[5]||"").replace(ir,gr),y[2]==="~="&&(y[3]=" "+y[3]+" "),y.slice(0,4)},CHILD:function(y){return y[1]=y[1].toLowerCase(),y[1].slice(0,3)==="nth"?(y[3]||te.error(y[0]),y[4]=+(y[4]?y[5]+(y[6]||1):2*(y[3]==="even"||y[3]==="odd")),y[5]=+(y[7]+y[8]||y[3]==="odd")):y[3]&&te.error(y[0]),y},PSEUDO:function(y){var h,k=!y[6]&&y[2];return Qe.CHILD.test(y[0])?null:(y[3]?y[2]=y[4]||y[5]||"":k&&sa.test(k)&&(h=na(k,!0))&&(h=k.indexOf(")",k.length-h)-k.length)&&(y[0]=y[0].slice(0,h),y[2]=k.slice(0,h)),y.slice(0,3))}},filter:{TAG:function(y){var h=y.replace(ir,gr).toLowerCase();return y==="*"?function(){return!0}:function(k){return oe(k,h)}},CLASS:function(y){var h=W[y+" "];return h||(h=new RegExp("(^|"+ne+")"+y+"("+ne+"|$)"))&&W(y,function(k){return h.test(typeof k.className=="string"&&k.className||typeof k.getAttribute<"u"&&k.getAttribute("class")||"")})},ATTR:function(y,h,k){return function(w){var R=te.attr(w,y);return R==null?h==="!=":h?(R+="",h==="="?R===k:h==="!="?R!==k:h==="^="?k&&R.indexOf(k)===0:h==="*="?k&&R.indexOf(k)>-1:h==="$="?k&&R.slice(-k.length)===k:h==="~="?(" "+R.replace(ye," ")+" ").indexOf(k)>-1:h==="|="?R===k||R.slice(0,k.length+1)===k+"-":!1):!0}},CHILD:function(y,h,k,w,R){var N=y.slice(0,3)!=="nth",O=y.slice(-4)!=="last",M=h==="of-type";return w===1&&R===0?function(F){return!!F.parentNode}:function(F,Z,z){var H,ee,V,ce,Ae,Re=N!==O?"nextSibling":"previousSibling",ze=F.parentNode,nr=M&&F.nodeName.toLowerCase(),Ur=!z&&!M,Ee=!1;if(ze){if(N){for(;Re;){for(V=F;V=V[Re];)if(M?oe(V,nr):V.nodeType===1)return!1;Ae=Re=y==="only"&&!Ae&&"nextSibling"}return!0}if(Ae=[O?ze.firstChild:ze.lastChild],O&&Ur){for(ee=ze[P]||(ze[P]={}),H=ee[y]||[],ce=H[0]===v&&H[1],Ee=ce&&H[2],V=ce&&ze.childNodes[ce];V=++ce&&V&&V[Re]||(Ee=ce=0)||Ae.pop();)if(V.nodeType===1&&++Ee&&V===F){ee[y]=[v,ce,Ee];break}}else if(Ur&&(ee=F[P]||(F[P]={}),H=ee[y]||[],ce=H[0]===v&&H[1],Ee=ce),Ee===!1)for(;(V=++ce&&V&&V[Re]||(Ee=ce=0)||Ae.pop())&&!((M?oe(V,nr):V.nodeType===1)&&++Ee&&(Ur&&(ee=V[P]||(V[P]={}),ee[y]=[v,Ee]),V===F)););return Ee-=R,Ee===w||Ee%w===0&&Ee/w>=0}}},PSEUDO:function(y,h){var k,w=r.pseudos[y]||r.setFilters[y.toLowerCase()]||te.error("unsupported pseudo: "+y);return w[P]?w(h):w.length>1?(k=[y,y,"",h],r.setFilters.hasOwnProperty(y.toLowerCase())?Ye(function(R,N){for(var O,M=w(R,h),F=M.length;F--;)O=x.call(R,M[F]),R[O]=!(N[O]=M[F])}):function(R){return w(R,0,k)}):w}},pseudos:{not:Ye(function(y){var h=[],k=[],w=oo(y.replace(Ge,"$1"));return w[P]?Ye(function(R,N,O,M){for(var F,Z=w(R,null,M,[]),z=R.length;z--;)(F=Z[z])&&(R[z]=!(N[z]=F))}):function(R,N,O){return h[0]=R,w(h,null,O,k),h[0]=null,!k.pop()}}),has:Ye(function(y){return function(h){return te(y,h).length>0}}),contains:Ye(function(y){return y=y.replace(ir,gr),function(h){return(h.textContent||n.text(h)).indexOf(y)>-1}}),lang:Ye(function(y){return Cr.test(y||"")||te.error("unsupported lang: "+y),y=y.replace(ir,gr).toLowerCase(),function(h){var k;do if(k=d?h.lang:h.getAttribute("xml:lang")||h.getAttribute("lang"))return k=k.toLowerCase(),k===y||k.indexOf(y+"-")===0;while((h=h.parentNode)&&h.nodeType===1);return!1}}),target:function(y){var h=_.location&&_.location.hash;return h&&h.slice(1)===y.id},root:function(y){return y===p},focus:function(y){return y===Mn()&&l.hasFocus()&&!!(y.type||y.href||~y.tabIndex)},enabled:gs(!1),disabled:gs(!0),checked:function(y){return oe(y,"input")&&!!y.checked||oe(y,"option")&&!!y.selected},selected:function(y){return y.parentNode&&y.parentNode.selectedIndex,y.selected===!0},empty:function(y){for(y=y.firstChild;y;y=y.nextSibling)if(y.nodeType<6)return!1;return!0},parent:function(y){return!r.pseudos.empty(y)},header:function(y){return Fe.test(y.nodeName)},input:function(y){return pr.test(y.nodeName)},button:function(y){return oe(y,"input")&&y.type==="button"||oe(y,"button")},text:function(y){var h;return oe(y,"input")&&y.type==="text"&&((h=y.getAttribute("type"))==null||h.toLowerCase()==="text")},first:Rr(function(){return[0]}),last:Rr(function(y,h){return[h-1]}),eq:Rr(function(y,h,k){return[k<0?k+h:k]}),even:Rr(function(y,h){for(var k=0;k<h;k+=2)y.push(k);return y}),odd:Rr(function(y,h){for(var k=1;k<h;k+=2)y.push(k);return y}),lt:Rr(function(y,h,k){var w;for(k<0?w=k+h:k>h?w=h:w=k;--w>=0;)y.push(w);return y}),gt:Rr(function(y,h,k){for(var w=k<0?k+h:k;++w<h;)y.push(w);return y})}},r.pseudos.nth=r.pseudos.eq;for(e in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})r.pseudos[e]=Un(e);for(e in{submit:!0,reset:!0})r.pseudos[e]=qn(e);function ls(){}ls.prototype=r.pseudos,r.setFilters=new ls;function na(y,h){var k,w,R,N,O,M,F,Z=Y[y+" "];if(Z)return h?0:Z.slice(0);for(O=y,M=[],F=r.preFilter;O;){(!k||(w=aa.exec(O)))&&(w&&(O=O.slice(w[0].length)||O),M.push(R=[])),k=!1,(w=oa.exec(O))&&(k=w.shift(),R.push({value:k,type:w[0].replace(Ge," ")}),O=O.slice(k.length));for(N in r.filter)(w=Qe[N].exec(O))&&(!F[N]||(w=F[N](w)))&&(k=w.shift(),R.push({value:k,type:N,matches:w}),O=O.slice(k.length));if(!k)break}return h?O.length:O?te.error(y):Y(y,M).slice(0)}function ka(y){for(var h=0,k=y.length,w="";h<k;h++)w+=y[h].value;return w}function va(y,h,k){var w=h.dir,R=h.next,N=R||w,O=k&&N==="parentNode",M=j++;return h.first?function(F,Z,z){for(;F=F[w];)if(F.nodeType===1||O)return y(F,Z,z);return!1}:function(F,Z,z){var H,ee,V=[v,M];if(z){for(;F=F[w];)if((F.nodeType===1||O)&&y(F,Z,z))return!0}else for(;F=F[w];)if(F.nodeType===1||O)if(ee=F[P]||(F[P]={}),R&&oe(F,R))F=F[w]||F;else{if((H=ee[N])&&H[0]===v&&H[1]===M)return V[2]=H[2];if(ee[N]=V,V[2]=y(F,Z,z))return!0}return!1}}function eo(y){return y.length>1?function(h,k,w){for(var R=y.length;R--;)if(!y[R](h,k,w))return!1;return!0}:y[0]}function Bn(y,h,k){for(var w=0,R=h.length;w<R;w++)te(y,h[w],k);return k}function wa(y,h,k,w,R){for(var N,O=[],M=0,F=y.length,Z=h!=null;M<F;M++)(N=y[M])&&(!k||k(N,w,R))&&(O.push(N),Z&&h.push(M));return O}function ro(y,h,k,w,R,N){return w&&!w[P]&&(w=ro(w)),R&&!R[P]&&(R=ro(R,N)),Ye(function(O,M,F,Z){var z,H,ee,V,ce=[],Ae=[],Re=M.length,ze=O||Bn(h||"*",F.nodeType?[F]:F,[]),nr=y&&(O||!h)?wa(ze,ce,y,F,Z):ze;if(k?(V=R||(O?y:Re||w)?[]:M,k(nr,V,F,Z)):V=nr,w)for(z=wa(V,Ae),w(z,[],F,Z),H=z.length;H--;)(ee=z[H])&&(V[Ae[H]]=!(nr[Ae[H]]=ee));if(O){if(R||y){if(R){for(z=[],H=V.length;H--;)(ee=V[H])&&z.push(nr[H]=ee);R(null,V=[],z,Z)}for(H=V.length;H--;)(ee=V[H])&&(z=R?x.call(O,ee):ce[H])>-1&&(O[z]=!(M[z]=ee))}}else V=wa(V===M?V.splice(Re,V.length):V),R?R(null,M,V,Z):i.apply(M,V)})}function ao(y){for(var h,k,w,R=y.length,N=r.relative[y[0].type],O=N||r.relative[" "],M=N?1:0,F=va(function(H){return H===h},O,!0),Z=va(function(H){return x.call(h,H)>-1},O,!0),z=[function(H,ee,V){var ce=!N&&(V||ee!=o)||((h=ee).nodeType?F(H,ee,V):Z(H,ee,V));return h=null,ce}];M<R;M++)if(k=r.relative[y[M].type])z=[va(eo(z),k)];else{if(k=r.filter[y[M].type].apply(null,y[M].matches),k[P]){for(w=++M;w<R&&!r.relative[y[w].type];w++);return ro(M>1&&eo(z),M>1&&ka(y.slice(0,M-1).concat({value:y[M-2].type===" "?"*":""})).replace(Ge,"$1"),k,M<w&&ao(y.slice(M,w)),w<R&&ao(y=y.slice(w)),w<R&&ka(y))}z.push(k)}return eo(z)}function Gn(y,h){var k=h.length>0,w=y.length>0,R=function(N,O,M,F,Z){var z,H,ee,V=0,ce="0",Ae=N&&[],Re=[],ze=o,nr=N||w&&r.find.TAG("*",Z),Ur=v+=ze==null?1:Math.random()||.1,Ee=nr.length;for(Z&&(o=O==l||O||Z);ce!==Ee&&(z=nr[ce])!=null;ce++){if(w&&z){for(H=0,!O&&z.ownerDocument!=l&&(hr(z),M=!d);ee=y[H++];)if(ee(z,O||l,M)){i.call(F,z);break}Z&&(v=Ur)}k&&((z=!ee&&z)&&V--,N&&Ae.push(z))}if(V+=ce,k&&ce!==V){for(H=0;ee=h[H++];)ee(Ae,Re,O,M);if(N){if(V>0)for(;ce--;)Ae[ce]||Re[ce]||(Re[ce]=jr.call(F));Re=wa(Re)}i.apply(F,Re),Z&&!N&&Re.length>0&&V+h.length>1&&n.uniqueSort(F)}return Z&&(v=Ur,o=ze),Ae};return k?Ye(R):R}function oo(y,h){var k,w=[],R=[],N=K[y+" "];if(!N){for(h||(h=na(y)),k=h.length;k--;)N=ao(h[k]),N[P]?w.push(N):R.push(N);N=K(y,Gn(R,w)),N.selector=y}return N}function _s(y,h,k,w){var R,N,O,M,F,Z=typeof y=="function"&&y,z=!w&&na(y=Z.selector||y);if(k=k||[],z.length===1){if(N=z[0]=z[0].slice(0),N.length>2&&(O=N[0]).type==="ID"&&h.nodeType===9&&d&&r.relative[N[1].type]){if(h=(r.find.ID(O.matches[0].replace(ir,gr),h)||[])[0],h)Z&&(h=h.parentNode);else return k;y=y.slice(N.shift().value.length)}for(R=Qe.needsContext.test(y)?0:N.length;R--&&(O=N[R],!r.relative[M=O.type]);)if((F=r.find[M])&&(w=F(O.matches[0].replace(ir,gr),Ja.test(N[0].type)&&Za(h.parentNode)||h))){if(N.splice(R,1),y=w.length&&ka(N),!y)return i.apply(k,w),k;break}}return(Z||oo(y,z))(w,h,!d,k,!h||Ja.test(y)&&Za(h.parentNode)||h),k}E.sortStable=P.split("").sort(he).join("")===P,hr(),E.sortDetached=Mr(function(y){return y.compareDocumentPosition(l.createElement("fieldset"))&1}),n.find=te,te.compile=oo,te.select=_s,te.setDocument=hr,te.tokenize=na,te.escape=n.escapeSelector,te.getText=n.text,te.isXML=n.isXMLDoc,te.selectors=n.expr,te.support=n.support,te.uniqueSort=n.uniqueSort})();var ie=function(e,r,o){for(var s=[],c=o!==void 0;(e=e[r])&&e.nodeType!==9;)if(e.nodeType===1){if(c&&n(e).is(o))break;s.push(e)}return s},fr=function(e,r){for(var o=[];e;e=e.nextSibling)e.nodeType===1&&e!==r&&o.push(e);return o},Xe=n.expr.match.needsContext,je=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function Ke(e,r,o){return A(r)?n.grep(e,function(s,c){return!!r.call(s,c,s)!==o}):r.nodeType?n.grep(e,function(s){return s===r!==o}):typeof r!="string"?n.grep(e,function(s){return x.call(r,s)>-1!==o}):n.filter(r,e,o)}n.filter=function(e,r,o){var s=r[0];return o&&(e=":not("+e+")"),r.length===1&&s.nodeType===1?n.find.matchesSelector(s,e)?[s]:[]:n.find.matches(e,n.grep(r,function(c){return c.nodeType===1}))},n.fn.extend({find:function(e){var r,o,s=this.length,c=this;if(typeof e!="string")return this.pushStack(n(e).filter(function(){for(r=0;r<s;r++)if(n.contains(c[r],this))return!0}));for(o=this.pushStack([]),r=0;r<s;r++)n.find(e,c[r],o);return s>1?n.uniqueSort(o):o},filter:function(e){return this.pushStack(Ke(this,e||[],!1))},not:function(e){return this.pushStack(Ke(this,e||[],!0))},is:function(e){return!!Ke(this,typeof e=="string"&&Xe.test(e)?n(e):e||[],!1).length}});var Tr,br=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,Xr=n.fn.init=function(e,r,o){var s,c;if(!e)return this;if(o=o||Tr,typeof e=="string")if(e[0]==="<"&&e[e.length-1]===">"&&e.length>=3?s=[null,e,null]:s=br.exec(e),s&&(s[1]||!r))if(s[1]){if(r=r instanceof n?r[0]:r,n.merge(this,n.parseHTML(s[1],r&&r.nodeType?r.ownerDocument||r:L,!0)),je.test(s[1])&&n.isPlainObject(r))for(s in r)A(this[s])?this[s](r[s]):this.attr(s,r[s]);return this}else return c=L.getElementById(s[2]),c&&(this[0]=c,this.length=1),this;else return!r||r.jquery?(r||o).find(e):this.constructor(r).find(e);else{if(e.nodeType)return this[0]=e,this.length=1,this;if(A(e))return o.ready!==void 0?o.ready(e):e(n)}return n.makeArray(e,this)};Xr.prototype=n.fn,Tr=n(L);var xr=/^(?:parents|prev(?:Until|All))/,Ws={children:!0,contents:!0,next:!0,prev:!0};n.fn.extend({has:function(e){var r=n(e,this),o=r.length;return this.filter(function(){for(var s=0;s<o;s++)if(n.contains(this,r[s]))return!0})},closest:function(e,r){var o,s=0,c=this.length,i=[],l=typeof e!="string"&&n(e);if(!Xe.test(e)){for(;s<c;s++)for(o=this[s];o&&o!==r;o=o.parentNode)if(o.nodeType<11&&(l?l.index(o)>-1:o.nodeType===1&&n.find.matchesSelector(o,e))){i.push(o);break}}return this.pushStack(i.length>1?n.uniqueSort(i):i)},index:function(e){return e?typeof e=="string"?x.call(n(e),this[0]):x.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(e,r){return this.pushStack(n.uniqueSort(n.merge(this.get(),n(e,r))))},addBack:function(e){return this.add(e==null?this.prevObject:this.prevObject.filter(e))}});function Do(e,r){for(;(e=e[r])&&e.nodeType!==1;);return e}n.each({parent:function(e){var r=e.parentNode;return r&&r.nodeType!==11?r:null},parents:function(e){return ie(e,"parentNode")},parentsUntil:function(e,r,o){return ie(e,"parentNode",o)},next:function(e){return Do(e,"nextSibling")},prev:function(e){return Do(e,"previousSibling")},nextAll:function(e){return ie(e,"nextSibling")},prevAll:function(e){return ie(e,"previousSibling")},nextUntil:function(e,r,o){return ie(e,"nextSibling",o)},prevUntil:function(e,r,o){return ie(e,"previousSibling",o)},siblings:function(e){return fr((e.parentNode||{}).firstChild,e)},children:function(e){return fr(e.firstChild)},contents:function(e){return e.contentDocument!=null&&u(e.contentDocument)?e.contentDocument:(oe(e,"template")&&(e=e.content||e),n.merge([],e.childNodes))}},function(e,r){n.fn[e]=function(o,s){var c=n.map(this,r,o);return e.slice(-5)!=="Until"&&(s=o),s&&typeof s=="string"&&(c=n.filter(s,c)),this.length>1&&(Ws[e]||n.uniqueSort(c),xr.test(e)&&c.reverse()),this.pushStack(c)}});var er=/[^\x20\t\r\n\f]+/g;function zs(e){var r={};return n.each(e.match(er)||[],function(o,s){r[s]=!0}),r}n.Callbacks=function(e){e=typeof e=="string"?zs(e):n.extend({},e);var r,o,s,c,i=[],l=[],p=-1,d=function(){for(c=c||e.once,s=r=!0;l.length;p=-1)for(o=l.shift();++p<i.length;)i[p].apply(o[0],o[1])===!1&&e.stopOnFalse&&(p=i.length,o=!1);e.memory||(o=!1),r=!1,c&&(o?i=[]:i="")},b={add:function(){return i&&(o&&!r&&(p=i.length-1,l.push(o)),(function C(P){n.each(P,function(v,j){A(j)?(!e.unique||!b.has(j))&&i.push(j):j&&j.length&&be(j)!=="string"&&C(j)})})(arguments),o&&!r&&d()),this},remove:function(){return n.each(arguments,function(C,P){for(var v;(v=n.inArray(P,i,v))>-1;)i.splice(v,1),v<=p&&p--}),this},has:function(C){return C?n.inArray(C,i)>-1:i.length>0},empty:function(){return i&&(i=[]),this},disable:function(){return c=l=[],i=o="",this},disabled:function(){return!i},lock:function(){return c=l=[],!o&&!r&&(i=o=""),this},locked:function(){return!!c},fireWith:function(C,P){return c||(P=P||[],P=[C,P.slice?P.slice():P],l.push(P),r||d()),this},fire:function(){return b.fireWith(this,arguments),this},fired:function(){return!!s}};return b};function Dr(e){return e}function _a(e){throw e}function No(e,r,o,s){var c;try{e&&A(c=e.promise)?c.call(e).done(r).fail(o):e&&A(c=e.then)?c.call(e,r,o):r.apply(void 0,[e].slice(s))}catch(i){o.apply(void 0,[i])}}n.extend({Deferred:function(e){var r=[["notify","progress",n.Callbacks("memory"),n.Callbacks("memory"),2],["resolve","done",n.Callbacks("once memory"),n.Callbacks("once memory"),0,"resolved"],["reject","fail",n.Callbacks("once memory"),n.Callbacks("once memory"),1,"rejected"]],o="pending",s={state:function(){return o},always:function(){return c.done(arguments).fail(arguments),this},catch:function(i){return s.then(null,i)},pipe:function(){var i=arguments;return n.Deferred(function(l){n.each(r,function(p,d){var b=A(i[d[4]])&&i[d[4]];c[d[1]](function(){var C=b&&b.apply(this,arguments);C&&A(C.promise)?C.promise().progress(l.notify).done(l.resolve).fail(l.reject):l[d[0]+"With"](this,b?[C]:arguments)})}),i=null}).promise()},then:function(i,l,p){var d=0;function b(C,P,v,j){return function(){var W=this,Y=arguments,K=function(){var he,or;if(!(C<d)){if(he=v.apply(W,Y),he===P.promise())throw new TypeError("Thenable self-resolution");or=he&&(typeof he=="object"||typeof he=="function")&&he.then,A(or)?j?or.call(he,b(d,P,Dr,j),b(d,P,_a,j)):(d++,or.call(he,b(d,P,Dr,j),b(d,P,_a,j),b(d,P,Dr,P.notifyWith))):(v!==Dr&&(W=void 0,Y=[he]),(j||P.resolveWith)(W,Y))}},ve=j?K:function(){try{K()}catch(he){n.Deferred.exceptionHook&&n.Deferred.exceptionHook(he,ve.error),C+1>=d&&(v!==_a&&(W=void 0,Y=[he]),P.rejectWith(W,Y))}};C?ve():(n.Deferred.getErrorHook?ve.error=n.Deferred.getErrorHook():n.Deferred.getStackHook&&(ve.error=n.Deferred.getStackHook()),_.setTimeout(ve))}}return n.Deferred(function(C){r[0][3].add(b(0,C,A(p)?p:Dr,C.notifyWith)),r[1][3].add(b(0,C,A(i)?i:Dr)),r[2][3].add(b(0,C,A(l)?l:_a))}).promise()},promise:function(i){return i!=null?n.extend(i,s):s}},c={};return n.each(r,function(i,l){var p=l[2],d=l[5];s[l[1]]=p.add,d&&p.add(function(){o=d},r[3-i][2].disable,r[3-i][3].disable,r[0][2].lock,r[0][3].lock),p.add(l[3].fire),c[l[0]]=function(){return c[l[0]+"With"](this===c?void 0:this,arguments),this},c[l[0]+"With"]=p.fireWith}),s.promise(c),e&&e.call(c,c),c},when:function(e){var r=arguments.length,o=r,s=Array(o),c=g.call(arguments),i=n.Deferred(),l=function(p){return function(d){s[p]=this,c[p]=arguments.length>1?g.call(arguments):d,--r||i.resolveWith(s,c)}};if(r<=1&&(No(e,i.done(l(o)).resolve,i.reject,!r),i.state()==="pending"||A(c[o]&&c[o].then)))return i.then();for(;o--;)No(c[o],l(o),i.reject);return i.promise()}});var Hs=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;n.Deferred.exceptionHook=function(e,r){_.console&&_.console.warn&&e&&Hs.test(e.name)&&_.console.warn("jQuery.Deferred exception: "+e.message,e.stack,r)},n.readyException=function(e){_.setTimeout(function(){throw e})};var La=n.Deferred();n.fn.ready=function(e){return La.then(e).catch(function(r){n.readyException(r)}),this},n.extend({isReady:!1,readyWait:1,ready:function(e){(e===!0?--n.readyWait:n.isReady)||(n.isReady=!0,!(e!==!0&&--n.readyWait>0)&&La.resolveWith(L,[n]))}}),n.ready.then=La.then;function ya(){L.removeEventListener("DOMContentLoaded",ya),_.removeEventListener("load",ya),n.ready()}L.readyState==="complete"||L.readyState!=="loading"&&!L.documentElement.doScroll?_.setTimeout(n.ready):(L.addEventListener("DOMContentLoaded",ya),_.addEventListener("load",ya));var ur=function(e,r,o,s,c,i,l){var p=0,d=e.length,b=o==null;if(be(o)==="object"){c=!0;for(p in o)ur(e,r,p,o[p],!0,i,l)}else if(s!==void 0&&(c=!0,A(s)||(l=!0),b&&(l?(r.call(e,s),r=null):(b=r,r=function(C,P,v){return b.call(n(C),v)})),r))for(;p<d;p++)r(e[p],o,l?s:s.call(e[p],p,r(e[p],o)));return c?e:b?r.call(e):d?r(e[0],o):i},Xs=/^-ms-/,Ks=/-([a-z])/g;function $s(e,r){return r.toUpperCase()}function rr(e){return e.replace(Xs,"ms-").replace(Ks,$s)}var Kr=function(e){return e.nodeType===1||e.nodeType===9||!+e.nodeType};function $r(){this.expando=n.expando+$r.uid++}$r.uid=1,$r.prototype={cache:function(e){var r=e[this.expando];return r||(r={},Kr(e)&&(e.nodeType?e[this.expando]=r:Object.defineProperty(e,this.expando,{value:r,configurable:!0}))),r},set:function(e,r,o){var s,c=this.cache(e);if(typeof r=="string")c[rr(r)]=o;else for(s in r)c[rr(s)]=r[s];return c},get:function(e,r){return r===void 0?this.cache(e):e[this.expando]&&e[this.expando][rr(r)]},access:function(e,r,o){return r===void 0||r&&typeof r=="string"&&o===void 0?this.get(e,r):(this.set(e,r,o),o!==void 0?o:r)},remove:function(e,r){var o,s=e[this.expando];if(s!==void 0){if(r!==void 0)for(Array.isArray(r)?r=r.map(rr):(r=rr(r),r=r in s?[r]:r.match(er)||[]),o=r.length;o--;)delete s[r[o]];(r===void 0||n.isEmptyObject(s))&&(e.nodeType?e[this.expando]=void 0:delete e[this.expando])}},hasData:function(e){var r=e[this.expando];return r!==void 0&&!n.isEmptyObject(r)}};var U=new $r,Te=new $r,Qs=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,Ys=/[A-Z]/g;function Js(e){return e==="true"?!0:e==="false"?!1:e==="null"?null:e===+e+""?+e:Qs.test(e)?JSON.parse(e):e}function Ao(e,r,o){var s;if(o===void 0&&e.nodeType===1)if(s="data-"+r.replace(Ys,"-$&").toLowerCase(),o=e.getAttribute(s),typeof o=="string"){try{o=Js(o)}catch{}Te.set(e,r,o)}else o=void 0;return o}n.extend({hasData:function(e){return Te.hasData(e)||U.hasData(e)},data:function(e,r,o){return Te.access(e,r,o)},removeData:function(e,r){Te.remove(e,r)},_data:function(e,r,o){return U.access(e,r,o)},_removeData:function(e,r){U.remove(e,r)}}),n.fn.extend({data:function(e,r){var o,s,c,i=this[0],l=i&&i.attributes;if(e===void 0){if(this.length&&(c=Te.get(i),i.nodeType===1&&!U.get(i,"hasDataAttrs"))){for(o=l.length;o--;)l[o]&&(s=l[o].name,s.indexOf("data-")===0&&(s=rr(s.slice(5)),Ao(i,s,c[s])));U.set(i,"hasDataAttrs",!0)}return c}return typeof e=="object"?this.each(function(){Te.set(this,e)}):ur(this,function(p){if(i&&p===void 0)return Ao(i,e,Te.get(i,e));this.each(function(){Te.set(this,e,p)})},null,r,arguments.length>1,null,!0)},removeData:function(e){return this.each(function(){Te.remove(this,e)})}}),n.extend({queue:function(e,r,o){var s;if(e)return r=(r||"fx")+"queue",s=U.get(e,r),o&&(!s||Array.isArray(o)?s=U.access(e,r,n.makeArray(o)):s.push(o)),s||[]},dequeue:function(e,r){r=r||"fx";var o=n.queue(e,r),s=o.length,c=o.shift(),i=n._queueHooks(e,r),l=function(){n.dequeue(e,r)};c==="inprogress"&&(c=o.shift(),s--),c&&(r==="fx"&&o.unshift("inprogress"),delete i.stop,c.call(e,l,i)),!s&&i&&i.empty.fire()},_queueHooks:function(e,r){var o=r+"queueHooks";return U.get(e,o)||U.access(e,o,{empty:n.Callbacks("once memory").add(function(){U.remove(e,[r+"queue",o])})})}}),n.fn.extend({queue:function(e,r){var o=2;return typeof e!="string"&&(r=e,e="fx",o--),arguments.length<o?n.queue(this[0],e):r===void 0?this:this.each(function(){var s=n.queue(this,e,r);n._queueHooks(this,e),e==="fx"&&s[0]!=="inprogress"&&n.dequeue(this,e)})},dequeue:function(e){return this.each(function(){n.dequeue(this,e)})},clearQueue:function(e){return this.queue(e||"fx",[])},promise:function(e,r){var o,s=1,c=n.Deferred(),i=this,l=this.length,p=function(){--s||c.resolveWith(i,[i])};for(typeof e!="string"&&(r=e,e=void 0),e=e||"fx";l--;)o=U.get(i[l],e+"queueHooks"),o&&o.empty&&(s++,o.empty.add(p));return p(),c.promise(r)}});var Oo=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,Qr=new RegExp("^(?:([+-])=|)("+Oo+")([a-z%]*)$","i"),cr=["Top","Right","Bottom","Left"],ar=L.documentElement,Nr=function(e){return n.contains(e.ownerDocument,e)},Zs={composed:!0};ar.getRootNode&&(Nr=function(e){return n.contains(e.ownerDocument,e)||e.getRootNode(Zs)===e.ownerDocument});var da=function(e,r){return e=r||e,e.style.display==="none"||e.style.display===""&&Nr(e)&&n.css(e,"display")==="none"};function Fo(e,r,o,s){var c,i,l=20,p=s?function(){return s.cur()}:function(){return n.css(e,r,"")},d=p(),b=o&&o[3]||(n.cssNumber[r]?"":"px"),C=e.nodeType&&(n.cssNumber[r]||b!=="px"&&+d)&&Qr.exec(n.css(e,r));if(C&&C[3]!==b){for(d=d/2,b=b||C[3],C=+d||1;l--;)n.style(e,r,C+b),(1-i)*(1-(i=p()/d||.5))<=0&&(l=0),C=C/i;C=C*2,n.style(e,r,C+b),o=o||[]}return o&&(C=+C||+d||0,c=o[1]?C+(o[1]+1)*o[2]:+o[2],s&&(s.unit=b,s.start=C,s.end=c)),c}var Io={};function en(e){var r,o=e.ownerDocument,s=e.nodeName,c=Io[s];return c||(r=o.body.appendChild(o.createElement(s)),c=n.css(r,"display"),r.parentNode.removeChild(r),c==="none"&&(c="block"),Io[s]=c,c)}function Ar(e,r){for(var o,s,c=[],i=0,l=e.length;i<l;i++)s=e[i],s.style&&(o=s.style.display,r?(o==="none"&&(c[i]=U.get(s,"display")||null,c[i]||(s.style.display="")),s.style.display===""&&da(s)&&(c[i]=en(s))):o!=="none"&&(c[i]="none",U.set(s,"display",o)));for(i=0;i<l;i++)c[i]!=null&&(e[i].style.display=c[i]);return e}n.fn.extend({show:function(){return Ar(this,!0)},hide:function(){return Ar(this)},toggle:function(e){return typeof e=="boolean"?e?this.show():this.hide():this.each(function(){da(this)?n(this).show():n(this).hide()})}});var Yr=/^(?:checkbox|radio)$/i,Lo=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,Mo=/^$|^module$|\/(?:java|ecma)script/i;(function(){var e=L.createDocumentFragment(),r=e.appendChild(L.createElement("div")),o=L.createElement("input");o.setAttribute("type","radio"),o.setAttribute("checked","checked"),o.setAttribute("name","t"),r.appendChild(o),E.checkClone=r.cloneNode(!0).cloneNode(!0).lastChild.checked,r.innerHTML="<textarea>x</textarea>",E.noCloneChecked=!!r.cloneNode(!0).lastChild.defaultValue,r.innerHTML="<option></option>",E.option=!!r.lastChild})();var We={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};We.tbody=We.tfoot=We.colgroup=We.caption=We.thead,We.th=We.td,E.option||(We.optgroup=We.option=[1,"<select multiple='multiple'>","</select>"]);function De(e,r){var o;return typeof e.getElementsByTagName<"u"?o=t.slice.call(e.getElementsByTagName(r||"*")):typeof e.querySelectorAll<"u"?o=e.querySelectorAll(r||"*"):o=[],r===void 0||r&&oe(e,r)?n.merge([e],o):o}function Ma(e,r){for(var o=0,s=e.length;o<s;o++)U.set(e[o],"globalEval",!r||U.get(r[o],"globalEval"))}var rn=/<|&#?\w+;/;function Uo(e,r,o,s,c){for(var i,l,p,d,b,C,P=r.createDocumentFragment(),v=[],j=0,W=e.length;j<W;j++)if(i=e[j],i||i===0)if(be(i)==="object")n.merge(v,i.nodeType?[i]:i);else if(!rn.test(i))v.push(r.createTextNode(i));else{for(l=l||P.appendChild(r.createElement("div")),p=(Lo.exec(i)||["",""])[1].toLowerCase(),d=We[p]||We._default,l.innerHTML=d[1]+n.htmlPrefilter(i)+d[2],C=d[0];C--;)l=l.lastChild;n.merge(v,l.childNodes),l=P.firstChild,l.textContent=""}for(P.textContent="",j=0;i=v[j++];){if(s&&n.inArray(i,s)>-1){c&&c.push(i);continue}if(b=Nr(i),l=De(P.appendChild(i),"script"),b&&Ma(l),o)for(C=0;i=l[C++];)Mo.test(i.type||"")&&o.push(i)}return P}var qo=/^([^.]*)(?:\.(.+)|)/;function Or(){return!0}function Fr(){return!1}function Ua(e,r,o,s,c,i){var l,p;if(typeof r=="object"){typeof o!="string"&&(s=s||o,o=void 0);for(p in r)Ua(e,p,o,s,r[p],i);return e}if(s==null&&c==null?(c=o,s=o=void 0):c==null&&(typeof o=="string"?(c=s,s=void 0):(c=s,s=o,o=void 0)),c===!1)c=Fr;else if(!c)return e;return i===1&&(l=c,c=function(d){return n().off(d),l.apply(this,arguments)},c.guid=l.guid||(l.guid=n.guid++)),e.each(function(){n.event.add(this,r,c,s,o)})}n.event={global:{},add:function(e,r,o,s,c){var i,l,p,d,b,C,P,v,j,W,Y,K=U.get(e);if(Kr(e))for(o.handler&&(i=o,o=i.handler,c=i.selector),c&&n.find.matchesSelector(ar,c),o.guid||(o.guid=n.guid++),(d=K.events)||(d=K.events=Object.create(null)),(l=K.handle)||(l=K.handle=function(ve){return typeof n<"u"&&n.event.triggered!==ve.type?n.event.dispatch.apply(e,arguments):void 0}),r=(r||"").match(er)||[""],b=r.length;b--;)p=qo.exec(r[b])||[],j=Y=p[1],W=(p[2]||"").split(".").sort(),j&&(P=n.event.special[j]||{},j=(c?P.delegateType:P.bindType)||j,P=n.event.special[j]||{},C=n.extend({type:j,origType:Y,data:s,handler:o,guid:o.guid,selector:c,needsContext:c&&n.expr.match.needsContext.test(c),namespace:W.join(".")},i),(v=d[j])||(v=d[j]=[],v.delegateCount=0,(!P.setup||P.setup.call(e,s,W,l)===!1)&&e.addEventListener&&e.addEventListener(j,l)),P.add&&(P.add.call(e,C),C.handler.guid||(C.handler.guid=o.guid)),c?v.splice(v.delegateCount++,0,C):v.push(C),n.event.global[j]=!0)},remove:function(e,r,o,s,c){var i,l,p,d,b,C,P,v,j,W,Y,K=U.hasData(e)&&U.get(e);if(!(!K||!(d=K.events))){for(r=(r||"").match(er)||[""],b=r.length;b--;){if(p=qo.exec(r[b])||[],j=Y=p[1],W=(p[2]||"").split(".").sort(),!j){for(j in d)n.event.remove(e,j+r[b],o,s,!0);continue}for(P=n.event.special[j]||{},j=(s?P.delegateType:P.bindType)||j,v=d[j]||[],p=p[2]&&new RegExp("(^|\\.)"+W.join("\\.(?:.*\\.|)")+"(\\.|$)"),l=i=v.length;i--;)C=v[i],(c||Y===C.origType)&&(!o||o.guid===C.guid)&&(!p||p.test(C.namespace))&&(!s||s===C.selector||s==="**"&&C.selector)&&(v.splice(i,1),C.selector&&v.delegateCount--,P.remove&&P.remove.call(e,C));l&&!v.length&&((!P.teardown||P.teardown.call(e,W,K.handle)===!1)&&n.removeEvent(e,j,K.handle),delete d[j])}n.isEmptyObject(d)&&U.remove(e,"handle events")}},dispatch:function(e){var r,o,s,c,i,l,p=new Array(arguments.length),d=n.event.fix(e),b=(U.get(this,"events")||Object.create(null))[d.type]||[],C=n.event.special[d.type]||{};for(p[0]=d,r=1;r<arguments.length;r++)p[r]=arguments[r];if(d.delegateTarget=this,!(C.preDispatch&&C.preDispatch.call(this,d)===!1)){for(l=n.event.handlers.call(this,d,b),r=0;(c=l[r++])&&!d.isPropagationStopped();)for(d.currentTarget=c.elem,o=0;(i=c.handlers[o++])&&!d.isImmediatePropagationStopped();)(!d.rnamespace||i.namespace===!1||d.rnamespace.test(i.namespace))&&(d.handleObj=i,d.data=i.data,s=((n.event.special[i.origType]||{}).handle||i.handler).apply(c.elem,p),s!==void 0&&(d.result=s)===!1&&(d.preventDefault(),d.stopPropagation()));return C.postDispatch&&C.postDispatch.call(this,d),d.result}},handlers:function(e,r){var o,s,c,i,l,p=[],d=r.delegateCount,b=e.target;if(d&&b.nodeType&&!(e.type==="click"&&e.button>=1)){for(;b!==this;b=b.parentNode||this)if(b.nodeType===1&&!(e.type==="click"&&b.disabled===!0)){for(i=[],l={},o=0;o<d;o++)s=r[o],c=s.selector+" ",l[c]===void 0&&(l[c]=s.needsContext?n(c,this).index(b)>-1:n.find(c,this,null,[b]).length),l[c]&&i.push(s);i.length&&p.push({elem:b,handlers:i})}}return b=this,d<r.length&&p.push({elem:b,handlers:r.slice(d)}),p},addProp:function(e,r){Object.defineProperty(n.Event.prototype,e,{enumerable:!0,configurable:!0,get:A(r)?function(){if(this.originalEvent)return r(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[e]},set:function(o){Object.defineProperty(this,e,{enumerable:!0,configurable:!0,writable:!0,value:o})}})},fix:function(e){return e[n.expando]?e:new n.Event(e)},special:{load:{noBubble:!0},click:{setup:function(e){var r=this||e;return Yr.test(r.type)&&r.click&&oe(r,"input")&&ma(r,"click",!0),!1},trigger:function(e){var r=this||e;return Yr.test(r.type)&&r.click&&oe(r,"input")&&ma(r,"click"),!0},_default:function(e){var r=e.target;return Yr.test(r.type)&&r.click&&oe(r,"input")&&U.get(r,"click")||oe(r,"a")}},beforeunload:{postDispatch:function(e){e.result!==void 0&&e.originalEvent&&(e.originalEvent.returnValue=e.result)}}}};function ma(e,r,o){if(!o){U.get(e,r)===void 0&&n.event.add(e,r,Or);return}U.set(e,r,!1),n.event.add(e,r,{namespace:!1,handler:function(s){var c,i=U.get(this,r);if(s.isTrigger&1&&this[r]){if(i.length)(n.event.special[r]||{}).delegateType&&s.stopPropagation();else if(i=g.call(arguments),U.set(this,r,i),this[r](),c=U.get(this,r),U.set(this,r,!1),i!==c)return s.stopImmediatePropagation(),s.preventDefault(),c&&c.value}else i.length&&(U.set(this,r,{value:n.event.trigger(i[0],i.slice(1),this)}),s.stopPropagation(),s.isImmediatePropagationStopped=Or)}})}n.removeEvent=function(e,r,o){e.removeEventListener&&e.removeEventListener(r,o)},n.Event=function(e,r){if(!(this instanceof n.Event))return new n.Event(e,r);e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||e.defaultPrevented===void 0&&e.returnValue===!1?Or:Fr,this.target=e.target&&e.target.nodeType===3?e.target.parentNode:e.target,this.currentTarget=e.currentTarget,this.relatedTarget=e.relatedTarget):this.type=e,r&&n.extend(this,r),this.timeStamp=e&&e.timeStamp||Date.now(),this[n.expando]=!0},n.Event.prototype={constructor:n.Event,isDefaultPrevented:Fr,isPropagationStopped:Fr,isImmediatePropagationStopped:Fr,isSimulated:!1,preventDefault:function(){var e=this.originalEvent;this.isDefaultPrevented=Or,e&&!this.isSimulated&&e.preventDefault()},stopPropagation:function(){var e=this.originalEvent;this.isPropagationStopped=Or,e&&!this.isSimulated&&e.stopPropagation()},stopImmediatePropagation:function(){var e=this.originalEvent;this.isImmediatePropagationStopped=Or,e&&!this.isSimulated&&e.stopImmediatePropagation(),this.stopPropagation()}},n.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,char:!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:!0},n.event.addProp),n.each({focus:"focusin",blur:"focusout"},function(e,r){function o(s){if(L.documentMode){var c=U.get(this,"handle"),i=n.event.fix(s);i.type=s.type==="focusin"?"focus":"blur",i.isSimulated=!0,c(s),i.target===i.currentTarget&&c(i)}else n.event.simulate(r,s.target,n.event.fix(s))}n.event.special[e]={setup:function(){var s;if(ma(this,e,!0),L.documentMode)s=U.get(this,r),s||this.addEventListener(r,o),U.set(this,r,(s||0)+1);else return!1},trigger:function(){return ma(this,e),!0},teardown:function(){var s;if(L.documentMode)s=U.get(this,r)-1,s?U.set(this,r,s):(this.removeEventListener(r,o),U.remove(this,r));else return!1},_default:function(s){return U.get(s.target,e)},delegateType:r},n.event.special[r]={setup:function(){var s=this.ownerDocument||this.document||this,c=L.documentMode?this:s,i=U.get(c,r);i||(L.documentMode?this.addEventListener(r,o):s.addEventListener(e,o,!0)),U.set(c,r,(i||0)+1)},teardown:function(){var s=this.ownerDocument||this.document||this,c=L.documentMode?this:s,i=U.get(c,r)-1;i?U.set(c,r,i):(L.documentMode?this.removeEventListener(r,o):s.removeEventListener(e,o,!0),U.remove(c,r))}}}),n.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(e,r){n.event.special[e]={delegateType:r,bindType:r,handle:function(o){var s,c=this,i=o.relatedTarget,l=o.handleObj;return(!i||i!==c&&!n.contains(c,i))&&(o.type=l.origType,s=l.handler.apply(this,arguments),o.type=r),s}}}),n.fn.extend({on:function(e,r,o,s){return Ua(this,e,r,o,s)},one:function(e,r,o,s){return Ua(this,e,r,o,s,1)},off:function(e,r,o){var s,c;if(e&&e.preventDefault&&e.handleObj)return s=e.handleObj,n(e.delegateTarget).off(s.namespace?s.origType+"."+s.namespace:s.origType,s.selector,s.handler),this;if(typeof e=="object"){for(c in e)this.off(c,r,e[c]);return this}return(r===!1||typeof r=="function")&&(o=r,r=void 0),o===!1&&(o=Fr),this.each(function(){n.event.remove(this,e,o,r)})}});var an=/<script|<style|<link/i,on=/checked\s*(?:[^=]|=\s*.checked.)/i,sn=/^\s*<!\[CDATA\[|\]\]>\s*$/g;function Bo(e,r){return oe(e,"table")&&oe(r.nodeType!==11?r:r.firstChild,"tr")&&n(e).children("tbody")[0]||e}function nn(e){return e.type=(e.getAttribute("type")!==null)+"/"+e.type,e}function tn(e){return(e.type||"").slice(0,5)==="true/"?e.type=e.type.slice(5):e.removeAttribute("type"),e}function Go(e,r){var o,s,c,i,l,p,d;if(r.nodeType===1){if(U.hasData(e)&&(i=U.get(e),d=i.events,d)){U.remove(r,"handle events");for(c in d)for(o=0,s=d[c].length;o<s;o++)n.event.add(r,c,d[c][o])}Te.hasData(e)&&(l=Te.access(e),p=n.extend({},l),Te.set(r,p))}}function un(e,r){var o=r.nodeName.toLowerCase();o==="input"&&Yr.test(e.type)?r.checked=e.checked:(o==="input"||o==="textarea")&&(r.defaultValue=e.defaultValue)}function Ir(e,r,o,s){r=m(r);var c,i,l,p,d,b,C=0,P=e.length,v=P-1,j=r[0],W=A(j);if(W||P>1&&typeof j=="string"&&!E.checkClone&&on.test(j))return e.each(function(Y){var K=e.eq(Y);W&&(r[0]=j.call(this,Y,K.html())),Ir(K,r,o,s)});if(P&&(c=Uo(r,e[0].ownerDocument,!1,e,s),i=c.firstChild,c.childNodes.length===1&&(c=i),i||s)){for(l=n.map(De(c,"script"),nn),p=l.length;C<P;C++)d=c,C!==v&&(d=n.clone(d,!0,!0),p&&n.merge(l,De(d,"script"))),o.call(e[C],d,C);if(p)for(b=l[l.length-1].ownerDocument,n.map(l,tn),C=0;C<p;C++)d=l[C],Mo.test(d.type||"")&&!U.access(d,"globalEval")&&n.contains(b,d)&&(d.src&&(d.type||"").toLowerCase()!=="module"?n._evalUrl&&!d.noModule&&n._evalUrl(d.src,{nonce:d.nonce||d.getAttribute("nonce")},b):X(d.textContent.replace(sn,""),d,b))}return e}function Vo(e,r,o){for(var s,c=r?n.filter(r,e):e,i=0;(s=c[i])!=null;i++)!o&&s.nodeType===1&&n.cleanData(De(s)),s.parentNode&&(o&&Nr(s)&&Ma(De(s,"script")),s.parentNode.removeChild(s));return e}n.extend({htmlPrefilter:function(e){return e},clone:function(e,r,o){var s,c,i,l,p=e.cloneNode(!0),d=Nr(e);if(!E.noCloneChecked&&(e.nodeType===1||e.nodeType===11)&&!n.isXMLDoc(e))for(l=De(p),i=De(e),s=0,c=i.length;s<c;s++)un(i[s],l[s]);if(r)if(o)for(i=i||De(e),l=l||De(p),s=0,c=i.length;s<c;s++)Go(i[s],l[s]);else Go(e,p);return l=De(p,"script"),l.length>0&&Ma(l,!d&&De(e,"script")),p},cleanData:function(e){for(var r,o,s,c=n.event.special,i=0;(o=e[i])!==void 0;i++)if(Kr(o)){if(r=o[U.expando]){if(r.events)for(s in r.events)c[s]?n.event.remove(o,s):n.removeEvent(o,s,r.handle);o[U.expando]=void 0}o[Te.expando]&&(o[Te.expando]=void 0)}}}),n.fn.extend({detach:function(e){return Vo(this,e,!0)},remove:function(e){return Vo(this,e)},text:function(e){return ur(this,function(r){return r===void 0?n.text(this):this.empty().each(function(){(this.nodeType===1||this.nodeType===11||this.nodeType===9)&&(this.textContent=r)})},null,e,arguments.length)},append:function(){return Ir(this,arguments,function(e){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=Bo(this,e);r.appendChild(e)}})},prepend:function(){return Ir(this,arguments,function(e){if(this.nodeType===1||this.nodeType===11||this.nodeType===9){var r=Bo(this,e);r.insertBefore(e,r.firstChild)}})},before:function(){return Ir(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this)})},after:function(){return Ir(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)})},empty:function(){for(var e,r=0;(e=this[r])!=null;r++)e.nodeType===1&&(n.cleanData(De(e,!1)),e.textContent="");return this},clone:function(e,r){return e=e??!1,r=r??e,this.map(function(){return n.clone(this,e,r)})},html:function(e){return ur(this,function(r){var o=this[0]||{},s=0,c=this.length;if(r===void 0&&o.nodeType===1)return o.innerHTML;if(typeof r=="string"&&!an.test(r)&&!We[(Lo.exec(r)||["",""])[1].toLowerCase()]){r=n.htmlPrefilter(r);try{for(;s<c;s++)o=this[s]||{},o.nodeType===1&&(n.cleanData(De(o,!1)),o.innerHTML=r);o=0}catch{}}o&&this.empty().append(r)},null,e,arguments.length)},replaceWith:function(){var e=[];return Ir(this,arguments,function(r){var o=this.parentNode;n.inArray(this,e)<0&&(n.cleanData(De(this)),o&&o.replaceChild(r,this))},e)}}),n.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(e,r){n.fn[e]=function(o){for(var s,c=[],i=n(o),l=i.length-1,p=0;p<=l;p++)s=p===l?this:this.clone(!0),n(i[p])[r](s),f.apply(c,s.get());return this.pushStack(c)}});var qa=new RegExp("^("+Oo+")(?!px)[a-z%]+$","i"),Ba=/^--/,pa=function(e){var r=e.ownerDocument.defaultView;return(!r||!r.opener)&&(r=_),r.getComputedStyle(e)},Wo=function(e,r,o){var s,c,i={};for(c in r)i[c]=e.style[c],e.style[c]=r[c];s=o.call(e);for(c in r)e.style[c]=i[c];return s},cn=new RegExp(cr.join("|"),"i");(function(){var e,r,o,s,c,i,l,p=L.createElement("div"),d=L.createElement("div"),b=L.createElement("table");if(!d.style)return;function C(j){return Math.round(parseFloat(j))}function P(){if(d){p.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",d.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",ar.appendChild(p).appendChild(d);var j=_.getComputedStyle(d);if(e=j&&j.top!=="1%",d.offsetWidth===0){ar.removeChild(p).textContent="";return}c=C(j.marginLeft)===12,d.style.right="60%",s=C(j.right)===36,r=C(j.width)===36,d.style.position="absolute",o=C(d.offsetWidth/3)===12,ar.removeChild(p),d=null}}function v(){if(b){var j,W=L.createElement("col"),Y=L.createElement("tr"),K=L.createElement("td");if(b.style.cssText="position:absolute;left:-11111px;border-collapse:separate;border-spacing:0",Y.style.cssText="box-sizing:content-box;border:1px solid;height:1px",K.style.cssText="height:9px;width:9px;padding:0",W.span=2,ar.appendChild(b).appendChild(W).parentNode.appendChild(Y).appendChild(K).parentNode.appendChild(K.cloneNode(!0)),b.offsetWidth===0){ar.removeChild(b);return}j=_.getComputedStyle(Y),l=!!ar.msMatchesSelector||Math.round(parseFloat(_.getComputedStyle(W).width))===18,i=Math.round(parseFloat(j.height)+parseFloat(j.borderTopWidth)+parseFloat(j.borderBottomWidth))===Y.offsetHeight,ar.removeChild(b),b=null}}d.style.backgroundClip="content-box",d.cloneNode(!0).style.backgroundClip="",E.clearCloneStyle=d.style.backgroundClip==="content-box",n.extend(E,{boxSizingReliable:function(){return P(),r},pixelBoxStyles:function(){return P(),s},pixelPosition:function(){return P(),e},reliableMarginLeft:function(){return P(),c},scrollboxSize:function(){return P(),o},reliableTrDimensions:function(){return v(),i},reliableColDimensions:function(){return v(),l}})})();function Jr(e,r,o){var s,c,i,l,p=Ba.test(r),d=e.style;return o=o||pa(e),o&&(l=o.getPropertyValue(r)||o[r],p&&l&&(l=l.replace(Ge,"$1")||void 0),l===""&&!Nr(e)&&(l=n.style(e,r)),!E.pixelBoxStyles()&&qa.test(l)&&cn.test(r)&&(s=d.width,c=d.minWidth,i=d.maxWidth,d.minWidth=d.maxWidth=d.width=l,l=o.width,d.width=s,d.minWidth=c,d.maxWidth=i)),l!==void 0?l+"":l}function zo(e,r){return{get:function(){if(e()){delete this.get;return}return(this.get=r).apply(this,arguments)}}}var Ho=["Webkit","Moz","ms"],Xo=L.createElement("div").style,Ko={};function gn(e){for(var r=e[0].toUpperCase()+e.slice(1),o=Ho.length;o--;)if(e=Ho[o]+r,e in Xo)return e}function Ga(e){var r=n.cssProps[e]||Ko[e];return r||(e in Xo?e:Ko[e]=gn(e)||e)}var ln={position:"absolute",visibility:"hidden",display:"block"},$o={letterSpacing:"0",fontWeight:"400"};function Qo(e,r,o){var s=Qr.exec(r);return s?Math.max(0,s[2]-(o||0))+(s[3]||"px"):r}function Va(e,r,o,s,c,i){var l=r==="width"?1:0,p=0,d=0,b=0;if(o===(s?"border":"content"))return 0;for(;l<4;l+=2)o==="margin"&&(b+=n.css(e,o+cr[l],!0,c)),s?(o==="content"&&(d-=n.css(e,"padding"+cr[l],!0,c)),o!=="margin"&&(d-=n.css(e,"border"+cr[l]+"Width",!0,c))):(d+=n.css(e,"padding"+cr[l],!0,c),o!=="padding"?d+=n.css(e,"border"+cr[l]+"Width",!0,c):p+=n.css(e,"border"+cr[l]+"Width",!0,c));return!s&&i>=0&&(d+=Math.max(0,Math.ceil(e["offset"+r[0].toUpperCase()+r.slice(1)]-i-d-p-.5))||0),d+b}function Yo(e,r,o){var s=pa(e),c=!E.boxSizingReliable()||o,i=c&&n.css(e,"boxSizing",!1,s)==="border-box",l=i,p=Jr(e,r,s),d="offset"+r[0].toUpperCase()+r.slice(1);if(qa.test(p)){if(!o)return p;p="auto"}return(p==="auto"||!E.boxSizingReliable()&&i||!E.reliableColDimensions()&&oe(e,"col")||!E.reliableTrDimensions()&&oe(e,"tr")||!parseFloat(p)&&n.css(e,"display",!1,s)==="inline")&&e.getClientRects().length&&(i=n.css(e,"boxSizing",!1,s)==="border-box",l=d in e,l&&(p=e[d])),p=parseFloat(p)||0,p+Va(e,r,o||(i?"border":"content"),l,s,p)+"px"}n.extend({cssHooks:{opacity:{get:function(e,r){if(r){var o=Jr(e,"opacity");return o===""?"1":o}}}},cssNumber:{animationIterationCount:!0,aspectRatio:!0,borderImageSlice:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,scale:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeMiterlimit:!0,strokeOpacity:!0},cssProps:{},style:function(e,r,o,s){if(!(!e||e.nodeType===3||e.nodeType===8||!e.style)){var c,i,l,p=rr(r),d=Ba.test(r),b=e.style;if(d||(r=Ga(p)),l=n.cssHooks[r]||n.cssHooks[p],o!==void 0){if(i=typeof o,i==="string"&&(c=Qr.exec(o))&&c[1]&&(o=Fo(e,r,c),i="number"),o==null||o!==o)return;i==="number"&&!d&&(o+=c&&c[3]||(n.cssNumber[p]?"":"px")),!E.clearCloneStyle&&o===""&&r.indexOf("background")===0&&(b[r]="inherit"),(!l||!("set"in l)||(o=l.set(e,o,s))!==void 0)&&(d?b.setProperty(r,o):b[r]=o)}else return l&&"get"in l&&(c=l.get(e,!1,s))!==void 0?c:b[r]}},css:function(e,r,o,s){var c,i,l,p=rr(r),d=Ba.test(r);return d||(r=Ga(p)),l=n.cssHooks[r]||n.cssHooks[p],l&&"get"in l&&(c=l.get(e,!0,o)),c===void 0&&(c=Jr(e,r,s)),c==="normal"&&r in $o&&(c=$o[r]),o===""||o?(i=parseFloat(c),o===!0||isFinite(i)?i||0:c):c}}),n.each(["height","width"],function(e,r){n.cssHooks[r]={get:function(o,s,c){if(s)return n.css(o,"display")==="none"?Wo(o,ln,function(){return Yo(o,r,c)}):Yo(o,r,c)},set:function(o,s,c){var i,l=pa(o),p=!E.scrollboxSize()&&l.position==="absolute",d=p||c,b=d&&n.css(o,"boxSizing",!1,l)==="border-box",C=c?Va(o,r,c,b,l):0;return b&&p&&(C-=Math.ceil(o["offset"+r[0].toUpperCase()+r.slice(1)]-parseFloat(l[r])-Va(o,r,"border",!1,l)-.5)),C&&(i=Qr.exec(s))&&(i[3]||"px")!=="px"&&(o.style[r]=s,s=n.css(o,r)),Qo(o,s,C)}}}),n.cssHooks.marginLeft=zo(E.reliableMarginLeft,function(e,r){if(r)return(parseFloat(Jr(e,"marginLeft"))||e.getBoundingClientRect().left-Wo(e,{marginLeft:0},function(){return e.getBoundingClientRect().left}))+"px"}),n.each({margin:"",padding:"",border:"Width"},function(e,r){n.cssHooks[e+r]={expand:function(o){for(var s=0,c={},i=typeof o=="string"?o.split(" "):[o];s<4;s++)c[e+cr[s]+r]=i[s]||i[s-2]||i[0];return c}},e!=="margin"&&(n.cssHooks[e+r].set=Qo)}),n.fn.extend({css:function(e,r){return ur(this,function(o,s,c){var i,l,p={},d=0;if(Array.isArray(s)){for(i=pa(o),l=s.length;d<l;d++)p[s[d]]=n.css(o,s[d],!1,i);return p}return c!==void 0?n.style(o,s,c):n.css(o,s)},e,r,arguments.length>1)}});function Ne(e,r,o,s,c){return new Ne.prototype.init(e,r,o,s,c)}n.Tween=Ne,Ne.prototype={constructor:Ne,init:function(e,r,o,s,c,i){this.elem=e,this.prop=o,this.easing=c||n.easing._default,this.options=r,this.start=this.now=this.cur(),this.end=s,this.unit=i||(n.cssNumber[o]?"":"px")},cur:function(){var e=Ne.propHooks[this.prop];return e&&e.get?e.get(this):Ne.propHooks._default.get(this)},run:function(e){var r,o=Ne.propHooks[this.prop];return this.options.duration?this.pos=r=n.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):this.pos=r=e,this.now=(this.end-this.start)*r+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),o&&o.set?o.set(this):Ne.propHooks._default.set(this),this}},Ne.prototype.init.prototype=Ne.prototype,Ne.propHooks={_default:{get:function(e){var r;return e.elem.nodeType!==1||e.elem[e.prop]!=null&&e.elem.style[e.prop]==null?e.elem[e.prop]:(r=n.css(e.elem,e.prop,""),!r||r==="auto"?0:r)},set:function(e){n.fx.step[e.prop]?n.fx.step[e.prop](e):e.elem.nodeType===1&&(n.cssHooks[e.prop]||e.elem.style[Ga(e.prop)]!=null)?n.style(e.elem,e.prop,e.now+e.unit):e.elem[e.prop]=e.now}}},Ne.propHooks.scrollTop=Ne.propHooks.scrollLeft={set:function(e){e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)}},n.easing={linear:function(e){return e},swing:function(e){return .5-Math.cos(e*Math.PI)/2},_default:"swing"},n.fx=Ne.prototype.init,n.fx.step={};var Lr,ha,_n=/^(?:toggle|show|hide)$/,yn=/queueHooks$/;function Wa(){ha&&(L.hidden===!1&&_.requestAnimationFrame?_.requestAnimationFrame(Wa):_.setTimeout(Wa,n.fx.interval),n.fx.tick())}function Jo(){return _.setTimeout(function(){Lr=void 0}),Lr=Date.now()}function fa(e,r){var o,s=0,c={height:e};for(r=r?1:0;s<4;s+=2-r)o=cr[s],c["margin"+o]=c["padding"+o]=e;return r&&(c.opacity=c.width=e),c}function Zo(e,r,o){for(var s,c=($e.tweeners[r]||[]).concat($e.tweeners["*"]),i=0,l=c.length;i<l;i++)if(s=c[i].call(o,r,e))return s}function dn(e,r,o){var s,c,i,l,p,d,b,C,P="width"in r||"height"in r,v=this,j={},W=e.style,Y=e.nodeType&&da(e),K=U.get(e,"fxshow");o.queue||(l=n._queueHooks(e,"fx"),l.unqueued==null&&(l.unqueued=0,p=l.empty.fire,l.empty.fire=function(){l.unqueued||p()}),l.unqueued++,v.always(function(){v.always(function(){l.unqueued--,n.queue(e,"fx").length||l.empty.fire()})}));for(s in r)if(c=r[s],_n.test(c)){if(delete r[s],i=i||c==="toggle",c===(Y?"hide":"show"))if(c==="show"&&K&&K[s]!==void 0)Y=!0;else continue;j[s]=K&&K[s]||n.style(e,s)}if(d=!n.isEmptyObject(r),!(!d&&n.isEmptyObject(j))){P&&e.nodeType===1&&(o.overflow=[W.overflow,W.overflowX,W.overflowY],b=K&&K.display,b==null&&(b=U.get(e,"display")),C=n.css(e,"display"),C==="none"&&(b?C=b:(Ar([e],!0),b=e.style.display||b,C=n.css(e,"display"),Ar([e]))),(C==="inline"||C==="inline-block"&&b!=null)&&n.css(e,"float")==="none"&&(d||(v.done(function(){W.display=b}),b==null&&(C=W.display,b=C==="none"?"":C)),W.display="inline-block")),o.overflow&&(W.overflow="hidden",v.always(function(){W.overflow=o.overflow[0],W.overflowX=o.overflow[1],W.overflowY=o.overflow[2]})),d=!1;for(s in j)d||(K?"hidden"in K&&(Y=K.hidden):K=U.access(e,"fxshow",{display:b}),i&&(K.hidden=!Y),Y&&Ar([e],!0),v.done(function(){Y||Ar([e]),U.remove(e,"fxshow");for(s in j)n.style(e,s,j[s])})),d=Zo(Y?K[s]:0,s,v),s in K||(K[s]=d.start,Y&&(d.end=d.start,d.start=0))}}function mn(e,r){var o,s,c,i,l;for(o in e)if(s=rr(o),c=r[s],i=e[o],Array.isArray(i)&&(c=i[1],i=e[o]=i[0]),o!==s&&(e[s]=i,delete e[o]),l=n.cssHooks[s],l&&"expand"in l){i=l.expand(i),delete e[s];for(o in i)o in e||(e[o]=i[o],r[o]=c)}else r[s]=c}function $e(e,r,o){var s,c,i=0,l=$e.prefilters.length,p=n.Deferred().always(function(){delete d.elem}),d=function(){if(c)return!1;for(var P=Lr||Jo(),v=Math.max(0,b.startTime+b.duration-P),j=v/b.duration||0,W=1-j,Y=0,K=b.tweens.length;Y<K;Y++)b.tweens[Y].run(W);return p.notifyWith(e,[b,W,v]),W<1&&K?v:(K||p.notifyWith(e,[b,1,0]),p.resolveWith(e,[b]),!1)},b=p.promise({elem:e,props:n.extend({},r),opts:n.extend(!0,{specialEasing:{},easing:n.easing._default},o),originalProperties:r,originalOptions:o,startTime:Lr||Jo(),duration:o.duration,tweens:[],createTween:function(P,v){var j=n.Tween(e,b.opts,P,v,b.opts.specialEasing[P]||b.opts.easing);return b.tweens.push(j),j},stop:function(P){var v=0,j=P?b.tweens.length:0;if(c)return this;for(c=!0;v<j;v++)b.tweens[v].run(1);return P?(p.notifyWith(e,[b,1,0]),p.resolveWith(e,[b,P])):p.rejectWith(e,[b,P]),this}}),C=b.props;for(mn(C,b.opts.specialEasing);i<l;i++)if(s=$e.prefilters[i].call(b,e,C,b.opts),s)return A(s.stop)&&(n._queueHooks(b.elem,b.opts.queue).stop=s.stop.bind(s)),s;return n.map(C,Zo,b),A(b.opts.start)&&b.opts.start.call(e,b),b.progress(b.opts.progress).done(b.opts.done,b.opts.complete).fail(b.opts.fail).always(b.opts.always),n.fx.timer(n.extend(d,{elem:e,anim:b,queue:b.opts.queue})),b}n.Animation=n.extend($e,{tweeners:{"*":[function(e,r){var o=this.createTween(e,r);return Fo(o.elem,e,Qr.exec(r),o),o}]},tweener:function(e,r){A(e)?(r=e,e=["*"]):e=e.match(er);for(var o,s=0,c=e.length;s<c;s++)o=e[s],$e.tweeners[o]=$e.tweeners[o]||[],$e.tweeners[o].unshift(r)},prefilters:[dn],prefilter:function(e,r){r?$e.prefilters.unshift(e):$e.prefilters.push(e)}}),n.speed=function(e,r,o){var s=e&&typeof e=="object"?n.extend({},e):{complete:o||r||A(e)&&e,duration:e,easing:o&&r||r&&!A(r)&&r};return n.fx.off?s.duration=0:typeof s.duration!="number"&&(s.duration in n.fx.speeds?s.duration=n.fx.speeds[s.duration]:s.duration=n.fx.speeds._default),(s.queue==null||s.queue===!0)&&(s.queue="fx"),s.old=s.complete,s.complete=function(){A(s.old)&&s.old.call(this),s.queue&&n.dequeue(this,s.queue)},s},n.fn.extend({fadeTo:function(e,r,o,s){return this.filter(da).css("opacity",0).show().end().animate({opacity:r},e,o,s)},animate:function(e,r,o,s){var c=n.isEmptyObject(e),i=n.speed(r,o,s),l=function(){var p=$e(this,n.extend({},e),i);(c||U.get(this,"finish"))&&p.stop(!0)};return l.finish=l,c||i.queue===!1?this.each(l):this.queue(i.queue,l)},stop:function(e,r,o){var s=function(c){var i=c.stop;delete c.stop,i(o)};return typeof e!="string"&&(o=r,r=e,e=void 0),r&&this.queue(e||"fx",[]),this.each(function(){var c=!0,i=e!=null&&e+"queueHooks",l=n.timers,p=U.get(this);if(i)p[i]&&p[i].stop&&s(p[i]);else for(i in p)p[i]&&p[i].stop&&yn.test(i)&&s(p[i]);for(i=l.length;i--;)l[i].elem===this&&(e==null||l[i].queue===e)&&(l[i].anim.stop(o),c=!1,l.splice(i,1));(c||!o)&&n.dequeue(this,e)})},finish:function(e){return e!==!1&&(e=e||"fx"),this.each(function(){var r,o=U.get(this),s=o[e+"queue"],c=o[e+"queueHooks"],i=n.timers,l=s?s.length:0;for(o.finish=!0,n.queue(this,e,[]),c&&c.stop&&c.stop.call(this,!0),r=i.length;r--;)i[r].elem===this&&i[r].queue===e&&(i[r].anim.stop(!0),i.splice(r,1));for(r=0;r<l;r++)s[r]&&s[r].finish&&s[r].finish.call(this);delete o.finish})}}),n.each(["toggle","show","hide"],function(e,r){var o=n.fn[r];n.fn[r]=function(s,c,i){return s==null||typeof s=="boolean"?o.apply(this,arguments):this.animate(fa(r,!0),s,c,i)}}),n.each({slideDown:fa("show"),slideUp:fa("hide"),slideToggle:fa("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(e,r){n.fn[e]=function(o,s,c){return this.animate(r,o,s,c)}}),n.timers=[],n.fx.tick=function(){var e,r=0,o=n.timers;for(Lr=Date.now();r<o.length;r++)e=o[r],!e()&&o[r]===e&&o.splice(r--,1);o.length||n.fx.stop(),Lr=void 0},n.fx.timer=function(e){n.timers.push(e),n.fx.start()},n.fx.interval=13,n.fx.start=function(){ha||(ha=!0,Wa())},n.fx.stop=function(){ha=null},n.fx.speeds={slow:600,fast:200,_default:400},n.fn.delay=function(e,r){return e=n.fx&&n.fx.speeds[e]||e,r=r||"fx",this.queue(r,function(o,s){var c=_.setTimeout(o,e);s.stop=function(){_.clearTimeout(c)}})},(function(){var e=L.createElement("input"),r=L.createElement("select"),o=r.appendChild(L.createElement("option"));e.type="checkbox",E.checkOn=e.value!=="",E.optSelected=o.selected,e=L.createElement("input"),e.value="t",e.type="radio",E.radioValue=e.value==="t"})();var es,Zr=n.expr.attrHandle;n.fn.extend({attr:function(e,r){return ur(this,n.attr,e,r,arguments.length>1)},removeAttr:function(e){return this.each(function(){n.removeAttr(this,e)})}}),n.extend({attr:function(e,r,o){var s,c,i=e.nodeType;if(!(i===3||i===8||i===2)){if(typeof e.getAttribute>"u")return n.prop(e,r,o);if((i!==1||!n.isXMLDoc(e))&&(c=n.attrHooks[r.toLowerCase()]||(n.expr.match.bool.test(r)?es:void 0)),o!==void 0){if(o===null){n.removeAttr(e,r);return}return c&&"set"in c&&(s=c.set(e,o,r))!==void 0?s:(e.setAttribute(r,o+""),o)}return c&&"get"in c&&(s=c.get(e,r))!==null?s:(s=n.find.attr(e,r),s??void 0)}},attrHooks:{type:{set:function(e,r){if(!E.radioValue&&r==="radio"&&oe(e,"input")){var o=e.value;return e.setAttribute("type",r),o&&(e.value=o),r}}}},removeAttr:function(e,r){var o,s=0,c=r&&r.match(er);if(c&&e.nodeType===1)for(;o=c[s++];)e.removeAttribute(o)}}),es={set:function(e,r,o){var s=String(r);return r===!1?n.removeAttr(e,o):e.setAttribute(o,o.toLowerCase()==="hidden"&&s.toLowerCase()==="until-found"?s:o),o}},n.each(n.expr.match.bool.source.match(/\w+/g),function(e,r){var o=Zr[r]||n.find.attr;Zr[r]=function(s,c,i){var l,p,d=c.toLowerCase();return i||(p=Zr[d],Zr[d]=l,l=o(s,c,i),l=l==null||d==="hidden"&&l.toLowerCase()==="until-found"?l:d,Zr[d]=p),l}});var pn=/^(?:input|select|textarea|button)$/i,hn=/^(?:a|area)$/i;n.fn.extend({prop:function(e,r){return ur(this,n.prop,e,r,arguments.length>1)},removeProp:function(e){return this.each(function(){delete this[n.propFix[e]||e]})}}),n.extend({prop:function(e,r,o){var s,c,i=e.nodeType;if(!(i===3||i===8||i===2))return(i!==1||!n.isXMLDoc(e))&&(r=n.propFix[r]||r,c=n.propHooks[r]),o!==void 0?c&&"set"in c&&(s=c.set(e,o,r))!==void 0?s:e[r]=o:c&&"get"in c&&(s=c.get(e,r))!==null?s:e[r]},propHooks:{tabIndex:{get:function(e){var r=n.find.attr(e,"tabindex");return r?parseInt(r,10):pn.test(e.nodeName)||hn.test(e.nodeName)&&e.href?0:-1}}},propFix:{for:"htmlFor",class:"className"}}),E.optSelected||(n.propHooks.selected={get:function(e){var r=e.parentNode;return r&&r.parentNode&&r.parentNode.selectedIndex,null},set:function(e){var r=e.parentNode;r&&(r.selectedIndex,r.parentNode&&r.parentNode.selectedIndex)}}),n.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){n.propFix[this.toLowerCase()]=this});function kr(e){var r=e.match(er)||[];return r.join(" ")}function vr(e){return e.getAttribute&&e.getAttribute("class")||""}function za(e){return Array.isArray(e)?e:typeof e=="string"?e.match(er)||[]:[]}n.fn.extend({addClass:function(e){var r,o,s,c,i,l;return A(e)?this.each(function(p){n(this).addClass(e.call(this,p,vr(this)))}):(r=za(e),r.length?this.each(function(){if(s=vr(this),o=this.nodeType===1&&" "+kr(s)+" ",o){for(i=0;i<r.length;i++)c=r[i],o.indexOf(" "+c+" ")<0&&(o+=c+" ");l=kr(o),s!==l&&this.setAttribute("class",l)}}):this)},removeClass:function(e){var r,o,s,c,i,l;return A(e)?this.each(function(p){n(this).removeClass(e.call(this,p,vr(this)))}):arguments.length?(r=za(e),r.length?this.each(function(){if(s=vr(this),o=this.nodeType===1&&" "+kr(s)+" ",o){for(i=0;i<r.length;i++)for(c=r[i];o.indexOf(" "+c+" ")>-1;)o=o.replace(" "+c+" "," ");l=kr(o),s!==l&&this.setAttribute("class",l)}}):this):this.attr("class","")},toggleClass:function(e,r){var o,s,c,i,l=typeof e,p=l==="string"||Array.isArray(e);return A(e)?this.each(function(d){n(this).toggleClass(e.call(this,d,vr(this),r),r)}):typeof r=="boolean"&&p?r?this.addClass(e):this.removeClass(e):(o=za(e),this.each(function(){if(p)for(i=n(this),c=0;c<o.length;c++)s=o[c],i.hasClass(s)?i.removeClass(s):i.addClass(s);else(e===void 0||l==="boolean")&&(s=vr(this),s&&U.set(this,"__className__",s),this.setAttribute&&this.setAttribute("class",s||e===!1?"":U.get(this,"__className__")||""))}))},hasClass:function(e){var r,o,s=0;for(r=" "+e+" ";o=this[s++];)if(o.nodeType===1&&(" "+kr(vr(o))+" ").indexOf(r)>-1)return!0;return!1}});var fn=/\r/g;n.fn.extend({val:function(e){var r,o,s,c=this[0];return arguments.length?(s=A(e),this.each(function(i){var l;this.nodeType===1&&(s?l=e.call(this,i,n(this).val()):l=e,l==null?l="":typeof l=="number"?l+="":Array.isArray(l)&&(l=n.map(l,function(p){return p==null?"":p+""})),r=n.valHooks[this.type]||n.valHooks[this.nodeName.toLowerCase()],(!r||!("set"in r)||r.set(this,l,"value")===void 0)&&(this.value=l))})):c?(r=n.valHooks[c.type]||n.valHooks[c.nodeName.toLowerCase()],r&&"get"in r&&(o=r.get(c,"value"))!==void 0?o:(o=c.value,typeof o=="string"?o.replace(fn,""):o??"")):void 0}}),n.extend({valHooks:{option:{get:function(e){var r=n.find.attr(e,"value");return r??kr(n.text(e))}},select:{get:function(e){var r,o,s,c=e.options,i=e.selectedIndex,l=e.type==="select-one",p=l?null:[],d=l?i+1:c.length;for(i<0?s=d:s=l?i:0;s<d;s++)if(o=c[s],(o.selected||s===i)&&!o.disabled&&(!o.parentNode.disabled||!oe(o.parentNode,"optgroup"))){if(r=n(o).val(),l)return r;p.push(r)}return p},set:function(e,r){for(var o,s,c=e.options,i=n.makeArray(r),l=c.length;l--;)s=c[l],(s.selected=n.inArray(n.valHooks.option.get(s),i)>-1)&&(o=!0);return o||(e.selectedIndex=-1),i}}}}),n.each(["radio","checkbox"],function(){n.valHooks[this]={set:function(e,r){if(Array.isArray(r))return e.checked=n.inArray(n(e).val(),r)>-1}},E.checkOn||(n.valHooks[this].get=function(e){return e.getAttribute("value")===null?"on":e.value})});var ea=_.location,rs={guid:Date.now()},Ha=/\?/;n.parseXML=function(e){var r,o;if(!e||typeof e!="string")return null;try{r=new _.DOMParser().parseFromString(e,"text/xml")}catch{}return o=r&&r.getElementsByTagName("parsererror")[0],(!r||o)&&n.error("Invalid XML: "+(o?n.map(o.childNodes,function(s){return s.textContent}).join(`
`):e)),r};var as=/^(?:focusinfocus|focusoutblur)$/,os=function(e){e.stopPropagation()};n.extend(n.event,{trigger:function(e,r,o,s){var c,i,l,p,d,b,C,P,v=[o||L],j=T.call(e,"type")?e.type:e,W=T.call(e,"namespace")?e.namespace.split("."):[];if(i=P=l=o=o||L,!(o.nodeType===3||o.nodeType===8)&&!as.test(j+n.event.triggered)&&(j.indexOf(".")>-1&&(W=j.split("."),j=W.shift(),W.sort()),d=j.indexOf(":")<0&&"on"+j,e=e[n.expando]?e:new n.Event(j,typeof e=="object"&&e),e.isTrigger=s?2:3,e.namespace=W.join("."),e.rnamespace=e.namespace?new RegExp("(^|\\.)"+W.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,e.result=void 0,e.target||(e.target=o),r=r==null?[e]:n.makeArray(r,[e]),C=n.event.special[j]||{},!(!s&&C.trigger&&C.trigger.apply(o,r)===!1))){if(!s&&!C.noBubble&&!re(o)){for(p=C.delegateType||j,as.test(p+j)||(i=i.parentNode);i;i=i.parentNode)v.push(i),l=i;l===(o.ownerDocument||L)&&v.push(l.defaultView||l.parentWindow||_)}for(c=0;(i=v[c++])&&!e.isPropagationStopped();)P=i,e.type=c>1?p:C.bindType||j,b=(U.get(i,"events")||Object.create(null))[e.type]&&U.get(i,"handle"),b&&b.apply(i,r),b=d&&i[d],b&&b.apply&&Kr(i)&&(e.result=b.apply(i,r),e.result===!1&&e.preventDefault());return e.type=j,!s&&!e.isDefaultPrevented()&&(!C._default||C._default.apply(v.pop(),r)===!1)&&Kr(o)&&d&&A(o[j])&&!re(o)&&(l=o[d],l&&(o[d]=null),n.event.triggered=j,e.isPropagationStopped()&&P.addEventListener(j,os),o[j](),e.isPropagationStopped()&&P.removeEventListener(j,os),n.event.triggered=void 0,l&&(o[d]=l)),e.result}},simulate:function(e,r,o){var s=n.extend(new n.Event,o,{type:e,isSimulated:!0});n.event.trigger(s,null,r)}}),n.fn.extend({trigger:function(e,r){return this.each(function(){n.event.trigger(e,r,this)})},triggerHandler:function(e,r){var o=this[0];if(o)return n.event.trigger(e,r,o,!0)}});var bn=/\[\]$/,ss=/\r?\n/g,xn=/^(?:submit|button|image|reset|file)$/i,kn=/^(?:input|select|textarea|keygen)/i;function Xa(e,r,o,s){var c;if(Array.isArray(r))n.each(r,function(i,l){o||bn.test(e)?s(e,l):Xa(e+"["+(typeof l=="object"&&l!=null?i:"")+"]",l,o,s)});else if(!o&&be(r)==="object")for(c in r)Xa(e+"["+c+"]",r[c],o,s);else s(e,r)}n.param=function(e,r){var o,s=[],c=function(i,l){var p=A(l)?l():l;s[s.length]=encodeURIComponent(i)+"="+encodeURIComponent(p??"")};if(e==null)return"";if(Array.isArray(e)||e.jquery&&!n.isPlainObject(e))n.each(e,function(){c(this.name,this.value)});else for(o in e)Xa(o,e[o],r,c);return s.join("&")},n.fn.extend({serialize:function(){return n.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var e=n.prop(this,"elements");return e?n.makeArray(e):this}).filter(function(){var e=this.type;return this.name&&!n(this).is(":disabled")&&kn.test(this.nodeName)&&!xn.test(e)&&(this.checked||!Yr.test(e))}).map(function(e,r){var o=n(this).val();return o==null?null:Array.isArray(o)?n.map(o,function(s){return{name:r.name,value:s.replace(ss,`\r
`)}}):{name:r.name,value:o.replace(ss,`\r
`)}}).get()}});var vn=/%20/g,wn=/#.*$/,Cn=/([?&])_=[^&]*/,Rn=/^(.*?):[ \t]*([^\r\n]*)$/mg,Pn=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,Sn=/^(?:GET|HEAD)$/,En=/^\/\//,ns={},Ka={},ts="*/".concat("*"),$a=L.createElement("a");$a.href=ea.href;function us(e){return function(r,o){typeof r!="string"&&(o=r,r="*");var s,c=0,i=r.toLowerCase().match(er)||[];if(A(o))for(;s=i[c++];)s[0]==="+"?(s=s.slice(1)||"*",(e[s]=e[s]||[]).unshift(o)):(e[s]=e[s]||[]).push(o)}}function cs(e,r,o,s){var c={},i=e===Ka;function l(p){var d;return c[p]=!0,n.each(e[p]||[],function(b,C){var P=C(r,o,s);if(typeof P=="string"&&!i&&!c[P])return r.dataTypes.unshift(P),l(P),!1;if(i)return!(d=P)}),d}return l(r.dataTypes[0])||!c["*"]&&l("*")}function Qa(e,r){var o,s,c=n.ajaxSettings.flatOptions||{};for(o in r)r[o]!==void 0&&((c[o]?e:s||(s={}))[o]=r[o]);return s&&n.extend(!0,e,s),e}function jn(e,r,o){for(var s,c,i,l,p=e.contents,d=e.dataTypes;d[0]==="*";)d.shift(),s===void 0&&(s=e.mimeType||r.getResponseHeader("Content-Type"));if(s){for(c in p)if(p[c]&&p[c].test(s)){d.unshift(c);break}}if(d[0]in o)i=d[0];else{for(c in o){if(!d[0]||e.converters[c+" "+d[0]]){i=c;break}l||(l=c)}i=i||l}if(i)return i!==d[0]&&d.unshift(i),o[i]}function Tn(e,r,o,s){var c,i,l,p,d,b={},C=e.dataTypes.slice();if(C[1])for(l in e.converters)b[l.toLowerCase()]=e.converters[l];for(i=C.shift();i;)if(e.responseFields[i]&&(o[e.responseFields[i]]=r),!d&&s&&e.dataFilter&&(r=e.dataFilter(r,e.dataType)),d=i,i=C.shift(),i){if(i==="*")i=d;else if(d!=="*"&&d!==i){if(l=b[d+" "+i]||b["* "+i],!l){for(c in b)if(p=c.split(" "),p[1]===i&&(l=b[d+" "+p[0]]||b["* "+p[0]],l)){l===!0?l=b[c]:b[c]!==!0&&(i=p[0],C.unshift(p[1]));break}}if(l!==!0)if(l&&e.throws)r=l(r);else try{r=l(r)}catch(P){return{state:"parsererror",error:l?P:"No conversion from "+d+" to "+i}}}}return{state:"success",data:r}}n.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:ea.href,type:"GET",isLocal:Pn.test(ea.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":ts,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":n.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(e,r){return r?Qa(Qa(e,n.ajaxSettings),r):Qa(n.ajaxSettings,e)},ajaxPrefilter:us(ns),ajaxTransport:us(Ka),ajax:function(e,r){typeof e=="object"&&(r=e,e=void 0),r=r||{};var o,s,c,i,l,p,d,b,C,P,v=n.ajaxSetup({},r),j=v.context||v,W=v.context&&(j.nodeType||j.jquery)?n(j):n.event,Y=n.Deferred(),K=n.Callbacks("once memory"),ve=v.statusCode||{},he={},or={},ba="canceled",$={readyState:0,getResponseHeader:function(Q){var ye;if(d){if(!i)for(i={};ye=Rn.exec(c);)i[ye[1].toLowerCase()+" "]=(i[ye[1].toLowerCase()+" "]||[]).concat(ye[2]);ye=i[Q.toLowerCase()+" "]}return ye==null?null:ye.join(", ")},getAllResponseHeaders:function(){return d?c:null},setRequestHeader:function(Q,ye){return d==null&&(Q=or[Q.toLowerCase()]=or[Q.toLowerCase()]||Q,he[Q]=ye),this},overrideMimeType:function(Q){return d==null&&(v.mimeType=Q),this},statusCode:function(Q){var ye;if(Q)if(d)$.always(Q[$.status]);else for(ye in Q)ve[ye]=[ve[ye],Q[ye]];return this},abort:function(Q){var ye=Q||ba;return o&&o.abort(ye),wr(0,ye),this}};if(Y.promise($),v.url=((e||v.url||ea.href)+"").replace(En,ea.protocol+"//"),v.type=r.method||r.type||v.method||v.type,v.dataTypes=(v.dataType||"*").toLowerCase().match(er)||[""],v.crossDomain==null){p=L.createElement("a");try{p.href=v.url,p.href=p.href,v.crossDomain=$a.protocol+"//"+$a.host!=p.protocol+"//"+p.host}catch{v.crossDomain=!0}}if(v.data&&v.processData&&typeof v.data!="string"&&(v.data=n.param(v.data,v.traditional)),cs(ns,v,r,$),d)return $;b=n.event&&v.global,b&&n.active++===0&&n.event.trigger("ajaxStart"),v.type=v.type.toUpperCase(),v.hasContent=!Sn.test(v.type),s=v.url.replace(wn,""),v.hasContent?v.data&&v.processData&&(v.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&(v.data=v.data.replace(vn,"+")):(P=v.url.slice(s.length),v.data&&(v.processData||typeof v.data=="string")&&(s+=(Ha.test(s)?"&":"?")+v.data,delete v.data),v.cache===!1&&(s=s.replace(Cn,"$1"),P=(Ha.test(s)?"&":"?")+"_="+rs.guid+++P),v.url=s+P),v.ifModified&&(n.lastModified[s]&&$.setRequestHeader("If-Modified-Since",n.lastModified[s]),n.etag[s]&&$.setRequestHeader("If-None-Match",n.etag[s])),(v.data&&v.hasContent&&v.contentType!==!1||r.contentType)&&$.setRequestHeader("Content-Type",v.contentType),$.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+(v.dataTypes[0]!=="*"?", "+ts+"; q=0.01":""):v.accepts["*"]);for(C in v.headers)$.setRequestHeader(C,v.headers[C]);if(v.beforeSend&&(v.beforeSend.call(j,$,v)===!1||d))return $.abort();if(ba="abort",K.add(v.complete),$.done(v.success),$.fail(v.error),o=cs(Ka,v,r,$),!o)wr(-1,"No Transport");else{if($.readyState=1,b&&W.trigger("ajaxSend",[$,v]),d)return $;v.async&&v.timeout>0&&(l=_.setTimeout(function(){$.abort("timeout")},v.timeout));try{d=!1,o.send(he,wr)}catch(Q){if(d)throw Q;wr(-1,Q)}}function wr(Q,ye,aa,oa){var sr,sa,Cr,Qe,pr,Fe;typeof Q=="object"&&(ye=Q.statusText,aa=Q.responses,oa=Q.headers,Q=Q.status),Fe=ye,!d&&(d=!0,l&&_.clearTimeout(l),o=void 0,c=oa||"",$.readyState=Q>0?4:0,sr=Q>=200&&Q<300||Q===304,aa&&(Qe=jn(v,$,aa)),!sr&&n.inArray("script",v.dataTypes)>-1&&n.inArray("json",v.dataTypes)<0&&(v.converters["text script"]=function(){}),Qe=Tn(v,Qe,$,sr),sr?(v.ifModified&&(pr=$.getResponseHeader("Last-Modified"),pr&&(n.lastModified[s]=pr),pr=$.getResponseHeader("etag"),pr&&(n.etag[s]=pr)),Q===204||v.type==="HEAD"?Fe="nocontent":Q===304?Fe="notmodified":(Fe=Qe.state,sa=Qe.data,Cr=Qe.error,sr=!Cr)):(Cr=Fe,(Q||!Fe)&&(Fe="error",Q<0&&(Q=0))),$.status=Q,$.statusText=(ye||Fe)+"",sr?Y.resolveWith(j,[sa,Fe,$]):Y.rejectWith(j,[$,Fe,Cr]),$.statusCode(ve),ve=void 0,b&&W.trigger(sr?"ajaxSuccess":"ajaxError",[$,v,sr?sa:Cr]),K.fireWith(j,[$,Fe]),b&&(W.trigger("ajaxComplete",[$,v]),--n.active||n.event.trigger("ajaxStop")))}return $},getJSON:function(e,r,o){return n.get(e,r,o,"json")},getScript:function(e,r){return n.get(e,void 0,r,"script")}}),n.each(["get","post"],function(e,r){n[r]=function(o,s,c,i){return A(s)&&(i=i||c,c=s,s=void 0),n.ajax(n.extend({url:o,type:r,dataType:i,data:s,success:c},n.isPlainObject(o)&&o))}}),n.ajaxPrefilter(function(e){var r;for(r in e.headers)r.toLowerCase()==="content-type"&&(e.contentType=e.headers[r]||"")}),n._evalUrl=function(e,r,o){return n.ajax({url:e,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(s){n.globalEval(s,r,o)}})},n.fn.extend({wrapAll:function(e){var r;return this[0]&&(A(e)&&(e=e.call(this[0])),r=n(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&r.insertBefore(this[0]),r.map(function(){for(var o=this;o.firstElementChild;)o=o.firstElementChild;return o}).append(this)),this},wrapInner:function(e){return A(e)?this.each(function(r){n(this).wrapInner(e.call(this,r))}):this.each(function(){var r=n(this),o=r.contents();o.length?o.wrapAll(e):r.append(e)})},wrap:function(e){var r=A(e);return this.each(function(o){n(this).wrapAll(r?e.call(this,o):e)})},unwrap:function(e){return this.parent(e).not("body").each(function(){n(this).replaceWith(this.childNodes)}),this}}),n.expr.pseudos.hidden=function(e){return!n.expr.pseudos.visible(e)},n.expr.pseudos.visible=function(e){return!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)},n.ajaxSettings.xhr=function(){try{return new _.XMLHttpRequest}catch{}};var Dn={0:200,1223:204},ra=n.ajaxSettings.xhr();E.cors=!!ra&&"withCredentials"in ra,E.ajax=ra=!!ra,n.ajaxTransport(function(e){var r,o;if(E.cors||ra&&!e.crossDomain)return{send:function(s,c){var i,l=e.xhr();if(l.open(e.type,e.url,e.async,e.username,e.password),e.xhrFields)for(i in e.xhrFields)l[i]=e.xhrFields[i];e.mimeType&&l.overrideMimeType&&l.overrideMimeType(e.mimeType),!e.crossDomain&&!s["X-Requested-With"]&&(s["X-Requested-With"]="XMLHttpRequest");for(i in s)l.setRequestHeader(i,s[i]);r=function(p){return function(){r&&(r=o=l.onload=l.onerror=l.onabort=l.ontimeout=l.onreadystatechange=null,p==="abort"?l.abort():p==="error"?typeof l.status!="number"?c(0,"error"):c({status:l.status,statusText:l.statusText}):c({status:Dn[l.status]||l.status,statusText:l.statusText,responses:(l.responseType||"text")!=="text"||typeof l.responseText!="string"?{binary:l.response}:{text:l.responseText},headers:l.getAllResponseHeaders()}))}},l.onload=r(),o=l.onerror=l.ontimeout=r("error"),l.onabort!==void 0?l.onabort=o:l.onreadystatechange=function(){l.readyState===4&&_.setTimeout(function(){r&&o()})},r=r("abort");try{l.send(e.hasContent&&e.data||null)}catch(p){if(r)throw p}},abort:function(){r&&r()}}}),n.ajaxPrefilter(function(e){e.crossDomain&&(e.contents.script=!1)}),n.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(e){return n.globalEval(e),e}}}),n.ajaxPrefilter("script",function(e){e.cache===void 0&&(e.cache=!1),e.crossDomain&&(e.type="GET")}),n.ajaxTransport("script",function(e){if(e.crossDomain||e.scriptAttrs){var r,o;return{send:function(s,c){r=n("<script>").attr(e.scriptAttrs||{}).prop({charset:e.scriptCharset,src:e.url}).on("load error",o=function(i){r.remove(),o=null,i&&c(i.type==="error"?404:200,i.type)}),L.head.appendChild(r[0])},abort:function(){o&&o()}}}});var is=[],Ya=/(=)\?(?=&|$)|\?\?/;n.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var e=is.pop()||n.expando+"_"+rs.guid++;return this[e]=!0,e}}),n.ajaxPrefilter("json jsonp",function(e,r,o){var s,c,i,l=e.jsonp!==!1&&(Ya.test(e.url)?"url":typeof e.data=="string"&&(e.contentType||"").indexOf("application/x-www-form-urlencoded")===0&&Ya.test(e.data)&&"data");if(l||e.dataTypes[0]==="jsonp")return s=e.jsonpCallback=A(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,l?e[l]=e[l].replace(Ya,"$1"+s):e.jsonp!==!1&&(e.url+=(Ha.test(e.url)?"&":"?")+e.jsonp+"="+s),e.converters["script json"]=function(){return i||n.error(s+" was not called"),i[0]},e.dataTypes[0]="json",c=_[s],_[s]=function(){i=arguments},o.always(function(){c===void 0?n(_).removeProp(s):_[s]=c,e[s]&&(e.jsonpCallback=r.jsonpCallback,is.push(s)),i&&A(c)&&c(i[0]),i=c=void 0}),"script"}),E.createHTMLDocument=(function(){var e=L.implementation.createHTMLDocument("").body;return e.innerHTML="<form></form><form></form>",e.childNodes.length===2})(),n.parseHTML=function(e,r,o){if(typeof e!="string")return[];typeof r=="boolean"&&(o=r,r=!1);var s,c,i;return r||(E.createHTMLDocument?(r=L.implementation.createHTMLDocument(""),s=r.createElement("base"),s.href=L.location.href,r.head.appendChild(s)):r=L),c=je.exec(e),i=!o&&[],c?[r.createElement(c[1])]:(c=Uo([e],r,i),i&&i.length&&n(i).remove(),n.merge([],c.childNodes))},n.fn.load=function(e,r,o){var s,c,i,l=this,p=e.indexOf(" ");return p>-1&&(s=kr(e.slice(p)),e=e.slice(0,p)),A(r)?(o=r,r=void 0):r&&typeof r=="object"&&(c="POST"),l.length>0&&n.ajax({url:e,type:c||"GET",dataType:"html",data:r}).done(function(d){i=arguments,l.html(s?n("<div>").append(n.parseHTML(d)).find(s):d)}).always(o&&function(d,b){l.each(function(){o.apply(this,i||[d.responseText,b,d])})}),this},n.expr.pseudos.animated=function(e){return n.grep(n.timers,function(r){return e===r.elem}).length},n.offset={setOffset:function(e,r,o){var s,c,i,l,p,d,b,C=n.css(e,"position"),P=n(e),v={};C==="static"&&(e.style.position="relative"),p=P.offset(),i=n.css(e,"top"),d=n.css(e,"left"),b=(C==="absolute"||C==="fixed")&&(i+d).indexOf("auto")>-1,b?(s=P.position(),l=s.top,c=s.left):(l=parseFloat(i)||0,c=parseFloat(d)||0),A(r)&&(r=r.call(e,o,n.extend({},p))),r.top!=null&&(v.top=r.top-p.top+l),r.left!=null&&(v.left=r.left-p.left+c),"using"in r?r.using.call(e,v):P.css(v)}},n.fn.extend({offset:function(e){if(arguments.length)return e===void 0?this:this.each(function(c){n.offset.setOffset(this,e,c)});var r,o,s=this[0];if(s)return s.getClientRects().length?(r=s.getBoundingClientRect(),o=s.ownerDocument.defaultView,{top:r.top+o.pageYOffset,left:r.left+o.pageXOffset}):{top:0,left:0}},position:function(){if(this[0]){var e,r,o,s=this[0],c={top:0,left:0};if(n.css(s,"position")==="fixed")r=s.getBoundingClientRect();else{for(r=this.offset(),o=s.ownerDocument,e=s.offsetParent||o.documentElement;e&&(e===o.body||e===o.documentElement)&&n.css(e,"position")==="static";)e=e.parentNode;e&&e!==s&&e.nodeType===1&&(c=n(e).offset(),c.top+=n.css(e,"borderTopWidth",!0),c.left+=n.css(e,"borderLeftWidth",!0))}return{top:r.top-c.top-n.css(s,"marginTop",!0),left:r.left-c.left-n.css(s,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){for(var e=this.offsetParent;e&&n.css(e,"position")==="static";)e=e.offsetParent;return e||ar})}}),n.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(e,r){var o=r==="pageYOffset";n.fn[e]=function(s){return ur(this,function(c,i,l){var p;if(re(c)?p=c:c.nodeType===9&&(p=c.defaultView),l===void 0)return p?p[r]:c[i];p?p.scrollTo(o?p.pageXOffset:l,o?l:p.pageYOffset):c[i]=l},e,s,arguments.length)}}),n.each(["top","left"],function(e,r){n.cssHooks[r]=zo(E.pixelPosition,function(o,s){if(s)return s=Jr(o,r),qa.test(s)?n(o).position()[r]+"px":s})}),n.each({Height:"height",Width:"width"},function(e,r){n.each({padding:"inner"+e,content:r,"":"outer"+e},function(o,s){n.fn[s]=function(c,i){var l=arguments.length&&(o||typeof c!="boolean"),p=o||(c===!0||i===!0?"margin":"border");return ur(this,function(d,b,C){var P;return re(d)?s.indexOf("outer")===0?d["inner"+e]:d.document.documentElement["client"+e]:d.nodeType===9?(P=d.documentElement,Math.max(d.body["scroll"+e],P["scroll"+e],d.body["offset"+e],P["offset"+e],P["client"+e])):C===void 0?n.css(d,b,p):n.style(d,b,C,p)},r,l?c:void 0,l)}})}),n.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(e,r){n.fn[r]=function(o){return this.on(r,o)}}),n.fn.extend({bind:function(e,r,o){return this.on(e,null,r,o)},unbind:function(e,r){return this.off(e,null,r)},delegate:function(e,r,o,s){return this.on(r,e,o,s)},undelegate:function(e,r,o){return arguments.length===1?this.off(e,"**"):this.off(r,e||"**",o)},hover:function(e,r){return this.on("mouseenter",e).on("mouseleave",r||e)}}),n.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(e,r){n.fn[r]=function(o,s){return arguments.length>0?this.on(r,null,o,s):this.trigger(r)}});var Nn=/^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;n.proxy=function(e,r){var o,s,c;if(typeof r=="string"&&(o=e[r],r=e,e=o),!!A(e))return s=g.call(arguments,2),c=function(){return e.apply(r||this,s.concat(g.call(arguments)))},c.guid=e.guid=e.guid||n.guid++,c},n.holdReady=function(e){e?n.readyWait++:n.ready(!0)},n.isArray=Array.isArray,n.parseJSON=JSON.parse,n.nodeName=oe,n.isFunction=A,n.isWindow=re,n.camelCase=rr,n.type=be,n.now=Date.now,n.isNumeric=function(e){var r=n.type(e);return(r==="number"||r==="string")&&!isNaN(e-parseFloat(e))},n.trim=function(e){return e==null?"":(e+"").replace(Nn,"$1")},n.expr[":"]=n.expr.filters=n.expr.pseudos,n.unique=n.uniqueSort,n.fn.extend({push:f,sort:t.sort,splice:t.splice}),typeof define=="function"&&define.amd&&define("jquery",[],function(){return n});var An=_.jQuery,On=_.$;return n.noConflict=function(e){return _.$===n&&(_.$=On),e&&_.jQuery===n&&(_.jQuery=An),n},typeof a>"u"&&(_.jQuery=_.$=n),n})});var ws=le((Au,Ot)=>{Ot.exports=`<?xml version="1.0" encoding="UTF-8"?>\r
<!DOCTYPE nproj>\r
<nproj version="2.31" category="simple">\r
    <preset>\r
        <pattern>PDS3</pattern>\r
        <sound set="true" filter="*.mp3"/>\r
        <video set="true" filter="*.wmv,*.avi"/>\r
        <image set="true" filter="*.jpg,*.png"/>\r
        <res_count>4</res_count>\r
        <default_res_lang>Korean</default_res_lang>\r
        <export_script>pds</export_script>\r
        <ncp>true</ncp>\r
        <relation_link>true</relation_link>\r
        <dummy>true</dummy>\r
        <manual_action>true</manual_action>\r
        <symbol_setting align="4" bgcolor="#00ff00" bgalpha="70" outline_alpha="70" textcolor="#000000" textsize="9" texton="1"/>\r
        <margin left="11.642" top="11.642" right="11.642" bottom="11.642"/>\r
    </preset>\r
    <book>\r
        <title></title>\r
        <author></author>\r
        <section>3</section>\r
        <owner>1013</owner>\r
        <code>1</code>\r
        <revision>85</revision>\r
        <scale>0.001</scale>\r
        <start_page side="">1</start_page>\r
        <dot_is_line_segment>false</dot_is_line_segment>\r
        <line_segment_length>1</line_segment_length>\r
        <target_dpi>600</target_dpi>\r
        <dotsize>1</dotsize>\r
        <segment_info sub_code="" total_size="14" size="14" current_sequence="0" ncode_start_page="1" ncode_end_page="14"/>\r
        <extra_info>pdf_page_count=11</extra_info>\r
        <kind>0</kind>\r
    </book>\r
    <ticket>\r
        <path></path>\r
    </ticket>\r
    <pdf>\r
        <path>note_1.pdf</path>\r
    </pdf>\r
    <config>\r
        <resource_mapping_mode>NORMAL</resource_mapping_mode>\r
    </config>\r
    <pages count="14">\r
        <!--crop_margin="left, right, top, bottom"-->\r
        <page_item number="0" rotate_angle="0" x1="0" y1="0" x2="794.504" y2="581.906" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="1" rotate_angle="0" x1="0" y1="0" x2="581.906" y2="136.866" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="2" rotate_angle="0" x1="0" y1="0" x2="547.89" y2="689.622" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="3" rotate_angle="0" x1="0" y1="0" x2="795.921" y2="569.15" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="4" rotate_angle="0" x1="0" y1="0" x2="419.52" y2="595.2" crop_margin="33.0009,33.0009,33.0009,33.0009" bg_disabled="false" page_type="0"/>\r
        <page_item number="5" rotate_angle="0" x1="0" y1="0" x2="198.85" y2="482.031" crop_margin="35.5039,35.504,35.503,35.5039" bg_disabled="false" page_type="0"/>\r
        <page_item number="6" rotate_angle="0" x1="0" y1="0" x2="340.157" y2="31.1811" crop_margin="33.0009,33.0009,33.0009,33.0009" bg_disabled="false" page_type="0"/>\r
        <page_item number="7" rotate_angle="0" x1="0" y1="0" x2="340.157" y2="31.1811" crop_margin="33.0009,33.0009,33.0009,33.0009" bg_disabled="false" page_type="0"/>\r
        <page_item number="8" rotate_angle="0" x1="0" y1="0" x2="340.157" y2="31.1811" crop_margin="33.0009,33.0009,33.0009,33.0009" bg_disabled="false" page_type="0"/>\r
        <page_item number="9" rotate_angle="0" x1="0" y1="0" x2="790.92" y2="98.88" crop_margin="33.0009,33.0009,33.0009,33.0009" bg_disabled="false" page_type="0"/>\r
        <page_item number="10" rotate_angle="0" x1="0" y1="0" x2="198.85" y2="482.314" crop_margin="35.5039,35.504,35.504,35.5039" bg_disabled="false" page_type="0"/>\r
        <page_item number="11" rotate_angle="0" x1="0" y1="0" x2="439.762" y2="340.549" crop_margin="35.5039,35.504,35.504,35.5039" bg_disabled="false" page_type="0"/>\r
        <page_item number="12" rotate_angle="0" x1="0" y1="0" x2="578.409" y2="445.181" crop_margin="35.5039,35.503,35.504,35.5039" bg_disabled="false" page_type="0"/>\r
        <page_item number="13" rotate_angle="0" x1="0" y1="0" x2="578.409" y2="445.181" crop_margin="35.504,35.503,35.504,35.5039" bg_disabled="false" page_type="0"/>\r
    </pages>\r
    <action_table>\r
        <action>ChangeLanguage_Chinese</action>\r
        <action>ChangeLanguage_English</action>\r
        <action>ChangeLanguage_Japanese</action>\r
        <action>Toggle_Language</action>\r
        <action>Custom</action>\r
        <action>DebugEnd</action>\r
        <action>DebugStart</action>\r
        <action>Play</action>\r
        <action>RecordEnd</action>\r
        <action>RecordPlay</action>\r
        <action>RecordStart</action>\r
        <action>StartRecord &gt;&gt;TmpFile</action>\r
        <action>PlayEx</action>\r
        <action>Stop</action>\r
        <action>VolumeDown</action>\r
        <action>VolumeUp</action>\r
        <action>ContinuePlay</action>\r
        <action>Icon</action>\r
        <action>Action1</action>\r
        <action>Action2</action>\r
        <action>Action3</action>\r
        <action>Action4</action>\r
        <action>Action5</action>\r
        <action>Action6</action>\r
        <action>Action7</action>\r
        <action>Action8</action>\r
        <action>Action9</action>\r
        <action>Action10</action>\r
        <action>Answer1</action>\r
        <action>Answer2</action>\r
        <action>Question</action>\r
        <action>Q&amp;A</action>\r
        <action>UserAnswer</action>\r
        <action>CustomDraw</action>\r
        <action>NcodeBarcode</action>\r
        <action>NcodeLabel</action>\r
        <action>color</action>\r
        <action>thickness</action>\r
    </action_table>\r
    <symbols>\r
        <symbol page="0" page_name="001" type="Rectangle" x="635.115" y="100.026" width="24.6974" height="23.762" lock="1" xylock="0">\r
            <name></name>\r
            <id>{db3096bf-9ac1-4e23-89b9-d49c524146be}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="447.48" y="98.8845" width="23.816" height="23.9388" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8fc35fde-8969-4f91-b6f9-8c452218d699}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="134.128" y="98.9422" width="24.1052" height="24.2027" lock="1" xylock="0">\r
            <name></name>\r
            <id>{591082ec-fa85-4739-9338-8e13e09335f4}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="666.921" y="99.7877" width="24.2817" height="24.3212" lock="1" xylock="0">\r
            <name></name>\r
            <id>{70abfbb8-a58a-48cb-b7de-cc6f9b82df5f}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="102.726" y="98.8755" width="25.0806" height="24.7517" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3b75ad2e-9a51-4add-a3a2-4d51f118c7dd}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="415.442" y="100.231" width="24.8289" height="23.5563" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bf71813a-5108-4e41-a1a0-428a3bba4e85}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="165.532" y="100.389" width="24.3944" height="23.3989" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5e6eb36a-83cb-4a37-8954-6a5b7c7eb4dd}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="572.769" y="98.9647" width="24.3944" height="24.7426" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7f5d152f-b5bc-4134-838f-863f1e63ab16}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="510.045" y="99.7687" width="24.5071" height="23.5369" lock="1" xylock="0">\r
            <name></name>\r
            <id>{89d15dbe-9ec5-4aac-970e-14a783917733}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="290.912" y="99.9257" width="24.0534" height="23.3795" lock="1" xylock="0">\r
            <name></name>\r
            <id>{033966db-9140-4ea1-aa2d-949a447eb721}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="258.935" y="99.5047" width="24.6835" height="24.2027" lock="1" xylock="0">\r
            <name></name>\r
            <id>{df326055-92a9-40e1-95ff-3d3a2354e2fb}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="227.509" y="99.4857" width="24.8769" height="24.1833" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a0f6eef5-e3cc-43e0-8844-42dcb1b5199a}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="385.145" y="99.5047" width="23.4581" height="24.2027" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c2dda4b0-c2a3-475a-b86a-9ad70d5bbf77}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="541.248" y="99.4435" width="24.0064" height="23.7814" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6d7a923f-4968-4845-82f0-0c8afa81fafb}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="196.91" y="99.9257" width="24.3623" height="23.3795" lock="1" xylock="0">\r
            <name></name>\r
            <id>{05cc02b6-91b9-4f05-8852-513672b8539f}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="322.018" y="99.5047" width="24.7764" height="23.8008" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d927f43a-67b1-410e-b959-9a932902204c}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="478.681" y="99.5237" width="24.363" height="24.1833" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f4cc219b-4093-45a1-a0eb-230062c7f357}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="352.914" y="99.4435" width="24.7444" height="23.7814" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c395a823-b896-489c-bbaa-0ecdfd6f33b8}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="603.719" y="99.1927" width="24.7108" height="24.1127" lock="1" xylock="0">\r
            <name></name>\r
            <id>{84a1b32d-e262-42ab-b4f8-802999cd59fd}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="278.432" y="71.408" width="24.7444" height="23.7814" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9ac34ecc-cc9d-4ecb-8d48-ab9795cbf00f}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="136.428" y="71.408" width="23.6532" height="23.703" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b607d0ed-4699-4186-bd31-0c12ffd60ec1}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="107.715" y="71.7192" width="24.3944" height="23.3989" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2de78e4c-7548-453f-a300-397a90455651}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="307.663" y="70.987" width="23.4581" height="24.2027" lock="1" xylock="0">\r
            <name></name>\r
            <id>{74357cf4-8afc-4045-8f44-a64a3bbd1018}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="477.805" y="71.447" width="23.5373" height="23.664" lock="1" xylock="0">\r
            <name></name>\r
            <id>{03fb4556-980a-459a-af31-750711240222}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="392.199" y="71.006" width="24.363" height="24.1833" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8a6ed322-4989-4d18-972f-b43388402ce9}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="449.248" y="71.408" width="24.0064" height="23.7814" lock="1" xylock="0">\r
            <name></name>\r
            <id>{628d99cb-5eb5-49ea-b59d-08f81d2f44d5}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="505.237" y="71.675" width="25.7236" height="23.8111" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d014350a-df31-4b2c-8597-ce9ecef391ab}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="363.998" y="70.849" width="24.8186" height="24.5969" lock="1" xylock="0">\r
            <name></name>\r
            <id>{26140fcc-b38d-4799-bd96-d1d56cc93c87}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="221.43" y="71.408" width="24.72" height="24.3728" lock="1" xylock="0">\r
            <name></name>\r
            <id>{135d8a37-272a-4042-9964-49c2deaf2961}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="335.442" y="71.231" width="24.2384" height="24.5498" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e0155eb0-16ea-47cb-a79e-366d9c777441}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="420.598" y="71.251" width="23.8116" height="23.86" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c02464d4-ad79-4354-9729-1f6e7d981e23}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="164.509" y="70.968" width="24.8769" height="24.1833" lock="1" xylock="0">\r
            <name></name>\r
            <id>{efb265fc-824a-4fef-a0c9-f2175d2b9a84}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="250.053" y="71.987" width="24.7764" height="23.8008" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6e75d7f6-01c0-4690-9c26-711e95afa20f}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="50.726" y="70.84" width="25.0806" height="24.7517" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1a56e84d-9c2e-4c81-ac64-36c80482b13f}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="79.646" y="71.389" width="24.1052" height="24.2027" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6fd52814-a3e3-4240-9c1e-f45b8fd493ae}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="193.453" y="70.987" width="24.6835" height="24.2027" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a3723e23-9986-44a6-9692-f05298a8aee2}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="98.9006" y="236.585" width="28.8965" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d6052318-ada8-42ae-8440-2c554332b4d4}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="63.1556" y="304.955" width="27.0613" height="27.3172" lock="1" xylock="0">\r
            <name></name>\r
            <id>{765b4c9a-23a9-492a-b808-e8d8b3c92df5}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="99.868" y="95.6052" width="28.8936" height="27.8516" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a7747038-9c08-4d14-8c35-f9cef29ff2b1}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.5203" y="95.123" width="28.2143" height="28.3338" lock="1" xylock="0">\r
            <name></name>\r
            <id>{db80c41b-e722-49e1-b192-a360d3ea8135}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="98.9918" y="269.751" width="28.8052" height="28.764" lock="1" xylock="0">\r
            <name></name>\r
            <id>{112f88fc-5d9f-4ffa-91ad-b5a80f2faccd}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.8052" y="270.233" width="29.3762" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{813f2483-d2be-4e9b-a15a-f08897d87e1f}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.927" y="236.621" width="28.772" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{317a716e-7d9d-41f3-91a0-3604bb8e769a}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="80.4066" y="202.569" width="28.5826" height="28.4302" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c15bde93-a1a8-4366-ba70-e44113eff7c9}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.262" y="270.233" width="28.1154" height="29.2462" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ef471184-c0f7-445b-bcb6-ae33a2c7ccc3}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="100.062" y="138.147" width="28.2174" height="28.7121" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3cf9fb0d-a8c7-43f5-87d5-12bbd840f904}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="99.4749" y="303.991" width="28.3222" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{cdcaa130-15b5-4643-9454-e14e15c4c6c2}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="137.355" y="237.068" width="28.5396" height="28.1715" lock="1" xylock="0">\r
            <name></name>\r
            <id>{efda207e-41be-415a-b616-23fb1ae33dac}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.6144" y="138.147" width="28.1202" height="28.2299" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8b2fe3c1-d5e9-40c1-9e2b-8cc1fb756b11}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.599" y="95.786" width="28.2253" height="28.1531" lock="1" xylock="0">\r
            <name></name>\r
            <id>{047096e9-540b-46a6-afbe-e8e460691f65}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.358" y="138.396" width="28.9482" height="28.9454" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9a16b10c-1058-4f2d-83c1-9ae3b8042626}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="116.97" y="202.59" width="29.1525" height="27.927" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ab0cc6cd-5d58-4496-bbf6-94588703ec60}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="137.32" y="304.473" width="29.0569" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f4159ae4-5a65-460b-8230-9f65cb5e13e6}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.927" y="236.621" width="28.772" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2c71bdb3-5c0f-494a-9dae-db9cac8b4e43}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.475" y="303.991" width="28.3222" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0c3021e1-4864-4abe-b004-84667fd1da47}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="277.97" y="202.59" width="29.1525" height="27.927" lock="1" xylock="0">\r
            <name></name>\r
            <id>{15487cfc-6f25-49cb-8534-f7e94ee3b228}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="261.062" y="138.147" width="28.2174" height="28.7121" lock="1" xylock="0">\r
            <name></name>\r
            <id>{13b8cd38-6ccf-4513-bcb1-e813a4029a10}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.805" y="270.233" width="29.3762" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{61f9871e-b10e-446f-8e22-d85acec7fc44}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.614" y="138.147" width="28.1202" height="28.2299" lock="1" xylock="0">\r
            <name></name>\r
            <id>{649d75e0-a2ac-4587-b25e-156fb943b18a}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="259.992" y="269.751" width="28.8052" height="28.764" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8289df4f-5d39-49cf-bcfa-4c4c522b7b00}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.868" y="95.6052" width="28.8936" height="27.8516" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7c97fff9-84b6-4ccf-ae42-ca2e2bffc649}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="224.156" y="304.955" width="27.0613" height="27.3172" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fd238400-ed17-48cf-b6f5-18a1b94fa133}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="300.599" y="95.786" width="28.2253" height="28.1531" lock="1" xylock="0">\r
            <name></name>\r
            <id>{33f3ab04-a18e-4bbf-8eb3-05e49ce34112}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="300.358" y="138.396" width="28.9482" height="28.9454" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8b92dd28-7f2c-4cff-88c7-65c07bedbb0f}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="259.901" y="236.585" width="28.8965" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7275f607-003e-4a71-aea0-3bfdffabf021}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="241.407" y="202.569" width="28.5826" height="28.4302" lock="1" xylock="0">\r
            <name></name>\r
            <id>{dd362a0a-26c0-4381-b30e-495b16265609}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.52" y="95.123" width="28.2143" height="28.3338" lock="1" xylock="0">\r
            <name></name>\r
            <id>{15763671-ad3b-4b81-95c6-e45564590b11}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="300.262" y="270.233" width="28.1154" height="29.2462" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3c8a3b11-92e7-44be-8a6a-aede3f4b73c4}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="298.32" y="304.473" width="29.0569" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6b7f339b-0a8b-47ee-a471-a390112d4018}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="298.355" y="237.068" width="28.5396" height="28.1715" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d2873939-3cbd-4635-a650-ff77569cee29}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="380.727" y="95.1343" width="28.2143" height="28.3338" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c598e94a-dda0-4b29-a29f-b58878a55357}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="420.269" y="138.158" width="28.2174" height="28.7121" lock="1" xylock="0">\r
            <name></name>\r
            <id>{86fca3ad-0963-4588-9527-018971504fbe}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="419.108" y="236.596" width="28.8965" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b3a93f3a-84b8-4a89-9665-054b3df225a0}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="380.821" y="138.158" width="28.1202" height="28.2299" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e071e38b-b5e5-4121-a91b-d0f625e86a28}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="381.134" y="236.632" width="28.772" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2696ca5a-8cb7-41c5-93da-e346cf810614}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="400.614" y="202.58" width="28.5826" height="28.4302" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6bd460b7-15dd-4857-9ad1-b32bef257df0}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="419.199" y="269.762" width="28.8052" height="28.764" lock="1" xylock="0">\r
            <name></name>\r
            <id>{987d85e4-9bee-4832-bf8d-ed36b12cc485}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="460.806" y="95.7973" width="28.2253" height="28.1531" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b91ff984-0fe6-438f-a5fe-20dfecef2599}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="457.527" y="304.484" width="29.0569" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{092490f2-2c6e-4395-881d-84cb130df07b}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.565" y="138.407" width="28.9482" height="28.9454" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0a17ba9f-8809-4462-ad26-f130902ff5a9}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="381.012" y="270.244" width="29.3762" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6e7b652e-758a-47d7-be49-91cba97f8043}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="420.075" y="95.6165" width="28.8936" height="27.8516" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5ef39e03-0ba7-4a44-afc5-aad38eb70764}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.469" y="270.244" width="28.1154" height="29.2462" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fc6d4de0-8f76-4b4d-99fa-f7aa207fef8f}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="383.363" y="304.966" width="27.0613" height="27.3172" lock="1" xylock="0">\r
            <name></name>\r
            <id>{cc438a26-b402-48ca-8f14-ccdeb86d709d}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="419.682" y="304.002" width="28.3222" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bb47932d-a1ed-4129-8168-416cc15fee7d}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="457.562" y="237.079" width="28.5396" height="28.1715" lock="1" xylock="0">\r
            <name></name>\r
            <id>{61a20980-ccb8-4aad-bfd5-b2ef4d132007}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="438.801" y="202.601" width="29.1525" height="27.927" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5c07da05-1553-40a7-b128-1136d8136329}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="460.035" y="608.527" width="29.0569" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1a4e11a3-d193-40de-9ea5-15e3d8f67544}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="383.329" y="442.201" width="28.1202" height="28.2299" lock="1" xylock="0">\r
            <name></name>\r
            <id>{eb88592f-73e9-4110-8d3b-939e7417c931}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="383.235" y="399.177" width="28.2143" height="28.3338" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9544ccf6-7c1d-48f8-a0a5-63e1f081d7ea}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="441.309" y="506.644" width="29.1525" height="27.927" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f389dfdc-93ca-4c67-a351-37d5f3f08e64}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="462.073" y="442.45" width="28.9482" height="28.9454" lock="1" xylock="0">\r
            <name></name>\r
            <id>{894a357f-f1f5-43d9-bbf5-da1164bf4f81}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.707" y="573.805" width="28.8052" height="28.764" lock="1" xylock="0">\r
            <name></name>\r
            <id>{076e387a-e60f-4119-969b-94033deb4017}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="383.642" y="540.675" width="28.772" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ef386048-b900-4aea-abfd-2f7fcf485759}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="460.07" y="541.122" width="28.5396" height="28.1715" lock="1" xylock="0">\r
            <name></name>\r
            <id>{63204b80-88b5-4ce6-8363-23628b1c20da}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.977" y="574.287" width="28.1154" height="29.2462" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e9c55240-5c37-44d1-9471-34085dc02b9a}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="422.583" y="399.659" width="28.8936" height="27.8516" lock="1" xylock="0">\r
            <name></name>\r
            <id>{15eb12d5-5569-4981-982c-a94ca44c31a7}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="462.314" y="399.84" width="28.2253" height="28.1531" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e2689047-a6d3-479c-8fe3-b473ee6477bd}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="384.871" y="609.009" width="27.0613" height="27.3172" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c39aabb1-c771-4bfa-8c68-2799a0ccf7e8}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="403.122" y="506.623" width="28.5826" height="28.4302" lock="1" xylock="0">\r
            <name></name>\r
            <id>{776dc7fe-1cfd-4076-aeb3-bdcad37ea319}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="422.19" y="608.045" width="28.3222" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{52a05ecb-3125-4b0e-abd8-71b957eb1975}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="422.777" y="442.201" width="28.2174" height="28.7121" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2c40c2eb-ebf1-44b3-96f8-808046ef37ad}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="383.52" y="574.287" width="29.3762" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{92783fd1-eb1c-498a-bb00-1a252214efb9}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.616" y="540.639" width="28.8965" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3a5e0d56-01db-4d48-a59b-eb040a5843d7}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="118.103" y="507.257" width="29.1525" height="27.927" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ff5e99b4-4c0c-4511-89bc-cb950601491e}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="261.125" y="574.418" width="28.8052" height="28.764" lock="1" xylock="0">\r
            <name></name>\r
            <id>{00e93749-611f-49b4-b2fb-e165c73b7693}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="140.732" y="400.453" width="28.2253" height="28.1531" lock="1" xylock="0">\r
            <name></name>\r
            <id>{88c15fe5-4992-473c-bab3-0fa91606879b}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="61.938" y="574.9" width="29.3762" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e3a7138e-299b-4dbd-ab0e-659e67eb4463}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="61.7472" y="442.814" width="28.1202" height="28.2299" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b8e41054-ea97-46aa-b1f9-70cb7f6479c7}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="140.491" y="443.063" width="28.9482" height="28.9454" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6074dd15-d577-4d18-8457-4fbbb000cdff}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="100.125" y="574.418" width="28.8052" height="28.764" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e23d46f9-2477-4e31-9e19-1f154404bd81}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="223.289" y="609.622" width="27.0613" height="27.3172" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e3029903-9fdd-4528-8372-0b349562af96}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="138.395" y="574.9" width="28.1154" height="29.2462" lock="1" xylock="0">\r
            <name></name>\r
            <id>{560d5f95-a6dc-445c-a7f6-8eeed4ab48f0}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="262.195" y="442.814" width="28.2174" height="28.7121" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1d272341-642e-4398-beb3-8e44d8737ed7}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="81.5394" y="507.236" width="28.5826" height="28.4302" lock="1" xylock="0">\r
            <name></name>\r
            <id>{91a92e02-7a71-41f5-9414-f67a4ab4073d}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="222.938" y="574.9" width="29.3762" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b1efe217-776d-4468-b176-abe77d29d2ca}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="101.195" y="442.814" width="28.2174" height="28.7121" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bc2b6e1e-68ac-4529-baf5-8f3d9193b09e}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="299.395" y="574.9" width="28.1154" height="29.2462" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fbe8b09d-afc6-47c4-8ccc-672710c7153b}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="279.103" y="507.257" width="29.1525" height="27.927" lock="1" xylock="0">\r
            <name></name>\r
            <id>{cdf5ba46-8030-47fb-88b8-65ad23617d3e}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="261.034" y="541.252" width="28.8965" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9ba2d704-a889-4672-9cfc-759e5cc4e359}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="299.453" y="609.14" width="29.0569" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c712685c-3744-468d-82fe-8d97d63071cf}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="261.608" y="608.658" width="28.3222" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f67ef06e-9a07-47a7-956a-c6523070342b}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="61.6531" y="399.79" width="28.2143" height="28.3338" lock="1" xylock="0">\r
            <name></name>\r
            <id>{49273b3d-7adc-4a5c-879d-dcbd0a25591c}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="242.54" y="507.236" width="28.5826" height="28.4302" lock="1" xylock="0">\r
            <name></name>\r
            <id>{df32f0d2-d7d4-4233-8dce-2416bf7a7b67}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="223.06" y="541.288" width="28.772" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{edfbad3e-c972-4705-b457-7eb7b69b8bac}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="101.001" y="400.272" width="28.8936" height="27.8516" lock="1" xylock="0">\r
            <name></name>\r
            <id>{68df515d-7a2a-453b-8d38-9d3459069a56}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="100.608" y="608.658" width="28.3222" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b8ce103c-fdc6-462e-b8fe-8b088fdd54f3}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="222.747" y="442.814" width="28.1202" height="28.2299" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c2b31b12-804d-4979-8814-1b3de9b39415}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="222.653" y="399.79" width="28.2143" height="28.3338" lock="1" xylock="0">\r
            <name></name>\r
            <id>{da95bf23-9425-4be7-b258-66b338b1b565}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="100.033" y="541.252" width="28.8965" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ceb9daba-5a6f-4bc5-bf19-9d658652398e}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="62.2884" y="609.622" width="27.0613" height="27.3172" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d628c6a2-0b96-4285-a586-75fdc5e336f7}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="138.453" y="609.14" width="29.0569" height="27.7994" lock="1" xylock="0">\r
            <name></name>\r
            <id>{acfec038-e90c-44e5-b73e-0e25beb03be4}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="138.488" y="541.735" width="28.5396" height="28.1715" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a26403fb-d99a-4308-a214-cba22228f31c}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="62.0598" y="541.288" width="28.772" height="27.6892" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0ee70b74-1d46-4c95-bac3-2af2c8fb9b2f}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="262.001" y="400.272" width="28.8936" height="27.8516" lock="1" xylock="0">\r
            <name></name>\r
            <id>{69417cdd-fca9-4a13-a3c1-b2542fcbd0cc}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="301.491" y="443.063" width="28.9482" height="28.9454" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0eca0ad4-a2ee-4542-8c82-ec75e7e81c7d}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="299.488" y="541.735" width="28.5396" height="28.1715" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8de68167-94e8-4118-9411-6cbaa494fd55}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="301.732" y="400.453" width="28.2253" height="28.1531" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2979814a-3e5e-454e-b548-243dee238a85}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="197.42" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c8256709-35f9-4e19-87a5-576f77bd3195}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="166.231" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c3fda046-3e76-47da-86f9-3b0762cfc506}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="134.934" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0bf5fddd-1e6c-4e90-a678-3d3cb42b2f13}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="103.383" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a2afa2cd-0814-4bf9-b715-6f96f1615507}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="72.1473" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f7749e59-306f-4c78-8c5e-3c57d755cbf5}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="229.269" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{eef20b72-c2a3-46fd-bc31-ea124a0218de}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="259.927" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1f480589-de40-4150-9b1e-b7c383a3e43e}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="291.066" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{12ec05d6-350d-492a-99b4-d1bbd7aa7688}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="322.774" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{184c4c6e-a2f4-4999-a5fb-3dc973ee72b0}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="353.806" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7e67acd1-beb6-40e5-9a93-a729d27aeee9}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="416.359" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bae90b76-dd3a-4ff5-91fd-9bedc33674e0}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="385.26" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ad87da6e-7503-4211-8c2c-8e5a262d85a8}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="447.69" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{79551385-db5d-4259-b6fc-147423829613}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="479.168" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ce2a69ed-d278-42ea-a5c3-7e6dc60cb688}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="541.477" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7d313aaa-a694-4b18-b1a0-a297b028881d}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="510.506" y="50.7967" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b6e92913-579b-49fe-8f8d-d10abde2ea46}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="103.383" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ac535324-abdb-4c1b-b9c0-b1bbe7aae74b}</id>\r
            <command name="" action="Custom" param="strokesize_down"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="72.4775" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d5b2e883-0c93-4550-8125-3a2f920f433f}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="165.231" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{92b08766-95aa-45b2-b45a-9b63d30440af}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="134.934" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e3d9d193-d77d-4f47-aa22-b59783cdfd6d}</id>\r
            <command name="" action="Custom" param="strokesize_up"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="510.506" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{58da9c6f-752a-4ce4-b423-96e499620654}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="448.69" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1bfeddb3-1c78-425b-8c1b-5877d7e03f5a}</id>\r
            <command name="" action="Custom" param="camopacity_up"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="291.451" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f3e7c9c7-6039-4b28-b4db-69a8e1b86739}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="417.404" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0308d840-81be-4dda-a3a4-888af5e0b4e9}</id>\r
            <command name="" action="Custom" param="camopacity_down"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="387.301" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b2082fef-1343-47ae-9541-5a8d6e209a78}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="259.643" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c0233a2f-d4c7-4577-8486-c225dc17ad47}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="477.168" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d9ffdb96-adc2-4bc4-ad91-b1b2f13d9019}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="354.526" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{72e274d8-1eb9-48c3-be10-1f42d23c1989}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="322.824" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7b9fa950-2cc1-404d-888d-b815cbf9f415}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="541.477" y="86.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8a90ff7f-f6f7-4298-abdf-c29eb82e2024}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="228.859" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a91bc228-fdb6-48d1-b550-b02dfbebe03b}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="197.385" y="87.1867" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ab4e674c-20fd-4ec7-bd93-b8b95793f0a9}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="67.6778" y="197.48" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{88e8a16b-b0d7-416f-bc19-0200bbcfe942}</id>\r
            <command name="" action="color" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="101.393" y="168.01" width="23.5579" height="22.865" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7ef0477a-f09a-4199-9c2d-457e10e0d7c6}</id>\r
            <command name="" action="color" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="31.9136" y="169.119" width="20.6017" height="20.6017" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d3277728-ddff-4627-83ff-4a710662e9bb}</id>\r
            <command name="" action="color" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Rectangle" x="109.16" y="230.525" width="29.1009" height="22.865" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0d656f9d-3a4c-4262-a529-d9aa769ef7e8}</id>\r
            <command name="" action="thickness" param="0.9"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="31.8837" y="197.21" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b5ba284b-6a51-480c-81fb-3d279fa26a78}</id>\r
            <command name="" action="color" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="137.753" y="169.012" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e35c544c-8b1f-4c4b-ad6f-babee682775c}</id>\r
            <command name="" action="color" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="172.427" y="169.012" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e4892d0b-0206-4780-afb6-ef4d64c247e2}</id>\r
            <command name="" action="color" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Rectangle" x="50.2656" y="230.525" width="29.1009" height="22.865" lock="1" xylock="0">\r
            <name></name>\r
            <id>{60dbc10a-3204-4033-ada0-8acf07aa4770}</id>\r
            <command name="" action="thickness" param="0.2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="67.6778" y="169.012" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1b1411d8-78dc-4760-a373-585a0e75328a}</id>\r
            <command name="" action="color" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Rectangle" x="138.608" y="230.525" width="29.1009" height="22.865" lock="1" xylock="0">\r
            <name></name>\r
            <id>{23cf264e-1e1b-47ca-952c-40da8b19bf31}</id>\r
            <command name="" action="thickness" param="1.7"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="173.034" y="197.237" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{22c20399-9a8e-42af-b92d-e04d3394ab17}</id>\r
            <command name="" action="color" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="137.753" y="197.48" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{092abfb1-877c-463f-a063-f8580456141d}</id>\r
            <command name="" action="color" param="#AAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Rectangle" x="79.713" y="230.525" width="29.1009" height="22.865" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5351ea77-682f-45b5-ac35-27ed767afc5a}</id>\r
            <command name="" action="thickness" param="0.5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Rectangle" x="21.5111" y="230.525" width="29.1009" height="22.865" lock="1" xylock="0">\r
            <name></name>\r
            <id>{61861d3f-b554-4029-969f-75de07fe8ab2}</id>\r
            <command name="" action="thickness" param="0.1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="4" page_name="005" type="Ellipse" x="102.472" y="197.237" width="20.9251" height="21.1684" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c7290035-23ac-461e-a0c8-2f8c0627c633}</id>\r
            <command name="" action="color" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="52.9183" y="344.315" width="24.8726" height="22.3577" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b42a076d-df5f-46f6-805e-6e7e8b08d61d}</id>\r
            <command name="" action="thickness" param="0.5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="54.2057" y="386.14" width="25.25" height="22.2399" lock="1" xylock="0">\r
            <name></name>\r
            <id>{84d941c9-d464-41e2-a3a6-72aa72f58fbd}</id>\r
            <command name="" action="thickness" param="1.7"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="53.9469" y="301" width="25.0531" height="23.9435" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3ac4aee0-5915-4c10-92d0-ec11aab13702}</id>\r
            <command name="" action="thickness" param="0.1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="91.2002" y="287.631" width="23.677" height="22.8" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8e275171-25fe-4165-96ec-646c3c5bfd4b}</id>\r
            <command name="" action="color" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="91.2002" y="316.131" width="23.2385" height="23.2385" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ff64a737-b305-4fae-b3cb-4af2f2737a9d}</id>\r
            <command name="" action="color" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="90.2386" y="372.608" width="23.2385" height="23.2385" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e2b2023e-157e-4bad-941c-074bb95ae59d}</id>\r
            <command name="" action="color" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="90.2386" y="343.67" width="23.677" height="22.8" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d53fd443-1579-403d-b7d7-82d24e42d081}</id>\r
            <command name="" action="color" param="#AAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="119.969" y="344.023" width="23.677" height="22.8" lock="1" xylock="0">\r
            <name></name>\r
            <id>{724a0841-0736-43bc-9993-1eb0251f0355}</id>\r
            <command name="" action="color" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="120.931" y="287.546" width="23.677" height="22.8" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ff475d09-c57e-4392-a35c-ed137ef3e6fc}</id>\r
            <command name="" action="color" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="119.969" y="372.523" width="23.2385" height="23.2385" lock="1" xylock="0">\r
            <name></name>\r
            <id>{295aa49a-bd69-4248-840c-079ba04b80dd}</id>\r
            <command name="" action="color" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="120.931" y="316.046" width="23.2385" height="23.2385" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7a838c13-d0e6-4e30-8e44-74679cb33e1a}</id>\r
            <command name="" action="color" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="91.0309" y="401.462" width="23.2385" height="23.2385" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4a4c77bb-67b5-47c8-b01c-2e777bbad676}</id>\r
            <command name="" action="color" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="5" page_name="006" type="Rectangle" x="120.761" y="401.377" width="23.2385" height="23.2385" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1b798dac-fdcf-44ed-9815-3b9dc895bec8}</id>\r
            <command name="" action="color" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="108.389" y="-0.508466" width="21.2512" height="21.6468" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f985ccd6-4d95-443c-8244-c0ea928af191}</id>\r
            <command name="" action="thickness" param="1.7"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="52.1022" y="0.263275" width="20.9455" height="20.6054" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3af4edf8-f7cd-40c8-82e0-81b2b85a9f09}</id>\r
            <command name="" action="thickness" param="0.1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="80.6874" y="0.186914" width="20.1344" height="20.1227" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5ee9f316-ce05-4cca-8de4-17feb4f50e35}</id>\r
            <command name="" action="thickness" param="0.5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="180.393" y="0.381581" width="19.1203" height="19.8344" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0ad91f65-eb86-4d5d-9c4f-0a4a5bdee10b}</id>\r
            <command name="" action="color" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="208.639" y="0.29992" width="19.2152" height="19.8142" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6d83a50f-2d38-40f3-806d-2662007c3778}</id>\r
            <command name="" action="color" param="#AAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="235.836" y="0.558977" width="20.8062" height="20.3847" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6a1dfacf-116e-42d3-887d-346acd586bdc}</id>\r
            <command name="" action="color" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="264.632" y="-0.0294859" width="19.8993" height="19.7039" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f093fbea-b875-40c1-9493-c871a7a509be}</id>\r
            <command name="" action="color" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="6" page_name="007" type="Rectangle" x="292.072" y="-0.456418" width="20.3513" height="20.3514" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6cf30120-756e-4acd-982d-940991ac3fdb}</id>\r
            <command name="" action="color" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="264.632" y="-0.0294859" width="19.8993" height="19.7039" lock="1" xylock="0">\r
            <name></name>\r
            <id>{dc2d5003-90ac-4a3d-bd17-9fdf1b96f0e3}</id>\r
            <command name="" action="color" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="52.1022" y="0.263275" width="20.9455" height="20.6054" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e6ccf252-e2ed-4c50-8327-4b8c9eb20884}</id>\r
            <command name="" action="thickness" param="0.1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="208.639" y="0.29992" width="19.2152" height="19.8142" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ba557ab4-1333-4623-9e25-535103d428ae}</id>\r
            <command name="" action="color" param="#AAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="292.072" y="-0.456418" width="20.3513" height="20.3514" lock="1" xylock="0">\r
            <name></name>\r
            <id>{93002938-7802-4e51-a053-f61227f9b197}</id>\r
            <command name="" action="color" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="180.393" y="0.381581" width="19.1203" height="19.8344" lock="1" xylock="0">\r
            <name></name>\r
            <id>{66ecd5b0-2102-453c-ada5-b8c54a354590}</id>\r
            <command name="" action="color" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="108.389" y="-0.508466" width="21.2512" height="21.6468" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1263747e-e7e2-4b01-b6d5-7f310302c88a}</id>\r
            <command name="" action="thickness" param="1.7"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="235.836" y="0.558977" width="20.8062" height="20.3847" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e3df370b-e30a-47fd-aedd-c25c39b593b2}</id>\r
            <command name="" action="color" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="7" page_name="008" type="Rectangle" x="80.6874" y="0.186914" width="20.1344" height="20.1227" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c67a014e-c555-4592-920d-15718e65b9bd}</id>\r
            <command name="" action="thickness" param="0.5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="264.632" y="-0.0294859" width="19.8993" height="19.7039" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2928ef85-6c22-4009-96ee-88b8812a9386}</id>\r
            <command name="" action="color" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="52.1022" y="0.263275" width="20.9455" height="20.6054" lock="1" xylock="0">\r
            <name></name>\r
            <id>{536bdd8b-0f40-444c-bc8a-fc717f88c324}</id>\r
            <command name="" action="thickness" param="0.1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="208.639" y="0.29992" width="19.2152" height="19.8142" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2caf4a21-ac1b-4b69-9e5c-580a568030ba}</id>\r
            <command name="" action="color" param="#AAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="292.072" y="-0.456418" width="20.3513" height="20.3514" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3f4debdd-fdf9-4b33-800e-0e5476e979fc}</id>\r
            <command name="" action="color" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="180.393" y="0.381581" width="19.1203" height="19.8344" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c526a657-5d1a-413c-825d-8e3e1b2a4a3a}</id>\r
            <command name="" action="color" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="108.389" y="-0.508466" width="21.2512" height="21.6468" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9ee9d47e-206e-47e1-8cbc-ae2e2b2e40e5}</id>\r
            <command name="" action="thickness" param="1.7"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="235.836" y="0.558977" width="20.8062" height="20.3847" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a14192fc-4ff6-4cfd-a3bc-5cf3a71a341d}</id>\r
            <command name="" action="color" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="8" page_name="009" type="Rectangle" x="80.6874" y="0.186914" width="20.1344" height="20.1227" lock="1" xylock="0">\r
            <name></name>\r
            <id>{621e4a02-478e-4e2f-8d15-fc2d5f9a4867}</id>\r
            <command name="" action="thickness" param="0.5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Ellipse" x="8.245" y="26.2417" width="39.7251" height="39.1092" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d0e409cb-a105-418b-aaa5-65c9fd693222}</id>\r
            <command name="" action="Custom" param="start_ppt"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="62.7515" y="49.6456" width="26.1754" height="26.1754" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3a06e99a-aff9-4672-8c9f-6aa001baaa4d}</id>\r
            <command name="" action="Custom" param="mode_ppt"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="108.02" y="52.4171" width="23.4039" height="21.8642" lock="1" xylock="0">\r
            <name></name>\r
            <id>{52da4e92-ff59-4df7-9ed8-6d9fb79c0d89}</id>\r
            <command name="" action="Custom" param="ppt_pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="149.592" y="50.8774" width="26.1754" height="23.7119" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b693dd7b-2f90-449a-bab3-916345ee08e9}</id>\r
            <command name="" action="Custom" param="ppt_highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="194.86" y="53.9568" width="23.7119" height="21.2483" lock="1" xylock="0">\r
            <name></name>\r
            <id>{49002c77-38a0-4ad9-a8fe-411a420e28fc}</id>\r
            <command name="" action="Custom" param="ppt_eraser"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="237.357" y="48.4138" width="27.4072" height="28.639" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7054816c-9909-4832-9be2-57432e3ef611}</id>\r
            <command name="" action="Custom" param="ppt_math"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="285.704" y="49.6456" width="21.8642" height="27.0993" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2dcd983b-882e-45ea-af1d-11ec1c36d2a2}</id>\r
            <command name="" action="Custom" param="ppt_previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="333.115" y="49" width="19.885" height="26.0726" lock="1" xylock="0">\r
            <name></name>\r
            <id>{94cfd4b8-31dd-4245-9e3b-da2e041acfa3}</id>\r
            <command name="" action="Custom" param="ppt_next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="466.777" y="50.2615" width="24.9436" height="23.7119" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1f9f438b-b9f2-43bd-86c9-6e05518ef84d}</id>\r
            <command name="" action="Custom" param="mode_screenshare"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="511.121" y="51.4933" width="23.7119" height="22.788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3b8fb9ae-61b2-444d-8ed7-a76a765ef1fa}</id>\r
            <command name="" action="Custom" param="screenshot"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="601.041" y="49.6456" width="20.9403" height="25.5595" lock="1" xylock="0">\r
            <name></name>\r
            <id>{984b7df9-36de-463d-8598-fe1f8a687e99}</id>\r
            <command name="" action="Custom" param="mute"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="643.367" y="52.033" width="28.0231" height="21.8642" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1d4733bc-e4c7-45d1-b0b5-384bcc2eb383}</id>\r
            <command name="" action="Custom" param="open_chat"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Rectangle" x="733.458" y="48.7218" width="25.5595" height="27.0993" lock="1" xylock="0">\r
            <name></name>\r
            <id>{abf89f85-2310-4347-92eb-ffbec4d5ff28}</id>\r
            <command name="" action="Custom" param="leave_meeting"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="9" page_name="010" type="Ellipse" x="415.464" y="26.2318" width="38.333" height="39.2282" lock="1" xylock="0">\r
            <name></name>\r
            <id>{74d8216d-8881-4c16-94f8-084deffd14de}</id>\r
            <command name="" action="Custom" param="start_meeting"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="55.7943" y="394.352" width="21.2353" height="20.1857" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b192a2ec-c257-4597-b80d-935627cb7ecc}</id>\r
            <command name="" action="thickness" param="1.7"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="124.861" y="377.691" width="22.2599" height="20.6458" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f7512f3f-0057-4a13-aa78-bbcdb5682361}</id>\r
            <command name="" action="color" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="124.302" y="345.793" width="22.8676" height="21.5354" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a657e1cc-7907-4ad1-9a6d-801527b2348a}</id>\r
            <command name="" action="color" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="56.1328" y="299.763" width="21.8692" height="19.7712" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7de695e4-dab1-4449-aa7d-cc338ae67bd0}</id>\r
            <command name="" action="thickness" param="0.1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="96.302" y="315.388" width="20.8085" height="19.8098" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b11b746f-2f7b-4ed2-8493-20be06532705}</id>\r
            <command name="" action="color" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="96.6917" y="346.286" width="20.8794" height="20.6996" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c9853f8a-bdde-41a6-8a87-cde1bc0a84fa}</id>\r
            <command name="" action="color" param="#AAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="55.1328" y="345.763" width="22.1151" height="21.5065" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f6e599c7-7f43-40e5-9ac3-9022b3a28def}</id>\r
            <command name="" action="thickness" param="0.5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="95.1328" y="282.491" width="21.6368" height="21.4789" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b1630941-c1ae-47df-9673-c038204ed0b8}</id>\r
            <command name="" action="color" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="96.4712" y="378.081" width="20.1316" height="20.0868" lock="1" xylock="0">\r
            <name></name>\r
            <id>{37fe0a7b-01e8-40a3-b00c-11a88cc95c2f}</id>\r
            <command name="" action="color" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="126.302" y="315.388" width="20.8701" height="20.0303" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f2e550f1-9bbf-4035-8943-ff14c0b035d3}</id>\r
            <command name="" action="color" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="125.081" y="409.029" width="21.4565" height="20.0349" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8adfa7e7-0958-4478-8f33-acd7946683fa}</id>\r
            <command name="" action="color" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="95.6917" y="409.029" width="22.4188" height="20.4869" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7b524852-7014-4ce3-924a-2097a2a67dce}</id>\r
            <command name="" action="color" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="10" page_name="011" type="Rectangle" x="125.133" y="283.101" width="22.2574" height="21.3097" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3a01476c-ddcd-423c-83b3-505c90b0a8f7}</id>\r
            <command name="" action="color" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="325.693" y="68.3983" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e76df594-9caa-4ef3-9cdc-eb65349e0917}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="356.351" y="68.3983" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{155a52f7-170b-4668-b917-f03b76819533}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="356.351" y="96.5751" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9df902f0-46b7-4a48-86de-69ec2723df99}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="325.693" y="96.3014" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a46464b7-3422-42a1-8f7e-12112c3891d9}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="325.693" y="124.183" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{933f9e3d-5bd0-4bbe-befd-a1ddf73f513e}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="325.693" y="152.086" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ee35ed0d-581f-406b-a93b-d3f03545a4e3}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="356.351" y="152.086" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ea59a9c5-b7ae-46f4-996d-f59f33d38426}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="11" page_name="012" type="Rectangle" x="356.351" y="124.183" width="24" height="24" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9f161057-9e45-4caa-93e4-fe517396b306}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="158.406" y="173.754" width="23.5226" height="23.4422" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5c8c64aa-ff88-4073-af13-1bae81996537}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="212.177" y="327.501" width="24.8229" height="24.2138" lock="1" xylock="0">\r
            <name></name>\r
            <id>{108b68a6-84d0-46d2-b585-091c0200e513}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="393.875" y="235.677" width="23.7759" height="23.3895" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f44092a6-6903-4b51-8c17-6e1e37f0ded1}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="158.173" y="235.949" width="24.2278" height="23.7443" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4284cff0-ff43-4268-a75f-a5153908242b}</id>\r
            <command name="" action="Custom" param="strokesize_up"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="119.06" y="173.786" width="23.5257" height="23.4422" lock="1" xylock="0">\r
            <name></name>\r
            <id>{60406b77-da7c-46d9-a570-1c37b25fd3fa}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="120.483" y="236.264" width="21.5788" height="21.9904" lock="1" xylock="0">\r
            <name></name>\r
            <id>{277b36e5-9ed3-4f12-ab63-587450d23526}</id>\r
            <command name="" action="Custom" param="strokesize_down"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="251.053" y="327.397" width="23.8042" height="24.1742" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d13ee3d2-0c17-49c8-ad85-fbe727637294}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="157.021" y="327.497" width="25.6821" height="24.3171" lock="1" xylock="0">\r
            <name></name>\r
            <id>{59af53b9-6bb0-4fad-b3a1-f24e42bc2cff}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="432.738" y="235.702" width="22.3856" height="22.552" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c1a3c5fd-4463-4bff-be40-04c2a50e8d81}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="119.273" y="327.426" width="23.8969" height="23.2039" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5fd213e0-5201-420b-b05d-c8bc12128786}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="196.543" y="173.128" width="24.2784" height="24.0687" lock="1" xylock="0">\r
            <name></name>\r
            <id>{21d3d408-beb5-4efa-b280-eab1ad43414f}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="393.956" y="173.907" width="23.8872" height="23.1152" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7b1f720b-bba6-40c3-9c0b-4ac57ab8d8c4}</id>\r
            <command name="" action="Custom" param="add_page"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="430.962" y="327.905" width="22" height="22" lock="1" xylock="0">\r
            <name></name>\r
            <id>{190845bf-f2c6-4a56-ad79-d6dada540ad9}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="432.849" y="174.068" width="23.8872" height="23.1152" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6ba6ea62-32af-4878-87b1-6c6ae7420108}</id>\r
            <command name="" action="Custom" param="rotate_page"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="249.589" y="173.411" width="24.1071" height="24.2679" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b2687932-62ef-4ff2-bf4e-38bacd009409}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="288.16" y="172.929" width="24.1071" height="24.2679" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a69679f6-1782-405f-ae67-801784e235b5}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="327.054" y="172.929" width="24.1071" height="24.2679" lock="1" xylock="0">\r
            <name></name>\r
            <id>{395b518d-f653-4f14-9c68-ff9273609389}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="205.914" y="229.663" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e51bc3fa-5894-43ba-9080-39264ae31ad9}</id>\r
            <command name="" action="Custom" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="237.757" y="229.663" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9aa87844-1500-4f1d-ba20-0b213c3be461}</id>\r
            <command name="" action="Custom" param="#FFAAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="269.578" y="229.663" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4da2437c-e4c6-4167-852d-f5d0fb40f764}</id>\r
            <command name="" action="Custom" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="301.761" y="229.663" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0df82adf-d854-474e-a408-a038daa9ff70}</id>\r
            <command name="" action="Custom" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="333.944" y="229.663" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1477bf85-a6ac-4d48-bdbe-129c43943126}</id>\r
            <command name="" action="Custom" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="269.759" y="258.049" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{992a8e72-1bcc-4049-9be6-b576342eabed}</id>\r
            <command name="" action="Custom" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="334.125" y="258.049" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bcd69895-2954-489f-a59f-5ae3e00d3341}</id>\r
            <command name="" action="Custom" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="301.942" y="258.049" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{af58c13f-8dbf-4581-aa82-99da4a1158f6}</id>\r
            <command name="" action="Custom" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="206.095" y="258.049" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ec675098-597e-457e-b6f5-06d8b8967e41}</id>\r
            <command name="" action="Custom" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="237.938" y="258.049" width="24.0678" height="24.0048" lock="1" xylock="0">\r
            <name></name>\r
            <id>{811aca43-935a-4d0f-9a01-b00a85db66c1}</id>\r
            <command name="" action="Custom" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="304.748" y="327.139" width="24.8229" height="24.2138" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3e1f0d45-172d-4230-ba91-d2a8a61d13b8}</id>\r
            <command name="" action="Custom" param="menu_grida"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="343.624" y="327.035" width="23.8042" height="24.1742" lock="1" xylock="0">\r
            <name></name>\r
            <id>{515f2e79-26a6-4646-8153-6bd2cbc4bbb2}</id>\r
            <command name="" action="Custom" param="hide_stroke"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="12" page_name="013" type="Rectangle" x="382.219" y="327.216" width="23.8042" height="24.1742" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5a98c48d-07bf-41df-b014-ea14a4254abc}</id>\r
            <command name="" action="Custom" param="pointer"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="402.516" y="348.362" width="23.7932" height="23.4859" lock="1" xylock="0">\r
            <name></name>\r
            <id>{cbd75b3f-97c0-480e-a01c-87f8ade7c3cd}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="152.403" y="152.312" width="24.3547" height="24.8526" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fd859897-c787-45db-852c-4fe1021baf40}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="263.259" y="152.901" width="24.6086" height="23.2976" lock="1" xylock="0">\r
            <name></name>\r
            <id>{32eead12-9c81-4fef-afbf-eeeab48661f3}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="386.558" y="217.389" width="23.7337" height="24.0257" lock="1" xylock="0">\r
            <name></name>\r
            <id>{552f3d25-80ab-42d9-bd34-6b67f8a4dc1b}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="387.124" y="281.983" width="24.7688" height="24.6482" lock="1" xylock="0">\r
            <name></name>\r
            <id>{db6fda71-58d7-44a2-97c0-2c2ff9fc962f}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="133.595" y="332.437" width="23.3823" height="24.079" lock="1" xylock="0">\r
            <name></name>\r
            <id>{743bb883-c41a-4f85-a696-72d54e676469}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="282.107" y="282.374" width="22.9225" height="23.5712" lock="1" xylock="0">\r
            <name></name>\r
            <id>{184bf292-e4f0-4f94-836b-cdcd65523e68}</id>\r
            <command name="" action="Custom" param="strokesize_up"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="224.87" y="152.379" width="22.2663" height="23.133" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1dc42636-d075-4aac-a3f4-f4b82edc07f5}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="262.22" y="332.777" width="24.5038" height="23.053" lock="1" xylock="0">\r
            <name></name>\r
            <id>{20e1ba12-118a-4f9a-a8e6-bae1e8ed9896}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="294.702" y="360.947" width="23.1427" height="22.3422" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d2faff5a-14c1-437b-852f-8710c8e59506}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="132.994" y="361.005" width="25.1273" height="23.6571" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a81403f9-9338-43f9-a6cc-e802b81f4ee9}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="152.993" y="217.904" width="23.4349" height="23.7397" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bb748564-d152-40ef-974a-419e569b9103}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="165.637" y="332.149" width="24.7492" height="24.8255" lock="1" xylock="0">\r
            <name></name>\r
            <id>{14c2cb23-726b-4f06-a5d9-245c465ddc5b}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="114.074" y="282.469" width="23.453" height="23.9335" lock="1" xylock="0">\r
            <name>\r
</name>\r
            <id>{455d9b51-89fd-4d5c-8c08-084b07a8bb82}</id>\r
            <command name="&#10;" action="Custom" param="camopacity_down"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="113.794" y="218.492" width="23.9614" height="22.9232" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6b63faa1-996b-4a5c-97a6-900a5a9f8fea}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="262.26" y="360.993" width="24.6922" height="22.7545" lock="1" xylock="0">\r
            <name></name>\r
            <id>{95e75565-f994-4e47-b15a-ab95d78b2319}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="231.182" y="360.38" width="24.1917" height="24.5111" lock="1" xylock="0">\r
            <name></name>\r
            <id>{357d4063-6d06-418a-afed-5b4fd696bc82}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="100.86" y="360.54" width="24.996" height="23.6652" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f66f839d-d47a-40be-a623-7941ee7ab716}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="364.219" y="347.362" width="23.6468" height="24.0283" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7760336a-3019-4385-bf9d-ad50bea08c36}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="230.992" y="333.241" width="23.9244" height="23.5042" lock="1" xylock="0">\r
            <name></name>\r
            <id>{42dcb456-1cc0-46d9-ba15-5b3f42a2b58f}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="243.556" y="282.374" width="24.8608" height="24.0288" lock="1" xylock="0">\r
            <name></name>\r
            <id>{cf1daf36-a6cd-413a-9977-849f2f25e9f5}</id>\r
            <command name="" action="Custom" param="strokesize_down"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="153.029" y="282.583" width="23.1696" height="23.5912" lock="1" xylock="0">\r
            <name>\r
</name>\r
            <id>{2c58f81a-b614-4a11-97e4-d5d30f96fd6d}</id>\r
            <command name="&#10;" action="Custom" param="camopacity_up"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="424.389" y="218.039" width="25.2606" height="24.5204" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c3852040-aa6d-42d7-9b05-c0233bc9f24a}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="424.344" y="152.062" width="25.5344" height="24.366" lock="1" xylock="0">\r
            <name></name>\r
            <id>{03415720-f1d8-42ae-abb4-dd54aecf60b9}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="294.162" y="332.127" width="23.9108" height="23.7024" lock="1" xylock="0">\r
            <name></name>\r
            <id>{491c2073-4d9a-4df9-829d-5c3433f6fe0e}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="426.095" y="281.983" width="24.47" height="24.8771" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d07b0a13-031d-46fa-9e25-be004e636f4c}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="113.874" y="152.125" width="24.2373" height="24.0231" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c0c79cd0-05e0-4660-93a4-0a40975118a7}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="385.795" y="152.237" width="25.1829" height="23.5042" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fe23fc30-ec15-4ea1-b70b-3a12d467f9a3}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="301.747" y="152.882" width="23.1906" height="23.0881" lock="1" xylock="0">\r
            <name></name>\r
            <id>{72529693-ad7b-492d-b874-3adf8fe9973e}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="101.619" y="332.674" width="24.9234" height="23.6131" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8f432e84-f650-465f-bff0-6dc47ae314bd}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="164.369" y="360.844" width="24.8732" height="23.5899" lock="1" xylock="0">\r
            <name></name>\r
            <id>{aab67538-09d4-4210-a847-9248282e4b12}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="448.594" y="348.406" width="24.6249" height="22.9845" lock="1" xylock="0">\r
            <name></name>\r
            <id>{85c10264-e359-4d91-aa9c-51e1a08f6a0d}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="224.016" y="218.294" width="24.1071" height="24.2679" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a9991d5b-c3e6-4662-a6f2-86ae26aaea9c}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="262.587" y="217.812" width="24.1071" height="24.2679" lock="1" xylock="0">\r
            <name></name>\r
            <id>{dbb58a41-fb86-4fa0-92c2-c200e247b70c}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="13" page_name="014" type="Rectangle" x="301.481" y="217.812" width="24.1071" height="24.2679" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5d742687-1a7b-4924-8943-b95d7fd5eb91}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
    </symbols>\r
    <resources/>\r
</nproj>\r
`});var Cs=le((Ou,Ft)=>{Ft.exports=`<?xml version="1.0" encoding="UTF-8"?>\r
<!DOCTYPE nproj>\r
<nproj version="2.31" category="simple">\r
    <preset>\r
        <pattern>PDS3</pattern>\r
        <sound set="true" filter="*.mp3"/>\r
        <video set="true" filter="*.wmv,*.avi"/>\r
        <image set="true" filter="*.jpg,*.png"/>\r
        <res_count>4</res_count>\r
        <default_res_lang>Korean</default_res_lang>\r
        <export_script>pds</export_script>\r
        <ncp>true</ncp>\r
        <relation_link>true</relation_link>\r
        <dummy>true</dummy>\r
        <manual_action>true</manual_action>\r
        <symbol_setting align="4" bgcolor="#00ff00" bgalpha="70" outline_alpha="70" textcolor="#000000" textsize="9" texton="1"/>\r
        <margin left="0" top="0" right="0" bottom="0"/>\r
    </preset>\r
    <book>\r
        <title></title>\r
        <author></author>\r
        <section>3</section>\r
        <owner>1013</owner>\r
        <code>1116</code>\r
        <revision>7</revision>\r
        <scale>0.001</scale>\r
        <start_page side="">1</start_page>\r
        <dot_is_line_segment>false</dot_is_line_segment>\r
        <line_segment_length>1</line_segment_length>\r
        <target_dpi>600</target_dpi>\r
        <dotsize>1</dotsize>\r
        <segment_info sub_code="" total_size="1" size="1" current_sequence="0" ncode_start_page="1" ncode_end_page="1"/>\r
        <extra_info></extra_info>\r
        <kind>0</kind>\r
    </book>\r
    <ticket>\r
        <path></path>\r
    </ticket>\r
    <pdf>\r
        <path>3_1013_1116_Grida.pdf</path>\r
    </pdf>\r
    <config>\r
        <resource_mapping_mode>NORMAL</resource_mapping_mode>\r
    </config>\r
    <pages count="1">\r
        <!--crop_margin="left, right, top, bottom"-->\r
        <page_item number="0" rotate_angle="0" x1="0" y1="0" x2="666.283" y2="912.898" crop_margin="35.5039,35.503,35.504,35.5039" bg_disabled="false" page_type="0"/>\r
    </pages>\r
    <action_table>\r
        <action>ChangeLanguage_Chinese</action>\r
        <action>ChangeLanguage_English</action>\r
        <action>ChangeLanguage_Japanese</action>\r
        <action>Toggle_Language</action>\r
        <action>Custom</action>\r
        <action>DebugEnd</action>\r
        <action>DebugStart</action>\r
        <action>Play</action>\r
        <action>RecordEnd</action>\r
        <action>RecordPlay</action>\r
        <action>RecordStart</action>\r
        <action>StartRecord &gt;&gt;TmpFile</action>\r
        <action>PlayEx</action>\r
        <action>Stop</action>\r
        <action>VolumeDown</action>\r
        <action>VolumeUp</action>\r
        <action>ContinuePlay</action>\r
        <action>Icon</action>\r
        <action>Action1</action>\r
        <action>Action2</action>\r
        <action>Action3</action>\r
        <action>Action4</action>\r
        <action>Action5</action>\r
        <action>Action6</action>\r
        <action>Action7</action>\r
        <action>Action8</action>\r
        <action>Action9</action>\r
        <action>Action10</action>\r
        <action>Answer1</action>\r
        <action>Answer2</action>\r
        <action>Question</action>\r
        <action>Q&amp;A</action>\r
        <action>UserAnswer</action>\r
        <action>CustomDraw</action>\r
        <action>NcodeBarcode</action>\r
        <action>NcodeLabel</action>\r
    </action_table>\r
    <symbols>\r
        <symbol page="0" page_name="001" type="Rectangle" x="78.3807" y="135.495" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{526ebe84-f83e-49ac-b459-3b85b5bf37c6}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="114.381" y="135.495" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bd27e8c6-3754-49ba-9804-9435e2cc48ec}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="150.989" y="135.495" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{450b073a-5970-4dbb-958c-33fa00511f41}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="78.6845" y="195.951" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b2d74e03-eaa1-44fa-8ca1-8360e5b9f883}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="114.685" y="195.951" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d07648de-72e3-4d40-adb2-128feaaaeae3}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="151.293" y="195.951" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2d36b84c-ef28-45ae-ba8f-355972a93bb5}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="95.2417" y="269.167" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3fb5db76-0bd8-4c77-9151-c8ba1495a79a}</id>\r
            <command name="" action="Custom" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="132.154" y="269.015" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fc32d2f2-7418-4039-b770-33ce677fad0f}</id>\r
            <command name="" action="Custom" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="216.174" y="135.837" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b2813128-7caa-48e2-ac9a-f7b9033f91ec}</id>\r
            <command name="" action="Custom" param="pointer"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="262.484" y="136.008" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{337f799a-f7b4-4850-a0e6-bf2bcdc8f659}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="238.56" y="196.332" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fe4aec70-5f15-42a6-a351-63a8d0a6d638}</id>\r
            <command name="" action="Custom" param="menu_grida"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="217.016" y="274.661" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{01ec0f65-4849-4e7f-8899-0587a3810676}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="260.593" y="273.978" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a2260bf0-2c6d-4855-832d-56be6fe5985c}</id>\r
            <command name="" action="Custom" param="full_screen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="260.422" y="324.048" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a186fc34-312e-417e-a19c-e33f2bb1b155}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="216.845" y="324.048" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fe96f94d-2be7-4f37-983a-3e4de6bceef2}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="260.251" y="395.821" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3fefdd77-c409-4e8d-8156-c77b6adde3d5}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="216.674" y="395.821" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6bae2d4d-fccd-442e-97c0-4893d02021c2}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="95.2417" y="302.685" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{beac4dc0-af67-4567-ae87-2ca5e6c645ce}</id>\r
            <command name="" action="Custom" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="132.154" y="302.685" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{17dec40c-e18d-4591-a730-3ef998dcc566}</id>\r
            <command name="" action="Custom" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="132.154" y="369.11" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c4f37dfc-77a8-4c01-92a9-ef6e35b1a019}</id>\r
            <command name="" action="Custom" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="95.2417" y="335.592" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e82ce5db-a81c-428d-a14a-e0e9171f11eb}</id>\r
            <command name="" action="Custom" param="#FFAAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="95.2417" y="369.11" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{de2047c8-c3a8-47bb-b4aa-c9729b57b6b9}</id>\r
            <command name="" action="Custom" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="132.154" y="335.44" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{92163849-a685-4b48-97bc-33e4538328f3}</id>\r
            <command name="" action="Custom" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="132.154" y="401.958" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{66ddef79-72e5-47c4-a3c9-3f8162a6ca00}</id>\r
            <command name="" action="Custom" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="95.2417" y="401.958" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e4cd3f74-ac52-4b03-b59b-9bf5ec6c2eec}</id>\r
            <command name="" action="Custom" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="559.649" y="136.008" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6ac8550e-e3e6-4884-a00d-38f5619d7f19}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="392.406" y="335.592" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{93ed6279-a4c9-472e-addc-e40bf0b93eaf}</id>\r
            <command name="" action="Custom" param="#FFAAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.587" y="324.048" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d2a923b9-9510-42e3-a4c0-903e07a65e85}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="392.406" y="302.685" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5e3e1c69-6583-41b5-b415-9c4d340940e9}</id>\r
            <command name="" action="Custom" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="429.319" y="302.685" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{cc32e0f8-e3f3-411e-9a37-b7d92878be6e}</id>\r
            <command name="" action="Custom" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="392.406" y="269.167" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ae97be1d-5173-4a50-b6e1-a2192209f9c6}</id>\r
            <command name="" action="Custom" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.416" y="395.821" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{17b5bfe3-f722-4a7b-879e-3a5e90b5514e}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="392.406" y="401.958" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{fba17333-863a-4991-9633-0d90f3c2826f}</id>\r
            <command name="" action="Custom" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="514.01" y="324.048" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{55cce759-985f-46d7-917e-061ae3291e40}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="514.181" y="274.661" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{07f3f405-264b-4f7b-93d1-5688efcb786c}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="429.319" y="269.015" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3af973df-847f-48b9-874e-c5aefcb60743}</id>\r
            <command name="" action="Custom" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="375.849" y="195.951" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3927e9d7-36ab-4fd9-996b-e65768ce8973}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="429.319" y="335.44" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{ef3379f8-48cd-4ab9-9ad3-b5b142b297df}</id>\r
            <command name="" action="Custom" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="429.319" y="369.11" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3503f4e4-7238-4af4-a366-a90d1bb0aaec}</id>\r
            <command name="" action="Custom" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.758" y="273.978" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d743ff5d-6b8f-40fe-b6cb-95b41fb7bda8}</id>\r
            <command name="" action="Custom" param="full_screen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="513.339" y="135.837" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4ef65141-a8c8-457f-945c-e016e7a86659}</id>\r
            <command name="" action="Custom" param="pointer"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="535.725" y="196.332" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{80dd17e7-19c9-4cb1-8cdd-9b1e54962243}</id>\r
            <command name="" action="Custom" param="menu_grida"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="392.406" y="369.11" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1f515b03-b891-413f-adb9-de75e4b2ffbe}</id>\r
            <command name="" action="Custom" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="411.85" y="195.951" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c7f2c898-2550-4e75-b909-8cb87c4a7219}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.154" y="135.495" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{afce78d6-6ab3-4f53-b6d5-becff3e02864}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="411.546" y="135.495" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8fb538a1-1706-4f6a-ad5d-e0072fe4878c}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.458" y="195.951" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f6992376-448d-4872-9767-ed5b83f42ac6}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="513.839" y="395.821" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{f8486350-f271-4918-9339-2960a49c53c1}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="429.319" y="401.958" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e87f9fcf-3f53-449a-8dfe-eb40bf262b12}</id>\r
            <command name="" action="Custom" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="375.545" y="135.495" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{85c4bc2c-bfcc-48bc-93c4-008e17eef411}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="94.6174" y="827.727" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{594b8a7a-8930-4527-9a1f-59a570bad887}</id>\r
            <command name="" action="Custom" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="131.53" y="761.209" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{0e184c13-f3e7-4109-9673-931a0e27b0bc}</id>\r
            <command name="" action="Custom" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="513.215" y="821.59" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c85f78f7-c3f7-435c-bec6-cb514c0271e4}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="391.782" y="827.727" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{391208df-be98-4a7f-97fa-43e174323e59}</id>\r
            <command name="" action="Custom" param="#FFFF6500"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="114.061" y="621.72" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4a39b5d3-dd3b-443a-93d7-e75ac694f16d}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="411.226" y="621.72" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{dbda14e7-ceef-4be3-8b8b-b5b5c393b198}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="237.936" y="622.101" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4b460b49-dc7d-47c3-ae47-e57e9945e68b}</id>\r
            <command name="" action="Custom" param="menu_grida"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="216.221" y="749.817" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{3624bb33-de01-4066-ae93-f8f30224a60a}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="559.025" y="561.777" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e115270f-c160-47c5-9c6c-20df47b43b35}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="131.53" y="794.879" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d211e088-3052-4a48-9a3a-91ac922cd996}</id>\r
            <command name="" action="Custom" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="131.53" y="728.454" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7114178e-ab2d-42af-bee1-e8f1d3a2bc88}</id>\r
            <command name="" action="Custom" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="535.101" y="622.101" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{49d22979-fcff-4430-be71-0da6ee276ad9}</id>\r
            <command name="" action="Custom" param="menu_grida"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="259.798" y="749.817" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{701d0a06-1050-41a2-80d8-5ace295f6910}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="428.695" y="794.879" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{5876890f-726b-4517-b5d8-b46411f8e3d9}</id>\r
            <command name="" action="Custom" param="#FF6C00E2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="131.53" y="827.727" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{235c48c4-7005-4e96-92d3-0e87eb07ec7d}</id>\r
            <command name="" action="Custom" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="94.6174" y="761.361" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{bb1d094b-06a7-40e7-888f-9c2b235da7f5}</id>\r
            <command name="" action="Custom" param="#FFAAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="216.392" y="700.43" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{a96a2c6b-b2e7-4f7f-b6e4-9aa0a74e6ad8}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="556.963" y="749.817" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8cc964f8-12fc-4eca-8996-2b975e962424}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="259.969" y="699.747" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{829b44bf-e797-42c0-8850-14989b23b0b0}</id>\r
            <command name="" action="Custom" param="full_screen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="391.782" y="761.361" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{8cc8ccc5-f6f7-466c-9812-74d9dae3be97}</id>\r
            <command name="" action="Custom" param="#FFAAAAAA"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="447.53" y="561.264" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{292f3b50-3872-43f8-b6d7-6598981a22d6}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="261.86" y="561.777" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{62771e9f-c6bf-4e9e-8922-9b35beb80e50}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="78.0602" y="621.72" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b6158e27-9931-4308-b5a8-ecd5de5d11f5}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="131.53" y="694.784" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2c69dbc8-7886-43d3-b89d-16f2eb3fab8d}</id>\r
            <command name="" action="Custom" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="391.782" y="694.936" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{81e4851f-328b-4525-954e-c34bf24a7cb8}</id>\r
            <command name="" action="Custom" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="391.782" y="728.454" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4cf83b26-7f72-4562-8c3e-fe30b6c7a033}</id>\r
            <command name="" action="Custom" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="216.05" y="821.59" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{99fed3c4-7726-440f-8c89-9d5630f9ad1a}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="94.6174" y="728.454" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{688d1837-baa8-4d3f-96d1-ceb0f843052b}</id>\r
            <command name="" action="Custom" param="#FF000000"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="259.627" y="821.59" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{1a133545-b91d-4896-8e18-db76e7af55fd}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="374.921" y="561.264" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7e68ac85-b0ef-4e05-9cec-5774cefe69d5}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="512.715" y="561.606" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{9426a6d9-8fca-4c7c-aa9b-489f175e017a}</id>\r
            <command name="" action="Custom" param="pointer"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="375.225" y="621.72" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4c5409b4-ae8a-4d1e-94d3-117f09c5b88e}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="513.386" y="749.817" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6061fab1-1324-4873-bc80-4341cdd97da1}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="556.792" y="821.59" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{835439ea-5d81-4485-9d7d-87b836d2b2bf}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="428.695" y="728.454" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{c85c85ce-8450-4d69-aad0-6a0d72e5a200}</id>\r
            <command name="" action="Custom" param="#FF00ABEB"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="150.669" y="621.72" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{91a63c9a-250a-47f0-ae7d-0e19390dfa8f}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="113.757" y="561.264" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{b332cbe8-e209-494c-8b35-ea6372266510}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="428.695" y="761.209" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{6638d972-41fb-4a4d-8632-612f5229142b}</id>\r
            <command name="" action="Custom" param="#FF3CDD00"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="391.782" y="794.879" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{120ff7c2-8a5c-4e12-be55-02ebfca3274b}</id>\r
            <command name="" action="Custom" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="513.557" y="700.43" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{add8fb70-0228-48f1-9b3b-4d5e7b126c66}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="94.6174" y="694.936" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{72d7e37a-f3b3-4fe4-8408-711677de9902}</id>\r
            <command name="" action="Custom" param="#FFE5E5E5"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="428.695" y="694.784" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2a6486b1-5b21-4fb1-bede-d439d1d7ea08}</id>\r
            <command name="" action="Custom" param="#FFFF0200"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="428.695" y="827.727" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7de9f35d-aec6-4ce3-b9fa-dc9cb0047c26}</id>\r
            <command name="" action="Custom" param="#FF012EE2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.134" y="699.747" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{4d03d3f2-dd49-458e-9a2b-e3422f2a6390}</id>\r
            <command name="" action="Custom" param="full_screen"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="77.7564" y="561.264" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{7281242f-e44a-49d9-a337-9cc8b6761873}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="447.834" y="621.72" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{2bd48341-ae4d-4a4a-a010-3de23edf0749}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="94.6174" y="794.879" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{d0b4763d-3f26-4379-976c-e83b885e2aa4}</id>\r
            <command name="" action="Custom" param="#FFFFD001"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="410.922" y="561.264" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{97300f03-d611-4568-b137-07034360bef0}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="215.55" y="561.606" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{e7a9da64-6601-479f-9ced-1c6a35ecbca3}</id>\r
            <command name="" action="Custom" param="pointer"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="150.365" y="561.264" width="27.494" height="26.2788" lock="1" xylock="0">\r
            <name></name>\r
            <id>{35eff193-fd86-4c7e-996a-ac834a1a4ec7}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="korean" resource_type="" resource_id=""/>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
    </symbols>\r
    <resources/>\r
</nproj>\r
`});var Rs=le((Fu,It)=>{It.exports=`<?xml version="1.0" encoding="UTF-8"?>\r
<!DOCTYPE nproj>\r
<nproj version="2.30" category="custom">\r
    <preset>\r
        <pattern>PDS3</pattern>\r
        <sound set="true" filter="*.mp3"/>\r
        <video set="true" filter="*.wmv,*.avi"/>\r
        <image set="true" filter="*.jpg,*.png"/>\r
        <res_count>4</res_count>\r
        <default_res_lang>Korean</default_res_lang>\r
        <export_script>pds</export_script>\r
        <ncp>true</ncp>\r
        <relation_link>true</relation_link>\r
        <dummy>true</dummy>\r
        <manual_action>true</manual_action>\r
        <symbol_setting align="4" bgcolor="#00FF00" bgalpha="70" textcolor="#000000" textsize="9" texton="1"/>\r
        <margin left="0" top="0" right="0" bottom="0"/>\r
    </preset>\r
    <book>\r
        <title></title>\r
        <author></author>\r
        <section>3</section>\r
        <owner>27</owner>\r
        <code>161</code>\r
        <revision>12</revision>\r
        <scale>0.001</scale>\r
        <start_page>1</start_page>\r
        <dot_is_line_segment>true</dot_is_line_segment>\r
        <line_segment_length>5</line_segment_length>\r
        <target_dpi>1200</target_dpi>\r
        <dotsize>1</dotsize>\r
        <segment_info sub_code="" total_size="1" size="1" current_sequence="0" ncode_start_page="1" ncode_end_page="1"/>\r
        <extra_info></extra_info>\r
        <kind>0</kind>\r
    </book>\r
    <ticket section="-1" ownerStart="0" ownerEnd="-1" bookStart="0" bookEnd="-1" pageStart="0" pageEnd="-1" name="">\r
        <path location="local"></path>\r
    </ticket>\r
    <pdf>\r
        <path>papertube_controller_171117.pdf</path>\r
    </pdf>\r
    <config>\r
        <resource_mapping_mode>NORMAL</resource_mapping_mode>\r
        <export_conf>\r
            <params_for_ncode outputType="PDF5" pdf_x1a="false" isPrintingNcodeInBold="false" ncodeFillOption="1" printMappingValue="false"/>\r
            <params_for_app outputResolutionWidth="1280" outputResolutionHeight="800" outputQuality="100" partialExport="true" includeMp3="false" includePagesImage="false" includePDF="false" includeNPROJ="false" includeThumb="false" partialItemSize="10" naming_format="papertube_controller_171117{N1,1}" packageId="" targetDevice="None"/>\r
        </export_conf>\r
    </config>\r
    <pages count="1">\r
        <!--crop_margin="left, right, top, bottom"-->\r
        <page_item number="0" rotate_angle="0" x1="0" y1="0" x2="661.275" y2="907.89" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
    </pages>\r
    <action_table/>\r
    <symbols>\r
        <symbol page="0" page_name="001" type="Rectangle" x="96.207" y="98.981" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{09a354df-4f82-4be1-b51a-19bff796d657}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="137.966" y="98.981" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c0fac722-da61-4036-90d5-dc82d528cb8e}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="76.9059" y="253.965" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f4dbf7ab-9d26-4550-85ad-c39665d24b67}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="76.8018" y="219.203" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0643ded7-095d-4bc7-b4f4-b840df57ce99}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="120.24" y="257.343" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9263f878-c196-4788-8165-c73250b56de8}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="159.74" y="256.937" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8c4ad0e2-fba5-46d4-a301-0ea8cf50bae5}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="120.646" y="221.687" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c2f9a250-dd64-46a2-b97e-56eb59f706df}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="159.721" y="221.621" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6df6e12b-5856-4933-a39a-bb4cbf1c517b}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="122.825" y="144.899" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{89f3f74b-c78c-42b1-a8d8-b6b1807e8f7c}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="157.45" y="144.899" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{85b06818-3eb4-4ede-9f69-45d92c3e5bb8}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="76.6652" y="145.148" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8c2bc5ae-db33-49b2-9432-ee3e495ac909}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="50.9892" y="318.792" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{159b07ba-d69c-430a-ad35-a408d509b1b1}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="89.4818" y="318.813" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f1b72417-cac6-4427-88b3-f890047fb192}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="135.194" y="321.462" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e21c5762-3ddb-47d4-9c86-a148abe4713d}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="162.558" y="321.462" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b8deea67-4932-493b-902b-f2646e542739}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="189.921" y="321.462" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ce4325ba-53e7-433e-a01d-708bff44f556}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="51.1601" y="354.145" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{03b4eae9-1ce1-440e-8d5d-33d90a2f3666}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="78.7372" y="354.145" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f5e07bf7-e059-4484-8e2a-f2796e56ee8c}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="133.529" y="354.145" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8d964cd0-4f6f-40c1-9aba-2c8447896799}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="105.951" y="354.145" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{48787e48-a996-4e69-9eb7-6d120c46f855}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="160.721" y="354.145" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{67e608b4-c442-44a0-be94-7a2b97f02f7f}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="187.957" y="354.145" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7fd2bc33-043d-405a-b587-2325090672ce}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="78.1818" y="413.379" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f703035f-857e-4ef0-811f-c45bcea1b70c}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="133.358" y="413.379" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ab590bde-66a4-4d21-82de-f55bcccaab69}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="160.4" y="413.379" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4772a83f-2706-4dde-a4c8-4ebab8965e06}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="50.6047" y="413.379" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4216cd08-b2e7-42e9-86bb-e04ea960f8d8}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="105.781" y="413.379" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ab752371-c676-4b34-9d03-b6f6cb1ce41c}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="187.918" y="413.379" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c1134179-2bc8-4bef-9159-d5593c212d93}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="275.37" y="253.725" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0886400b-ce27-4d79-bae9-93557128b1c9}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="277.201" y="353.905" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ccc2885d-ae6c-4cbe-a9ee-787a6e40063b}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="304.415" y="353.905" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{773b3084-92ec-46d0-809e-8b1775e26bb0}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="287.946" y="318.573" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4633e706-49a6-4069-8c37-e83ab8a7fe0e}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="336.43" y="98.7412" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{69f560a7-0d77-47f0-838c-49c83c1d9f23}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="249.453" y="318.552" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6284e5f5-664d-40cf-9409-e673fef8833e}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="304.245" y="413.139" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9ee9f5a2-7067-4a89-a01e-18799f539f78}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="294.671" y="98.7412" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6e6df98e-2cb2-4318-a427-587a246ad653}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="358.185" y="221.381" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{42333944-1e7c-4593-8ed6-7990f63008fe}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="331.993" y="353.905" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9765edf2-a087-4741-a126-0bb5dcf514bf}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="275.129" y="144.908" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7f2b5315-fbdd-4213-8514-11c1fa927629}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="358.864" y="413.139" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8928b33f-0baa-4bcc-a857-2c4a0eee4b8a}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="319.11" y="221.447" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ea74d5ef-db12-44a2-acdb-9c0682cb2014}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="249.069" y="413.139" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{45d25f97-03b3-4a53-a15c-179f9184fa34}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="359.185" y="353.905" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{20d294fe-dc22-42c6-9828-c3d216795224}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="355.914" y="144.659" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{995baeec-35ba-4396-8676-daef4ec7248b}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="249.624" y="353.905" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{fb5d5836-55a2-4a7a-9e5e-33ec8dd524b7}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="358.204" y="256.697" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e8e3a461-2cca-4ca0-95a4-47734cd8bfb9}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="276.646" y="413.139" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4e863dbc-bd47-4639-ba2a-82486f45e1bf}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="321.289" y="144.659" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0574d122-32d2-4754-b3e2-b94040d7768f}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="388.385" y="321.222" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{59d5434c-8371-42a5-aaef-cb6d94a3d2e9}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="318.704" y="257.103" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a808047e-6d74-4378-9049-4a735cd5a130}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="331.822" y="413.139" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5dec90f4-ed30-48b0-a769-95d0119d776b}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="361.022" y="321.222" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{40aea416-9e77-47e1-ad24-058e899e8286}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="275.266" y="218.963" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{1aae58da-12fd-4c68-a5a9-d293cea2ed66}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="386.421" y="353.905" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{10ef7ca1-18f7-418f-8e2c-57fc70138afb}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="333.658" y="321.222" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5d0deeb5-2caa-421a-a7dd-c80c628fb4ee}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="386.382" y="413.139" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{03970cd9-4be4-4200-a0d3-0022f873a287}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="532.341" y="321.479" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{41b75ee8-a549-4454-a69b-eba88b9a111b}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="556.887" y="256.954" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{aec55f94-7fab-4e8c-a84c-d93d3b9e1ffb}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.136" y="318.809" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{01b44515-15c2-4284-ad6f-17faec7a7a01}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="474.053" y="253.982" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8d08843f-3142-486a-8f77-8c5a0e91a588}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="473.812" y="145.165" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{46de47e8-d262-452d-ae77-44e22cc2705c}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="503.098" y="354.162" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{821b5fd2-1b58-47f1-8f01-a33ed6e9d08f}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.547" y="413.396" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{502a653b-e5f8-42df-be2a-7513ec897dc2}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="530.676" y="354.162" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d0d6c527-b792-44a4-89b4-7c35c432442f}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="475.884" y="354.162" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{addb1ea3-b8cb-4749-963c-461131f626c9}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="585.104" y="354.162" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{fd63bd3b-6ca9-4241-af1f-320b2140211d}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.307" y="354.162" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2635b091-b6e0-4e01-a9c1-3181a09f6e14}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="486.629" y="318.83" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a0c77b6a-9c89-4317-9973-0aac09a588ab}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="475.329" y="413.396" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2f98bc4c-d2d3-4827-b944-0ba8d1d7dad6}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="517.387" y="257.36" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6ae00bcd-c0f6-4651-84ba-826dca49fb9c}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.868" y="354.162" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6b315a3b-413e-4f39-825e-6b01a64b5ddf}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="559.705" y="321.479" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8fbe060c-5e42-4102-9c69-7362b4127704}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="502.928" y="413.396" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5a16db6f-dd72-448a-bff0-7b93a37fd9e1}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="587.068" y="321.479" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{69cb3e0e-4914-41e0-a050-7e7db257d8d5}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="447.752" y="413.396" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4afc71df-dc9d-41a4-a1f8-60c5c5b6bb7e}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="530.505" y="413.396" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d1ed1f3d-1db7-41a4-abbf-158ce9da99da}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="519.972" y="144.916" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a4258cde-8640-4f12-a12f-53b986fdfa8e}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="517.793" y="221.704" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5ac534b1-336f-44cf-a3ac-296566db102a}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="585.065" y="413.396" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{dd50abb3-b3cd-4dae-b50e-e6db3cd445c2}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="556.868" y="221.638" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5ea2311f-23dd-4e7c-875a-74c3b3af1f20}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="554.597" y="144.916" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{31ede1d1-9062-4de2-a8cf-b201115abe6b}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="493.354" y="98.998" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3a359529-bf29-4dec-912e-85d9c69ea113}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="473.949" y="219.22" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ecbd52c4-d90b-4e0e-ae73-b03eb513ca54}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="535.113" y="98.998" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{50e1ad80-4264-484f-a7c4-62e1e3f61b82}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="474.138" y="566.775" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ac56fabd-af7b-4197-b0d4-3546fa6a5731}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="386.747" y="775.515" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b7aa8ed4-bd23-4d00-b3fb-756372507d12}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="358.511" y="642.991" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{417a8d84-963b-4413-acef-bf9b5794f24a}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="475.655" y="835.006" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9004a974-2fed-4fa6-a5d2-5b13e37bb0e2}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="503.424" y="775.772" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c186600a-293b-4b3c-b358-aaa24e1a4b75}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="493.68" y="520.608" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f709d34e-6054-46e9-8a32-0315a0c6fb24}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="361.348" y="742.832" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6356498e-fbf7-431e-8ad8-46370c5c92b7}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.462" y="740.419" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2abaee11-b9dd-4382-b820-44d8cb016814}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="321.615" y="566.269" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{02e75a07-89d4-4231-a3b2-6bd612dcf908}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="76.9913" y="566.758" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{bddc3d35-1b14-4e88-8db5-952ed43a6e45}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="79.0633" y="775.755" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{bff1f650-81ab-48ea-9727-b965d7225e7c}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="249.779" y="740.162" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{584fe886-f6c2-4c36-b498-4227b1bbc6d2}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="77.232" y="675.575" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{56b4ad42-6e01-4db7-a704-82f3da2efdae}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="386.708" y="834.749" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{1ebcf0ad-d091-47de-917e-9e0828c58d60}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="162.884" y="743.072" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{114b954d-ed35-4143-9541-670e76089271}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="161.047" y="775.755" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9c1c3723-acd8-4cd5-ba8e-a41ff17356e1}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="319.03" y="678.713" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0b0e757b-70f3-46a0-8b42-07b07792083c}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="120.972" y="643.297" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3f4cd9da-091a-4e1f-bc2d-c60f97c6d8d0}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.873" y="835.006" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{38e2bb65-1301-4143-8d2c-c80b665d94e2}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="585.391" y="835.006" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ba62fa6b-38e8-424e-a699-9f5e506d1466}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="518.119" y="643.314" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{19df5a56-2722-4460-95dc-caefe22b33d8}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="188.244" y="834.989" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5285bf33-196d-4926-8b4f-1cd033cd6d9a}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="336.756" y="520.351" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{af9bdc79-6743-479d-970c-2beb641ef063}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.078" y="835.006" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3de315f0-6980-46a3-b0b0-f34348a0660e}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="333.984" y="742.832" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8c5fb6ff-160d-4cdd-8327-1e90049a7c2c}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="249.95" y="775.515" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{227d22d6-7d63-487e-86aa-7ab1cfd8e437}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="332.148" y="834.749" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f511b975-dcfc-4572-ae78-862476c66488}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="560.031" y="743.089" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{fc2fcb18-b2b2-4479-92f0-2bf9dbb9e047}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.213" y="678.564" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d0073b61-fa4a-43fb-8e09-1a0d0ada9a58}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="557.194" y="643.248" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8e2938ff-ee18-4c28-b506-46f326c0c20f}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="356.24" y="566.269" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e6a07b64-7a15-4999-87ff-f0f1a97368ee}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="157.776" y="566.509" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{fd3e9740-4007-4466-8b50-54c4b5e98189}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="138.292" y="520.591" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9896cacf-b207-4eef-b910-1f022818e8ec}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="275.592" y="640.573" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d6916302-4a39-4d56-850b-630e04a66d91}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="332.319" y="775.515" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d8b51713-9f47-48c1-b0a3-06785740e556}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="135.52" y="743.072" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{55e61a23-df6e-419f-8782-a3b348a8e4dd}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="78.5079" y="834.989" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c1219b52-228d-4400-9852-21e0172164cb}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="388.711" y="742.832" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3312b40d-bc12-412e-8d43-a41809bd143f}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="160.066" y="678.547" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a9f2ed6b-cc63-4af4-9f97-47af635f61a8}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="486.955" y="740.44" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a07f472a-c21a-4dea-8af2-0f5e9e7be60e}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="535.439" y="520.608" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{87940ebb-13bc-4118-9fb4-897712d76da8}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="106.277" y="775.755" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4ab0cf3f-fda7-42a6-abe6-914d8ba670f9}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="275.696" y="675.335" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{82989f0c-ec14-478a-8626-09e429d2692b}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="587.394" y="743.089" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{46112c1e-0e00-458b-893a-99f71ee92db4}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="585.43" y="775.772" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6837cc4f-b951-41c9-ad32-23990caa6b01}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="359.511" y="775.515" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6491e5a3-374c-41c3-9171-fcacb13d7052}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="520.298" y="566.526" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8352342e-53ff-4d32-b15b-1e74efc1a4fb}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="517.713" y="678.97" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6f4ecaf0-c305-45e6-8ec1-c4a019f5a277}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="358.53" y="678.307" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{caca115a-e3b5-4be7-bc00-9fff9f8368e7}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="123.151" y="566.509" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e57c95b6-4275-4e31-b368-b269389f5eb2}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="133.855" y="775.755" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d6cc1d0a-651c-4e82-931f-039243cd3a87}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="359.19" y="834.749" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{925f572c-d646-4f89-8a54-e55b6539d6b4}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="96.5331" y="520.591" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{204d4f51-d4d1-4f03-b1a7-ca211d2299cd}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="503.254" y="835.006" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{350067e8-5ee9-4942-ad0d-c8c1d1f31637}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="276.972" y="834.749" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{19f4191e-b452-4f0c-826e-a0ddf16cf3e0}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="89.8079" y="740.423" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7eb29488-2e26-4c93-8c41-a983ca41a748}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="133.684" y="834.989" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d5d204de-d9ba-4357-b63d-4f324e7c5da1}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="319.436" y="643.057" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b7486c1a-fd40-4f64-9814-66b029e2e190}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="120.566" y="678.953" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{72eaab2c-0346-4588-ba32-b60c035aa1a4}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="448.633" y="775.772" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b369a555-29a5-44df-ba8e-1f1e128c178e}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="51.4862" y="775.755" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2a2627d8-5260-4e44-9a07-c740131a22cd}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="106.107" y="834.989" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{606a28b9-7391-4caa-8cca-7aa9dd6a1f74}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="304.741" y="775.515" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{64853f5f-90eb-48d5-869e-2fc8032390f4}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="474.379" y="675.592" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8d8f0b1d-1a4a-4bc1-a22e-89268c077792}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="532.667" y="743.089" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d2386bab-201a-4647-9cb1-b1e93b2f6060}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="249.395" y="834.749" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f949fd02-222d-4241-8470-e9104020cfed}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="530.831" y="835.006" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d16d2674-36cb-488e-91eb-6dd3f5a632b2}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="554.923" y="566.526" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{86b1f449-bd60-45ff-992f-d3e15f2c486d}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="476.21" y="775.772" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9abfb9fe-4ffc-47be-87e7-d02d90df106c}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="275.455" y="566.518" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9c3fb01f-a0d9-468e-9e20-e84372b40445}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="50.9308" y="834.989" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{bae91b54-02bb-44d7-88a8-dadf669147f7}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="288.272" y="740.183" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{48c15c52-2820-420c-b278-4faf9b8f7bc8}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="558.194" y="775.772" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7259e96a-3949-4fbb-b64c-9512414630b7}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="304.571" y="834.749" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b17e2185-f361-4c02-ac01-238cf9d1bfda}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="51.3153" y="740.402" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8a179b45-3e44-44ea-8a07-6f8e6f6731b6}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="188.283" y="775.755" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0919e73d-4427-4a4f-aeb8-5a7754789af4}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="294.997" y="520.351" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3fae1200-3bfc-41e9-925d-0e7f80216fbc}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="77.128" y="640.813" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ac8f6c89-9331-46da-9c74-31e3975a4e99}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="531.002" y="775.772" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{362bbdd9-f34a-496a-a302-f85053235975}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="474.275" y="640.83" width="30" height="30" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6510660a-3888-4f92-aa23-49b0d918ef13}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="190.247" y="743.072" width="20.5702" height="26.1459" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9d4ceb29-ffb3-4a02-b68e-c5ab278388f4}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="160.726" y="834.989" width="24.5" height="24.5" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{042b8d87-56ce-4003-ac8b-56f4285ece8c}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="277.527" y="775.515" width="24" height="24" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9cfdb27b-43cf-4944-8b85-234e0d3de90e}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="160.047" y="643.231" width="25" height="25" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{264dc9dc-9ba0-479d-aae1-fa4b98b9d882}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol_names><![CDATA[\r
]]></symbol_names>\r
    </symbols>\r
    <resources>\r
        <resource type="Folder" editable="yes" removable="yes" ref_count="0">\r
            <name>Resources</name>\r
            <id>{5e400f31-9acd-4c43-b004-2cb47748ec66}</id>\r
            <path type="package"></path>\r
            <file></file>\r
            <resource type="Folder" editable="yes" removable="yes" ref_count="0">\r
                <name>Resources</name>\r
                <id>{0fa76907-6b23-4a55-98cc-808af75a8862}</id>\r
                <path></path>\r
                <file></file>\r
            </resource>\r
        </resource>\r
    </resources>\r
    <palette/>\r
</nproj>\r
`});var Ps=le((Iu,Lt)=>{Lt.exports=`<?xml version="1.0" encoding="UTF-8"?>\r
<!DOCTYPE nproj>\r
<nproj version="2.30" category="custom">\r
    <preset>\r
        <pattern>PDS3</pattern>\r
        <sound set="true" filter="*.mp3"/>\r
        <video set="true" filter="*.wmv,*.avi"/>\r
        <image set="true" filter="*.jpg,*.png"/>\r
        <res_count>4</res_count>\r
        <default_res_lang>Korean</default_res_lang>\r
        <export_script>pds</export_script>\r
        <ncp>true</ncp>\r
        <relation_link>true</relation_link>\r
        <dummy>true</dummy>\r
        <manual_action>true</manual_action>\r
        <symbol_setting align="4" bgcolor="#00ff00" bgalpha="70" textcolor="#000000" textsize="9" texton="1"/>\r
        <margin left="11.642" top="11.642" right="11.642" bottom="11.642"/>\r
    </preset>\r
    <book>\r
        <title>\r
    </title>\r
        <author>\r
    </author>\r
        <section>3</section>\r
        <owner>1013</owner>\r
        <code>1</code>\r
        <revision>39</revision>\r
        <scale>0.001</scale>\r
        <start_page side="">1</start_page>\r
        <dot_is_line_segment>false</dot_is_line_segment>\r
        <line_segment_length>1</line_segment_length>\r
        <target_dpi>600</target_dpi>\r
        <dotsize>1</dotsize>\r
        <segment_info sub_code="" total_size="4" size="4" current_sequence="0" ncode_start_page="1" ncode_end_page="4"/>\r
        <extra_info>pdf_page_count=4</extra_info>\r
        <kind>0</kind>\r
    </book>\r
    <ticket section="3" ownerStart="1013" ownerEnd="1013" bookStart="1" bookEnd="1" pageStart="1" pageEnd="512" name="Ticket_Neolab_3S_1013O_1B_512S">\r
        <path location="local">D:/191004_Smart Class Kit/3_1013_1_SmartClassKit_Controller(200422)\\Ticket_Neolab_3S_1013O_1B_512S.nkey</path>\r
    </ticket>\r
    <pdf>\r
        <path>SmartClassKit_Controller(200421).pdf</path>\r
    </pdf>\r
    <config>\r
        <resource_mapping_mode>NORMAL</resource_mapping_mode>\r
        <export_conf>\r
            <params_for_ncode outputType="PDF4" pdf_x1a="false" isPrintingNcodeInBold="false" ncodeFillOption="1" printMappingValue="false"/>\r
            <params_for_app outputResolutionWidth="1280" outputResolutionHeight="800" outputQuality="100" partialExport="false" includeMp3="false" includePagesImage="false" includePDF="false" includeNPROJ="true" includeThumb="false" partialItemSize="10" naming_format="Controller(200422)_3" packageId="" targetDevice="None"/>\r
        </export_conf>\r
    </config>\r
    <pages count="4">\r
        <!--crop_margin="left, right, top, bottom"-->\r
        <page_item number="0" rotate_angle="0" x1="0" y1="0" x2="794.504" y2="581.906" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="1" rotate_angle="0" x1="0" y1="0" x2="581.906" y2="136.866" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="2" rotate_angle="0" x1="0" y1="0" x2="547.89" y2="689.622" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
        <page_item number="3" rotate_angle="0" x1="0" y1="0" x2="795.921" y2="569.15" crop_margin="33,33,33,33" bg_disabled="false" page_type="0"/>\r
    </pages>\r
    <action_table>\r
        <action>ChangeLanguage_Chinese</action>\r
        <action>ChangeLanguage_English</action>\r
        <action>ChangeLanguage_Japanese</action>\r
        <action>Toggle_Language</action>\r
        <action>Custom</action>\r
        <action>DebugEnd</action>\r
        <action>DebugStart</action>\r
        <action>Play</action>\r
        <action>RecordEnd</action>\r
        <action>RecordPlay</action>\r
        <action>RecordStart</action>\r
        <action>StartRecord &gt;&gt;TmpFile</action>\r
        <action>PlayEx</action>\r
        <action>Stop</action>\r
        <action>VolumeDown</action>\r
        <action>VolumeUp</action>\r
        <action>ContinuePlay</action>\r
        <action>Icon</action>\r
        <action>Action1</action>\r
        <action>Action2</action>\r
        <action>Action3</action>\r
        <action>Action4</action>\r
        <action>Action5</action>\r
        <action>Action6</action>\r
        <action>Action7</action>\r
        <action>Action8</action>\r
        <action>Action9</action>\r
        <action>Action10</action>\r
        <action>Answer1</action>\r
        <action>Answer2</action>\r
        <action>Question</action>\r
        <action>Q&amp;A</action>\r
        <action>UserAnswer</action>\r
        <action>CustomDraw</action>\r
        <action>NcodeBarcode</action>\r
        <action>NcodeLabel</action>\r
    </action_table>\r
    <symbols>\r
        <symbol page="0" page_name="001" type="Rectangle" x="635.115" y="100.026" width="24.6974" height="23.762" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{db3096bf-9ac1-4e23-89b9-d49c524146be}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="447.48" y="98.8845" width="23.816" height="23.9388" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8fc35fde-8969-4f91-b6f9-8c452218d699}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="134.128" y="98.9422" width="24.1052" height="24.2027" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{591082ec-fa85-4739-9338-8e13e09335f4}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="666.921" y="99.7877" width="24.2817" height="24.3212" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{70abfbb8-a58a-48cb-b7de-cc6f9b82df5f}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="102.726" y="98.8755" width="25.0806" height="24.7517" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3b75ad2e-9a51-4add-a3a2-4d51f118c7dd}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="415.442" y="100.231" width="24.8289" height="23.5563" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{bf71813a-5108-4e41-a1a0-428a3bba4e85}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="165.532" y="100.389" width="24.3944" height="23.3989" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5e6eb36a-83cb-4a37-8954-6a5b7c7eb4dd}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="572.769" y="98.9647" width="24.3944" height="24.7426" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7f5d152f-b5bc-4134-838f-863f1e63ab16}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="510.045" y="99.7687" width="24.5071" height="23.5369" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{89d15dbe-9ec5-4aac-970e-14a783917733}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="290.912" y="99.9257" width="24.0534" height="23.3795" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{033966db-9140-4ea1-aa2d-949a447eb721}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="258.935" y="99.5047" width="24.6835" height="24.2027" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{df326055-92a9-40e1-95ff-3d3a2354e2fb}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="227.509" y="99.4857" width="24.8769" height="24.1833" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a0f6eef5-e3cc-43e0-8844-42dcb1b5199a}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="385.145" y="99.5047" width="23.4581" height="24.2027" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c2dda4b0-c2a3-475a-b86a-9ad70d5bbf77}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="541.248" y="99.4435" width="24.0064" height="23.7814" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6d7a923f-4968-4845-82f0-0c8afa81fafb}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="196.91" y="99.9257" width="24.3623" height="23.3795" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{05cc02b6-91b9-4f05-8852-513672b8539f}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="322.018" y="99.5047" width="24.7764" height="23.8008" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d927f43a-67b1-410e-b959-9a932902204c}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="478.681" y="99.5237" width="24.363" height="24.1833" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f4cc219b-4093-45a1-a0eb-230062c7f357}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="352.914" y="99.4435" width="24.7444" height="23.7814" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c395a823-b896-489c-bbaa-0ecdfd6f33b8}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="0" page_name="001" type="Rectangle" x="603.719" y="99.1927" width="24.7108" height="24.1127" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{84a1b32d-e262-42ab-b4f8-802999cd59fd}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="278.432" y="71.408" width="24.7444" height="23.7814" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9ac34ecc-cc9d-4ecb-8d48-ab9795cbf00f}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="136.428" y="71.408" width="23.6532" height="23.703" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b607d0ed-4699-4186-bd31-0c12ffd60ec1}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="107.715" y="71.7192" width="24.3944" height="23.3989" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2de78e4c-7548-453f-a300-397a90455651}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="307.663" y="70.987" width="23.4581" height="24.2027" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{74357cf4-8afc-4045-8f44-a64a3bbd1018}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="477.805" y="71.447" width="23.5373" height="23.664" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{03fb4556-980a-459a-af31-750711240222}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="392.199" y="71.006" width="24.363" height="24.1833" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8a6ed322-4989-4d18-972f-b43388402ce9}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="449.248" y="71.408" width="24.0064" height="23.7814" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{628d99cb-5eb5-49ea-b59d-08f81d2f44d5}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="505.237" y="71.675" width="25.7236" height="23.8111" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d014350a-df31-4b2c-8597-ce9ecef391ab}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="363.998" y="70.849" width="24.8186" height="24.5969" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{26140fcc-b38d-4799-bd96-d1d56cc93c87}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="221.43" y="71.408" width="24.72" height="24.3728" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{135d8a37-272a-4042-9964-49c2deaf2961}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="335.442" y="71.231" width="24.2384" height="24.5498" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e0155eb0-16ea-47cb-a79e-366d9c777441}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="420.598" y="71.251" width="23.8116" height="23.86" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c02464d4-ad79-4354-9729-1f6e7d981e23}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="164.509" y="70.968" width="24.8769" height="24.1833" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{efb265fc-824a-4fef-a0c9-f2175d2b9a84}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="250.053" y="71.987" width="24.7764" height="23.8008" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6e75d7f6-01c0-4690-9c26-711e95afa20f}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="50.726" y="70.84" width="25.0806" height="24.7517" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{1a56e84d-9c2e-4c81-ac64-36c80482b13f}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="79.646" y="71.389" width="24.1052" height="24.2027" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{6fd52814-a3e3-4240-9c1e-f45b8fd493ae}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="1" page_name="002" type="Rectangle" x="193.453" y="70.987" width="24.6835" height="24.2027" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a3723e23-9986-44a6-9692-f05298a8aee2}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="98.9006" y="236.585" width="28.8965" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d6052318-ada8-42ae-8440-2c554332b4d4}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="62.1556" y="304.955" width="27.0613" height="27.3172" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{765b4c9a-23a9-492a-b808-e8d8b3c92df5}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="99.868" y="95.6052" width="28.8936" height="27.8516" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a7747038-9c08-4d14-8c35-f9cef29ff2b1}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.5203" y="95.123" width="28.2143" height="28.3338" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{db80c41b-e722-49e1-b192-a360d3ea8135}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="98.9918" y="269.751" width="28.8052" height="28.764" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{112f88fc-5d9f-4ffa-91ad-b5a80f2faccd}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.8052" y="270.233" width="29.3762" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{813f2483-d2be-4e9b-a15a-f08897d87e1f}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.927" y="236.621" width="28.772" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{317a716e-7d9d-41f3-91a0-3604bb8e769a}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="80.4066" y="202.569" width="28.5826" height="28.4302" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c15bde93-a1a8-4366-ba70-e44113eff7c9}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="138.262" y="270.233" width="28.1154" height="29.2462" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ef471184-c0f7-445b-bcb6-ae33a2c7ccc3}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="100.062" y="138.147" width="28.2174" height="28.7121" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3cf9fb0d-a8c7-43f5-87d5-12bbd840f904}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="99.4749" y="303.991" width="28.3222" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{cdcaa130-15b5-4643-9454-e14e15c4c6c2}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="137.355" y="237.068" width="28.5396" height="28.1715" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{efda207e-41be-415a-b616-23fb1ae33dac}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.6144" y="138.147" width="28.1202" height="28.2299" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8b2fe3c1-d5e9-40c1-9e2b-8cc1fb756b11}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.599" y="95.786" width="28.2253" height="28.1531" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{047096e9-540b-46a6-afbe-e8e460691f65}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.358" y="138.396" width="28.9482" height="28.9454" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9a16b10c-1058-4f2d-83c1-9ae3b8042626}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="116.97" y="202.59" width="29.1525" height="27.927" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ab0cc6cd-5d58-4496-bbf6-94588703ec60}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="137.32" y="304.473" width="29.0569" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f4159ae4-5a65-460b-8230-9f65cb5e13e6}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="259.491" y="236.585" width="28.8965" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ad6d9adf-cb29-4a7e-b900-1eed27281ec2}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.652" y="138.147" width="28.2174" height="28.7121" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d0316c2b-1055-4d31-829a-b6494be90192}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.746" y="303.99" width="29.0257" height="27.7996" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{821f715e-f0e1-4049-b0f8-7caf0959aac6}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="259.582" y="269.751" width="28.8052" height="28.764" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f77a870a-61de-4776-9001-9a03036127c0}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="278.56" y="202.59" width="29.1525" height="27.927" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ff34094b-187c-4fb8-a27e-840f3fa8bd9a}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="299.948" y="138.396" width="28.9482" height="28.9454" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d86122d1-6ab6-4a32-b084-ff24856e7142}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.065" y="303.991" width="28.3222" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{addefe97-c08f-4907-8c7c-2e935b971823}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.111" y="95.123" width="28.2143" height="28.3338" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0b3d70af-8220-444a-983f-0cb19442d038}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="240.997" y="202.569" width="28.5826" height="28.4302" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{00fb9932-f545-4bd2-9750-b3ac73507083}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="300.189" y="95.786" width="28.2253" height="28.1531" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c1ade05d-1704-40f7-b06f-ff495246e349}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.517" y="236.621" width="28.772" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{fc5002f9-1b47-493c-94e3-f7f2e919f7d8}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.458" y="95.6052" width="28.8936" height="27.8516" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d0cfd489-5149-4ee1-9f4e-d17a44303e54}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.205" y="138.147" width="28.1202" height="28.2299" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{527a624f-419e-49d9-8f40-d31e434beb35}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="298.852" y="270.233" width="28.1154" height="29.2462" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{02db05a1-a8c2-4c1a-81ee-6398d209123f}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="297.91" y="304.473" width="29.0569" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{80f3fdaf-effb-43fe-ad66-822d8c0302b6}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="297.945" y="237.068" width="28.5396" height="28.1715" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9193c391-f42c-4315-a706-4bbec8de2005}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.395" y="270.233" width="29.3762" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d6ff2b81-caf2-450c-81e0-470a31ecea5b}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="402.07" y="202.569" width="28.5826" height="28.4302" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a702d062-a8f4-407d-a49f-cd05ce1ce3d7}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.925" y="270.233" width="28.1154" height="29.2462" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8ec181a8-2d25-48d9-8867-ca476f59069d}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.138" y="303.991" width="28.3222" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{646b0029-a468-4499-9fc3-b8c55b488400}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="439.633" y="202.59" width="29.1525" height="27.927" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5c64f196-18a2-4232-a469-cb5b4fa5b7b6}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.531" y="95.6052" width="28.8936" height="27.8516" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{887a27be-2042-45b1-9859-226a63049a96}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="461.262" y="95.786" width="28.2253" height="28.1531" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{670fbbc3-4115-40be-b4da-bf6c3a69003d}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="420.564" y="236.585" width="28.8965" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0e28b669-0e72-405a-9805-5283487ee832}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.018" y="237.068" width="28.5396" height="28.1715" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8280292e-7e7f-4c8a-bf7f-35508bac061a}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.468" y="270.233" width="29.3762" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{aa23fab4-1b59-4e84-8512-f194c3917c7a}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="461.021" y="138.396" width="28.9482" height="28.9454" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{46e9216f-be03-4cdc-a190-f277637935bf}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.725" y="138.147" width="28.2174" height="28.7121" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d22d6a6b-48e7-4bfc-9a8a-1af88940c6dc}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.59" y="236.621" width="28.772" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{de687f22-9dd7-40d8-91f8-4d30e1220f5b}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="458.983" y="304.473" width="29.0569" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{94c40c0c-aca6-4d91-b5ec-5f38571d6631}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.184" y="95.123" width="28.2143" height="28.3338" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{23bccbc6-8c37-49b9-9819-85abe4ec185f}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.278" y="138.147" width="28.1202" height="28.2299" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{452f9687-4bf0-4cbc-ab92-ccbcc0f0cf38}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="420.655" y="269.751" width="28.8052" height="28.764" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5458828d-982e-4d61-b223-76b283310f5c}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.819" y="303.99" width="29.0257" height="27.7996" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ebcd2f60-e83f-43d9-a58d-12400d366b5b}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="80.4067" y="506.871" width="28.5826" height="28.4302" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0f40b52b-d213-4c34-9f64-4231e4f01995}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="138.262" y="574.535" width="28.1154" height="29.2462" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b33d36f8-d0ed-41e5-8059-ebcc29e77909}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="99.4747" y="608.293" width="28.3222" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0bff8618-c4f7-4e12-8c29-273558333734}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="117.97" y="506.892" width="28.6352" height="28.4092" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{321fb922-b8f1-40aa-8f3c-90fb4bc8e2dd}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="99.8677" y="399.907" width="28.8936" height="27.8516" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{3ec4896b-65a3-49ed-a556-596251089b3f}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.599" y="400.088" width="28.2253" height="28.1531" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8238fb12-b0ee-47fd-b8e1-06e8a5b15dbf}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="98.9007" y="540.887" width="28.8965" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8ea4e8d9-e01e-4aaf-b3d8-469ade7722fe}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="137.355" y="541.37" width="28.5396" height="28.1715" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{57ef51eb-12d3-46e4-a9d0-0f5196b4f9ee}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.8047" y="574.535" width="29.3762" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e6560ea2-a13e-4229-847e-e0c5e8cfc269}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="139.358" y="442.698" width="28.9482" height="28.9454" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2ba6cc45-87ee-4e07-a63b-52951e5370d7}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="100.062" y="442.449" width="28.2174" height="28.7121" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{91e11d7d-6238-42d4-a6be-5a92162fed3a}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.9267" y="540.923" width="28.772" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{30ab75f3-397f-43da-943d-14e9f7c019cc}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="137.32" y="608.775" width="29.0569" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{75fab8d9-a48e-42ae-9242-05cd3552552f}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.5207" y="399.425" width="28.2143" height="28.3338" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4c0dc264-f6e6-4a26-8739-b430b1fa6729}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="60.6147" y="442.449" width="28.1202" height="28.2299" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{cb597c88-f383-40eb-9395-56f3608004c3}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="98.9917" y="574.053" width="28.8052" height="28.764" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{9b963e97-1251-470a-a062-ba8eed6c26f7}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="61.1557" y="608.292" width="29.0257" height="27.7996" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{cdbca442-fb7a-45af-8104-1d5cbe43741e}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="241.479" y="506.871" width="28.5826" height="28.4302" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d71be404-3b18-4a45-8053-8160eebc3727}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="299.334" y="574.535" width="28.1154" height="29.2462" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d84c39f6-9570-4bf2-88a0-fcb71d1c6709}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.547" y="608.293" width="28.3222" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4e0bfc4a-d5cd-4565-ba80-bf4f3dbf9dbf}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="279.042" y="506.892" width="29.1525" height="27.927" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5503f73f-8312-4b7e-9ebf-186ee05911c3}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.94" y="399.907" width="28.8936" height="27.8516" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2bc00864-a119-439b-808b-bdb84c313730}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="300.671" y="400.088" width="28.2253" height="28.1531" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{17cd5d42-51c2-4877-b694-4748aae8b3ba}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="259.973" y="540.887" width="28.8965" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b145ab44-095d-4750-96a4-6b6f2d7bdc5a}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="298.427" y="541.37" width="28.5396" height="28.1715" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8f1c0e18-9341-41fd-8a41-b347f9bb6a0e}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.877" y="574.535" width="29.3762" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{348e3c53-d4e6-424f-a410-5ef829e94ff5}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="300.43" y="442.698" width="28.9482" height="28.9454" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{89278c38-7c98-420c-980e-42e7f32cae08}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="261.134" y="442.449" width="28.2174" height="28.7121" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2cf265ca-0783-4a9a-a68c-fe4537042c86}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.999" y="540.923" width="28.772" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2435d1da-ce39-4362-bf0e-025f5ee9e9ea}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="298.392" y="608.775" width="29.0569" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{96bd3fb3-804d-4774-b71c-da66f2b9d4a9}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.593" y="399.425" width="28.2143" height="28.3338" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b36a17ad-181a-44b1-947d-f8d4ba91f9d3}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="221.687" y="442.449" width="28.1202" height="28.2299" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{bbce114f-e03d-4fd8-963b-33a10514cd91}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="260.064" y="574.053" width="28.8052" height="28.764" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8c935705-93c0-42fe-a5b4-3381b78e46ca}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="222.228" y="608.292" width="29.0257" height="27.7996" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c1c29b00-a261-41dc-b207-4553bd2783ce}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="402.07" y="506.871" width="28.5826" height="28.4302" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c683d4b9-6f41-414d-a26d-7021d7392f7d}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.925" y="574.535" width="28.1154" height="29.2462" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{5de9e0c9-2f06-425e-9078-8e0b960ab3bd}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.138" y="608.293" width="28.3222" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{85b6b6ee-1c27-4257-b073-e6831c1a1ed7}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="439.633" y="506.892" width="29.1525" height="27.927" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d582d78b-34e7-4bf8-8df3-6e46c3c08baf}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.531" y="399.907" width="28.8936" height="27.8516" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4f33cb7e-fd15-4167-b7d5-aa6f2c3bf60d}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="461.262" y="400.088" width="28.2253" height="28.1531" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0403dacb-0fcf-441b-9fd3-bc988f777e00}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="420.564" y="540.887" width="28.8965" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4b445df1-600a-40e4-b5ff-64d48be99552}</id>\r
            <command name="" action="Custom" param="strokesize_2"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="459.018" y="541.37" width="28.5396" height="28.1715" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{06f45b86-fbf1-49a8-9824-aa73b891c35f}</id>\r
            <command name="" action="Custom" param="strokesize_3"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.468" y="574.535" width="29.3762" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4aa31b27-423d-4798-84f0-2c1c4275f49a}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="461.021" y="442.698" width="28.9482" height="28.9454" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{2475a17e-0d79-4cb1-950c-d9108fbf6666}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="421.725" y="442.449" width="28.2174" height="28.7121" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{86d8fec6-1fe4-4c8b-a725-926afab331ce}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.59" y="540.923" width="28.772" height="27.6892" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{4580d70f-c7e2-47e2-982e-7fbed70ff27f}</id>\r
            <command name="" action="Custom" param="strokesize_1"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="458.983" y="608.775" width="29.0569" height="27.7994" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{fd1f6b2b-7e0d-4dac-b07b-c6ddc68f1263}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.184" y="399.425" width="28.2143" height="28.3338" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{008bc488-2417-46fa-aea2-d07ff6202d88}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.278" y="442.449" width="28.1202" height="28.2299" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{dd3d399d-5f49-4842-bccf-d66202a52125}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="420.655" y="574.053" width="28.8052" height="28.764" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ed70e0f4-0acd-41a0-89f7-59102129242b}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="2" page_name="003" type="Rectangle" x="382.819" y="608.292" width="29.0257" height="27.7996" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{dc1a0336-6fd7-466c-9c8e-ca6dec7ed18e}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="198.42" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c8256709-35f9-4e19-87a5-576f77bd3195}</id>\r
            <command name="" action="Custom" param="erase_brush"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="167.231" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c3fda046-3e76-47da-86f9-3b0762cfc506}</id>\r
            <command name="" action="Custom" param="redo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="135.934" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0bf5fddd-1e6c-4e90-a678-3d3cb42b2f13}</id>\r
            <command name="" action="Custom" param="undo"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="104.383" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a2afa2cd-0814-4bf9-b715-6f96f1615507}</id>\r
            <command name="" action="Custom" param="finish"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="73.1473" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f7749e59-306f-4c78-8c5e-3c57d755cbf5}</id>\r
            <command name="" action="Custom" param="record"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="230.269" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{eef20b72-c2a3-46fd-bc31-ea124a0218de}</id>\r
            <command name="" action="Custom" param="erase_all"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="260.927" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{1f480589-de40-4150-9b1e-b7c383a3e43e}</id>\r
            <command name="" action="Custom" param="zoom_in"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="292.066" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{12ec05d6-350d-492a-99b4-d1bbd7aa7688}</id>\r
            <command name="" action="Custom" param="zoom_out"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="323.774" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{184c4c6e-a2f4-4999-a5fb-3dc973ee72b0}</id>\r
            <command name="" action="Custom" param="fit"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="354.806" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7e67acd1-beb6-40e5-9a93-a729d27aeee9}</id>\r
            <command name="" action="Custom" param="full"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="417.359" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{bae90b76-dd3a-4ff5-91fd-9bedc33674e0}</id>\r
            <command name="" action="Custom" param="star"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="386.26" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ad87da6e-7503-4211-8c2c-8e5a262d85a8}</id>\r
            <command name="" action="Custom" param="applause"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="448.69" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{79551385-db5d-4259-b6fc-147423829613}</id>\r
            <command name="" action="Custom" param="drum"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="480.168" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ce2a69ed-d278-42ea-a5c3-7e6dc60cb688}</id>\r
            <command name="" action="Custom" param="correct"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="542.477" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7d313aaa-a694-4b18-b1a0-a297b028881d}</id>\r
            <command name="" action="Custom" param="fail"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="511.506" y="49.7967" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b6e92913-579b-49fe-8f8d-d10abde2ea46}</id>\r
            <command name="" action="Custom" param="wrong"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="104.383" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ac535324-abdb-4c1b-b9c0-b1bbe7aae74b}</id>\r
            <command name="" action="Custom" param="strokesize_down"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="73.4775" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d5b2e883-0c93-4550-8125-3a2f920f433f}</id>\r
            <command name="" action="Custom" param="pen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="166.231" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{92b08766-95aa-45b2-b45a-9b63d30440af}</id>\r
            <command name="" action="Custom" param="highlighter"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="135.934" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{e3d9d193-d77d-4f47-aa22-b59783cdfd6d}</id>\r
            <command name="" action="Custom" param="strokesize_up"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="511.506" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{58da9c6f-752a-4ce4-b423-96e499620654}</id>\r
            <command name="" action="Custom" param="previous"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="449.69" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{1bfeddb3-1c78-425b-8c1b-5877d7e03f5a}</id>\r
            <command name="" action="Custom" param="camopacity_up"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="292.451" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{f3e7c9c7-6039-4b28-b4db-69a8e1b86739}</id>\r
            <command name="" action="Custom" param="lightblue"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="418.404" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{0308d840-81be-4dda-a3a4-888af5e0b4e9}</id>\r
            <command name="" action="Custom" param="camopacity_down"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="388.301" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{b2082fef-1343-47ae-9541-5a8d6e209a78}</id>\r
            <command name="" action="Custom" param="camera"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="260.643" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{c0233a2f-d4c7-4577-8486-c225dc17ad47}</id>\r
            <command name="" action="Custom" param="green"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="478.168" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{d9ffdb96-adc2-4bc4-ad91-b1b2f13d9019}</id>\r
            <command name="" action="Custom" param="screen"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="355.526" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{72e274d8-1eb9-48c3-be10-1f42d23c1989}</id>\r
            <command name="" action="Custom" param="white"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="323.824" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{7b9fa950-2cc1-404d-888d-b815cbf9f415}</id>\r
            <command name="" action="Custom" param="black"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="542.477" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{8a90ff7f-f6f7-4298-abdf-c29eb82e2024}</id>\r
            <command name="" action="Custom" param="next"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="229.859" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{a91bc228-fdb6-48d1-b550-b02dfbebe03b}</id>\r
            <command name="" action="Custom" param="yellow"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol page="3" page_name="004" type="Rectangle" x="198.385" y="86.1867" width="22" height="22" lock="1" resource_type="" resource_id="">\r
            <name></name>\r
            <id>{ab4e674c-20fd-4ec7-bd93-b8b95793f0a9}</id>\r
            <command name="" action="Custom" param="red"/>\r
            <language_resources>\r
                <language resource_country="english" resource_type="" resource_id=""/>\r
                <language resource_country="chinese" resource_type="" resource_id=""/>\r
                <language resource_country="japanese" resource_type="" resource_id=""/>\r
            </language_resources>\r
            <matching_symbols previous="" next=""/>\r
        </symbol>\r
        <symbol_names><![CDATA[\r
]]></symbol_names>\r
    </symbols>\r
    <resources>\r
        <resource type="Folder" editable="yes" removable="yes" ref_count="0">\r
            <name>Resources</name>\r
            <id>{8da64ecd-5778-424c-981b-063916017818}</id>\r
            <path></path>\r
            <file></file>\r
            <resource type="Folder" editable="yes" removable="yes" ref_count="0">\r
                <name>Resources</name>\r
                <id>{b8d4e27b-5cfb-4c65-9582-0b17837ab55f}</id>\r
                <path></path>\r
                <file></file>\r
            </resource>\r
        </resource>\r
    </resources>\r
    <palette/>\r
</nproj>\r
`});var Ss=le(dr=>{"use strict";var Gr=dr&&dr.__awaiter||function(_,a,t,u){function g(m){return m instanceof t?m:new t(function(f){f(m)})}return new(t||(t=Promise))(function(m,f){function x(T){try{D(u.next(T))}catch(I){f(I)}}function S(T){try{D(u.throw(T))}catch(I){f(I)}}function D(T){T.done?m(T.value):g(T.value).then(x,S)}D((u=u.apply(_,a||[])).next())})},ia=dr&&dr.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(dr,"__esModule",{value:!0});dr.isPUI=Vt;dr.isPUIOnPage=Wt;var fe=ia(vs()),Mt=ia(ws()),Ut=ia(Cs()),qt=ia(Rs()),Bt=ia(Ps()),_e=.148809523809524,Gt=[Mt.default,Ut.default,qt.default,Bt.default],bo=null;function Vt(_){let{owner:a,book:t,page:u}=_;return a===27&&t===161&&u===1||a===1013&&(t===1||t===1116)}function Wt(_,a,t){let u={section:_.section,owner:_.owner,book:_.note,page:_.page},g=ca(u),m=Ta.getInstance();if(Object.keys(m._onlyPageSymbols).includes(g)){let x={section:u.section,owner:u.owner,note:u.book,page:u.page},S={x:a,y:t};return m.checkPuiCommand(x,S)}return!1}function ca(_,a="."){if(_){let{section:t,owner:u,book:g,page:m}=_;return m!==void 0?`${t}${a}${u}${a}${g}${a}${m}`:g!==void 0?`${t}${a}${u}${a}${g}`:u!==void 0?`${t}${a}${u}`:t!==void 0?`${t}`:`${t}${a}${u}${a}${g}${a}${m}`}return`${_}`}function zt(_,a){let{x:t,y:u}=_,g=!1;for(let m=0,f=a.length-1,x=a.length;m<x;f=m++){let{x:S,y:D}=a[m],{x:T,y:I}=a[f];D>u!=I>u&&t<(T-S)*(u-D)/(I-D)+S&&(g=!g)}return g}function Ht(_,a){return _.x>=a.left&&_.x<=a.left+a.width&&_.y>=a.top&&_.y<=a.top+a.height}function Xt(_,a){return Math.pow(_.x-a.x,2)/Math.pow(a.width,2)+Math.pow(_.y-a.y,2)/Math.pow(a.height,2)<=1}var Ta=class _{constructor(){this._pageSymbols={},this._onlyPageSymbols={},this._onlyPageResources={},this._onlyPageSymbolFlag=!1,this.readPredefinedSymbolsByXML=()=>Gr(this,void 0,void 0,function*(){for(let a of Gt){let{symbols:t}=yield this.getPuiXML(a);for(let u of t){let g=ca(u.sobp);this._pageSymbols[g]||(this._pageSymbols[g]=[]),this._pageSymbols[g].push(u)}}}),this.readPageSymbols=(a,t)=>Gr(this,void 0,void 0,function*(){let{symbols:u,resources:g}=yield this.getPuiXML(a);this._onlyPageSymbols={};for(let m=0,f=u.length;m<f;m++){let x=u[m];if(x.sobp.page===t){let S=ca(x.sobp);this._onlyPageSymbols[S]||(this._onlyPageSymbols[S]=[]),this._onlyPageSymbols[S].push(x)}}Object.keys(g).length&&(this._onlyPageResources=g)}),this.fetchOnlyPageSymbols=(a,t)=>Gr(this,void 0,void 0,function*(){let u=Object.keys(this._onlyPageSymbols)[0],g=ca(t);u!==g&&this.readPageSymbols(a,t.page)}),this.isValidResourceIdFormat=a=>{let t=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;return/^\{.*\}$/.test(a)||t.test(a)},this.checkPuiCommand=(a,t)=>{this._onlyPageSymbolFlag=!0;let u=this.getPuiCommand_sync(a,t);return u&&!/^qv/i.test(u)?!0:(this._onlyPageSymbolFlag=!1,!1)},this.getPuiCommand=(a,t,u)=>Gr(this,void 0,void 0,function*(){yield this._ready;let g=this.getPuiCommand_sync(a,{x:t,y:u});if(g)return this._onlyPageSymbolFlag=!1,this.isValidResourceIdFormat(g)?this._onlyPageResources[g]:g}),this.getPuiCommand_sync=(a,t)=>{let u={section:a.section,owner:a.owner,book:a.note,page:a.page},g;this._onlyPageSymbolFlag?g=this._onlyPageSymbols:g=this._pageSymbols;let m=g[ca(u)];if(m)for(let f of m)switch(f.type){case"Rectangle":{if(Ht(t,f.rect_nu))return f.command;break}case"Ellipse":{if(Xt(t,f.ellipse_nu))return f.command;break}case"Polygon":{if(zt(t,f.polygon))return f.command;break}}},this.getPuiXML=a=>Gr(this,void 0,void 0,function*(){var t,u,g;let m=(u=(t=a?.trim)===null||t===void 0?void 0:t.call(a))!==null&&u!==void 0?u:"",x=m.startsWith("<?xml")||m.startsWith("<nproj")||m.startsWith("<")?a:yield(yield fetch(a)).text(),S=(0,fe.default)(x).find("book"),D=S.find("title").text(),T=S.find("author").text(),I=parseInt(S.find("section").text(),10),G=parseInt(S.find("owner").text(),10),E=parseInt(S.find("code").text(),10),A=parseInt(S.find("start_page").text(),10),L=S.find("segment_info").attr("ncode_start_page");L&&(A=parseInt(L,10));let B=(g=S.find("extra_info"))===null||g===void 0?void 0:g.text(),X;if(X){let Ge=B.split("=");X={},X[Ge[0]]=Ge[1]}let Se=(0,fe.default)(x).find("pdf").find("path").text(),Be=(0,fe.default)(x).find("pages"),n=parseInt(Be.attr("count")||"",10),me={book:{title:D,author:T,section:I,owner:G,book:E,start_page:A,extra_info:X},pdf:{filename:Se,numPages:n},pages:new Array(n),symbols:[],resources:{}};Be.find("page_item").each((Ge,Ce)=>{let Ve=(0,fe.default)(Ce),ke=parseInt(Ve.attr("number")||"index",10),tr={section:I,owner:G,book:E,page:A+ke},ie={left:parseFloat(Ve.attr("x1")||"0"),top:parseFloat(Ve.attr("y1")||"0"),right:parseFloat(Ve.attr("x2")||"0"),bottom:parseFloat(Ve.attr("y2")||"0")},Xe=(Ve.attr("crop_margin")||"0,0,0,0").split(","),je={left:parseFloat(Xe[0]),top:parseFloat(Xe[1]),right:parseFloat(Xe[2]),bottom:parseFloat(Xe[3])},Ke={width:Math.round(ie.right-je.right)-(ie.left+je.left),height:Math.round(ie.bottom-je.bottom)-(ie.top+je.top)},Tr={Xmin:(ie.left+je.left)*_e,Ymin:(ie.top+je.top)*_e,Xmax:(ie.left+Ke.width)*_e,Ymax:(ie.top+Ke.height)*_e},br={sobp:tr,size_pu:Ke,nu:Tr,whole:{x1:ie.left,x2:ie.right,y1:ie.top,y2:ie.bottom},crop_margin:je};me.pages[ke]=br});let Hr=(0,fe.default)(x).find("symbols").find("symbol");(0,fe.default)(Hr).each(function(Ge,Ce){let ke=parseInt((0,fe.default)(Ce).attr("page")||"0",10)+A,tr={section:I,owner:G,book:E,page:ke},ie=(0,fe.default)(Ce).attr("type")||"",fr=parseFloat((0,fe.default)(Ce).attr("x")||""),Xe=parseFloat((0,fe.default)(Ce).attr("y")||""),je=parseFloat((0,fe.default)(Ce).attr("width")||""),Ke=parseFloat((0,fe.default)(Ce).attr("height")||""),Tr=parseInt((0,fe.default)(Ce).attr("lock")||""),br=(0,fe.default)(Ce).find("command").attr("param"),Xr=(0,fe.default)(Ce).find("extra").attr("param")||"";switch(ie){case"Rectangle":{let xr={type:ie,command:br,sobp:tr,rect_nu:{left:fr*_e,top:Xe*_e,width:je*_e,height:Ke*_e},extra:Xr};me.symbols.push(xr);break}case"Ellipse":{let xr={type:ie,command:br,sobp:tr,ellipse_nu:{x:fr*_e,y:Xe*_e,width:je*_e,height:Ke*_e},extra:Xr};me.symbols.push(xr);break}case"Custom":{let xr={type:ie,command:br,sobp:tr,custom_nu:{left:fr*_e,top:Xe*_e,width:je*_e,height:Ke*_e,lock:Tr===1},extra:Xr};me.symbols.push(xr);break}default:throw new Error(`symbol type(${ie} is not "Rectangle" nor "Ellipse"`)}});let ne=(0,fe.default)(x).find("resources").find("resource");return(0,fe.default)(ne).each((Ge,Ce)=>{let Ve=(0,fe.default)(Ce).find("id").text(),ke=(0,fe.default)(Ce).find("path").text();Ve&&ke&&(me.resources[Ve]=ke)}),me}),this.getPuiJSON=a=>Gr(this,void 0,void 0,function*(){let t=[],u=a.nproj,g=u.book,m=parseInt(g[0].section.toString()),f=parseInt(g[0].owner.toString()),x=parseInt(g[0].code.toString()),S=parseInt(g[0].start_page[0]._),D=u.pages,T=parseInt(D[0].$.count);return u.symbols[0].symbol.forEach(function(E){let A=parseInt(E.$.page),re=E.$.type,L=parseFloat(E.$.x),B=parseFloat(E.$.y),X=parseFloat(E.$.width),be=parseFloat(E.$.height),Se=E.command[0].$.param,Be=A+S,n={section:m,owner:f,book:x,page:Be};switch(re){case"Rectangle":{let me={type:re,command:Se,sobp:n,rect_nu:{left:L*_e,top:B*_e,width:X*_e,height:be*_e}};t.push(me);break}case"Ellipse":{let me={type:re,command:Se,sobp:n,ellipse_nu:{x:L*_e,y:B*_e,width:X*_e,height:be*_e}};t.push(me);break}default:throw new Error(`symbol type(${re} is not "Rectangle" nor "Ellipse"`)}}),t}),this._ready=this.readPredefinedSymbolsByXML()}static getInstance(){return bo||(bo=new _),bo}get ready(){return this._ready}};dr.default=Ta});var ko=le(Vr=>{"use strict";var xo=Vr&&Vr.__awaiter||function(_,a,t,u){function g(m){return m instanceof t?m:new t(function(f){f(m)})}return new(t||(t=Promise))(function(m,f){function x(T){try{D(u.next(T))}catch(I){f(I)}}function S(T){try{D(u.throw(T))}catch(I){f(I)}}function D(T){T.done?m(T.value):g(T.value).then(x,S)}D((u=u.apply(_,a||[])).next())})};Object.defineProperty(Vr,"__esModule",{value:!0});Vr.unzipAsync=Kt;Vr.deflateAsync=$t;function Es(){try{let _=Kn("zlib");return _?.deflate&&_?.unzip?_:null}catch{return null}}function js(_,a){return xo(this,void 0,void 0,function*(){let{mode:t,format:u}=a,g=globalThis,m=t==="compress"?g.CompressionStream:g.DecompressionStream;if(!m)throw new Error(`${t==="compress"?"CompressionStream":"DecompressionStream"} is not available`);let f=new Blob([_]).stream().pipeThrough(new m(u)),x=yield new Response(f).arrayBuffer();return new Uint8Array(x)})}function Kt(_){return xo(this,void 0,void 0,function*(){let a=Es();if(a)return new Promise((g,m)=>{a.unzip(_,(f,x)=>{if(f){m(f);return}g(new Uint8Array(x))})});let u=_.length>=2&&_[0]===31&&_[1]===139?"gzip":"deflate";return js(_,{mode:"decompress",format:u})})}function $t(_){return xo(this,arguments,void 0,function*(a,t=9){let u=Es();return u?new Promise((g,m)=>{u.deflate(a,{level:t},(f,x)=>{if(f){m(f);return}g(new Uint8Array(x))})}):js(a,{mode:"compress",format:"deflate"})})}});var Ds=le(Je=>{"use strict";var Qt=Je&&Je.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),Yt=Je&&Je.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),Wr=Je&&Je.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&Qt(t,a,u[g]);return Yt(t,a),t}})(),Da=Je&&Je.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(Je,"__esModule",{value:!0});var ga=Wr(Pa()),Ts=ps(),Jt=Wr(ta()),we=Wr(qr()),de=Da(lo()),se=Da(yo()),Me=Da(Ca()),mr=Wr(bs()),q=Wr(Er()),Zt=Da(xs()),vo=Wr(Ss()),eu=ko(),wo=class{constructor(a){this.PenHoverEvent=t=>{let u=t.GetByte();this.current.Time+=u,this.current.TimeDiff=u;let g=t.GetShort(),m=t.GetShort(),f=t.GetByte(),x=t.GetByte();g+=f*.01,m+=x*.01;let S=null;this.penSettingInfo.HoverMode&&!this.state.isStartWithDown&&(S=de.default.MakeDot(this.current,g,m,0,de.default.DotTypes.PEN_HOVER,this.state.mPenTipType,this.state.mPenTipColor,{tx:0,ty:0,twist:0})),S!=null&&this.ProcessDot(S)},this.SendDotReceiveEvent=t=>{this.penController.onDot&&(this.penController.onDot(this.penController,t),we.log("ParseDot ] X:",t.x," Y:",t.y," f:",t.f," DotType:",t.dotType," SOBP: ",t.pageInfo))},this.dotFilter=new Zt.default(this.SendDotReceiveEvent),this.penController=a,this.penVersionInfo={},this.penSettingInfo={},this.current={section:-1,owner:-1,note:-1,page:-1,Time:-1,TimeDiff:0},this.state={first:!0,mPenTipType:0,mPenTipColor:-1,isStartWithDown:!1,mDotCount:-1,reCheckPassword:!1,newPassword:null,mPrevDot:null,isBeforeMiddle:!1,isStartWithPaperInfo:!1,SessionTs:-1,EventCount:-1,isPUI:!1,cmdCheck:!1},this.mBuffer=null,this.IsEscape=!1,this.offline={mTotalOfflineStroke:-1,mReceivedOfflineStroke:0,mTotalOfflineDataSize:-1},this.IsUploading=!0}ParsePacket(a){let t=a.Cmd;if(we.log("ParsePacket",t,"0x"+t.toString(16)),we.log("ParsePacket",a.Data),a.Result>0){we.log("packet result failed",a);return}switch(t){case se.default.VERSION_RESPONSE:let u=mr.VersionInfo(a);this.penVersionInfo=u,this.penController.info=u,this.IsUploading=!1,this.state.EventCount=0,we.log("ParsePacket Version Info",u),this.penController.onMessage(this.penController,q.default.PEN_CONNECTION_SUCCESS,null),this.ReqPenStatus();break;case se.default.SHUTDOWN_EVENT:let g=a.GetByte();we.log("ParsePacket power off",g),this.penController.onMessage(this.penController,q.default.EVENT_POWER_OFF,{shutdownReason:g});break;case se.default.LOW_BATTERY_EVENT:let m=a.GetByte();this.penController.onMessage(this.penController,q.default.EVENT_LOW_BATTERY,{Battery:m});break;case se.default.ONLINE_NEW_PEN_DOWN_EVENT:this.NewPenDown(a);break;case se.default.ONLINE_NEW_PEN_UP_EVENT:this.NewPenUp(a);break;case se.default.ONLINE_PEN_UPDOWN_EVENT:this.PenUpDown(a);break;case se.default.ONLINE_PEN_DOT_EVENT:case se.default.ONLINE_NEW_PEN_DOT_EVENT:this.PenDotEvent(t,a);break;case se.default.ONLINE_PEN_HOVER_EVENT:this.PenHoverEvent(a);break;case se.default.ONLINE_PAPER_INFO_EVENT:case se.default.ONLINE_NEW_PAPER_INFO_EVENT:this.PaperInfoEvent(t,a);break;case se.default.ONLINE_PEN_ERROR_EVENT:case se.default.ONLINE_NEW_PEN_ERROR_EVENT:this.PenErrorDot(t,a);break;case se.default.SETTING_INFO_RESPONSE:let f=mr.SettingInfo(a);this.penSettingInfo=f,we.log("ParsePacket SETTING_INFO_RESPONSE",f,"first Connection?",this.state.first),this.state.first?(this.state.first=!1,this.penController.onMessage(this.penController,q.default.PEN_SETTING_INFO,f),f.Locked?this.penController.onMessage(this.penController,q.default.PEN_PASSWORD_REQUEST,{RetryCount:f.RetryCount,ResetCount:f.ResetCount}):this.penController.onMessage(this.penController,q.default.PEN_AUTHORIZED,null)):this.penController.onMessage(this.penController,q.default.PEN_SETTING_INFO,f);break;case se.default.SETTING_CHANGE_RESPONSE:let x=mr.SettingChange(a);x.result?this.penController.onMessage(this.penController,q.default.PEN_SETUP_SUCCESS,x):this.penController.onMessage(this.penController,q.default.PEN_SETUP_FAILURE,x);break;case se.default.PASSWORD_RESPONSE:let S=mr.Password(a);if(we.log("ParsePacket PASSWORD_RESPONSE",S),S.status===1){if(this.state.reCheckPassword){this.penController.onMessage(this.penController,q.default.PASSWORD_SETUP_SUCCESS,{UsingPassword:!0}),this.state.reCheckPassword=!1;break}this.penController.onMessage(this.penController,q.default.PEN_AUTHORIZED,null)}else this.state.reCheckPassword?(this.penController.onMessage(this.penController,q.default.PASSWORD_SETUP_FAILURE,null),this.state.reCheckPassword=!1):this.penController.onMessage(this.penController,q.default.PEN_PASSWORD_REQUEST,S);break;case se.default.PASSWORD_CHANGE_RESPONSE:let D=mr.PasswordChange(a);D.status===0?(this.state.reCheckPassword=!0,this.penController.InputPassword(this.state.newPassword),this.state.newPassword||this.penController.onMessage(this.penController,q.default.PASSWORD_SETUP_SUCCESS,{UsingPassword:!1})):(this.state.newPassword="",this.penController.onMessage(this.penController,q.default.PASSWORD_SETUP_FAILURE,D));break;case se.default.OFFLINE_NOTE_LIST_RESPONSE:{let E=mr.NoteList(a);this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_NOTE_LIST,E)}break;case se.default.OFFLINE_PAGE_LIST_RESPONSE:{let E=mr.PageList(a);this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_PAGE_LIST,E)}break;case se.default.OFFLINE_DATA_RESPONSE:{this.offline.mTotalOfflineStroke=a.GetInt(),this.offline.mReceivedOfflineStroke=0,this.offline.mTotalOfflineDataSize=a.GetInt();let E={isCompressed:a.GetByte()===1,stroke:this.offline.mTotalOfflineStroke,bytes:this.offline.mTotalOfflineDataSize};we.log("OFFLINE_DATA_RESPONSE ",E),this.offline.mTotalOfflineDataSize>0?this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_SEND_START,null):this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_SEND_FAILURE,null),a.Result!==0&&this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_SEND_FAILURE,null)}break;case se.default.OFFLINE_PACKET_REQUEST:this.ResOfflineData(a);break;case se.default.OFFLINE_DATA_DELETE_RESPONSE:this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_DELETE_RESPONSE,{Result:a.Result===0});break;case se.default.FIRMWARE_UPLOAD_RESPONSE:let T=a.GetByte();a.Result!==0||T!==0?(this.IsUploading=!1,this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_FAILURE,T)):T===0&&this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_STATUS,0);break;case se.default.FIRMWARE_PACKET_REQUEST:{let E={status:a.GetByte(),offset:a.GetInt()};this.ResponseChunkRequest(E.offset,E.status)}break;case se.default.ONLINE_DATA_RESPONSE:we.log("Using Note Set",a.Result),this.penController.onMessage(this.penController,q.default.PEN_USING_NOTE_SET_RESULT,{Result:a.Result===0});break;case se.default.RES_PDS:let I=mr.PDS(a);this.penController.onMessage(this.penController,q.default.RES_PDS,I);break;case se.default.PEN_PROFILE_RESPONSE:let G=mr.ProfileData(a);this.penController.onMessage(this.penController,q.default.PEN_PROFILE,G);break;default:we.log("ParsePacket: not implemented yet",a);break}}CheckEventCount(a){if(a-this.state.EventCount!==1&&(a!==0||this.state.EventCount!==255)){let t=null;if(this.state.mPrevDot!=null&&(t=this.state.mPrevDot.Clone(),t.dotType=de.default.DotTypes.PEN_ERROR),a-this.state.EventCount>1){let u="missed event count "+(this.state.EventCount+1)+"-"+(a-1);this.penController.onErrorDetected({ErrorType:q.ErrorType.InvalidEventCount,Dot:t,TimeStamp:this.state.SessionTs,ExtraData:u})}else if(a<this.state.EventCount){let u="invalid event count "+this.state.EventCount+","+a;this.penController.onErrorDetected({ErrorType:q.ErrorType.InvalidEventCount,Dot:t,TimeStamp:this.state.SessionTs,ExtraData:u})}}this.state.EventCount=a}NewPenDown(a){this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null&&this.MakeUpDot();let t=a.GetByte();this.CheckEventCount(t),this.state.isStartWithDown=!0,this.current.Time=a.GetLong(),this.state.SessionTs=this.current.Time,this.state.isBeforeMiddle=!1,this.state.isStartWithPaperInfo=!1,this.state.isPUI=!1,this.state.mDotCount=0,this.state.mPenTipType=a.GetByte()===0?q.PenTipType.Normal:q.PenTipType.Eraser,this.state.mPenTipColor=a.GetInt(),this.state.mPrevDot=null;let f=de.default.MakeDot(this.current,-1,-1,0,de.default.DotTypes.PEN_DOWN,this.state.mPenTipType,this.state.mPenTipColor,{tx:0,ty:0,twist:0});this.ProcessDot(f)}NewPenUp(a){let t=a.GetByte();this.CheckEventCount(t);let u=a.GetLong();new Date(u);let g=a.GetShort(),m=a.GetShort(),f=a.GetShort(),x=a.GetShort(),S=a.GetShort();if(this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null){let D=this.state.mPrevDot.Clone();D.dotType=de.default.DotTypes.PEN_UP;let T=null;this.state.isStartWithPaperInfo&&(T={DotCount:g,Total:m,Processed:f,Success:x,Transferred:S}),this.ProcessDot(D)}else!this.state.isStartWithDown&&!this.state.isBeforeMiddle?this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenDownPenMove,TimeStamp:-1}):this.state.isBeforeMiddle||this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenMove,TimeStamp:this.state.SessionTs});this.current.Time=-1,this.current.TimeDiff=0,this.state.SessionTs=-1,this.state.isStartWithDown=!1,this.state.isBeforeMiddle=!1,this.state.isStartWithPaperInfo=!1,this.state.isPUI=!1,this.state.mDotCount=0,this.state.mPrevDot=null}PenUpDown(a){a.GetByte()===0?(this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null&&this.MakeUpDot(),this.state.isStartWithDown=!0,this.current.Time=a.GetLong(),this.state.SessionTs=this.current.Time):(this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null?this.MakeUpDot(!1):!this.state.isStartWithDown&&!this.state.isBeforeMiddle?this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenDownPenMove,TimeStamp:-1}):this.state.isBeforeMiddle||this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenMove,TimeStamp:this.state.SessionTs}),this.state.isStartWithDown=!1,this.current.Time=-1,this.current.TimeDiff=0,this.state.SessionTs=-1),this.state.isBeforeMiddle=!1,this.state.isStartWithPaperInfo=!1,this.state.mDotCount=0,this.state.mPenTipType=a.GetByte()===0?q.PenTipType.Normal:q.PenTipType.Eraser,this.state.mPenTipColor=a.GetInt(),this.state.mPrevDot=null}PenErrorDot(a,t){if(a===se.default.ONLINE_NEW_PEN_ERROR_EVENT){let A=t.GetByte();this.CheckEventCount(A)}let u=t.GetByte();this.current.Time+=u,this.current.TimeDiff=u;let g=t.GetShort(),m=t.GetByte(),f=t.GetByte(),x=t.GetByte(),S=t.GetShort(),D=t.GetByte(),T=t.GetByte(),I=t.GetByte(),G={TimeStamp:this.current.Time,force:g,brightness:m,exposureTime:f,ndacProcessTime:x,labelCount:S,ndacErrorCode:D,classType:T,errorCount:I},E=null;this.state.mPrevDot!=null&&(E=this.state.mPrevDot.Clone(),E.dotType=de.default.DotTypes.PEN_UP),this.penController.onErrorDetected({ErrorType:q.ErrorType.ImageProcessingError,Dot:E,TimeStamp:this.state.SessionTs,ImageProcessErrorInfo:G})}PaperInfoEvent(a,t){if(a===se.default.ONLINE_NEW_PAPER_INFO_EVENT){let G=t.GetByte();this.CheckEventCount(G)}this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null&&this.MakeUpDot(!1);let u=t.GetBytes(4),g=u[3]&255,m=Jt.byteArrayToInt(new Uint8Array([u[0],u[1],u[2],0])),f=t.GetInt(),x=t.GetInt();this.current.section=g,this.current.owner=m,this.current.note=f,this.current.page=x,this.state.mDotCount=0,this.state.isStartWithPaperInfo=!0,(0,vo.isPUI)({section:g,owner:m,book:f,page:x})&&(this.state.isPUI=!0,this.state.cmdCheck=!0);let I=de.default.MakeDot(this.current,-1,-1,0,de.default.DotTypes.PEN_INFO,this.state.mPenTipType,this.state.mPenTipColor,{tx:0,ty:0,twist:0});this.ProcessDot(I)}PenDotEvent(a,t){if(a===se.default.ONLINE_NEW_PEN_DOT_EVENT){let A=t.GetByte();this.CheckEventCount(A)}let u=t.GetByte();this.current.Time+=u,this.current.TimeDiff=u;let g=t.GetShort(),m=t.GetShort(),f=t.GetShort(),x=t.GetByte(),S=t.GetByte();m+=x*.01,f+=S*.01;let D=t.GetByte(),T=t.GetByte(),I=t.GetShort(),G={tx:D,ty:T,twist:I},E=null;if(this.state.mDotCount===0&&this.current&&(0,vo.isPUIOnPage)(this.current,m,f)&&(this.state.isPUI=!0,this.state.cmdCheck=!0),this.state.isPUI&&this.state.mDotCount===0&&this.state.cmdCheck){let re=vo.default.getInstance().getPuiCommand(this.current,m,f).then(L=>{L&&this.penController.onMessage(this.penController,q.default.EVENT_DOT_PUI,{command:L})});this.state.cmdCheck=!1;return}if(!this.penSettingInfo.HoverMode&&!this.state.isStartWithDown)if(!this.state.isStartWithPaperInfo)this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenDown,TimeStamp:-1});else{this.current.Time=Date.now(),this.state.SessionTs=this.current.Time;let A=de.default.MakeDot(this.current,m,f,g,de.default.DotTypes.PEN_ERROR,this.state.mPenTipType,this.state.mPenTipColor,G);this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenDown,Dot:A,TimeStamp:this.state.SessionTs}),this.state.isStartWithDown=!0,this.state.isStartWithPaperInfo=!0}this.penSettingInfo.HoverMode&&!this.state.isStartWithDown?E=de.default.MakeDot(this.current,m,f,g,de.default.DotTypes.PEN_HOVER,this.state.mPenTipType,this.state.mPenTipColor,G):this.state.isStartWithDown&&(this.current.Time<1e4&&(this.UpDotTimerCallback(),this.penController.onErrorDetected({ErrorType:q.ErrorType.InvalidTime,TimeStamp:this.state.SessionTs})),this.state.isStartWithPaperInfo?E=de.default.MakeDot(this.current,m,f,g,de.default.DotTypes.PEN_MOVE,this.state.mPenTipType,this.state.mPenTipColor,G):this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPageChange,TimeStamp:this.state.SessionTs})),E!=null&&this.ProcessDot(E),this.state.isBeforeMiddle=!0,this.state.mPrevDot=E,this.state.mDotCount++}OnDisconnected(){this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null&&(this.MakeUpDot(),this.current.Time=-1,this.current.TimeDiff=0,this.state.SessionTs=-1,this.state.isStartWithDown=!1,this.state.isBeforeMiddle=!1,this.state.isStartWithPaperInfo=!1,this.state.mDotCount=0,this.state.mPrevDot=null)}UpDotTimerCallback(){this.state.isStartWithDown&&this.state.isBeforeMiddle&&this.state.mPrevDot!==null&&(this.MakeUpDot(),this.current.Time=-1,this.current.TimeDiff=0,this.state.SessionTs=-1,this.state.isStartWithDown=!1,this.state.isBeforeMiddle=!1,this.state.isStartWithPaperInfo=!1,this.state.mDotCount=0,this.state.mPrevDot=null)}MakeUpDot(a=!0){if(a){let u=this.state.mPrevDot.Clone();u.dotType=de.default.DotTypes.PEN_ERROR,this.penController.onErrorDetected({ErrorType:q.ErrorType.MissingPenUp,Dot:u,TimeStamp:this.state.SessionTs})}let t=this.state.mPrevDot.Clone();t.dotType=de.default.DotTypes.PEN_UP,this.ProcessDot(t)}ResOfflineData(a){let t=a.GetShort(),u=a.GetByte()===1,g=a.GetShort(),m=a.GetShort(),f=a.GetByte(),x=a.GetBytes(4),[S,D]=(0,ga.GetSectionOwner)(x),T=a.GetInt(),I=a.GetShort(),G=u?m:g,E=a.GetBytes(G),A={packetid:t,isCompressed:u,beforsize:g,aftersize:m,transPosition:f,section:S,owner:D,note:T,strokeCount:I,dataSize:E.length};if(u){let re=new Uint8Array(E);(0,eu.unzipAsync)(re).then(L=>{this.ParseSDK2OfflinePenData(L,A)}).catch(L=>{we.log("unzip error",L)})}else{let re=new Uint8Array(E);this.ParseSDK2OfflinePenData(re,A)}if(f===2)this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_SEND_STATUS,100);else{this.offline.mReceivedOfflineStroke+=I,this.ReqOfflineData2(t,!0,!1);let re=this.offline.mReceivedOfflineStroke*100/this.offline.mTotalOfflineStroke;this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_SEND_STATUS,re)}}ParseSDK2OfflinePenData(a,t){let u=[],g=new Ts.PacketBuilder().data(a).Build(),m=t.strokeCount;for(let f=0;f<m;f++){let x=g.GetInt(),S=g.GetLong();g.GetLong();let D=g.GetByte(),T=g.GetInt(),I=g.GetShort();t.page=x,t.Time=S;let G=[];for(let A=0;A<I;A++){let re=g.GetByte(),L=g.GetShort(),B=g.GetShort(),X=g.GetShort(),be=g.GetByte(),Se=g.GetByte();B+=be*.01,X+=Se*.01;let Be=g.GetByte(),n=g.GetByte(),me=g.GetShort();g.GetShort(),g.GetByte();let oe={tx:Be,ty:n,twist:me};t.Time+=re;let jr=de.default.DotTypes.PEN_MOVE;A===0&&(jr=de.default.DotTypes.PEN_DOWN),A===I-1&&(jr=de.default.DotTypes.PEN_UP);let Hr=de.default.MakeDot(t,B,X,L,jr,D,T,oe);G.push(Hr)}let E={Dots:G};u.push(E)}this.penController.onMessage(this.penController,q.default.OFFLINE_DATA_SEND_SUCCESS,u)}ReqOfflineData2(a,t=!0,u=!1){let g=new ga.default;g.Put(Me.default.PK_STX,!1).Put(se.default.OFFLINE_PACKET_RESPONSE).Put(t?0:1).PutShort(3).PutShort(a).Put(u?0:1).Put(Me.default.PK_ETX,!1),this.Send(g)}ReqPenStatus(){let a=new ga.default;return a.Put(Me.default.PK_STX,!1).Put(se.default.SETTING_INFO_REQUEST).PutShort(0).Put(Me.default.PK_ETX,!1),this.Send(a)}ReqSetupTime(){let a=Date.now(),t=new ga.default;return t.Put(Me.default.PK_STX,!1).Put(se.default.SETTING_CHANGE_REQUEST).PutShort(9).Put(q.SettingType.TimeStamp).PutLong(a).Put(Me.default.PK_ETX,!1),this.Send(t)}ProtocolParse(a){we.log("Parssing Process Start",a);let t=a.length;for(let u=0;u<t;u++)if(a[u]===Me.default.PK_STX)this.mBuffer=new ga.default,this.IsEscape=!1;else if(a[u]===Me.default.PK_ETX){let g=new Ts.PacketBuilder,m=this.mBuffer.GetByte(),x=(m>>4!==6&&m!==115&&m!==36&&m!==50?1:0)>0?this.mBuffer.GetByte():-1,S=this.mBuffer.GetShort(),D=this.mBuffer.GetBytes();g.cmd(m).result(x).data(D).length(S),this.mBuffer.Clear(),this.mBuffer=null;let T=g.Build();this.ParsePacket(T),this.IsEscape=!1}else a[u]===Me.default.PK_DLE&&!this.IsEscape?this.IsEscape=!0:this.IsEscape?(this.mBuffer.Put(a[u]^32,!1),this.IsEscape=!1):this.mBuffer.Put(a[u],!1)}ResponseChunkRequest(a,t){let u=this.penController.mClientV2.state.fwFile,g=this.penController.mClientV2.state.fwPacketSize,m=u.GetBytesWithOffset(a,g);if(t===q.FirmwareStatusType.STATUS_START||t===q.FirmwareStatusType.STATUS_CONTINUE||t===q.FirmwareStatusType.STATUS_END)this.IsUploading=!0,we.log("[FW] received pen upgrade status : "+t);else if(t===q.FirmwareStatusType.STATUS_ERROR){this.IsUploading=!1,this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_FAILURE,null),we.log("[FW] received pen upgrade status : FW Error !!"),this.penController.RequestFirmwareUpload(a,m,t);return}else{this.IsUploading=!1,this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_FAILURE,null),we.log("[FW] received pen upgrade status : Unknown");return}if(t===q.FirmwareStatusType.STATUS_END){m!==null&&this.penController.RequestFirmwareUpload(a,m,t),this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_STATUS,100),this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_SUCCESS,null),this.IsUploading=!1;return}else this.penController.RequestFirmwareUpload(a,m,t);let f=u.Size;f%g==0?f=f/g:f=f/g+1;let x=a/g;we.log("[FW] send progress => Maximum : "+f+", Current : "+x);let S=x*100/f;this.penController.onMessage(this.penController,q.default.PEN_FW_UPGRADE_STATUS,S)}Escape(a){return a===Me.default.PK_STX||a===Me.default.PK_ETX||a===Me.default.PK_DLE?[Me.default.PK_DLE,a^32]:[a]}ProcessDot(a){a.dotType===de.default.DotTypes.PEN_HOVER?this.SendDotReceiveEvent(a):this.dotFilter.put(a)}Send(a){let t=a.ToU8Array();return this.penController.handleWrite(t),!0}};Je.default=wo});var Ns=le(la=>{"use strict";Object.defineProperty(la,"__esModule",{value:!0});la.SDKError=void 0;var Na=class{constructor(a){this.message=a,this.name="SDKError"}toString(){return this.name+": "+this.message}};la.default=Na;la.SDKError=Na});var Os=le(Ue=>{"use strict";var ru=Ue&&Ue.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),au=Ue&&Ue.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),Ro=Ue&&Ue.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&ru(t,a,u[g]);return au(t,a),t}})(),Aa=Ue&&Ue.__awaiter||function(_,a,t,u){function g(m){return m instanceof t?m:new t(function(f){f(m)})}return new(t||(t=Promise))(function(m,f){function x(T){try{D(u.next(T))}catch(I){f(I)}}function S(T){try{D(u.throw(T))}catch(I){f(I)}}function D(T){T.done?m(T.value):g(T.value).then(x,S)}D((u=u.apply(_,a||[])).next())})},As=Ue&&Ue.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(Ue,"__esModule",{value:!0});var ge=Ro(Pa()),ue=Ro(ta()),Oa=Ro(qr()),xe=As(yo()),ae=As(Ca()),ou=ko(),J=Er(),Co=class{constructor(a){this.ReqProfileCreate=(t,u)=>{let g=new ge.default,m=ue.toUTF8Array(t),f=ue.toUTF8Array(u),x="neonote2",S=[211,105,222,205,182,10,150,31],D="neolab",T=[107,202,107,80,93,236,167,140],I=ue.toUTF8Array(D),G=new Uint8Array(T);return g.Put(ae.default.PK_STX,!1).Put(xe.default.PEN_PROFILE_REQUEST),g.PutShort(21).PutArray(I,8).Put(J.ProfileType.CreateProfile).PutArray(G,8).PutShort(Math.pow(2,5)).PutShort(Math.pow(2,7)),g.Put(ae.default.PK_ETX,!1),this.Send(g)},this.ReqProfileDelete=(t,u)=>{let g=new ge.default,m=ue.toUTF8Array(t),f=ue.toUTF8Array(u),x="neonote2",S=[211,105,222,205,182,10,150,31],D="neolab",T=[107,202,107,80,93,236,167,140],I=ue.toUTF8Array(D),G=new Uint8Array(T);return g.Put(ae.default.PK_STX,!1).Put(xe.default.PEN_PROFILE_REQUEST),g.PutShort(17).PutArray(I,8).Put(J.ProfileType.DeleteProfile).PutArray(G,8),g.Put(ae.default.PK_ETX,!1),this.Send(g)},this.ReqProfileInfo=t=>{let u=new ge.default,g=ue.toUTF8Array(t),m="neonote2",f=[211,105,222,205,182,10,150,31],x="neolab",S=[107,202,107,80,93,236,167,140],D=ue.toUTF8Array(x),T=new Uint8Array(S);return u.Put(ae.default.PK_STX,!1).Put(xe.default.PEN_PROFILE_REQUEST),u.PutShort(9).PutArray(D,8).Put(J.ProfileType.InfoProfile),u.Put(ae.default.PK_ETX,!1),this.Send(u)},this.ReqProfileWriteValue=(t,u,g)=>{let m=[],f=[];for(let X in g){let be=ue.toUTF8Array(X);m.push(be);let Se=ue.toUTF8Array(g[X]);f.push(Se)}let x=new ge.default,S=0;for(let X=0;X<f.length;X++)S+=16,S+=2,S+=f[X].length;let D=18+S,T=ue.toUTF8Array(t),I=ue.toUTF8Array(u),G="neonote2",E=[211,105,222,205,182,10,150,31],A="neolab",re=[107,202,107,80,93,236,167,140],L=ue.toUTF8Array(A),B=new Uint8Array(re);x.Put(ae.default.PK_STX,!1).Put(xe.default.PEN_PROFILE_REQUEST),x.PutShort(D).PutArray(L,8).Put(J.ProfileType.WriteProfileValue).PutArray(B,8).Put(f.length);for(let X=0;X<m.length;X++)x.PutArray(m[X],16).PutShort(f[X].length).PutArray(f[X],f[X].length);return x.Put(ae.default.PK_ETX,!1),this.Send(x)},this.ReqProfileReadValue=(t,u)=>{let g=new ge.default,m=10+u.length*16,f=ue.toUTF8Array(t),x="neonote2",S=[211,105,222,205,182,10,150,31],D="neolab",T=[107,202,107,80,93,236,167,140],I=ue.toUTF8Array(D),G=new Uint8Array(T);g.Put(ae.default.PK_STX,!1).Put(xe.default.PEN_PROFILE_REQUEST),g.PutShort(m).PutArray(I,8).Put(J.ProfileType.ReadProfileValue).Put(u.length);for(let E=0;E<u.length;E++){let A=ue.toUTF8Array(u[E]);g.PutArray(A,16)}return g.Put(ae.default.PK_ETX,!1),this.Send(g)},this.ReqProfileDeleteValue=(t,u,g)=>{let m=new ge.default,f=18+g.length*16,x=ue.toUTF8Array(t),S=ue.toUTF8Array(u),D="neonote2",T=[211,105,222,205,182,10,150,31],I="neolab",G=[107,202,107,80,93,236,167,140],E=ue.toUTF8Array(I),A=new Uint8Array(G);m.Put(ae.default.PK_STX,!1).Put(xe.default.PEN_PROFILE_REQUEST),m.PutShort(f).PutArray(E,8).Put(J.ProfileType.DeleteProfileValue).PutArray(A,8).Put(g.length);for(let re=0;re<g.length;re++){let L=ue.toUTF8Array(g[re]);m.PutArray(L,16)}return m.Put(ae.default.PK_ETX,!1),this.Send(m)},this.Compress=t=>Aa(this,void 0,void 0,function*(){let u=new Uint8Array(t);try{return yield(0,ou.deflateAsync)(u,9)}catch(g){throw Oa.log("zip error",g),g}}),this.ReadFileAsync=t=>Aa(this,void 0,void 0,function*(){return new Promise((u,g)=>{let m=new FileReader;m.onload=()=>{u(m.result)},m.onerror=g,m.readAsArrayBuffer(t)})}),this.penController=a,this.defaultConfig=Object.freeze({SupportedProtocolVersion:"2.18",PEN_PROFILE_SUPPORT_PROTOCOL_VERSION:2.18,DEFAULT_PASSWORD:"0000"}),this.state={isFwCompress:!1,fwPacketSize:0,fwFile:null}}ReqVersion(){let a=new ge.default,t=ue.toUTF8Array("0.0.0.0"),u=ue.toUTF8Array(this.defaultConfig.SupportedProtocolVersion);a.Put(ae.default.PK_STX,!1).Put(xe.default.VERSION_REQUEST).PutShort(42).PutNull(16).Put(240).Put(1).PutArray(t,16).PutArray(u,8).Put(ae.default.PK_ETX,!1),this.Send(a)}ReqVersionTask(){setTimeout(()=>this.ReqVersion(),500)}ReqSetUpPassword(a,t=""){if(!a||(Oa.log("ReqSetUpPassword",a,t),t===this.defaultConfig.DEFAULT_PASSWORD))return!1;let u=ue.toUTF8Array(a),g=ue.toUTF8Array(t),m=new ge.default;return m.Put(ae.default.PK_STX,!1).Put(xe.default.PASSWORD_CHANGE_REQUEST).PutShort(33).Put(t===""?0:1).PutArray(u,16).PutArray(g,16).Put(ae.default.PK_ETX,!1),this.Send(m)}ReqInputPassword(a){if(!a||a===this.defaultConfig.DEFAULT_PASSWORD)return!1;let t=ue.toUTF8Array(a),u=new ge.default;return u.Put(ae.default.PK_STX,!1).Put(xe.default.PASSWORD_REQUEST).PutShort(16).PutArray(t,16).Put(ae.default.PK_ETX,!1),this.Send(u)}ReqPenStatus(){let a=new ge.default;return a.Put(ae.default.PK_STX,!1).Put(xe.default.SETTING_INFO_REQUEST).PutShort(0).Put(ae.default.PK_ETX,!1),this.Send(a)}RequestChangeSetting(a,t){let u=new ge.default;switch(u.Put(ae.default.PK_STX,!1).Put(xe.default.SETTING_CHANGE_REQUEST),a){case J.SettingType.TimeStamp:u.PutShort(9).Put(a).PutLong(t);break;case J.SettingType.AutoPowerOffTime:u.PutShort(3).Put(a).PutShort(t);break;case J.SettingType.LedColor:let g=ue.intToByteArray(t),m=new Uint8Array([g[3],g[2],g[1],g[0]]);u.PutShort(5).Put(a).PutArray(m,4);break;case J.SettingType.PenCapOff:case J.SettingType.AutoPowerOn:case J.SettingType.Beep:case J.SettingType.Hover:case J.SettingType.OfflineData:case J.SettingType.DownSampling:u.PutShort(2).Put(a).Put(t?1:0);break;case J.SettingType.Sensitivity:u.PutShort(2).Put(a).Put(t);break;case J.SettingType.UsbMode:u.PutShort(2).Put(a).Put(t);break;case J.SettingType.BtLocalName:let f=ue.toUTF8Array(t);u.PutShort(18).Put(a).Put(16).PutArray(f,16);break;case J.SettingType.FscSensitivity:u.PutShort(2).Put(a).PutShort(t);break;case J.SettingType.DataTransmissionType:u.PutShort(2).Put(a).Put(t);break;case J.SettingType.BeepAndLight:u.PutShort(2).Put(a).Put(0);break;case J.SettingType.InitDisk:u.PutShort(5).Put(a).PutInt(1327237888);break;default:Oa.log("undefined setting type")}return u.Put(ae.default.PK_ETX,!1),this.Send(u)}ReqSetupTime(){let a=Date.now();return this.RequestChangeSetting(J.SettingType.TimeStamp,a)}ReqSetupPenAutoShutdownTime(a){return this.RequestChangeSetting(J.SettingType.AutoPowerOffTime,a)}ReqSetupPenCapPower(a){return this.RequestChangeSetting(J.SettingType.PenCapOff,a)}ReqSetupPenAutoPowerOn(a){return this.RequestChangeSetting(J.SettingType.AutoPowerOn,a)}ReqSetupPenBeep(a){return this.RequestChangeSetting(J.SettingType.Beep,a)}ReqSetupHoverMode(a){return this.RequestChangeSetting(J.SettingType.Hover,a)}ReqSetupOfflineData(a){return this.RequestChangeSetting(J.SettingType.OfflineData,a)}ReqSetupPenColor(a){return this.RequestChangeSetting(J.SettingType.LedColor,a)}ReqSetupPenSensitivity(a){return this.RequestChangeSetting(J.SettingType.Sensitivity,a)}ReqSetupUsbMode(a){return this.RequestChangeSetting(J.SettingType.UsbMode,a)}ReqSetupDownSampling(a){return this.RequestChangeSetting(J.SettingType.DownSampling,a)}ReqSetupBtLocalName(a){return this.RequestChangeSetting(J.SettingType.BtLocalName,a)}ReqSetupPenFscSensitivity(a){return this.RequestChangeSetting(J.SettingType.FscSensitivity,a)}ReqSetupDataTransmissionType(a){return this.RequestChangeSetting(J.SettingType.DataTransmissionType,a)}ReqBeepAndLight(){return this.RequestChangeSetting(J.SettingType.BeepAndLight,null)}ReqInitPenDisk(){return this.RequestChangeSetting(J.SettingType.InitDisk,null)}IsSupportPenProfile(){let a=this.penController.mParserV2.penVersionInfo.ProtocolVersion.split("."),t="";return a.length===1?t+=a[0]:a.length>=2&&(t+=a[0]+"."+a[1]),parseFloat(t)>=this.defaultConfig.PEN_PROFILE_SUPPORT_PROTOCOL_VERSION}ReqAddUsingNotes(a,t,u){let g=new ge.default;if(g.Put(ae.default.PK_STX,!1).Put(xe.default.ONLINE_DATA_REQUEST),u){let m=2+u.length*8;g.PutShort(m).PutShort(u.length),u.forEach((f,x)=>{g.PutArray((0,ge.GetSectionOwnerByte)(a[x],t[x]),4).PutInt(f)})}else a&&t?(g.PutShort(2+8*a.length).PutShort(a.length),a.forEach((m,f)=>{g.PutArray((0,ge.GetSectionOwnerByte)(m,t[f]),4).PutInt(4294967295)})):g.PutShort(2).Put(255).Put(255);return g.Put(ae.default.PK_ETX,!1),this.Send(g)}ReqOfflineNoteList(a=0,t=0){let u=new Uint8Array([255,255,255,255]);a>0&&t>0&&(u=(0,ge.GetSectionOwnerByte)(a,t));let g=new ge.default;return g.Put(ae.default.PK_STX,!1).Put(xe.default.OFFLINE_NOTE_LIST_REQUEST).PutShort(4).PutArray(u,4).Put(ae.default.PK_ETX,!1),this.Send(g)}ReqOfflinePageList(a,t,u){let g=new ge.default;return g.Put(ae.default.PK_STX,!1).Put(xe.default.OFFLINE_PAGE_LIST_REQUEST).PutShort(8).PutArray((0,ge.GetSectionOwnerByte)(a,t),4).PutInt(u).Put(ae.default.PK_ETX,!1),this.Send(g)}ReqOfflineData(a,t,u,g=!0,m=[]){let f=14+m.length*4,x=new ge.default;return x.Put(ae.default.PK_STX,!1).Put(xe.default.OFFLINE_DATA_REQUEST).PutShort(f).Put(g?1:2).Put(1).PutArray((0,ge.GetSectionOwnerByte)(a,t),4).PutInt(u).PutInt(m==null?0:m.length),m.length>0&&m.forEach(S=>{x.PutInt(S)}),x.Put(ae.default.PK_ETX,!1),this.Send(x)}ReqOfflineDelete(a,t,u){let g=new ge.default;g.Put(ae.default.PK_STX,!1).Put(xe.default.OFFLINE_DATA_DELETE_REQUEST);let m=5+u.length*4;return g.PutShort(m).PutArray((0,ge.GetSectionOwnerByte)(a,t),4).Put(u.length),u.forEach(f=>{g.PutInt(f)}),g.Put(ae.default.PK_ETX,!1),this.Send(g)}ReqPenSwUpgrade(a,t,u){return Aa(this,void 0,void 0,function*(){let g=new ge.default,m=this.penController.info.DeviceName,f=this.penController.info.ProtocolVersion,x=ue.toUTF8Array(m),S=ue.toUTF8Array(t),D=a.size,T=new ge.default,I=yield this.ReadFileAsync(a),G=new Uint8Array(I);T.PutArray(G,G.length);let E=256;(m==="NSP-D100"||m==="NSP-D101"||m==="NSP-C200"||m==="NWP-F121"||m==="NWP-F121C")&&(E=64);let A=0;return this.state.isFwCompress=!!A,this.state.fwPacketSize=E,this.state.fwFile=T,g.Put(ae.default.PK_STX,!1).Put(xe.default.FIRMWARE_UPLOAD_REQUEST),g.PutShort(42).PutArray(x,16).PutArray(S,16).PutInt(D).PutInt(E).Put(A).Put(T.GetCheckSumBF()),g.Put(ae.default.PK_ETX,!1),Oa.log("ReqPenSwUpgrade",g),this.Send(g)})}ReqPenSwUpload(a,t,u){return Aa(this,void 0,void 0,function*(){let g=new ge.default;if(g.Put(ae.default.PK_STX,!1).Put(xe.default.FIRMWARE_PACKET_RESPONSE),u===J.FirmwareStatusType.STATUS_ERROR)g.Put(1);else{let m=t.length,f=0,x;this.state.isFwCompress?(x=yield this.Compress(t),f=x.length):(x=t,f=0),g.Put(0).PutShort(14+x.length).Put(0).PutInt(a).Put(g.GetCheckSumData(t)).PutInt(m).PutInt(f).PutArray(x,x.length)}return g.Put(ae.default.PK_ETX,!1),this.Send(g)})}OnDisconnected(){}Send(a){let t=a.ToU8Array();return this.penController.handleWrite(t),!0}};Ue.default=Co});var Is=le(Ze=>{"use strict";var su=Ze&&Ze.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),nu=Ze&&Ze.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),Fs=Ze&&Ze.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&su(t,a,u[g]);return nu(t,a),t}})(),Eo=Ze&&Ze.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(Ze,"__esModule",{value:!0});var tu=Eo(Ds()),Fa=Fs(Ns()),uu=Fs(qr()),Po=Eo(Er()),cu=Eo(Os()),So=class{constructor(){this.RequestProfileCreate=(a,t)=>{this.Request(()=>this.mClientV1.ReqProfileCreate(a,t),()=>this.mClientV2.ReqProfileCreate(a,t))},this.RequestProfileDelete=(a,t)=>{this.Request(()=>this.mClientV1.ReqProfileDelete(a,t),()=>this.mClientV2.ReqProfileDelete(a,t))},this.RequestProfileInfo=a=>{this.Request(()=>this.mClientV1.ReqProfileInfo(a),()=>this.mClientV2.ReqProfileInfo(a))},this.RequestProfileWriteValue=(a,t,u)=>{this.Request(()=>this.mClientV1.ReqProfileWriteValue(a,t,u),()=>this.mClientV2.ReqProfileWriteValue(a,t,u))},this.RequestProfileReadValue=(a,t)=>{this.Request(()=>this.mClientV1.ReqProfileReadValue(a,t),()=>this.mClientV2.ReqProfileReadValue(a,t))},this.RequestProfileDeleteValue=(a,t,u)=>{this.Request(()=>this.mClientV1.ReqProfileDeleteValue(a,t,u),()=>this.mClientV2.ReqProfileDeleteValue(a,t,u))},this.mParserV2=new tu.default(this),this.mClientV2=new cu.default(this),this.onDot=null,this.onMessage=null,this.Protocol=2,this.handleWrite=null,this.info={}}addCallback(a,t){this.onDot=a,this.onMessage=t}addWrite(a){this.handleWrite=a}putData(a){this.Protocol===1||this.mParserV2.ProtocolParse(a)}onErrorDetected(a){this.onMessage(this,Po.default.EVENT_DOT_ERROR,a)}localprocessSetRTCTime(){this.SetRtcTime()}localProcessPenSettingInfo(){this.RequestPenStatus()}Request(a,t){if(this.Protocol===-1)throw new Fa.SDKError("RequestIsUnreached");if(this.Protocol===1){if(!a)throw new Fa.SDKError("UnaavailableRequest");return a()}else{if(!t)throw new Fa.SDKError("UnaavailableRequest");return t()}}RequestVersionInfo(){return this.mParserV2.penVersionInfo}SetPassword(a,t=""){if(t===this.mClientV2.defaultConfig.DEFAULT_PASSWORD){this.onMessage(this,Po.default.PEN_ILLEGAL_PASSWORD_0000,null);return}else this.mParserV2.state.newPassword=t;this.Request(()=>{},()=>{this.mClientV2.ReqSetUpPassword(a,t)})}InputPassword(a){this.Request(()=>this.mClientV1.ReqInputPassword(a),()=>this.mClientV2.ReqInputPassword(a))}RequestPenStatus(){this.Request(()=>this.mClientV1.ReqPenStatus(),()=>this.mClientV2.ReqPenStatus())}SetRtcTime(){this.Request(null,()=>this.mClientV2.ReqSetupTime())}SetAutoPowerOffTime(a){this.Request(()=>this.mClientV1.ReqSetupPenAutoShutdownTime(a),()=>this.mClientV2.ReqSetupPenAutoShutdownTime(a))}SetPenCapPowerOnOffEnable(a){this.Request(null,()=>this.mClientV2.ReqSetupPenCapPower(a))}SetAutoPowerOnEnable(a){this.Request(()=>this.mClientV1.ReqSetupPenAutoPowerOn(a),()=>this.mClientV2.ReqSetupPenAutoPowerOn(a))}SetBeepSoundEnable(a){this.Request(()=>this.mClientV1.ReqSetupPenBeep(a),()=>this.mClientV2.ReqSetupPenBeep(a))}SetHoverEnable(a){this.Request(()=>this.mClientV1.SetHoverEnable(a),()=>this.mClientV2.ReqSetupHoverMode(a))}SetOfflineDataEnable(a){this.Request(null,()=>this.mClientV2.ReqSetupOfflineData(a))}SetColor(a){this.Request(()=>this.mClientV1.ReqSetupPenColor(a),()=>this.mClientV2.ReqSetupPenColor(a))}SetSensitivity(a){this.Request(()=>this.mClientV1.ReqSetupPenSensitivity(a),()=>this.mClientV2.ReqSetupPenSensitivity(a))}SetFscSensitivity(a){if(this.mParserV2.penSettingInfo.PenSensitivity===255)throw uu.log("[PenController] SetFscSensitivity is not supported on this pen."),new Fa.SDKError("SensitivityIsFixed");this.Request(null,()=>this.mClientV2.ReqSetupPenFscSensitivity(a))}RequestInitPenDisk(){this.Request(()=>this.mClientV1.ReqInitPenDisk(),()=>this.mClientV2.ReqInitPenDisk())}RequestAvailableNotes(a,t,u){this.Request(()=>this.mClientV1.ReqAddUsingNotes(a,t,u),()=>this.mClientV2.ReqAddUsingNotes(a,t,u))}RequestOfflineNoteList(a,t){this.Request(()=>this.mClientV1.ReqOfflineDataList(),()=>this.mClientV2.ReqOfflineNoteList(a,t))}RequestOfflinePageList(a,t,u){this.Request(()=>this.mClientV1.ReqOfflineDataList(),()=>this.mClientV2.ReqOfflinePageList(a,t,u))}RequestOfflineData(a,t,u,g=!0,m=[]){return this.Request(()=>this.mClientV1.ReqOfflineData(),()=>this.mClientV2.ReqOfflineData(a,t,u,g,m))}RequestOfflineDelete(a,t,u){this.Request(()=>this.mClientV1.ReqOfflineDelete(),()=>{this.mClientV2.ReqOfflineDelete(a,t,u)})}RequestFirmwareInstallation(a,t,u){this.Request(()=>this.mClientV1.ReqPenSwUpgrade(a),()=>{this.mClientV2.ReqPenSwUpgrade(a,t,u)})}RequestFirmwareUpload(a,t,u){this.Request(()=>this.mClientV1.ReqPenSwUpload(),()=>this.mClientV2.ReqPenSwUpload(a,t,u))}OnConnected(){this.Protocol!==1&&(this.mParserV2.state.first=!0,this.mClientV2.ReqVersionTask())}OnDisconnected(){this.Protocol===1?this.mClientV1.OnDisconnected():this.mClientV2.OnDisconnected(),this.mParserV2.OnDisconnected(),this.onMessage(this,Po.default.PEN_DISCONNECTED,null)}};Ze.default=So});var Ls=le(Ia=>{"use strict";Object.defineProperty(Ia,"__esModule",{value:!0});Ia.SDKversion=void 0;var iu="0.8.1";Ia.SDKversion=iu});var Bs=le(qe=>{"use strict";var gu=qe&&qe.__createBinding||(Object.create?(function(_,a,t,u){u===void 0&&(u=t);var g=Object.getOwnPropertyDescriptor(a,t);(!g||("get"in g?!a.__esModule:g.writable||g.configurable))&&(g={enumerable:!0,get:function(){return a[t]}}),Object.defineProperty(_,u,g)}):(function(_,a,t,u){u===void 0&&(u=t),_[u]=a[t]})),lu=qe&&qe.__setModuleDefault||(Object.create?(function(_,a){Object.defineProperty(_,"default",{enumerable:!0,value:a})}):function(_,a){_.default=a}),_u=qe&&qe.__importStar||(function(){var _=function(a){return _=Object.getOwnPropertyNames||function(t){var u=[];for(var g in t)Object.prototype.hasOwnProperty.call(t,g)&&(u[u.length]=g);return u},_(a)};return function(a){if(a&&a.__esModule)return a;var t={};if(a!=null)for(var u=_(a),g=0;g<u.length;g++)u[g]!=="default"&&gu(t,a,u[g]);return lu(t,a),t}})(),zr=qe&&qe.__awaiter||function(_,a,t,u){function g(m){return m instanceof t?m:new t(function(f){f(m)})}return new(t||(t=Promise))(function(m,f){function x(T){try{D(u.next(T))}catch(I){f(I)}}function S(T){try{D(u.throw(T))}catch(I){f(I)}}function D(T){T.done?m(T.value):g(T.value).then(x,S)}D((u=u.apply(_,a||[])).next())})},qs=qe&&qe.__importDefault||function(_){return _&&_.__esModule?_:{default:_}};Object.defineProperty(qe,"__esModule",{value:!0});var yu=qs(Is()),du=qs(Er()),pe=_u(qr()),mu=Ls(),Ms=parseInt("0x19F1"),pu=parseInt("0x2BA1"),hu=parseInt("0x2BA0"),Us="4f99f138-9d53-5bfa-9e50-b147491afe68",fu="64cd86b1-2256-5aeb-9f04-2caf6c60ae57",bu="8bc8cc7d-88ca-56b0-af9a-9bf514d0d61a",jo=class{constructor(){this.isConnected=()=>this.isAnyConnected(),this.isAnyConnected=()=>this.pens.some(a=>{var t,u;return(u=(t=a.device)===null||t===void 0?void 0:t.gatt)===null||u===void 0?void 0:u.connected}),this.isPenConnected=a=>{var t,u,g,m,f,x,S;if(typeof a=="string")return(m=(g=(u=(t=this.getPenByMacAddress(a))===null||t===void 0?void 0:t.device)===null||u===void 0?void 0:u.gatt)===null||g===void 0?void 0:g.connected)!==null&&m!==void 0?m:!1;let D=(f=a.device)!==null&&f!==void 0?f:a;return(S=(x=D?.gatt)===null||x===void 0?void 0:x.connected)!==null&&S!==void 0?S:!1},this.isConnectedOrConnecting=a=>this.pens.some(t=>{var u;return((u=t.device)===null||u===void 0?void 0:u.id)===a.id})||this.connectingQueue.includes(a.id),this.addDeviceToConnectingQueue=a=>{this.connectingQueue.push(a.id)},this.removeDeviceFromConnectingQueue=a=>{this.connectingQueue=this.connectingQueue.filter(t=>t!==a.id)},this.debugMode=a=>{pe.setDebug(a)},this.getPenByMacAddress=a=>this.pens.find(t=>{var u;return((u=t.info)===null||u===void 0?void 0:u.MacAddress)===a}),this.handleDot=(a,t)=>{var u,g,m,f,x,S,D,T,I,G,E,A,re;let L=a.info.MacAddress;this.mac=L;let B=t,X=(u=B?.pageInfo)!==null&&u!==void 0?u:{section:B?.section,owner:B?.owner,book:(g=B?.book)!==null&&g!==void 0?g:B?.note,page:B?.page},be=(m=B?.dotType)!==null&&m!==void 0?m:B?.DotType,Se=(x=(f=X?.section)!==null&&f!==void 0?f:B?.section)!==null&&x!==void 0?x:0,Be=(D=(S=X?.owner)!==null&&S!==void 0?S:B?.owner)!==null&&D!==void 0?D:0,n=(E=(G=(I=(T=X?.note)!==null&&T!==void 0?T:X?.book)!==null&&I!==void 0?I:B?.note)!==null&&G!==void 0?G:B?.book)!==null&&E!==void 0?E:0,me=(re=(A=X?.page)!==null&&A!==void 0?A:B?.page)!==null&&re!==void 0?re:0;if(this.isPlate=!1,this.isPlatePaper(X)&&(this.isPlate=!0),B.isPlate=this.isPlate,be===0&&(this.d.section!==Se||this.d.owner!==Be||this.d.note!==n||this.d.page!==me)&&(this.pageCallback&&(this.pageCallback(B),this.dotCallback=null),this.d={section:Se,owner:Be,note:n,page:me}),this.dotCallback)this.dotCallback(L,B);else{let oe=Se+"_"+Be+"_"+n+"_"+me;this.dotStorage[oe]?this.dotStorage[oe].push(B):(this.dotStorage[oe]=[],this.dotStorage[oe].push(B))}},this.handleMessage=(a,t,u)=>{let g=a.info.MacAddress;t===du.default.PEN_AUTHORIZED&&(pe.log("PenHelper PEN_AUTHORIZED"),a.RequestAvailableNotes()),this.messageCallback&&this.messageCallback(g,t,u)},this.scanPen=()=>zr(this,void 0,void 0,function*(){var a;if(yield this.notSupportBLE())return;let t=[{services:[Ms]},{services:[Us]}],u={filters:void 0};u.filters=t;try{let g=yield navigator.bluetooth.requestDevice(u);pe.log("> Name:             "+g.name),pe.log("> Id:               "+g.id),pe.log("> Connected:        "+((a=g.gatt)===null||a===void 0?void 0:a.connected)),pe.log("> SDKVersion:       "+mu.SDKversion),yield this.connectDevice(g)}catch(g){pe.log("err",g)}}),this.notSupportBLE=()=>zr(this,void 0,void 0,function*(){return!navigator.bluetooth||!(yield navigator.bluetooth.getAvailability())?(alert("Bluetooth not support"),pe.log("Bluetooth not support"),!0):!1}),this.connectDevice=a=>zr(this,void 0,void 0,function*(){var t;if(a)if(this.isConnectedOrConnecting(a))pe.log("Already connected or connecting");else{pe.log("Connect start",a);try{this.addDeviceToConnectingQueue(a);let u=yield(t=a.gatt)===null||t===void 0?void 0:t.connect();pe.log("service",u),(yield this.serviceBinding_128(u,a))||(yield this.serviceBinding_16(u,a))}catch(u){pe.log("err conect",u)}finally{this.removeDeviceFromConnectingQueue(a)}}}),this.serviceBinding_16=(a,t)=>zr(this,void 0,void 0,function*(){try{let u=yield a.getPrimaryService(Ms);pe.log("service_16",u);let g=yield u.getCharacteristic(pu),m=yield u.getCharacteristic(hu);return yield this.characteristicBinding(g,m,t),!0}catch(u){return pe.log("not support 16bit service uuid",u),!1}}),this.serviceBinding_128=(a,t)=>zr(this,void 0,void 0,function*(){try{let u=yield a.getPrimaryService(Us);pe.log("service_128",u);let g=yield u.getCharacteristic(fu),m=yield u.getCharacteristic(bu);return yield this.characteristicBinding(g,m,t),!0}catch(u){return pe.log("not support 128bit service uuid",u),!1}}),this.characteristicBinding=(a,t,u)=>zr(this,void 0,void 0,function*(){let g=new yu.default;g.device=u,yield a.startNotifications(),a.addEventListener("characteristicvaluechanged",m=>{let f=m.target.value,x=[];for(let S=0;S<f.byteLength;S++)x.push(f.getUint8(S));g.putData(x)}),g.OnConnected(),g.addWrite(m=>{t.writeValue(m).then(()=>{pe.log("write success CMD: ","0x"+m[1].toString(16),m[1])}).catch(f=>{pe.log("write Error",f),f instanceof DOMException&&setTimeout(()=>{t.writeValue(m)},500)})}),g.addCallback(this.handleDot,this.handleMessage),u.addEventListener("gattserverdisconnected",this.onDisconnected.bind(this,g)),this.pens.push(g),this.writecharacteristic=this.isAnyConnected()}),this.onDisconnected=(a,t)=>{pe.log("device disconnect",a,t),this.pens=this.pens.filter(u=>u!==a),this.writecharacteristic=this.isAnyConnected(),a.OnDisconnected()},this.disconnect=a=>{a.device.gatt.disconnect()},this.isPlatePaper=a=>{let{owner:t,book:u}=a;return t===1013&&u===2},this.isPUI=a=>{let{owner:t,book:u,page:g}=a;return t===27&&u===161&&g===1||t===1013&&(u===1||u===1116)},this.isSamePage=(a,t)=>a===void 0&&t===void 0?!0:!(a&&!t||!a&&t||a.page!==t.page||a.book!==t.book||a.owner!==t.owner||a.section!==t.section),this.ncodeToScreen=(a,t,u)=>{let g,m,f;g={Xmin:u.Xmin,Ymin:u.Ymin},m=u.Xmax-u.Xmin,f=u.Ymax-u.Ymin;let x=t.width/m,S=t.height/f,D=(a.x-g.Xmin)*x,T=(a.y-g.Ymin)*S;return{x:D,y:T}},this.ncodeToScreen_smartPlate=(a,t,u,g)=>{let m,f,x;m={Xmin:g.Xmin,Ymin:g.Ymin},f=g.Xmax-g.Xmin,x=g.Ymax-g.Ymin;let S="landscape";if((u===90||u===270)&&(S="portrait"),S==="portrait"){let re=x;x=f,f=re}let D=Math.cos(Math.PI/180*u)*a.x-Math.sin(Math.PI/180*u)*a.y,T=Math.sin(Math.PI/180*u)*a.x+Math.cos(Math.PI/180*u)*a.y;u===0?(m.Xmin=0,m.Ymin=0):u===90?(m.Ymin=0,D+=g.Ymax):u===180?(D+=g.Xmax,T+=g.Ymax):u===270&&(m.Xmin=0,T+=g.Xmax);let I=t.width/f,G=t.height/x,E=(D-m.Xmin)*I,A=(T-m.Ymin)*G;return{x:E,y:A}},this.pens=[],this.connectingQueue=[],this.dotCallback=null,this.pageCallback=null,this.messageCallback=null,this.d={section:0,owner:0,note:0,page:0},this.dotStorage={},this.mac="",this.isPlate=!1,this.plateMode="",this.writecharacteristic=!1}},xu=new jo;qe.default=xu});var Gs=ds(Bs()),Vs=ds(Er());window.NeoPen={PenHelper:Gs.default,PenMessageType:Vs.default};})();
/*! Bundled license information:

jquery/dist/jquery.js:
  (*!
   * jQuery JavaScript Library v3.8.0
   * https://jquery.com/
   *
   * Copyright OpenJS Foundation and other contributors
   * Released under the MIT license
   * https://jquery.com/license/
   *
   * Date: 2026-11-17T15:47Z
   *)
*/
