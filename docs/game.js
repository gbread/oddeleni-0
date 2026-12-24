(()=>{var $m=Object.create;var sh=Object.defineProperty;var jm=Object.getOwnPropertyDescriptor;var Zm=Object.getOwnPropertyNames;var Jm=Object.getPrototypeOf,Km=Object.prototype.hasOwnProperty;var Qm=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},va=(n,e)=>{for(var t in e)sh(n,t,{get:e[t],enumerable:!0})},eg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Zm(e))!Km.call(n,s)&&s!==t&&sh(n,s,{get:()=>e[s],enumerable:!(i=jm(e,s))||i.enumerable});return n};var pd=(n,e,t)=>(t=n!=null?$m(Jm(n)):{},eg(e||!n||!n.__esModule?sh(t,"default",{value:n,enumerable:!0}):t,n));var Sf=Qm((rw,Mf)=>{"use strict";var ce={};ce.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ce.localCName=ce.generateIdentifier();ce.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ce.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ce.getDescription=function(n){let e=ce.splitSections(n);return e&&e[0]};ce.getMediaSections=function(n){let e=ce.splitSections(n);return e.shift(),e};ce.matchPrefix=function(n,e){return ce.splitLines(n).filter(t=>t.indexOf(e)===0)};ce.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ce.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ce.parseIceOptions=function(n){return n.substring(14).split(" ")};ce.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ce.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ce.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ce.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ce.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ce.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ce.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ce.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ce.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ce.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ce.getMid=function(n){let e=ce.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ce.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ce.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ce.matchPrefix(n+e,"a=fingerprint:").map(ce.parseFingerprint)}};ce.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ce.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ce.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ce.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ce.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ce.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ce.getCryptoParameters=function(n,e){return ce.matchPrefix(n+e,"a=crypto:").map(ce.parseCryptoLine)};ce.getIceParameters=function(n,e){let t=ce.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ce.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ce.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ce.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ce.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=ce.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let l=ce.parseRtpMap(a),c=ce.matchPrefix(n,"a=fmtp:"+o+" ");switch(l.parameters=c.length?ce.parseFmtp(c[0]):{},l.rtcpFeedback=ce.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(ce.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}ce.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(ce.parseExtmap(r))});let s=ce.matchPrefix(n,"a=rtcp-fb:* ").map(ce.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(l=>l.type===o.type&&l.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};ce.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ce.writeRtpMap(s),t+=ce.writeFmtp(s),t+=ce.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ce.writeExtmap(s)}),t};ce.parseRtpEncodingParameters=function(n){let e=[],t=ce.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ce.matchPrefix(n,"a=ssrc:").map(h=>ce.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,l=ce.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(p=>parseInt(p,10)));l.length>0&&l[0].length>1&&l[0][0]===o&&(a=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(f.rtx={ssrc:a}),e.push(f),i&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(f))}}),e.length===0&&o&&e.push({ssrc:o});let c=ce.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};ce.parseRtcpParameters=function(n){let e={},t=ce.matchPrefix(n,"a=ssrc:").map(r=>ce.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ce.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=ce.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};ce.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ce.parseMsid=function(n){let e,t=ce.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ce.matchPrefix(n,"a=ssrc:").map(s=>ce.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ce.parseSctpDescription=function(n){let e=ce.parseMLine(n),t=ce.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=ce.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=ce.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};ce.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ce.generateSessionId=function(){return Math.random().toString().substr(2,22)};ce.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=ce.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ce.getDirection=function(n,e){let t=ce.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ce.getDirection(e):"sendrecv"};ce.getKind=function(n){return ce.splitLines(n)[0].split(" ")[0].substring(2)};ce.isRejected=function(n){return n.split(" ",2)[1]==="0"};ce.parseMLine=function(n){let t=ce.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ce.parseOLine=function(n){let t=ce.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ce.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ce.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Mf=="object"&&(Mf.exports=ce)});var Zd=0,Hh=1,Jd=2;var As=1,Kd=2,_r=3,as=0,kn=1,Fn=2,Cs=0,br=1,Rs=2,Vh=3,Gh=4,Qd=5;var Ps=100,ep=101,tp=102,np=103,ip=104,sp=200,rp=201,op=202,ap=203,Wh=204,Xh=205,lp=206,cp=207,hp=208,up=209,fp=210,dp=211,pp=212,mp=213,gp=214,Ja=0,Ka=1,Qa=2,rr=3,el=4,tl=5,nl=6,il=7,qh=0,xp=1,yp=2,Qn=0,Yh=1,$h=2,jh=3,Zh=4,Jh=5,Kh=6,Qh=7,Ih="attached",vp="detached",eu=300,Wi=301,ls=302,Ao=303,Co=304,or=1e3,Ti=1001,sl=1002,Bt=1003,wl=1004;var tu=1005;var rn=1006,_p=1007;var Ii=1008;var On=1009,nu=1010,iu=1011,Mr=1012,El=1013,xi=1014,An=1015,yn=1016,Al=1017,Cl=1018,Is=1020,su=35902,ru=35899,ou=1021,au=1022,ei=1023,Ei=1026,Li=1027,Rl=1028,Pl=1029,cs=1030,Il=1031;var Ll=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,Dl=35840,Nl=35841,kl=35842,Ul=35843,zl=36196,Fl=37492,Ol=37496,Bl=37488,Hl=37489,Do=37490,Vl=37491,Gl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,$l=37813,jl=37814,Zl=37815,Jl=37816,Kl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,No=36285,lc=36286;var eo=2300,rl=2301,ja=2302,Lh=2303,Dh=2400,Nh=2401,kh=2402;var bp=3200;var ko=0,Mp=1,Xi="",dn="srgb",to="srgb-linear",no="linear",_t="srgb";var Za=7680;var Sp=519,Tp=512,wp=513,Ep=514,lu=515,Ap=516,Cp=517,cu=518,hu=519,Rp=35044;var uu="300 es",Jn=2e3,ar=2001;function tg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var ng={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ng.Float16Array=Float16Array);function ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pp(){let n=io("canvas");return n.style.display="block",n}var md={},lr=null;function fu(...n){let e="THREE."+n.shift();lr?lr("log",e,...n):console.log(e,...n)}function Ip(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Ip(n);let e="THREE."+n.shift();if(lr)lr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Ip(n);let e="THREE."+n.shift();if(lr)lr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wi(...n){let e=n.join(" ");e in md||(md[e]=!0,qe(...n))}function Lp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Dp={[Ja]:Ja,[Qa]:nl,[el]:el,[rr]:tl,[Ka]:Ka,[nl]:Qa,[il]:il,[tl]:rr},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,so=180/Math.PI;function Sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function sg(n,e){return(n%e+e)%e}function oh(n,e,t){return(1-t)*n+t*e}function cc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function du(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function og(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=du(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],x=r[o+1],y=r[o+2],m=r[o+3];if(f!==m||l!==p||c!==x||h!==y){let u=l*p+c*x+h*y+f*m;u<0&&(p=-p,x=-x,y=-y,m=-m,u=-u);let g=1-a;if(u<.9995){let M=Math.acos(u),C=Math.sin(M);g=Math.sin(g*M)/C,a=Math.sin(a*M)/C,l=l*g+p*a,c=c*g+x*a,h=h*g+y*a,f=f*g+m*a}else{l=l*g+p*a,c=c*g+x*a,h=h*g+y*a,f=f*g+m*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],x=r[o+2],y=r[o+3];return e[t]=a*y+h*f+l*x-c*p,e[t+1]=l*y+h*p+c*f-a*x,e[t+2]=c*y+h*x+a*p-l*f,e[t+3]=h*y-a*f-l*p-c*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),x=l(s/2),y=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*x*y,this._y=c*x*f-p*h*y,this._z=c*h*y+p*x*f,this._w=c*h*f-p*x*y;break;case"YXZ":this._x=p*h*f+c*x*y,this._y=c*x*f-p*h*y,this._z=c*h*y-p*x*f,this._w=c*h*f+p*x*y;break;case"ZXY":this._x=p*h*f-c*x*y,this._y=c*x*f+p*h*y,this._z=c*h*y+p*x*f,this._w=c*h*f-p*x*y;break;case"ZYX":this._x=p*h*f-c*x*y,this._y=c*x*f+p*h*y,this._z=c*h*y-p*x*f,this._w=c*h*f+p*x*y;break;case"YZX":this._x=p*h*f+c*x*y,this._y=c*x*f+p*h*y,this._z=c*h*y-p*x*f,this._w=c*h*f-p*x*y;break;case"XZY":this._x=p*h*f-c*x*y,this._y=c*x*f-p*h*y,this._z=c*h*y+p*x*f,this._w=c*h*f+p*x*y;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+a+f;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(o-s)*x}else if(i>a&&i>f){let x=2*Math.sqrt(1+i-a-f);this._w=(h-l)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+c)/x}else if(a>f){let x=2*Math.sqrt(1+a-i-f);this._w=(r-c)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+f-i-a);this._w=(o-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new V,gd=new Kn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],x=i[5],y=i[8],m=s[0],u=s[3],g=s[6],M=s[1],C=s[4],E=s[7],I=s[2],A=s[5],d=s[8];return r[0]=o*m+a*M+l*I,r[3]=o*u+a*C+l*A,r[6]=o*g+a*E+l*d,r[1]=c*m+h*M+f*I,r[4]=c*u+h*C+f*A,r[7]=c*g+h*E+f*d,r[2]=p*m+x*M+y*I,r[5]=p*u+x*C+y*A,r[8]=p*g+x*E+y*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,p=a*l-h*r,x=c*r-o*l,y=t*f+i*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/y;return e[0]=f*m,e[1]=(s*c-h*i)*m,e[2]=(a*i-s*o)*m,e[3]=p*m,e[4]=(h*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=x*m,e[7]=(i*l-c*t)*m,e[8]=(o*t-i*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new Je,xd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:e,whitePoint:i,transfer:no,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var dt=ag();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ws,ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=io("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lg=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ch(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var cg=0,hh=new V,Nn=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=rn,o=Ii,a=ei,l=On,c=n.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Sr(),this.name="",this.source=new cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=eu;Nn.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],x=l[5],y=l[9],m=l[2],u=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(y-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(y+u)<.1&&Math.abs(c+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,E=(x+1)/2,I=(g+1)/2,A=(h+p)/4,d=(f+m)/4,b=(y+u)/4;return C>E&&C>I?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=A/i,r=d/i):E>I?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=A/s,r=b/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=d/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((u-y)*(u-y)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(u-y)/M,this.y=(f-m)/M,this.z=(p-h)/M,this.w=Math.acos((c+x+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends al{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ro=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,f,p,x,y,m,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,p,x,y,m,u)}set(e,t,i,s,r,o,a,l,c,h,f,p,x,y,m,u){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=p,g[3]=x,g[7]=y,g[11]=m,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,x=o*f,y=a*h,m=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=x+y*c,t[5]=p-m*c,t[9]=-a*l,t[2]=m-p*c,t[6]=y+x*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,x=l*f,y=c*h,m=c*f;t[0]=p+m*a,t[4]=y*a-x,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=x*a-y,t[6]=m+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,x=l*f,y=c*h,m=c*f;t[0]=p-m*a,t[4]=-o*f,t[8]=y+x*a,t[1]=x+y*a,t[5]=o*h,t[9]=m-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,x=o*f,y=a*h,m=a*f;t[0]=l*h,t[4]=y*c-x,t[8]=p*c+m,t[1]=l*f,t[5]=m*c+p,t[9]=x*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,x=o*c,y=a*l,m=a*c;t[0]=l*h,t[4]=m-p*f,t[8]=y*f+x,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=x*f+y,t[10]=p-m*f}else if(e.order==="XZY"){let p=o*l,x=o*c,y=a*l,m=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+m,t[5]=o*h,t[9]=x*f-y,t[2]=y*f-x,t[6]=a*h,t[10]=m*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,ug)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Ki.crossVectors(i,Gn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Ki.crossVectors(i,Gn)),Ki.normalize(),_a.crossVectors(Gn,Ki),s[0]=Ki.x,s[4]=_a.x,s[8]=Gn.x,s[1]=Ki.y,s[5]=_a.y,s[9]=Gn.y,s[2]=Ki.z,s[6]=_a.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],x=i[13],y=i[2],m=i[6],u=i[10],g=i[14],M=i[3],C=i[7],E=i[11],I=i[15],A=s[0],d=s[4],b=s[8],_=s[12],v=s[1],T=s[5],w=s[9],R=s[13],D=s[2],k=s[6],O=s[10],z=s[14],W=s[3],G=s[7],Z=s[11],$=s[15];return r[0]=o*A+a*v+l*D+c*W,r[4]=o*d+a*T+l*k+c*G,r[8]=o*b+a*w+l*O+c*Z,r[12]=o*_+a*R+l*z+c*$,r[1]=h*A+f*v+p*D+x*W,r[5]=h*d+f*T+p*k+x*G,r[9]=h*b+f*w+p*O+x*Z,r[13]=h*_+f*R+p*z+x*$,r[2]=y*A+m*v+u*D+g*W,r[6]=y*d+m*T+u*k+g*G,r[10]=y*b+m*w+u*O+g*Z,r[14]=y*_+m*R+u*z+g*$,r[3]=M*A+C*v+E*D+I*W,r[7]=M*d+C*T+E*k+I*G,r[11]=M*b+C*w+E*O+I*Z,r[15]=M*_+C*R+E*z+I*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],x=e[14],y=e[3],m=e[7],u=e[11],g=e[15],M=l*x-c*p,C=a*x-c*f,E=a*p-l*f,I=o*x-c*h,A=o*p-l*h,d=o*f-a*h;return t*(m*M-u*C+g*E)-i*(y*M-u*I+g*A)+s*(y*C-m*I+g*d)-r*(y*E-m*A+u*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],x=e[11],y=e[12],m=e[13],u=e[14],g=e[15],M=t*a-i*o,C=t*l-s*o,E=t*c-r*o,I=i*l-s*a,A=i*c-r*a,d=s*c-r*l,b=h*m-f*y,_=h*u-p*y,v=h*g-x*y,T=f*u-p*m,w=f*g-x*m,R=p*g-x*u,D=M*R-C*w+E*T+I*v-A*_+d*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*R-l*w+c*T)*k,e[1]=(s*w-i*R-r*T)*k,e[2]=(m*d-u*A+g*I)*k,e[3]=(p*A-f*d-x*I)*k,e[4]=(l*v-o*R-c*_)*k,e[5]=(t*R-s*v+r*_)*k,e[6]=(u*E-y*d-g*C)*k,e[7]=(h*d-p*E+x*C)*k,e[8]=(o*w-a*v+c*b)*k,e[9]=(i*v-t*w-r*b)*k,e[10]=(y*A-m*E+g*M)*k,e[11]=(f*E-h*A-x*M)*k,e[12]=(a*_-o*T-l*b)*k,e[13]=(t*T-i*_+s*b)*k,e[14]=(m*C-y*I-u*M)*k,e[15]=(h*I-f*C+p*M)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,p=r*c,x=r*h,y=r*f,m=o*h,u=o*f,g=a*f,M=l*c,C=l*h,E=l*f,I=i.x,A=i.y,d=i.z;return s[0]=(1-(m+g))*I,s[1]=(x+E)*I,s[2]=(y-C)*I,s[3]=0,s[4]=(x-E)*A,s[5]=(1-(p+g))*A,s[6]=(u+M)*A,s[7]=0,s[8]=(y+C)*d,s[9]=(u-M)*d,s[10]=(1-(p+m))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,h=1/a,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),x=(i+s)/(i-s),y,m;if(l)y=r/(o-r),m=o*r/(o-r);else if(a===Jn)y=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ar)y=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Jn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),x=-(i+s)/(i-s),y,m;if(l)y=1/(o-r),m=o/(o-r);else if(a===Jn)y=-2/(o-r),m=-(o+r)/(o-r);else if(a===ar)y=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xs=new V,li=new st,hg=new V(0,0,0),ug=new V(1,1,1),Ki=new V,_a=new V,Gn=new V,vd=new st,_d=new Kn,Xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fg=0,bd=new V,qs=new Kn,Fi=new st,ba=new V,qr=new V,dg=new V,pg=new Kn,Md=new V(1,0,0),Sd=new V(0,1,0),Td=new V(0,0,1),wd={type:"added"},mg={type:"removed"},Ys={type:"childadded",child:null},uh={type:"childremoved",child:null},fh=!0,dh=!0,pn=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Xn,i=new Kn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new Je}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ba.copy(e):ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(qr,ba,this.up):Fi.lookAt(ba,qr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Fi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mg),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,dg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),x=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=e}};pn.DEFAULT_UP=new V(0,1,0);var Ot=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let m of e.hand.values()){let u=t.getJointPose(m,i),g=this._getHandJoint(c,m);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),x=.02,y=.005;c.inputState.pinching&&p>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},bs={h:0,s:0,l:0};function ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=sg(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ph(o,r,e+1/3),this.g=ph(o,r,e),this.b=ph(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=Np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return dt.workingToColorSpace(En.copy(this),e),Math.round(ct(En.r*255,0,255))*65536+Math.round(ct(En.g*255,0,255))*256+Math.round(ct(En.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=dn){dt.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(bs),ci.s===0&&(ci.h=bs.h),bs.s===0&&(bs.h=ci.h);let i=oh(ci.h,bs.h,t),s=oh(ci.s,bs.s,t),r=oh(ci.l,bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ge;Ge.NAMES=Np;var ao=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new V,Oi=new V,mh=new V,Bi=new V,$s=new V,js=new V,Ed=new V,gh=new V,xh=new V,yh=new V,vh=new ht,_h=new ht,bh=new ht,lo=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),Oi.subVectors(i,t),mh.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Oi),l=hi.dot(mh),c=Oi.dot(Oi),h=Oi.dot(mh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,x=(c*l-a*h)*p,y=(o*h-a*l)*p;return r.set(1-x-y,y,x)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return vh.setScalar(0),_h.setScalar(0),bh.setScalar(0),vh.fromBufferAttribute(e,t),_h.fromBufferAttribute(e,i),bh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(_h,r.y),o.addScaledVector(bh,r.z),o}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),Oi.subVectors(e,t),hi.cross(Oi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),hi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,i),js.subVectors(r,i),gh.subVectors(e,i);let l=$s.dot(gh),c=js.dot(gh);if(l<=0&&c<=0)return t.copy(i);xh.subVectors(e,s);let h=$s.dot(xh),f=js.dot(xh);if(h>=0&&f<=h)return t.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector($s,o);yh.subVectors(e,r);let x=$s.dot(yh),y=js.dot(yh);if(y>=0&&x<=y)return t.copy(r);let m=x*c-l*y;if(m<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(js,a);let u=h*y-x*f;if(u<=0&&f-h>=0&&x-y>=0)return Ed.subVectors(r,s),a=(f-h)/(f-h+(x-y)),t.copy(s).addScaledVector(Ed,a);let g=1/(u+m+p);return o=m*g,a=p*g,t.copy(i).addScaledVector($s,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Yr),Sa.subVectors(this.max,Yr),Zs.subVectors(e.a,Yr),Js.subVectors(e.b,Yr),Ks.subVectors(e.c,Yr),!Mh(xg,Zs,Js,Ks,Sa)))return!1;Qi.subVectors(Js,Zs),es.subVectors(Ks,Js),Ms.subVectors(Zs,Ks);let t=[0,-Qi.z,Qi.y,0,-es.z,es.y,0,-Ms.z,Ms.y,Qi.z,0,-Qi.x,es.z,0,-es.x,Ms.z,0,-Ms.x,-Qi.y,Qi.x,0,-es.y,es.x,0,-Ms.y,Ms.x,0];return Mh(t,Zs,Js,Ks,Sa)?(Ta.crossVectors(Qi,es),t=[Ta.x,Ta.y,Ta.z],Mh(t,Zs,Js,Ks,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new V,new V,new V,new V,new V,new V,new V,new V],ui=new V,Ma=new di,Zs=new V,Js=new V,Ks=new V,Qi=new V,es=new V,Ms=new V,Yr=new V,Sa=new V,Ta=new V,Ss=new V,xg=[1,0,0,0,1,0,0,0,1];function Mh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ss.fromArray(n,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=e.dot(Ss),c=t.dot(Ss),h=i.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kt=new V,wa=new Fe,yg=0,$t=class extends Ai{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rp,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?du(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):og(e,this.array)}};var ur=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fr=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},vg=new di,$r=new V,Sh=new V,pi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Sh)),this.expandByPoint($r.copy(e.center).sub(Sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_g=0,Zn=new st,Th=new pn,Qs=new V,Wn=new di,jr=new di,Mi=new V,Ea=new V,Aa=new V,Ct=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tg(e)?fr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,i){return Zn.makeTranslation(e,t,i),this.applyMatrix4(Zn),this}scale(e,t,i){return Zn.makeScale(e,t,i),this.applyMatrix4(Zn),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,Wn.min),Aa.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ea.addVectors(Wn.min,jr.min),Aa.addVectors(Wn.max,jr.max),Wn.expandByPoint(Ea),Wn.expandByPoint(Aa)):(Wn.expandByPoint(jr.min),Wn.expandByPoint(jr.max))}Wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mi.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),Mi.add(Qs)),s=Math.max(s,i.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let _=0;_<i.count;_++)a[_]=new V,l[_]=new V;let h=new V,f=new V,p=new V,x=new Fe,y=new Fe,m=new Fe,u=new V,g=new V;function M(_,v,T){c[_]=c[v]=c[T]=1,h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,v),p.fromBufferAttribute(i,T),x.fromBufferAttribute(r,_),y.fromBufferAttribute(r,v),m.fromBufferAttribute(r,T),f.sub(h),p.sub(h),y.sub(x),m.sub(x);let w=1/(y.x*m.y-m.x*y.y);isFinite(w)&&(u.copy(f).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(w),g.copy(p).multiplyScalar(y.x).addScaledVector(f,-m.x).multiplyScalar(w),a[_].add(u),a[v].add(u),a[T].add(u),l[_].add(g),l[v].add(g),l[T].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let _=0,v=C.length;_<v;++_){let T=C[_],w=T.start,R=T.count;for(let D=w,k=Math.min(e.count,w+R);D<k;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let E=new V,I=new V,A=new V,d=new V;function b(_){A.fromBufferAttribute(s,_),d.copy(A);let v=a[_];E.copy(v),E.sub(A.multiplyScalar(A.dot(v))).normalize(),E.lengthSq()===0&&(Math.abs(d.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(d,E).normalize()),I.crossVectors(d,v);let w=I.dot(l[_])<0?-1:1;o.setXYZW(_,E.x,E.y,E.z,w)}for(let _=0,v=i.count;_<v;++_)c[_]&&b(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let p=0,x=e.count;p<x;p+=3){let y=e.getX(p+0),m=e.getX(p+1),u=e.getX(p+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,u),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,u),a.add(h),l.add(h),c.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),x=0,y=0;for(let m=0,u=l.length;m<u;m++){a.isInterleavedBufferAttribute?x=l[m]*a.data.stride+a.offset:x=l[m]*h;for(let g=0;g<h;g++)p[y++]=c[x++]}return new $t(p,h,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],x=e(p,i);l.push(x)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let x=c[f];h.push(x.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,x=f.length;p<x;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wh=new V,bg=new V,Mg=new Je,fi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wh.subVectors(i,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mg.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sg=0,Ci=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=br,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new V,Eh=new V,Ca=new V,Ra=new V,dr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Eh.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Eh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=Ra.dot(this.direction),l=-Ra.dot(Ca),c=Ra.lengthSq(),h=Math.abs(1-o*o),f,p,x,y;if(h>0)if(f=o*l-a,p=o*a-l,y=r*h,f>=0)if(p>=-y)if(p<=y){let m=1/h;f*=m,p*=m,x=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),x=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),x=-f*f+p*(p+2*l)+c;else p<=-y?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),x=-f*f+p*(p+2*l)+c):p<=y?(f=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),x=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),x=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eh).addScaledVector(Ca,p),x}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,p=e.y-o.y,x=e.z-o.z,y=t.x-o.x,m=t.y-o.y,u=t.z-o.z,g=i.x-o.x,M=i.y-o.y,C=i.z-o.z,E=Math.abs(l),I=Math.abs(c),A=Math.abs(h),d,b,_,v,T,w,R,D,k,O,z,W;if(E>=I&&E>=A?(_=l,w=f,k=y,W=g,l>=0?(d=c,b=h,v=p,T=x,R=m,D=u,O=M,z=C):(d=h,b=c,v=x,T=p,R=u,D=m,O=C,z=M)):I>=A?(_=c,w=p,k=m,W=M,c>=0?(d=h,b=l,v=x,T=f,R=u,D=y,O=C,z=g):(d=l,b=h,v=f,T=x,R=y,D=u,O=g,z=C)):(_=h,w=x,k=u,W=C,h>=0?(d=l,b=c,v=f,T=p,R=y,D=m,O=g,z=M):(d=c,b=l,v=p,T=f,R=m,D=y,O=M,z=g)),_===0)return null;let G=d/_,Z=b/_,$=1/_,re=v-G*w,Se=T-Z*w,J=R-G*k,pe=D-Z*k,de=O-G*W,Le=z-Z*W,ue=de*pe-Le*J,Ye=re*Le-Se*de,Dt=J*Se-pe*re;if(s){if(ue<0||Ye<0||Dt<0)return null}else if((ue<0||Ye<0||Dt<0)&&(ue>0||Ye>0||Dt>0))return null;let Xe=ue+Ye+Dt;if(Xe===0)return null;let U=$*(ue*w+Ye*k+Dt*W);return(Xe>0?U<0:U>0)?null:this.at(U/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ad=new st,Ts=new dr,Pa=new pi,Cd=new V,Ia=new V,La=new V,Da=new V,Rd=new V,Pd=new V,Id=new V,Na=new Fe,ka=new Fe,Ua=new Fe,Ah=new ht,za=new ht,Ld=new V,Fa=new V,pt=class extends pn{constructor(e=new Ct,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){za.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Ah.fromBufferAttribute(o[c],t),a?za.addScaledVector(Ah,f):za.addScaledVector(Ah.sub(i),f))}i.add(za)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(Pa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Pa,Cd)===null||Ts.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,m=p.length;y<m;y++){let u=p[y],g=o[u.materialIndex],M=Math.max(u.start,x.start),C=Math.min(a.count,Math.min(u.start+u.count,x.start+x.count));for(let E=M,I=C;E<I;E+=3){let A=a.getX(E),d=a.getX(E+1),b=a.getX(E+2);s=Oa(this,g,e,i,c,h,f,A,d,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),m=Math.min(a.count,x.start+x.count);for(let u=y,g=m;u<g;u+=3){let M=a.getX(u),C=a.getX(u+1),E=a.getX(u+2);s=Oa(this,o,e,i,c,h,f,M,C,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,m=p.length;y<m;y++){let u=p[y],g=o[u.materialIndex],M=Math.max(u.start,x.start),C=Math.min(l.count,Math.min(u.start+u.count,x.start+x.count));for(let E=M,I=C;E<I;E+=3){let A=E,d=E+1,b=E+2;s=Oa(this,g,e,i,c,h,f,A,d,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),m=Math.min(l.count,x.start+x.count);for(let u=y,g=m;u<g;u+=3){let M=u,C=u+1,E=u+2;s=Oa(this,o,e,i,c,h,f,M,C,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function Tg(n,e,t,i,s,r,o,a){let l;if(e.side===kn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===as,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:n}}function Oa(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ia),n.getVertexAttribute("position",l,La),n.getVertexAttribute("position",c,Da);let h=Tg(n,e,t,i,Ia,La,Da,Ld);if(h){let f=new V;lo.getBarycoord(Ld,Ia,La,Da,f),s&&(n.getVertexAttribute("uv",a,Na),n.getVertexAttribute("uv",l,ka),n.getVertexAttribute("uv",c,Ua),h.uv=new Fe().addScaledVector(Na,f.x).addScaledVector(ka,f.y).addScaledVector(Ua,f.z)),r&&(n.getVertexAttribute("uv1",a,Na),n.getVertexAttribute("uv1",l,ka),n.getVertexAttribute("uv1",c,Ua),h.uv1=new Fe().addScaledVector(Na,f.x).addScaledVector(ka,f.y).addScaledVector(Ua,f.z)),o&&(n.getVertexAttribute("normal",a,Rd),n.getVertexAttribute("normal",l,Pd),n.getVertexAttribute("normal",c,Id),h.normal=new V().addScaledVector(Rd,f.x).addScaledVector(Pd,f.y).addScaledVector(Id,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new V,materialIndex:0};lo.getNormal(Ia,La,Da,p.normal),h.face=p,h.barycoord=f}return h}var Zr=new ht,Dd=new ht,Nd=new ht,kd=new ht,Jr=new ht,Ba=new V,Ch=new pi,Ud=new st,Rh=new dr,co=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ba),this.boundingBox.expandByPoint(Ba)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ba),this.boundingSphere.expandByPoint(Ba)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(s),e.ray.intersectsSphere(Ch)!==!1&&(Ud.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Jr.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Jr),i.x=Jr.x,i.y=Jr.y,i.z=Jr.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Dd.fromBufferAttribute(s.attributes.skinIndex,e),Nd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Nd.getComponent(r);if(o!==0){let a=Dd.getComponent(r);kd.copy(Zr).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(kd,o)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ri=class extends Nn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Bt,h=Bt,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zd=new st,wg=new st,ho=class n{constructor(e=[],t=[]){this.uuid=Sr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:wg;zd.multiplyMatrices(a,t[r]),zd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ri(t,e,e,ei,An);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},mr=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new st,Fd=new st,Ha=[],Od=new di,Eg=new st,Kr=new pt,Qr=new pi,ns=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Od.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Qr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(i),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Fd.multiplyMatrices(i,er),Kr.matrixWorld=Fd,Kr.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,t.push(l)}Ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,Rl,An));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new pi,Ag=new Fe(.5,.5),Va=new V,is=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Jn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],x=r[7],y=r[8],m=r[9],u=r[10],g=r[11],M=r[12],C=r[13],E=r[14],I=r[15];if(s[0].setComponents(c-o,x-h,g-y,I-M).normalize(),s[1].setComponents(c+o,x+h,g+y,I+M).normalize(),s[2].setComponents(c+a,x+f,g+m,I+C).normalize(),s[3].setComponents(c-a,x-f,g-m,I-C).normalize(),i)s[4].setComponents(l,p,u,E).normalize(),s[5].setComponents(c-l,x-p,g-u,I-E).normalize();else if(s[4].setComponents(c-l,x-p,g-u,I-E).normalize(),t===Jn)s[5].setComponents(c+l,x+p,g+u,I+E).normalize();else if(t===ar)s[5].setComponents(l,p,u,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=Ag.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new st,cl=class n{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new is),i[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var hl=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hd=new st,Uh=new dr,Ga=new pi,Wa=new V,uo=class extends pn{constructor(e=new Ct,t=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Hd.copy(s).invert(),Uh.copy(e.ray).applyMatrix4(Hd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),x=Math.min(c.count,o.start+o.count);for(let y=p,m=x;y<m;y++){let u=c.getX(y);Wa.fromBufferAttribute(f,u),Vd(Wa,u,l,s,e,t,this)}}else{let p=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let y=p,m=x;y<m;y++)Wa.fromBufferAttribute(f,y),Vd(Wa,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vd(n,e,t,i,s,r,o){let a=Uh.distanceSqToPoint(n);if(a<t){let l=new V;Uh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends Nn{constructor(e=[],t=Wi,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Es=class extends Nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Nn{constructor(e,t,i=xi,s,r,o,a=Bt,l=Bt,c,h=Ei,f=1){if(h!==Ei&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends mi{constructor(e,t=xi,i=Wi,s,r,o=Bt,a=Bt,l,c=Ei){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},jt=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,x=0;y("z","y","x",-1,-1,i,t,e,o,r,0),y("z","y","x",1,-1,i,t,-e,o,r,1),y("x","z","y",1,1,e,i,t,s,o,2),y("x","z","y",1,-1,e,i,-t,s,o,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function y(m,u,g,M,C,E,I,A,d,b,_){let v=E/d,T=I/b,w=E/2,R=I/2,D=A/2,k=d+1,O=b+1,z=0,W=0,G=new V;for(let Z=0;Z<O;Z++){let $=Z*T-R;for(let re=0;re<k;re++){let Se=re*v-w;G[m]=Se*M,G[u]=$*C,G[g]=D,c.push(G.x,G.y,G.z),G[m]=0,G[u]=0,G[g]=A>0?1:-1,h.push(G.x,G.y,G.z),f.push(re/d),f.push(1-Z/b),z+=1}}for(let Z=0;Z<b;Z++)for(let $=0;$<d;$++){let re=p+$+k*Z,Se=p+$+k*(Z+1),J=p+($+1)+k*(Z+1),pe=p+($+1)+k*Z;l.push(re,Se,pe),l.push(Se,J,pe),W+=6}a.addGroup(x,W,_),x+=W,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},go=class n extends Ct{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,f=Math.PI/2*e,p=t,x=2*f+p,y=i*2+r,m=s+1,u=new V,g=new V;for(let M=0;M<=y;M++){let C=0,E=0,I=0,A=0;if(M<=i){let _=M/i,v=_*Math.PI/2;E=-h-e*Math.cos(v),I=e*Math.sin(v),A=-e*Math.cos(v),C=_*f}else if(M<=i+r){let _=(M-i)/r;E=-h+_*t,I=e,A=0,C=f+_*p}else{let _=(M-i-r)/i,v=_*Math.PI/2;E=h+e*Math.sin(v),I=e*Math.cos(v),A=e*Math.sin(v),C=f+p+_*f}let d=Math.max(0,Math.min(1,C/x)),b=0;M===0?b=-.5/s:M===y&&(b=.5/s);for(let _=0;_<=s;_++){let v=_/s,T=v*Math.PI*2,w=Math.sin(T),R=Math.cos(T);g.x=-I*R,g.y=E,g.z=I*w,a.push(g.x,g.y,g.z),u.set(-I*R,A,I*w),u.normalize(),l.push(u.x,u.y,u.z),c.push(v+b,d)}if(M>0){let _=(M-1)*m;for(let v=0;v<s;v++){let T=_+v,w=_+v+1,R=M*m+v,D=M*m+v+1;o.push(T,w,R),o.push(w,D,R)}}}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xo=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new V,h=new Fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let x=i+f/t*s;c.x=e*Math.cos(x),c.y=e*Math.sin(x),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],x=[],y=0,m=[],u=i/2,g=0;M(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(p,3)),this.setAttribute("uv",new et(x,2));function M(){let E=new V,I=new V,A=0,d=(t-e)/i;for(let b=0;b<=r;b++){let _=[],v=b/r,T=v*(t-e)+e;for(let w=0;w<=s;w++){let R=w/s,D=R*l+a,k=Math.sin(D),O=Math.cos(D);I.x=T*k,I.y=-v*i+u,I.z=T*O,f.push(I.x,I.y,I.z),E.set(k,d,O).normalize(),p.push(E.x,E.y,E.z),x.push(R,1-v),_.push(y++)}m.push(_)}for(let b=0;b<s;b++)for(let _=0;_<r;_++){let v=m[_][b],T=m[_+1][b],w=m[_+1][b+1],R=m[_][b+1];(e>0||_!==0)&&(h.push(v,T,R),A+=3),(t>0||_!==r-1)&&(h.push(T,w,R),A+=3)}c.addGroup(g,A,0),g+=A}function C(E){let I=y,A=new Fe,d=new V,b=0,_=E===!0?e:t,v=E===!0?1:-1;for(let w=1;w<=s;w++)f.push(0,u*v,0),p.push(0,v,0),x.push(.5,.5),y++;let T=y;for(let w=0;w<=s;w++){let D=w/s*l+a,k=Math.cos(D),O=Math.sin(D);d.x=_*O,d.y=u*v,d.z=_*k,f.push(d.x,d.y,d.z),p.push(0,v,0),A.x=k*.5+.5,A.y=O*.5*v+.5,x.push(A.x,A.y),y++}for(let w=0;w<s;w++){let R=I+w,D=T+w;E===!0?h.push(D,D+1,R):h.push(D+1,D,R),b+=3}c.addGroup(g,b,E===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class n extends Ft{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yo=class n extends Ct{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new V,p=new Fe,x=new V,y=new V,m=new V,u=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:u=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,x.x=g*1,x.y=-u,x.z=g*0,m.copy(x),x.normalize(),l.push(x.x,x.y,x.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:u=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,x.x=g*1,x.y=-u,x.z=g*0,y.copy(x),x.x+=m.x,x.y+=m.y,x.z+=m.z,x.normalize(),l.push(x.x,x.y,x.z),m.copy(y)}for(let M=0;M<=t;M++){let C=i+M*h*s,E=Math.sin(C),I=Math.cos(C);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*E,f.y=e[A].y,f.z=e[A].x*I,o.push(f.x,f.y,f.z),p.x=M/t,p.y=A/(e.length-1),a.push(p.x,p.y);let d=l[3*A+0]*E,b=l[3*A+1],_=l[3*A+0]*I;c.push(d,b,_)}}for(let M=0;M<t;M++)for(let C=0;C<e.length-1;C++){let E=C+M*e.length,I=E,A=E+e.length,d=E+e.length+1,b=E+1;r.push(I,A,b),r.push(d,b,A)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var gi=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,p=t/l,x=[],y=[],m=[],u=[];for(let g=0;g<h;g++){let M=g*p-o;for(let C=0;C<c;C++){let E=C*f-r;y.push(E,-M,0),m.push(0,0,1),u.push(C/a),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let C=M+c*g,E=M+c*(g+1),I=M+1+c*(g+1),A=M+1+c*g;x.push(C,E,A),x.push(E,I,A)}this.setIndex(x),this.setAttribute("position",new et(y,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vo=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,p=(t-e)/s,x=new V,y=new Fe;for(let m=0;m<=s;m++){for(let u=0;u<=i;u++){let g=r+u/i*o;x.x=f*Math.cos(g),x.y=f*Math.sin(g),l.push(x.x,x.y,x.z),c.push(0,0,1),y.x=(x.x/t+1)/2,y.y=(x.y/t+1)/2,h.push(y.x,y.y)}f+=p}for(let m=0;m<s;m++){let u=m*(i+1);for(let g=0;g<i;g++){let M=g+u,C=M,E=M+i+1,I=M+i+2,A=M+1;a.push(C,E,A),a.push(E,I,A)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var on=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,p=new V,x=[],y=[],m=[],u=[];for(let g=0;g<=i;g++){let M=[],C=g/i,E=o+C*a,I=e*Math.cos(E),A=Math.sqrt(e*e-I*I),d=0;g===0&&o===0?d=.5/t:g===i&&l===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let _=b/t,v=s+_*r;f.x=-A*Math.cos(v),f.y=I,f.z=A*Math.sin(v),y.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),u.push(_+d,1-C),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){let C=h[g][M+1],E=h[g][M],I=h[g+1][M],A=h[g+1][M+1];(g!==0||o>0)&&x.push(C,E,A),(g!==i-1||l<Math.PI)&&x.push(E,I,A)}this.setIndex(x),this.setAttribute("position",new et(y,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pi=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new V,x=new V,y=new V;for(let m=0;m<=i;m++){let u=o+m/i*a;for(let g=0;g<=s;g++){let M=g/s*r;x.x=(e+t*Math.cos(u))*Math.cos(M),x.y=(e+t*Math.cos(u))*Math.sin(M),x.z=t*Math.sin(u),c.push(x.x,x.y,x.z),p.x=e*Math.cos(M),p.y=e*Math.sin(M),y.subVectors(x,p).normalize(),h.push(y.x,y.y,y.z),f.push(g/s),f.push(m/i)}}for(let m=1;m<=i;m++)for(let u=1;u<=s;u++){let g=(s+1)*m+u-1,M=(s+1)*(m-1)+u-1,C=(s+1)*(m-1)+u,E=(s+1)*m+u;l.push(g,M,E),l.push(M,C,E)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Gd(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=Ls(n[t]);for(let s in i)e[s]=i[s]}return e}function Gd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function pu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Uo={clone:Ls,merge:Cn},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new st().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pt=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fl=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_o=class extends Ci{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ge(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function tr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ss=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ss{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nh:r=e,a=2*t-i;break;case kh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:o=e,l=2*i-t;break;case kh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(i-t)/(s-t),m=y*y,u=m*y,g=-p*u+2*p*m-p*y,M=(1+p)*u+(-1.5-2*p)*m+(-.5+p)*y+1,C=(-1-x)*u+(1.5+x)*m+.5*y,E=x*u-x*m;for(let I=0;I!==a;++I)r[I]=g*o[h+I]+M*o[c+I]+C*o[l+I]+E*o[f+I];return r}},ml=class extends ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},gl=class extends ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends ss{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let y=(i-t)/(s-t),m=1-y;for(let u=0;u!==a;++u)r[u]=o[c+u]*m+o[l+u]*y;return r}let p=a*2,x=e-1;for(let y=0;y!==a;++y){let m=o[c+y],u=o[l+y],g=x*p+y*2,M=f[g],C=f[g+1],E=e*p+y*2,I=h[E],A=h[E+1],d=Lg(i,t,M,I,s);r[y]=kp(d,m,C,A,u)}return r}};function kp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ig(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Lg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=kp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Ig(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tr(t,this.TimeBufferType),this.values=tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tr(e.times,Array),values:tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xa(e.settings)&&(i.settings={inTangents:tr(e.settings.inTangents,Array),outTangents:tr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case Lh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xa(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xa(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ig(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,p=f-i,x=f+i;for(let y=0;y!==i;++y){let m=t[f+y];if(m!==t[p+y]||m!==t[x+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let x=0;x!==i;++x)t[p+x]=t[f+x]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Xd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=rl;var rs=class extends qn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=eo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};yl.prototype.ValueTypeName="color";var vl=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};vl.prototype.ValueTypeName="number";var _l=class extends ss{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(r,0,o,c-a,o,c,l);return r}},bo=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends qn{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=eo;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let x=c[f],y=c[f+1];if(x.global&&(x.lastIndex=0),x.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Up=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xr=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mo=class extends xr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ph=new st,qd=new V,Yd=new V,So=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(qd),Yd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new V,Ya=new Kn,Si=new V,To=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ya,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(qa,Ya,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ts=new V,$d=new Fe,jd=new Fe,xn=class extends To{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,t){return this.getViewBounds(e,$d,jd),t.subVectors(jd,$d)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zh=class extends So{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=so*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wo=class extends xr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Fh=class extends So{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Eo=class extends xr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yr=class extends To{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var nr=-90,ir=1,vr=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(nr,ir,e,t);s.layers=this.layers,this.add(s);let r=new xn(nr,ir,e,t);r.layers=this.layers,this.add(r);let o=new xn(nr,ir,e,t);o.layers=this.layers,this.add(o);let a=new xn(nr,ir,e,t);a.layers=this.layers,this.add(a);let l=new xn(nr,ir,e,t);l.layers=this.layers,this.add(l);let c=new xn(nr,ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=m,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,x),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Tl=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mu="\\[\\]\\.:\\/",Dg=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",Ng="[^"+mu.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",gu),Ug=/(WCOD+)?/.source.replace("WCOD",Ng),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),Og=new RegExp("^"+kg+Ug+zg+Fg+"$"),Bg=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Oh=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(e){let t=Og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(i)||$a.includes(t.objectIndex)||$a.includes(s)||$a.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Oh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);var Bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function xu(n,e,t,i){let s=Hg(i);switch(t){case ou:return n*e;case Rl:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case cs:return n*e*2/s.components*s.byteLength;case Il:return n*e*2/s.components*s.byteLength;case au:return n*e*3/s.components*s.byteLength;case ei:return n*e*4/s.components*s.byteLength;case Ll:return n*e*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case kl:return Math.max(n,8)*Math.max(e,8)/2;case zl:case Fl:case Bl:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Do:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(n){switch(n){case On:case nu:return{byteLength:1,components:1};case Mr:case iu:case yn:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case xi:case El:case An:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function s0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function jg(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,p=h.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,h,f),l.onUploadCallback();let y;if(h instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=n.HALF_FLOAT;else if(h instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=n.SHORT;else if(h instanceof Uint32Array)y=n.UNSIGNED_INT;else if(h instanceof Int32Array)y=n.INT;else if(h instanceof Int8Array)y=n.BYTE;else if(h instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let f=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let x=0;for(let y=1;y<p.length;y++){let m=p[x],u=p[y];u.start<=m.start+m.count+1?m.count=Math.max(m.count,u.start+u.count-m.start):(++x,p[x]=u)}p.length=x+1;for(let y=0,m=p.length;y<m;y++){let u=p[y];n.bufferSubData(h,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_x=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Hx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,$x=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,r1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,p1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,D1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,N1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,G1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ny=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ly=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,py=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_y=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,My=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ay=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tt={alphahash_fragment:Zg,alphahash_pars_fragment:Jg,alphamap_fragment:Kg,alphamap_pars_fragment:Qg,alphatest_fragment:ex,alphatest_pars_fragment:tx,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:sx,batching_vertex:rx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:lx,iridescence_fragment:cx,bumpmap_pars_fragment:hx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:dx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:xx,color_vertex:yx,common:vx,defaultnormal_vertex:_x,displacementmap_pars_vertex:bx,displacementmap_vertex:Mx,emissivemap_fragment:Sx,emissivemap_pars_fragment:Tx,colorspace_fragment:wx,colorspace_pars_fragment:Ex,envmap_fragment:Ax,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Rx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Hx,envmap_vertex:Ix,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:kx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:zx,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Bx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:Xx,lights_physical_fragment:qx,lights_physical_pars_fragment:Yx,lights_fragment_begin:$x,lights_fragment_maps:jx,lights_fragment_end:Zx,lightprobes_pars_fragment:Jx,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:t1,map_fragment:n1,map_pars_fragment:i1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:a1,morphinstance_vertex:l1,morphcolor_vertex:c1,morphnormal_vertex:h1,morphtarget_pars_vertex:u1,morphtarget_vertex:f1,normal_fragment_begin:d1,normal_fragment_maps:p1,normal_pars_fragment:m1,normal_pars_vertex:g1,normal_vertex:x1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:b1,iridescence_pars_fragment:M1,opaque_fragment:S1,packing:T1,premultiplied_alpha_fragment:w1,project_vertex:E1,dithering_fragment:A1,dithering_pars_fragment:C1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:L1,shadowmap_vertex:D1,shadowmask_pars_fragment:N1,skinbase_vertex:k1,skinning_pars_vertex:U1,skinning_vertex:z1,skinnormal_vertex:F1,specularmap_fragment:O1,specularmap_pars_fragment:B1,tonemapping_fragment:H1,tonemapping_pars_fragment:V1,transmission_fragment:G1,transmission_pars_fragment:W1,uv_pars_fragment:X1,uv_pars_vertex:q1,uv_vertex:Y1,worldpos_vertex:$1,background_vert:j1,background_frag:Z1,backgroundCube_vert:J1,backgroundCube_frag:K1,cube_vert:Q1,cube_frag:ey,depth_vert:ty,depth_frag:ny,distance_vert:iy,distance_frag:sy,equirect_vert:ry,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:yy,meshphysical_vert:vy,meshphysical_frag:_y,meshtoon_vert:by,meshtoon_frag:My,points_vert:Sy,points_frag:Ty,shadow_vert:wy,shadow_frag:Ey,sprite_vert:Ay,sprite_frag:Cy},Oo=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new jt(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:Cs});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=rn),new vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vr(1,10,null),this._boxMesh=new pt(new jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Wi||e.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(n,e,t){return new Oo(n,{minFilter:Ii,generateMipmaps:e,type:yn,colorSpace:to,depthBuffer:t})}function wr(n,e,t){return new en({name:n,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:kn,blending:Cs,depthTest:!1,depthWrite:!1})}function zp(n){return wr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fp(n){return wr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ry=256,Op=256,Py=512,_u=class{constructor(e){this._cubeMapGenerator=new fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(cc(6/r),16),Ry),a=Math.min(2*o,Op),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=dc(o,!1,!1),i.texture.minFilter=rn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Iy());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),Op),Py);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Iy(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Cn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Cn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Cn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ge(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Cn([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Cn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Cn([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Cn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Cn([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Cn([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Cn([Ee.lights,Ee.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var hc={r:0,b:0,g:0},Ly=new st,r0=new Je;r0.set(-1,0,0,0,1,0,0,0,1);function Dy(n,e,t,i,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,h=null,f=0,p=null,x=new WeakMap,y=null;function m(I){let A=I.isScene===!0?I.background:null;if(A&&A.isTexture){let d=A.mapping;(d===Wi||d===ls||d===Ao||d===Co)&&I.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=u(I):A=e.get(A)}return A}function u(I){let A=I.background,d=x.get(I);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(I,d));let b=I.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==b){let _=A.image;if(!(_&&(A.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;y===null&&(y=new _u(n)),d.renderTarget=y.fromTexture(A,b,d.renderTarget),d.texture!==A&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),A.addEventListener("dispose",d.onTextureDispose),d.texture=A),d.version=A.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function g(I){let A=!1,d=m(I);d===null?C(o,a):d&&d.isColor&&(C(d,1),A=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(I,A){let d=m(A);d&&d.isCubeTexture?(c===void 0&&(c=new pt(new jt(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Ls(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(r0),c.material.toneMapped=dt.getTransfer(d.colorSpace)!==_t,(h!==d||f!==d.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,p=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new pt(new gi(2,2),new en({name:"BackgroundMaterial",uniforms:Ls(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=dt.getTransfer(d.colorSpace)!==_t,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,p=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function C(I,A){I.getRGB(hc,pu(n)),t.buffers.color.setClear(hc.r,hc.g,hc.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(I,A=1){o.set(I),a=A,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,C(o,a)},render:g,addToRenderList:M,dispose:E}}function Ny(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(T,w,R,D,k){let O=!1,z=f(T,D,R,w);r!==z&&(r=z,c(r.object)),O=x(T,D,R,k),O&&y(T,D,R,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(T,w,R,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function f(T,w,R,D){let k=D.wireframe===!0,O=i[w.id];O===void 0&&(O={},i[w.id]=O);let z=T.isInstancedMesh===!0?T.id:0,W=O[z];W===void 0&&(W={},O[z]=W);let G=W[R.id];G===void 0&&(G={},W[R.id]=G);let Z=G[k];return Z===void 0&&(Z=p(l()),G[k]=Z),Z}function p(T){let w=[],R=[],D=[];for(let k=0;k<t;k++)w[k]=0,R[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:R,attributeDivisors:D,object:T,attributes:{},index:null}}function x(T,w,R,D){let k=r.attributes,O=w.attributes,z=0,W=R.getAttributes();for(let G in W)if(W[G].location>=0){let $=k[G],re=O[G];if(re===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(re=T.instanceColor)),$===void 0||$.attribute!==re||re&&$.data!==re.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function y(T,w,R,D){let k={},O=w.attributes,z=0,W=R.getAttributes();for(let G in W)if(W[G].location>=0){let $=O[G];$===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&($=T.instanceColor));let re={};re.attribute=$,$&&$.data&&(re.data=$.data),k[G]=re,z++}r.attributes=k,r.attributesNum=z,r.index=D}function m(){let T=r.newAttributes;for(let w=0,R=T.length;w<R;w++)T[w]=0}function u(T){g(T,0)}function g(T,w){let R=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;R[T]=1,D[T]===0&&(n.enableVertexAttribArray(T),D[T]=1),k[T]!==w&&(n.vertexAttribDivisor(T,w),k[T]=w)}function M(){let T=r.newAttributes,w=r.enabledAttributes;for(let R=0,D=w.length;R<D;R++)w[R]!==T[R]&&(n.disableVertexAttribArray(R),w[R]=0)}function C(T,w,R,D,k,O,z){z===!0?n.vertexAttribIPointer(T,w,R,k,O):n.vertexAttribPointer(T,w,R,D,k,O)}function E(T,w,R,D){m();let k=D.attributes,O=R.getAttributes(),z=w.defaultAttributeValues;for(let W in O){let G=O[W];if(G.location>=0){let Z=k[W];if(Z===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(Z=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(Z=T.instanceColor)),Z!==void 0){let $=Z.normalized,re=Z.itemSize,Se=e.get(Z);if(Se===void 0)continue;let J=Se.buffer,pe=Se.type,de=Se.bytesPerElement,Le=pe===n.INT||pe===n.UNSIGNED_INT||Z.gpuType===El;if(Z.isInterleavedBufferAttribute){let ue=Z.data,Ye=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Dt=Z.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Xe=0;Xe<G.locationSize;Xe++)g(G.location+Xe,ue.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Xe=0;Xe<G.locationSize;Xe++)u(G.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Xe=0;Xe<G.locationSize;Xe++)C(G.location+Xe,re/G.locationSize,pe,$,Ye*de,(Dt+re/G.locationSize*Xe)*de,Le)}else{if(Z.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)g(G.location+ue,Z.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<G.locationSize;ue++)u(G.location+ue);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ue=0;ue<G.locationSize;ue++)C(G.location+ue,re/G.locationSize,pe,$,re*de,re/G.locationSize*ue*de,Le)}}else if(z!==void 0){let $=z[W];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(G.location,$);break;case 3:n.vertexAttrib3fv(G.location,$);break;case 4:n.vertexAttrib4fv(G.location,$);break;default:n.vertexAttrib1fv(G.location,$)}}}}M()}function I(){_();for(let T in i){let w=i[T];for(let R in w){let D=w[R];for(let k in D){let O=D[k];for(let z in O)h(O[z].object),delete O[z];delete D[k]}}delete i[T]}}function A(T){if(i[T.id]===void 0)return;let w=i[T.id];for(let R in w){let D=w[R];for(let k in D){let O=D[k];for(let z in O)h(O[z].object),delete O[z];delete D[k]}}delete i[T.id]}function d(T){for(let w in i){let R=i[w];for(let D in R){let k=R[D];if(k[T.id]===void 0)continue;let O=k[T.id];for(let z in O)h(O[z].object),delete O[z];delete k[T.id]}}}function b(T){for(let w in i){let R=i[w],D=T.isInstancedMesh===!0?T.id:0,k=R[D];if(k!==void 0){for(let O in k){let z=k[O];for(let W in z)h(z[W].object),delete z[W];delete k[O]}delete R[D],Object.keys(R).length===0&&delete i[w]}}}function _(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:m,enableAttribute:u,disableUnusedAttributes:M}}function ky(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Uy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==ei&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let b=d===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==On&&d!==An&&!b&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:y,maxTextureSize:m,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:E,maxSamples:I,samples:A}}function zy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let x=f.length!==0||p||i!==0||s;return s=p,i=f.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,x){let y=f.clippingPlanes,m=f.clipIntersection,u=f.clipShadows,g=n.get(f);if(!s||y===null||y.length===0||r&&!u)r?h(null):c();else{let M=r?0:i,C=M*4,E=g.clippingState||null;l.value=E,E=h(y,p,C,x);for(let I=0;I!==C;++I)E[I]=t[I];g.clippingState=E,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,x,y){let m=f!==null?f.length:0,u=null;if(m!==0){if(u=l.value,y!==!0||u===null){let g=x+m*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(u===null||u.length<g)&&(u=new Float32Array(g));for(let C=0,E=x;C!==m;++C,E+=4)o.copy(f[C]).applyMatrix4(M,a),o.normal.toArray(u,E),u[E+3]=o.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,u}}var Bp=256,Fy=3,Oy=20,o0=256,a0=16,By=3,Hy=new V,Vy=new Ge,pc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Hy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(Vy));let u=new vr(i,s,h);return u.position.copy(a),u.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=y,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bp,cc(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===ls?this._setSize(e.image.length===0?Bp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=dc(e,!1,!1),i=Math.log2(e)-Fy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gy(),this._integrationMaterial=Wy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/a0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-By)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(o0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Gy(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wy(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xy(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Oy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,x=!1){return p==null?null:x?o(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Ao||x===Co)if(e.has(p)){let y=e.get(p).texture;return a(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let m=new Oo(y.height);return m.fromEquirectangularTexture(n,p),e.set(p,m),p.addEventListener("dispose",c),a(m.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,y=x===Ao||x===Co,m=x===Wi||x===ls;if(y||m){let u=t.get(p),g=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new pc(n)),u=y?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{let M=p.image;return y&&M&&M.height>0||m&&M&&l(M)?(i===null&&(i=new pc(n)),u=y?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function a(p,x){return x===Ao?p.mapping=Wi:x===Co&&(p.mapping=ls),p}function l(p){let x=0,y=6;for(let m=0;m<y;m++)p[m]!==void 0&&x++;return x===y}function c(p){let x=p.target;x.removeEventListener("dispose",c);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function h(p){let x=p.target;x.removeEventListener("dispose",h);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Yy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wi("WebGLRenderer: "+i+" extension not supported."),s}}}function $y(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function a(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let u in y.attributes)e.remove(y.attributes[u]);y.removeEventListener("dispose",a),delete s[y.id],o.unregister(y);let m=r.get(y);m&&(e.remove(m),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),t.memory.geometries++),m}function h(y){let m=y.attributes;for(let u in m)e.update(m[u],n.ARRAY_BUFFER)}function f(y){let m=y.index,u=y.attributes.position,g=0;if(u===void 0)return;let M=m!==null?m.count:u.count-1,C=u.count>=65535?fr:ur,E=new C(Math.ceil(M/3)*6,1),I=E.array;if(m!==null){let d=m.array;g=m.version;for(let b=0,_=0;b<M;b+=3){let v=d[b+0],T=d[b+1],w=d[b+2];I[_++]=v,I[_++]=T,I[_++]=T,I[_++]=w,I[_++]=w,I[_++]=v}}else{g=u.version;for(let d=0,b=0;d<M;d+=3){let _=d+0,v=d+1,T=d+2;I[b++]=_,I[b++]=v,I[b++]=v,I[b++]=T,I[b++]=T,I[b++]=_}}E.version=g;let A=r.get(y);A&&e.remove(A),r.set(y,E)}function p(y){let m=r.get(y);if(m){let u=y.index;u!==null&&m.version<u.version&&f(y)}else f(y);return r.get(y)}function x(){for(let y in s){let m=s[y].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:p,dispose:x}}function jy(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,f*o,x),t.update(p,i,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,x);let m=0;for(let u=0;u<x;u++)m+=p[u];t.update(m,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Jy(n,e,t){let i=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let _=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let x=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],C=0;x===!0&&(C=1),y===!0&&(C=2),m===!0&&(C=3);let E=a.attributes.position.count*C,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*I*4*f),d=new ro(A,E,I,f);d.type=An,d.needsUpdate=!0;let b=C*4;for(let v=0;v<f;v++){let T=u[v],w=g[v],R=M[v],D=E*I*4*v;for(let k=0;k<T.count;k++){let O=k*b;x===!0&&(s.fromBufferAttribute(T,k),A[D+O+0]=s.x,A[D+O+1]=s.y,A[D+O+2]=s.z,A[D+O+3]=0),y===!0&&(s.fromBufferAttribute(w,k),A[D+O+4]=s.x,A[D+O+5]=s.y,A[D+O+6]=s.z,A[D+O+7]=0),m===!0&&(s.fromBufferAttribute(R,k),A[D+O+8]=s.x,A[D+O+9]=s.y,A[D+O+10]=s.z,A[D+O+11]=R.itemSize===4?s.w:1)}}p={count:f,texture:d,size:new Fe(E,I)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];let y=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Ky(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Qy={[Yh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function ev(n,e,t,i,s,r){let o=new Qt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ct;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let f=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new pt(h,f),x=new yr(-1,1,1,-1,0,1),y=null,m=null,u=!1,g,M=null,C=[],E=!1,I=performance.now();this.setSize=function(A,d){o.setSize(A,d),a!==null&&a.setSize(A,d),l!==null&&l.setSize(A,d);for(let b=0;b<C.length;b++){let _=C[b];_.setSize&&_.setSize(A,d)}},this.setEffects=function(A){C=A,E=C.length>0&&C[0].isRenderPass===!0;let d=o.width,b=o.height;C.length>0&&a===null&&(a=new Qt(d,b,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Qt(d,b,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&C.some(v=>v.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new mi(d,b),r===!0&&(c.format=Li,c.type=Is)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let v=0;v<C.length;v++){let T=C[v];T.setSize&&T.setSize(d,b),_&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(A,d){if(u||A.toneMapping===Qn&&C.length===0)return!1;if(M=d,d!==null){let b=d.width,_=d.height;(o.width!==b||o.height!==_)&&this.setSize(b,_)}return E===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=Qn,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=g,u=!0;let d=performance.now(),b=(d-I)/1e3;I=d;let _=o,v=a;for(let T=0;T<C.length;T++){let w=C[T];w.enabled!==!1&&(w.render(A,v,_,b),w.needsSwap!==!1&&(_=v,v=v===a?l:a))}if(y!==A.outputColorSpace||m!==A.toneMapping){y=A.outputColorSpace,m=A.toneMapping,f.defines={},dt.getTransfer(y)===_t&&(f.defines.SRGB_TRANSFER="");let T=Qy[m];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(p,x),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var l0=new Nn,c0=new mi(1,1),h0=new po(1),u0=new ro,f0=new ll,d0=new fo,Hp=[],Vp=[],Gp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function Er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gc(n,e){let t=Vp[e];t===void 0&&(t=new Int32Array(e),Vp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function rv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),ln(t,i)}}function ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),ln(t,i)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,i))return;Gp.set(i),n.uniformMatrix4fv(this.addr,!1,Gp),ln(t,i)}}function lv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function xc(n){return n.version===0&&(n.compareFunction=hu,n.needsUpdate=!0),n}function gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xc(c0):r=l0,t.setTexture2D(e||r,s)}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||f0,s)}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xc(h0):r=d0,t.setTextureCube(e||r,s)}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||u0,s)}function _v(n){switch(n){case 5126:return tv;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return vv}}function bv(n,e){n.uniform1fv(this.addr,e)}function Mv(n,e){let t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function Sv(n,e){let t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function Tv(n,e){let t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function wv(n,e){let t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ev(n,e){let t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Av(n,e){let t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cv(n,e){n.uniform1iv(this.addr,e)}function Rv(n,e){n.uniform2iv(this.addr,e)}function Pv(n,e){n.uniform3iv(this.addr,e)}function Iv(n,e){n.uniform4iv(this.addr,e)}function Lv(n,e){n.uniform1uiv(this.addr,e)}function Dv(n,e){n.uniform2uiv(this.addr,e)}function Nv(n,e){n.uniform3uiv(this.addr,e)}function kv(n,e){n.uniform4uiv(this.addr,e)}function Uv(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=xc(c0):o=l0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function zv(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||f0,r[o])}function Fv(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xc(h0):o=d0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ov(n,e,t){let i=this.cache,s=e.length,r=gc(t,s);an(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||u0,r[o])}function Bv(n){switch(n){case 5126:return bv;case 35664:return Mv;case 35665:return Sv;case 35666:return Tv;case 35674:return wv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Dv;case 36295:return Nv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}var bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_v(t.type)}},Mu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function qp(n,e){n.seq.push(e),n.map[e.id]=e}function Hv(n,e,t){let i=n.name,s=i.length;for(yu.lastIndex=0;;){let r=yu.exec(i),o=yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qp(t,c===void 0?new bu(a,n,e):new Mu(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Su(a),qp(t,f)),t=f}}}var Tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Hv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Yp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vv=37297,Gv=0;function Wv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $p=new Je;function Xv(n){dt._getMatrix($p,dt.workingColorSpace,n);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case no:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wv(n.getShaderSource(e),a)}else return r}function qv(n,e){let t=Xv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yv={[Yh]:"Linear",[$h]:"Reinhard",[jh]:"Cineon",[Zh]:"ACESFilmic",[Kh]:"AgX",[Qh]:"Neutral",[Jh]:"Custom"};function $v(n,e){let t=Yv[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new V;function jv(){dt.getLuminanceCoefficients(uc);let n=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function Jv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Fo(n){return n!==""}function Zp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(n){return n.replace(Qv,e_)}function e_(n,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(n){return n.replace(t_,n_)}function n_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var i_={[As]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function s_(n){return i_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r_={[ls]:"ENVMAP_MODE_REFRACTION"};function o_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":r_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a_={[qh]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function l_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":a_[n.combine]||"ENVMAP_BLENDING_NONE"}function c_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=s_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o_(t),f=l_(t),p=Zv(t),x=Jv(r),y=s.createProgram(),m,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fo).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fo).join(`
`),u.length>0&&(u+=`
`)):(m=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),u=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?tt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?$v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,qv("linearToOutputTexel",t.outputColorSpace),jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Tu(o),o=Zp(o,t),o=Jp(o,t),a=Tu(a),a=Zp(a,t),a=Jp(a,t),o=Kp(o),a=Kp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=g+m+o,C=g+u+a,E=Yp(s,s.VERTEX_SHADER,M),I=Yp(s,s.FRAGMENT_SHADER,C);s.attachShader(y,E),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(v){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(y)||"",w=s.getShaderInfoLog(E)||"",R=s.getShaderInfoLog(I)||"",D=T.trim(),k=w.trim(),O=R.trim(),z=!0,W=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,E,I);else{let G=jp(s,E,"vertex"),Z=jp(s,I,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(k===""||O==="")&&(W=!1);W&&(v.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:u}})}s.deleteShader(E),s.deleteShader(I),d=new Tr(s,y),b=Kv(s,y)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,Vv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=I,this}var h_=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Eu(e),t.set(e,i)),i}},Eu=class{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}};function u_(n){return n===cs||n===Do||n===No}function f_(n,e,t,i,s,r){let o=new oo,a=new wu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function y(d,b,_,v,T,w){let R=v.fog,D=T.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,z=e.get(d.envMap||k,O),W=p[d.type],G=i.precision;d.precision!==null&&(G=i.getMaxPrecision(d.precision),G!==d.precision&&qe("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=Z!==void 0?Z.length:0,re=0;D.morphAttributes.position!==void 0&&(re=1),D.morphAttributes.normal!==void 0&&(re=2),D.morphAttributes.color!==void 0&&(re=3);let Se,J,pe,de;if(W){let we=Ni[W];Se=we.vertexShader,J=we.fragmentShader}else{Se=d.vertexShader,J=d.fragmentShader;let we=a.getVertexShaderStage(d),ot=a.getFragmentShaderStage(d);a.update(d,we,ot),pe=we.id,de=ot.id}let Le=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ye=T.isInstancedMesh===!0,Dt=T.isBatchedMesh===!0,Xe=!!d.map,U=!!d.matcap,K=!!z,ee=K&&z.isPMREMTexture===!0,ye=!!d.aoMap,Re=!!d.lightMap,Ce=!!d.bumpMap&&d.wireframe===!1,Ie=!!d.normalMap,mt=!!d.displacementMap,St=!!d.emissiveMap,wt=!!d.metalnessMap,kt=!!d.roughnessMap,qt=d.anisotropy>0,H=d.clearcoat>0,Yt=d.diffuseRoughness>0,Et=d.dispersion>0,At=d.retroreflectivity>0,me=d.iridescence>0,Vt=d.sheen>0,ze=d.transmission>0,Qe=qt&&!!d.anisotropyMap,N=H&&!!d.clearcoatMap,P=H&&!!d.clearcoatNormalMap,X=H&&!!d.clearcoatRoughnessMap,oe=Yt&&!!d.diffuseRoughnessMap,se=me&&!!d.iridescenceMap,ge=me&&!!d.iridescenceThicknessMap,ve=Vt&&!!d.sheenColorMap,te=Vt&&!!d.sheenRoughnessMap,ie=!!d.specularMap,xe=!!d.specularColorMap,De=!!d.specularIntensityMap,F=ze&&!!d.transmissionMap,Q=ze&&!!d.thicknessMap,ae=!!d.gradientMap,he=!!d.alphaMap,Me=d.alphaTest>0,Te=!!d.alphaHash,$e=!!d.extensions,le=Qn;d.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(le=n.toneMapping);let it=ee?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ve={shaderID:W,shaderType:d.type,shaderName:d.name,vertexShader:Se,fragmentShader:J,defines:d.defines,customVertexShaderID:pe,customFragmentShaderID:de,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:Dt,batchingColor:Dt&&T._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&T.instanceColor!==null,instancingMorph:Ye&&T.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Xe,matcap:U,envMap:K,envMapMode:K&&z.mapping,envMapPMREM:ee,envMapMaxLod:ee?it.length-1:null,envMapSize:ee?it[0].width:null,aoMap:ye,lightMap:Re,bumpMap:Ce,normalMap:Ie,displacementMap:mt,emissiveMap:St,normalMapObjectSpace:Ie&&d.normalMapType===Mp,normalMapTangentSpace:Ie&&d.normalMapType===ko,packedNormalMap:Ie&&d.normalMapType===ko&&u_(d.normalMap.format),metalnessMap:wt,roughnessMap:kt,anisotropy:qt,anisotropyMap:Qe,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:P,clearcoatRoughnessMap:X,diffuseRoughness:Yt,diffuseRoughnessMap:oe,dispersion:Et,retroreflection:At,iridescence:me,iridescenceMap:se,iridescenceThicknessMap:ge,sheen:Vt,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ie,specularColorMap:xe,specularIntensityMap:De,transmission:ze,transmissionMap:F,thicknessMap:Q,gradientMap:ae,opaque:d.transparent===!1&&d.blending===br&&d.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:Te,combine:d.combine,mapUv:Xe&&x(d.map.channel),aoMapUv:ye&&x(d.aoMap.channel),lightMapUv:Re&&x(d.lightMap.channel),bumpMapUv:Ce&&x(d.bumpMap.channel),normalMapUv:Ie&&x(d.normalMap.channel),displacementMapUv:mt&&x(d.displacementMap.channel),emissiveMapUv:St&&x(d.emissiveMap.channel),metalnessMapUv:wt&&x(d.metalnessMap.channel),roughnessMapUv:kt&&x(d.roughnessMap.channel),anisotropyMapUv:Qe&&x(d.anisotropyMap.channel),clearcoatMapUv:N&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:P&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:se&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(d.sheenRoughnessMap.channel),specularMapUv:ie&&x(d.specularMap.channel),specularColorMapUv:xe&&x(d.specularColorMap.channel),specularIntensityMapUv:De&&x(d.specularIntensityMap.channel),transmissionMapUv:F&&x(d.transmissionMap.channel),thicknessMapUv:Q&&x(d.thicknessMap.channel),alphaMapUv:he&&x(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ie||qt),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(Xe||he),fog:!!R,useFog:d.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&Ie===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:w.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Xe&&d.map.isVideoTexture===!0&&dt.getTransfer(d.map.colorSpace)===_t,decodeVideoTextureEmissive:St&&d.emissiveMap.isVideoTexture===!0&&dt.getTransfer(d.emissiveMap.colorSpace)===_t,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Fn,flipSided:d.side===kn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:$e&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&d.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function m(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let _ in d.defines)b.push(_),b.push(d.defines[_]);return d.isRawShaderMaterial===!1&&(u(b,d),g(b,d)),b.push(d.customProgramCacheKey),b.join()}function u(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function g(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function M(d){let b=p[d.type],_;if(b){let v=Ni[b];_=Uo.clone(v.uniforms)}else _=d.uniforms;return _}function C(d,b){let _=h.get(b);return _!==void 0?++_.usedTimes:(_=new c_(n,b,d,s),c.push(_),h.set(b,_)),_}function E(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function I(d){a.remove(d)}function A(){a.dispose()}return{getParameters:y,getProgramCacheKey:m,getUniforms:M,acquireProgram:C,releaseProgram:E,releaseShaderCache:I,programs:c,dispose:A}}function d_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function e0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function t0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function a(p,x,y,m,u,g){let M=n[e];return M===void 0?(M={id:p.id,object:p,geometry:x,material:y,materialVariant:o(p),groupOrder:m,renderOrder:p.renderOrder,z:u,group:g},n[e]=M):(M.id=p.id,M.object=p,M.geometry=x,M.material=y,M.materialVariant=o(p),M.groupOrder=m,M.renderOrder=p.renderOrder,M.z=u,M.group=g),e++,M}function l(p,x,y,m,u,g,M){M.reversedDepth===!0&&(u=-u);let C=a(p,x,y,m,u,g);y.transmission>0?i.push(C):y.transparent===!0?s.push(C):t.push(C)}function c(p,x,y,m,u,g){let M=a(p,x,y,m,u,g);y.transmission>0?i.unshift(M):y.transparent===!0?s.unshift(M):t.unshift(M)}function h(p,x){t.length>1&&t.sort(p||p_),i.length>1&&i.sort(x||e0),s.length>1&&s.sort(x||e0)}function f(){for(let p=e,x=n.length;p<x;p++){let y=n[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function m_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new t0,n.set(i,[o])):s>=r.length?(o=new t0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function g_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ge};break;case"SpotLight":t={position:new V,direction:new V,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function x_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var y_=0;function v_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function __(n){let e=new g_,t=x_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new st,o=new st;function a(c){let h=0,f=0,p=0,x=0,y=0,m=0,u=0,g=0,M=0,C=0,E=0,I=0,A=0,d=0,b=0,_=0;c.sort(v_);for(let T=0,w=c.length;T<w;T++){let R=c[T],D=R.color,k=R.intensity,O=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===cs?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*k,f+=D.g*k,p+=D.b*k;else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[y]=Z,i.sunShadowMap[y]=z;let $=G.getViewportCount();for(let re=0;re<$;re++)i.sunShadowMatrix[m+re]=G.getMatrix(re),i.sunShadowCascade[m+re]=G._cascadeData[re];m+=$,y++}i.sun[x]=W,x++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[u]=Z,i.directionalShadowMap[u]=z,i.directionalShadowMatrix[u]=R.shadow.matrix,I++}i.directional[u]=W,u++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(D).multiplyScalar(k),W.distance=O,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[M]=W;let G=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,G.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[M]=G.matrix,R.castShadow){let Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[M]=Z,i.spotShadowMap[M]=z,d++}M++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(D).multiplyScalar(k),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[C]=W,C++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let G=R.shadow,Z=t.get(R);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=R.shadow.matrix,A++}i.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(k),W.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[E]=W,E++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let v=i.hash;(v.sunLength!==x||v.directionalLength!==u||v.pointLength!==g||v.spotLength!==M||v.rectAreaLength!==C||v.hemiLength!==E||v.numSunShadows!==y||v.numDirectionalShadows!==I||v.numPointShadows!==A||v.numSpotShadows!==d||v.numSpotMaps!==b)&&(i.sun.length=x,i.directional.length=u,i.spot.length=M,i.rectArea.length=C,i.point.length=g,i.hemi.length=E,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,v.sunLength=x,v.directionalLength=u,v.pointLength=g,v.spotLength=M,v.rectAreaLength=C,v.hemiLength=E,v.numSunShadows=y,v.numDirectionalShadows=I,v.numPointShadows=A,v.numSpotShadows=d,v.numSpotMaps=b,i.version=y_++)}function l(c,h){let f=0,p=0,x=0,y=0,m=0,u=0,g=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let E=c[M];if(E.isSunLight){let I=i.sun[f];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let I=i.directional[p];I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),p++}else if(E.isSpotLight){let I=i.spot[y];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),y++}else if(E.isRectAreaLight){let I=i.rectArea[m];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),m++}else if(E.isPointLight){let I=i.point[x];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(g),x++}else if(E.isHemisphereLight){let I=i.hemi[u];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(g),u++}}}return{setup:a,setupView:l,state:i}}function n0(n){let e=new __(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function b_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new n0(n),e.set(s,[a])):r>=o.length?(a=new n0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,T_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],w_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],i0=new st,zo=new V,vu=new V;function E_(n,e,t){let i=new is,s=new Fe,r=new Fe,o=new ht,a=new fl,l=new dl,c={},h=t.maxTextureSize,f={[as]:kn,[kn]:as,[Fn]:Fn},p=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:M_,fragmentShader:S_}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new Ct;y.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new pt(y,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(A,d,b){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||A.length===0)return;this.type===Kd&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let _=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),w=n.state;w.setBlending(Cs),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);let R=g!==this.type;R&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=A.length;D<k;D++){let O=A[D],z=O.shadow;if(z===void 0){qe("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();s.multiply(W),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,z.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===_r){if(O.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Qt(s.x,s.y,{format:cs,type:yn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new mi(s.x,s.y,An),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=Ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt}else O.isPointLight?(z.map=new Oo(s.x),z.map.depthTexture=new po(s.x,xi)):(z.map=new Qt(s.x,s.y),z.map.depthTexture=new mi(s.x,s.y,xi)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=Ei,this.type===As?(z.map.depthTexture.compareFunction=G?cu:lu,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Bt,z.map.depthTexture.magFilter=Bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Z=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,b);let $=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let re=0;re<Z;re++){let Se=z.getCamera(re);if(O.isPointLight){let J=z.camera,pe=z.matrix,de=O.distance||J.far;de!==J.far&&(J.far=de,J.updateProjectionMatrix()),zo.setFromMatrixPosition(O.matrixWorld),J.position.copy(zo),vu.copy(J.position),vu.add(T_[re]),J.up.copy(w_[re]),J.lookAt(vu),J.updateMatrixWorld(),pe.makeTranslation(-zo.x,-zo.y,-zo.z),i0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(i0,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,re),n.clear();else{re===0&&(n.setRenderTarget(z.map),n.clear());let J=z.getViewport(re);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),w.viewport(o)}i=z.getFrustum(re),E(d,b,Se,O,$,this.type)}z.isPointLightShadow!==!0&&this.type===_r&&M(z,b),z.needsUpdate=!1}g=this.type,u.needsUpdate=!1,n.setRenderTarget(_,v,T)};function M(A,d){let b=e.update(m);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new Qt(s.x,s.y,{format:cs,type:yn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(d,null,b,p,m,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(d,null,b,x,m,null)}function C(A,d,b,_){let v=null,T=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)v=T;else if(v=b.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let w=v.uuid,R=d.uuid,D=c[w];D===void 0&&(D={},c[w]=D);let k=D[R];k===void 0&&(k=v.clone(),D[R]=k,d.addEventListener("dispose",I)),v=k}if(v.visible=d.visible,v.wireframe=d.wireframe,_===_r?v.side=d.shadowSide!==null?d.shadowSide:d.side:v.side=d.shadowSide!==null?d.shadowSide:f[d.side],v.alphaMap=d.alphaMap,v.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,v.map=d.map,v.clipShadows=d.clipShadows,v.clippingPlanes=d.clippingPlanes,v.clipIntersection=d.clipIntersection,v.displacementMap=d.displacementMap,v.displacementScale=d.displacementScale,v.displacementBias=d.displacementBias,v.wireframeLinewidth=d.wireframeLinewidth,v.linewidth=d.linewidth,b.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let w=n.properties.get(v);w.light=b}return v}function E(A,d,b,_,v,T){if(A.visible===!1)return;if(A.layers.test(v)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===_r)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let D=e.update(A),k=A.material;if(Array.isArray(k)){let O=D.groups;for(let z=0,W=O.length;z<W;z++){let G=O[z],Z=k[G.materialIndex];if(Z&&Z.visible){let $=C(A,Z,_,T);A.onBeforeShadow(n,A,d,b,D,$,G),n.renderBufferDirect(b,null,D,$,A,G),A.onAfterShadow(n,A,d,b,D,$,G)}}}else if(k.visible){let O=C(A,k,_,T);A.onBeforeShadow(n,A,d,b,D,O,null),n.renderBufferDirect(b,null,D,O,A,null),A.onAfterShadow(n,A,d,b,D,O,null)}}let R=A.children;for(let D=0,k=R.length;D<k;D++)E(R[D],d,b,_,v,T)}function I(A){A.target.removeEventListener("dispose",I);for(let b in c){let _=c[b],v=A.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}function A_(n,e){function t(){let F=!1,Q=new ht,ae=null,he=new ht(0,0,0,0);return{setMask:function(Me){ae!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Te,$e,le,it){it===!0&&(Me*=le,Te*=le,$e*=le),Q.set(Me,Te,$e,le),he.equals(Q)===!1&&(n.clearColor(Me,Te,$e,le),he.copy(Q))},reset:function(){F=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let F=!1,Q=!1,ae=null,he=null,Me=null;return{setReversed:function(Te){if(Q!==Te){let $e=e.get("EXT_clip_control");Te?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Q=Te;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return Q},setTest:function(Te){Te?ue(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(Te){ae!==Te&&!F&&(n.depthMask(Te),ae=Te)},setFunc:function(Te){if(Q&&(Te=Dp[Te]),he!==Te){switch(Te){case Ja:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Te}},setLocked:function(Te){F=Te},setClear:function(Te){Me!==Te&&(Me=Te,Q&&(Te=1-Te),n.clearDepth(Te))},reset:function(){F=!1,ae=null,he=null,Me=null,Q=!1}}}function s(){let F=!1,Q=null,ae=null,he=null,Me=null,Te=null,$e=null,le=null,it=null;return{setTest:function(Ve){F||(Ve?ue(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Ve){Q!==Ve&&!F&&(n.stencilMask(Ve),Q=Ve)},setFunc:function(Ve,we,ot){(ae!==Ve||he!==we||Me!==ot)&&(n.stencilFunc(Ve,we,ot),ae=Ve,he=we,Me=ot)},setOp:function(Ve,we,ot){(Te!==Ve||$e!==we||le!==ot)&&(n.stencilOp(Ve,we,ot),Te=Ve,$e=we,le=ot)},setLocked:function(Ve){F=Ve},setClear:function(Ve){it!==Ve&&(n.clearStencil(Ve),it=Ve)},reset:function(){F=!1,Q=null,ae=null,he=null,Me=null,Te=null,$e=null,le=null,it=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},p={},x=new WeakMap,y=[],m=null,u=!1,g=null,M=null,C=null,E=null,I=null,A=null,d=null,b=new Ge(0,0,0),_=0,v=!1,T=null,w=null,R=null,D=null,k=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=W>=2);let Z=null,$={},re=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),J=new ht().fromArray(re),pe=new ht().fromArray(Se);function de(F,Q,ae,he){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(F,Te),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Q+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let Le={};Le[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(rr),Ie(!1),mt(Hh),ue(n.CULL_FACE),Re(Cs);function ue(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ye(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Dt(F,Q){return F===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===Q&&p[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),p[n.DRAW_FRAMEBUFFER]=Q,p[n.READ_FRAMEBUFFER]=Q,!0):p[F]===Q?!1:(n.bindFramebuffer(F,Q),p[F]=Q,!0)}function Xe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),p[F]||null}function U(F,Q){let ae=y,he=!1;if(F){ae=x.get(Q),ae===void 0&&(ae=[],x.set(Q,ae));let Me=F.textures;if(ae.length!==Me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,$e=Me.length;Te<$e;Te++)ae[Te]=n.COLOR_ATTACHMENT0+Te;ae.length=Me.length,he=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,he=!0);he&&n.drawBuffers(ae)}function K(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let ee={[Ps]:n.FUNC_ADD,[ep]:n.FUNC_SUBTRACT,[tp]:n.FUNC_REVERSE_SUBTRACT};ee[np]=n.MIN,ee[ip]=n.MAX;let ye={[sp]:n.ZERO,[rp]:n.ONE,[op]:n.SRC_COLOR,[Wh]:n.SRC_ALPHA,[fp]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[lp]:n.DST_ALPHA,[ap]:n.ONE_MINUS_SRC_COLOR,[Xh]:n.ONE_MINUS_SRC_ALPHA,[up]:n.ONE_MINUS_DST_COLOR,[cp]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[pp]:n.ONE_MINUS_CONSTANT_COLOR,[mp]:n.CONSTANT_ALPHA,[gp]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(F,Q,ae,he,Me,Te,$e,le,it,Ve){if(F===Cs){u===!0&&(Ye(n.BLEND),u=!1);return}if(u===!1&&(ue(n.BLEND),u=!0),F!==Qd){if(F!==g||Ve!==v){if((M!==Ps||I!==Ps)&&(n.blendEquation(n.FUNC_ADD),M=Ps,I=Ps),Ve)switch(F){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rs:n.blendFunc(n.ONE,n.ONE);break;case Vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",F);break}else switch(F){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",F);break}C=null,E=null,A=null,d=null,b.set(0,0,0),_=0,g=F,v=Ve}return}Me=Me||Q,Te=Te||ae,$e=$e||he,(Q!==M||Me!==I)&&(n.blendEquationSeparate(ee[Q],ee[Me]),M=Q,I=Me),(ae!==C||he!==E||Te!==A||$e!==d)&&(n.blendFuncSeparate(ye[ae],ye[he],ye[Te],ye[$e]),C=ae,E=he,A=Te,d=$e),(le.equals(b)===!1||it!==_)&&(n.blendColor(le.r,le.g,le.b,it),b.copy(le),_=it),g=F,v=!1}function Ce(F,Q){F.side===Fn?Ye(n.CULL_FACE):ue(n.CULL_FACE);let ae=F.side===kn;Q&&(ae=!ae),Ie(ae),F.blending===br&&F.transparent===!1?Re(Cs):Re(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;a.setTest(he),he&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(F){T!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),T=F)}function mt(F){F!==Zd?(ue(n.CULL_FACE),F!==w&&(F===Hh?n.cullFace(n.BACK):F===Jd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),w=F}function St(F){F!==R&&(z&&n.lineWidth(F),R=F)}function wt(F,Q,ae){F?(ue(n.POLYGON_OFFSET_FILL),(D!==Q||k!==ae)&&(D=Q,k=ae,o.getReversed()&&(Q=-Q,ae=-ae),n.polygonOffset(Q,ae))):Ye(n.POLYGON_OFFSET_FILL)}function kt(F){F?ue(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function qt(F){F===void 0&&(F=n.TEXTURE0+O-1),Z!==F&&(n.activeTexture(F),Z=F)}function H(F,Q,ae){ae===void 0&&(Z===null?ae=n.TEXTURE0+O-1:ae=Z);let he=$[ae];he===void 0&&(he={type:void 0,texture:void 0},$[ae]=he),(he.type!==F||he.texture!==Q)&&(Z!==ae&&(n.activeTexture(ae),Z=ae),n.bindTexture(F,Q||Le[F]),he.type=F,he.texture=Q)}function Yt(){let F=$[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function me(){try{n.texSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Vt(){try{n.texSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function N(){try{n.texStorage2D(...arguments)}catch(F){je("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){je("WebGLState:",F)}}function X(){try{n.texImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function oe(){try{n.texImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function se(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function ge(F,Q){f[F]!==Q&&(n.pixelStorei(F,Q),f[F]=Q)}function ve(F){J.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function te(F){pe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),pe.copy(F))}function ie(F,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let he=ae.get(F);he===void 0&&(he=n.getUniformBlockIndex(Q,F.name),n.uniformBlockBinding(Q,he,he),ae.set(F,he))}function xe(F,Q,ae){let Me=c.get(Q).get(F);l[Me]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ae),l[Me]=ae)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,$={},p={},l={},x=new WeakMap,y=[],m=null,u=!1,g=null,M=null,C=null,E=null,I=null,A=null,d=null,b=new Ge(0,0,0),_=0,v=!1,T=null,w=null,R=null,D=null,k=null,J.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ye,bindFramebuffer:Dt,getBoundFramebuffer:Xe,drawBuffers:U,useProgram:K,setBlending:Re,setMaterial:Ce,setFlipSided:Ie,setCullFace:mt,setLineWidth:St,setPolygonOffset:wt,setScissorTest:kt,activeTexture:qt,bindTexture:H,unbindTexture:Yt,compressedTexImage2D:Et,compressedTexImage3D:At,texImage2D:X,texImage3D:oe,pixelStorei:ge,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:xe,texStorage2D:N,texStorage3D:P,texSubImage2D:me,texSubImage3D:Vt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Qe,scissor:ve,viewport:te,reset:De}}function C_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,f=new Set,p,x=new WeakMap,y=new Set,m=new FinalizationRegistry(N=>y.delete(N)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return u?new OffscreenCanvas(N,P):io("canvas")}function M(N,P,X){let oe=1,se=Qe(N);if((se.width>X||se.height>X)&&(oe=X/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ge=Math.floor(oe*se.width),ve=Math.floor(oe*se.height);p===void 0&&(p=g(ge,ve));let te=P?g(ge,ve):p;return te.width=ge,te.height=ve,te.getContext("2d").drawImage(N,0,0,ge,ve),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ge+"x"+ve+")."),te}else return"data"in N&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function C(N){return N.type===An&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function E(N){n.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(N,P,X,oe,se,ge=!1){if(N!==null){if(n[N]!==void 0)return n[N];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=P;if(P===n.RED&&(X===n.FLOAT&&(te=n.R32F),X===n.HALF_FLOAT&&(te=n.R16F),X===n.UNSIGNED_BYTE&&(te=n.R8),X===n.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),X===n.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),P===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.R8UI),X===n.UNSIGNED_SHORT&&(te=n.R16UI),X===n.UNSIGNED_INT&&(te=n.R32UI),X===n.BYTE&&(te=n.R8I),X===n.SHORT&&(te=n.R16I),X===n.INT&&(te=n.R32I)),P===n.RG&&(X===n.FLOAT&&(te=n.RG32F),X===n.HALF_FLOAT&&(te=n.RG16F),X===n.UNSIGNED_BYTE&&(te=n.RG8),X===n.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),X===n.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RG8UI),X===n.UNSIGNED_SHORT&&(te=n.RG16UI),X===n.UNSIGNED_INT&&(te=n.RG32UI),X===n.BYTE&&(te=n.RG8I),X===n.SHORT&&(te=n.RG16I),X===n.INT&&(te=n.RG32I)),P===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGB8UI),X===n.UNSIGNED_SHORT&&(te=n.RGB16UI),X===n.UNSIGNED_INT&&(te=n.RGB32UI),X===n.BYTE&&(te=n.RGB8I),X===n.SHORT&&(te=n.RGB16I),X===n.INT&&(te=n.RGB32I)),P===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),X===n.UNSIGNED_INT&&(te=n.RGBA32UI),X===n.BYTE&&(te=n.RGBA8I),X===n.SHORT&&(te=n.RGBA16I),X===n.INT&&(te=n.RGBA32I)),P===n.RGB&&(X===n.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),X===n.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),P===n.RGBA){let ie=ge?no:dt.getTransfer(se);X===n.FLOAT&&(te=n.RGBA32F),X===n.HALF_FLOAT&&(te=n.RGBA16F),X===n.UNSIGNED_BYTE&&(te=ie===_t?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),X===n.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function d(N,P){let X;return N?P===null||P===xi||P===Is?X=n.DEPTH24_STENCIL8:P===An?X=n.DEPTH32F_STENCIL8:P===Mr&&(X=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===xi||P===Is?X=n.DEPTH_COMPONENT24:P===An?X=n.DEPTH_COMPONENT32F:P===Mr&&(X=n.DEPTH_COMPONENT16),X}function b(N,P){return C(N)===!0||N.isFramebufferTexture&&N.minFilter!==Bt&&N.minFilter!==rn?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function _(N){let P=new WeakRef(N);i.get(N).__ref=P,y.add(P),m.register(N,P,P)}function v(N){let P=i.get(N).__ref;P!==void 0&&(y.delete(P),m.unregister(P))}function T(N){R(N.target)}function w(N){D(N.target)}function R(N){N.removeEventListener("dispose",T),v(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function D(N){N.removeEventListener("dispose",w),v(N),W(N)}function k(){for(let N of y){let P=N.deref();P!==void 0&&(P.isRenderTarget===!0?D(P):R(P))}y.clear(),f.clear()}function O(N){let P=i.get(N);if(P.__webglInit===void 0)return;let X=N.source,oe=x.get(X);if(oe){let se=oe[P.__cacheKey];se.usedTimes--,se.usedTimes===0&&z(N),Object.keys(oe).length===0&&x.delete(X)}i.remove(N)}function z(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let X=N.source,oe=x.get(X);delete oe[P.__cacheKey],o.memory.textures--}function W(N){let P=i.get(N);P.__depthDisposeCallback&&P.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N&&R(X),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(P.__webglFramebuffer[se]))for(let ge=0;ge<P.__webglFramebuffer[se].length;ge++)n.deleteFramebuffer(P.__webglFramebuffer[se][ge]);else n.deleteFramebuffer(P.__webglFramebuffer[se]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[se])}else{if(Array.isArray(P.__webglFramebuffer))for(let se=0;se<P.__webglFramebuffer.length;se++)n.deleteFramebuffer(P.__webglFramebuffer[se]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let se=0;se<P.__webglColorRenderbuffer.length;se++)P.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[se]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let oe=N.textures;for(let se=0,ge=oe.length;se<ge;se++){let ve=i.get(oe[se]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(oe[se])}i.remove(N)}let G=0;function Z(){G=0}function $(){return G}function re(N){G=N}function Se(){let N=G;return N>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function J(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.mipmapsAutoUpdate),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function pe(N,P){let X=i.get(N);if(N.isVideoTexture&&Vt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let oe=N.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(X,N,P);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+P)}function de(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Re(X,N,P);return}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+P)}function Le(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Re(X,N,P);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+P)}function ue(N,P){let X=i.get(N);if(N.version>0&&X.__version!==N.version){Ce(X,N,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+P)}let Ye={[or]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},Dt={[Bt]:n.NEAREST,[wl]:n.NEAREST_MIPMAP_NEAREST,[tu]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[_p]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},Xe={[Tp]:n.NEVER,[hu]:n.ALWAYS,[wp]:n.LESS,[lu]:n.LEQUAL,[Ep]:n.EQUAL,[cu]:n.GEQUAL,[Ap]:n.GREATER,[Cp]:n.NOTEQUAL};function U(N,P){let X=P.magFilter,oe=P.minFilter;if(P.type===An&&P.format!==Ei&&P.format!==Li&&e.has("OES_texture_float_linear")===!1&&((X!==Bt||oe!==Bt&&oe!==wl)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Bt,oe=oe!==Bt&&oe!==rn&&P.mipmaps.length>0?wl:Bt),n.texParameteri(N,n.TEXTURE_WRAP_S,Ye[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ye[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ye[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Dt[X]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Dt[oe]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Xe[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Bt||P.minFilter!==tu&&P.minFilter!==Ii||P.type===An&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function K(N,P){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",T),_(P));let oe=P.source,se=x.get(oe);se===void 0&&(se={},x.set(oe,se));let ge=J(P);if(ge!==N.__cacheKey){se[ge]===void 0&&(se[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[ge].usedTimes++;let ve=se[N.__cacheKey];ve!==void 0&&(se[N.__cacheKey].usedTimes--,ve.usedTimes===0&&z(P)),N.__cacheKey=ge,N.__webglTexture=se[ge].texture}return X}function ee(N,P,X){return Math.floor(Math.floor(N/X)/P)}function ye(N,P,X,oe){let ge=N.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,X,oe,P.data);else{ge.sort((De,F)=>De.start-F.start);let ve=0;for(let De=1;De<ge.length;De++){let F=ge[ve],Q=ge[De],ae=F.start+F.count,he=ee(Q.start,P.width,4),Me=ee(F.start,P.width,4);Q.start<=ae+1&&he===Me&&ee(Q.start+Q.count-1,P.width,4)===he?F.count=Math.max(F.count,Q.start+Q.count-F.start):(++ve,ge[ve]=Q)}ge.length=ve+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let De=0,F=ge.length;De<F;De++){let Q=ge[De],ae=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),Me=ae%P.width,Te=Math.floor(ae/P.width),$e=he,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Me,Te,$e,le,X,oe,P.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function Re(N,P,X){let oe=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(oe=n.TEXTURE_3D);let se=K(N,P),ge=P.source;t.bindTexture(oe,N.__webglTexture,n.TEXTURE0+X);let ve=i.get(ge);if(ge.version!==ve.__version||se===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let le=dt.getPrimaries(dt.workingColorSpace),it=P.colorSpace===Xi?null:dt.getPrimaries(P.colorSpace),Ve=P.colorSpace===Xi||le===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ie=M(P.image,!1,s.maxTextureSize);ie=ze(P,ie);let xe=r.convert(P.format,P.colorSpace),De=r.convert(P.type),F=A(P.internalFormat,xe,De,P.normalized,P.colorSpace,P.isVideoTexture);U(oe,P);let Q,ae=P.mipmaps,he=P.isVideoTexture!==!0,Me=ve.__version===void 0||se===!0,Te=ge.dataReady,$e=b(P,ie);if(P.isDepthTexture)F=d(P.format===Li,P.type),Me&&(he?t.texStorage2D(n.TEXTURE_2D,1,F,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,F,ie.width,ie.height,0,xe,De,null));else if(P.isDataTexture)if(ae.length>0){he&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ae[0].width,ae[0].height);for(let le=0,it=ae.length;le<it;le++)Q=ae[le],he?Te&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,xe,De,Q.data):t.texImage2D(n.TEXTURE_2D,le,F,Q.width,Q.height,0,xe,De,Q.data);P.generateMipmaps=!1}else he?(Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ie.width,ie.height),Te&&ye(P,ie,xe,De)):t.texImage2D(n.TEXTURE_2D,0,F,ie.width,ie.height,0,xe,De,ie.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){he&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,ae[0].width,ae[0].height,ie.depth);for(let le=0,it=ae.length;le<it;le++)if(Q=ae[le],P.format!==ei)if(xe!==null)if(he){if(Te)if(P.layerUpdates.size>0){let Ve=xu(Q.width,Q.height,P.format,P.type);for(let we of P.layerUpdates){let ot=Q.data.subarray(we*Ve/Q.data.BYTES_PER_ELEMENT,(we+1)*Ve/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,we,Q.width,Q.height,1,xe,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,ie.depth,xe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,F,Q.width,Q.height,ie.depth,0,Q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,ie.depth,xe,De,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,F,Q.width,Q.height,ie.depth,0,xe,De,Q.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ae[0].width,ae[0].height);for(let le=0,it=ae.length;le<it;le++)Q=ae[le],P.format!==ei?xe!==null?he?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,xe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,le,F,Q.width,Q.height,0,Q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Te&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,xe,De,Q.data):t.texImage2D(n.TEXTURE_2D,le,F,Q.width,Q.height,0,xe,De,Q.data)}else if(P.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,ie.width,ie.height,ie.depth),Te)if(P.layerUpdates.size>0){let le=xu(ie.width,ie.height,P.format,P.type);for(let it of P.layerUpdates){let Ve=ie.data.subarray(it*le/ie.data.BYTES_PER_ELEMENT,(it+1)*le/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,ie.width,ie.height,1,xe,De,Ve)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,De,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,ie.width,ie.height,ie.depth,0,xe,De,ie.data);else if(P.isData3DTexture)he?(Me&&t.texStorage3D(n.TEXTURE_3D,$e,F,ie.width,ie.height,ie.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,De,ie.data)):t.texImage3D(n.TEXTURE_3D,0,F,ie.width,ie.height,ie.depth,0,xe,De,ie.data);else if(P.isFramebufferTexture){if(Me)if(he)t.texStorage2D(n.TEXTURE_2D,$e,F,ie.width,ie.height);else{let le=ie.width,it=ie.height;for(let Ve=0;Ve<$e;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,F,le,it,0,xe,De,null),le>>=1,it>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==le){le.appendChild(ie),f.add(P),le.onpaint=ot=>{let Jt=ot.changedElements;for(let oi of f)Jt.includes(oi.image)&&(oi.needsUpdate=!0)},le.requestPaint();return}let it;try{it=le.getElementImageDefaultSize(ie)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;le.requestPaint();return}let Ve=Math.ceil(it.width),we=Math.ceil(it.height);if(Ve===0||we===0)return;(Me||N.__width!==Ve||N.__height!==we)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,we,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Ve,N.__height=we),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ie,{width:Ve,height:we}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&Me){let le=Qe(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,F,le.width,le.height)}for(let le=0,it=ae.length;le<it;le++)Q=ae[le],he?Te&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,xe,De,Q):t.texImage2D(n.TEXTURE_2D,le,F,xe,De,Q);P.generateMipmaps=!1}else if(he){if(Me){let le=Qe(ie);t.texStorage2D(n.TEXTURE_2D,$e,F,le.width,le.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,De,ie)}else t.texImage2D(n.TEXTURE_2D,0,F,xe,De,ie);C(P)&&P.mipmapsAutoUpdate===!0&&E(oe),ve.__version=ge.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Ce(N,P,X){if(P.image.length!==6)return;let oe=K(N,P),se=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let ge=i.get(se);if(se.version!==ge.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let ve=dt.getPrimaries(dt.workingColorSpace),te=P.colorSpace===Xi?null:dt.getPrimaries(P.colorSpace),ie=P.colorSpace===Xi||ve===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let xe=P.isCompressedTexture||P.image[0].isCompressedTexture,De=P.image[0]&&P.image[0].isDataTexture,F=[];for(let we=0;we<6;we++)!xe&&!De?F[we]=M(P.image[we],!0,s.maxCubemapSize):F[we]=De?P.image[we].image:P.image[we],F[we]=ze(P,F[we]);let Q=F[0],ae=r.convert(P.format,P.colorSpace),he=r.convert(P.type),Me=A(P.internalFormat,ae,he,P.normalized,P.colorSpace),Te=P.isVideoTexture!==!0,$e=ge.__version===void 0||oe===!0,le=se.dataReady,it=b(P,Q);U(n.TEXTURE_CUBE_MAP,P);let Ve;if(P.isDepthTexture){if(Me=d(P.format===Li,P.type),$e)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,Q.width,Q.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,Q.width,Q.height,0,ae,he,null)}else if(xe){Te&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,it,Me,Q.width,Q.height);for(let we=0;we<6;we++){Ve=F[we].mipmaps;for(let ot=0;ot<Ve.length;ot++){let Jt=Ve[ot];P.format!==ei?ae!==null?Te?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,0,0,Jt.width,Jt.height,ae,Jt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,Me,Jt.width,Jt.height,0,Jt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,0,0,Jt.width,Jt.height,ae,he,Jt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,Me,Jt.width,Jt.height,0,ae,he,Jt.data)}}}else{if(Ve=P.mipmaps,Te&&$e){Ve.length>0&&it++;let we=Qe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,it,Me,we.width,we.height)}for(let we=0;we<6;we++)if(De){Te?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,F[we].width,F[we].height,ae,he,F[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,F[we].width,F[we].height,0,ae,he,F[we].data);for(let ot=0;ot<Ve.length;ot++){let oi=Ve[ot].image[we].image;Te?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,0,0,oi.width,oi.height,ae,he,oi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,Me,oi.width,oi.height,0,ae,he,oi.data)}}else{Te?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ae,he,F[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Me,ae,he,F[we]);for(let ot=0;ot<Ve.length;ot++){let Jt=Ve[ot];Te?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,0,0,ae,he,Jt.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,Me,ae,he,Jt.image[we])}}}C(P)&&P.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ge.__version=se.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function Ie(N,P,X,oe,se,ge){let ve=r.convert(X.format,X.colorSpace),te=r.convert(X.type),ie=A(X.internalFormat,ve,te,X.normalized,X.colorSpace),xe=i.get(P),De=i.get(X);if(De.__renderTarget=P,!xe.__hasExternalTextures){let F=Math.max(1,P.width>>ge),Q=Math.max(1,P.height>>ge);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ge,ie,F,Q,P.depth,0,ve,te,null):t.texImage2D(se,ge,ie,F,Q,0,ve,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),me(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,De.__webglTexture,0,At(P)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,De.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(N,P,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let oe=P.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,ge=d(P.stencilBuffer,se),ve=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(P),ge,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(P),ge,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ge,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,N)}else{let oe=P.textures;for(let se=0;se<oe.length;se++){let ge=oe[se],ve=r.convert(ge.format,ge.colorSpace),te=r.convert(ge.type),ie=A(ge.internalFormat,ve,te,ge.normalized,ge.colorSpace);me(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(P),ie,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(P),ie,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ie,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(N,P,X){let oe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(P.depthTexture);se.__renderTarget=P;let ge=oe?P.depthTexture.image[0]:P.depthTexture.image;(!se.__webglTexture||ge.width!==P.width||ge.height!==P.height)&&(ge.width=P.width,ge.height=P.height,P.depthTexture.needsUpdate=!0),oe?ue(P.depthTexture,0):pe(P.depthTexture,0);let ve=se.__webglTexture,te=At(P),ie=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,xe=P.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Ei)me(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ie,ve,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ie,ve,0);else if(P.depthTexture.format===Li)me(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ie,ve,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(N){let P=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let oe=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),oe){let se=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),P.__depthDisposeCallback=se}P.__boundDepthTexture=oe}if(N.depthTexture&&!P.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)St(P.__webglFramebuffer[oe],N,oe);else N.texture.mipmaps.length>0?St(P.__webglFramebuffer[0],N,0):St(P.__webglFramebuffer,N,0);else if(X){P.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[oe]),P.__webglDepthbuffer[oe]===void 0)P.__webglDepthbuffer[oe]=n.createRenderbuffer(),mt(P.__webglDepthbuffer[oe],N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=P.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ge)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),mt(P.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(N,P,X){let oe=i.get(N);P!==void 0&&Ie(oe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&wt(N)}function qt(N){let P=N.texture,X=i.get(N),oe=i.get(P);N.addEventListener("dispose",w),_(N);let se=N.textures,ge=N.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=P.version,o.memory.textures++),ge){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(P.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ie=0;ie<P.mipmaps.length;ie++)X.__webglFramebuffer[te][ie]=n.createFramebuffer()}else X.__webglFramebuffer[te]=n.createFramebuffer()}else{if(P.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<P.mipmaps.length;te++)X.__webglFramebuffer[te]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ve)for(let te=0,ie=se.length;te<ie;te++){let xe=i.get(se[te]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&me(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ie=se[te];X.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[te]);let xe=r.convert(ie.format,ie.colorSpace),De=r.convert(ie.type),F=A(ie.internalFormat,xe,De,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),Q=At(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,F,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,X.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),U(n.TEXTURE_CUBE_MAP,P);for(let te=0;te<6;te++)if(P.mipmaps.length>0)for(let ie=0;ie<P.mipmaps.length;ie++)Ie(X.__webglFramebuffer[te][ie],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Ie(X.__webglFramebuffer[te],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);C(P)?E(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let te=0,ie=se.length;te<ie;te++){let xe=se[te],De=i.get(xe),F=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(F=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,De.__webglTexture),U(F,xe),Ie(X.__webglFramebuffer,N,xe,n.COLOR_ATTACHMENT0+te,F,0),C(xe)&&E(F)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),U(te,P),P.mipmaps.length>0)for(let ie=0;ie<P.mipmaps.length;ie++)Ie(X.__webglFramebuffer[ie],N,P,n.COLOR_ATTACHMENT0,te,ie);else Ie(X.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,te,0);C(P)?E(te):P.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&wt(N)}function H(N){let P=N.textures;for(let X=0,oe=P.length;X<oe;X++){let se=P[X];if(C(se)&&se.mipmapsAutoUpdate===!0){let ge=I(N),ve=i.get(se).__webglTexture;t.bindTexture(ge,ve),E(ge),t.unbindTexture()}}}let Yt=[];function Et(N){if(N.samples>0){if(me(N)===!1){let P=N.textures,X=N.width,oe=N.height,se=n.COLOR_BUFFER_BIT,ge=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(N),te=P.length>1;if(te)for(let xe=0;xe<P.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<P.length;xe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let De=i.get(P[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,X,oe,0,0,X,oe,se,n.NEAREST),l===!0&&(Yt.length=0,Yt.push(n.COLOR_ATTACHMENT0+xe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Yt.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let xe=0;xe<P.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let De=i.get(P[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function At(N){return Math.min(s.maxSamples,N.samples)}function me(N){let P=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Vt(N){let P=o.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function ze(N,P){let X=N.colorSpace,oe=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==to&&X!==Xi&&(dt.getTransfer(X)===_t?(oe!==ei||se!==On)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",X)),P}function Qe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=re,this.setTexture2D=pe,this.setTexture2DArray=de,this.setTexture3D=Le,this.setTextureCube=ue,this.rebindTextures=kt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=me,this.dispose=k}function R_(n,e){function t(i,s=Xi){let r,o=dt.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nu)return n.BYTE;if(i===iu)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===xi)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===ou)return n.ALPHA;if(i===au)return n.RGB;if(i===ei)return n.RGBA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===cs)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===Ro||i===Po||i===Io||i===Lo)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Nl||i===kl||i===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Fl||i===Ol||i===Bl||i===Hl||i===Do||i===Vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Fl)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ol)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return r.COMPRESSED_R11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===jl||i===Zl||i===Jl||i===Kl||i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$l)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oc||i===ac||i===No||i===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Ai{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,x=null,y=null,m=typeof XRWebGLBinding<"u",u=new Au,g={},M=t.getContextAttributes(),C=null,E=null,I=[],A=[],d=new Fe,b=null,_=null,v=new xn;v.viewport=new ht;let T=new xn;T.viewport=new ht;let w=[v,T],R=new Tl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=I[J];return pe===void 0&&(pe=new hr,I[J]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=I[J];return pe===void 0&&(pe=new hr,I[J]=pe),pe.getGripSpace()},this.getHand=function(J){let pe=I[J];return pe===void 0&&(pe=new hr,I[J]=pe),pe.getHandSpace()};function O(J){let pe=A.indexOf(J.inputSource);if(pe===-1)return;let de=I[pe];de!==void 0&&(de.update(J.inputSource,J.frame,c||o),de.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let J=0;J<I.length;J++){let pe=A[J];pe!==null&&(A[J]=null,I[J].disconnect(pe))}D=null,k=null,u.reset();for(let J in g)delete g[J];if(e.setRenderTarget(C),x=null,p=null,f=null,s=null,E=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),_!==null){let J=_.camera;J.fov=_.fov,J.zoom=_.zoom,J.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Le=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?Li:Ei,Le=M.stencil?Is:xi);let Ye={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Qt(p.textureWidth,p.textureHeight,{format:ei,type:On,depthTexture:new mi(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),E=new Qt(x.framebufferWidth,x.framebufferHeight,{format:ei,type:On,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function W(J){for(let pe=0;pe<J.removed.length;pe++){let de=J.removed[pe],Le=A.indexOf(de);Le>=0&&(A[Le]=null,I[Le].disconnect(de))}for(let pe=0;pe<J.added.length;pe++){let de=J.added[pe],Le=A.indexOf(de);if(Le===-1){for(let Ye=0;Ye<I.length;Ye++)if(Ye>=A.length){A.push(de),Le=Ye;break}else if(A[Ye]===null){A[Ye]=de,Le=Ye;break}if(Le===-1)break}let ue=I[Le];ue&&ue.connect(de)}}function G(J,pe){pe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pe=J.near,de=J.far;u.texture!==null&&(u.depthNear>0&&(pe=u.depthNear),u.depthFar>0&&(de=u.depthFar)),R.near=T.near=v.near=pe,R.far=T.far=v.far=de,(D!==R.near||k!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,k=R.far),R.layers.mask=J.layers.mask|6,v.layers.mask=R.layers.mask&-5,T.layers.mask=R.layers.mask&-3;let Le=J.parent,ue=R.cameras;G(R,Le);for(let Ye=0;Ye<ue.length;Ye++)G(ue[Ye],Le);R.projectionMatrix.copy(v.projectionMatrix),R.projectionMatrixInverse.copy(v.projectionMatrixInverse),_===null&&J.isPerspectiveCamera&&(_={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,R,Le)};function Z(J,pe,de){de===null?J.matrix.copy(pe.matrixWorld):(J.matrix.copy(de.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=so*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=J)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(R)},this.getCameraTexture=function(J){return g[J]};let $=null;function re(J,pe){if(h=pe.getViewerPose(c||o),y=pe,h!==null){let de=h.views;x!==null&&(e.setRenderTargetFramebuffer(E,x.framebuffer),e.setRenderTarget(E));let Le=!1;de.length!==R.cameras.length&&(R.cameras.length=0,Le=!0);for(let Xe=0;Xe<de.length;Xe++){let U=de[Xe],K=null;if(x!==null)K=x.getViewport(U);else{let ye=f.getViewSubImage(p,U);K=ye.viewport,Xe===0&&(e.setRenderTargetTextures(E,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(E))}let ee=w[Xe];ee===void 0&&(ee=new xn,ee.layers.enable(Xe),ee.viewport=new ht,w[Xe]=ee),ee.matrix.fromArray(U.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(U.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(K.x,K.y,K.width,K.height),Xe===0&&(R.matrix.copy(ee.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Le===!0&&R.cameras.push(ee)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=i.getBinding();let Xe=f.getDepthInformation(de[0]);Xe&&Xe.isValid&&Xe.texture&&u.init(Xe,s.renderState)}if(ue&&ue.includes("camera-access")&&m){e.state.unbindTexture(),f=i.getBinding();for(let Xe=0;Xe<de.length;Xe++){let U=de[Xe].camera;if(U){let K=g[U];K||(K=new mo,g[U]=K);let ee=f.getCameraImage(U);K.sourceTexture=ee}}}}for(let de=0;de<I.length;de++){let Le=A[de],ue=I[de];Le!==null&&ue!==void 0&&ue.update(Le,pe,c||o)}$&&$(J,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),y=null}let Se=new s0;Se.setAnimationLoop(re),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}},L_=new st,p0=new Je;p0.set(-1,0,0,0,1,0,0,0,1);function D_(n,e){function t(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function i(u,g){g.color.getRGB(u.fogColor.value,pu(n)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,M,C,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),f(u,g)):g.isMeshPhongMaterial?(r(u,g),h(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),p(u,g),g.isMeshPhysicalMaterial&&x(u,g,E)):g.isMeshMatcapMaterial?(r(u,g),y(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),m(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(o(u,g),g.isLineDashedMaterial&&a(u,g)):g.isPointsMaterial?l(u,g,M,C):g.isSpriteMaterial?c(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,t(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===kn&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,t(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===kn&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,t(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,t(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let M=e.get(g),C=M.envMap,E=M.envMapRotation;C&&(u.envMap.value=C,u.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(p0),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,u.aoMapTransform))}function o(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform))}function a(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,M,C){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*M,u.scale.value=C*.5,g.map&&(u.map.value=g.map,t(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function c(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,t(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,t(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function f(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function p(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function x(u,g,M){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,u.specularIntensityMapTransform))}function y(u,g){g.matcap&&(u.matcap.value=g.matcap)}function m(u,g){let M=e.get(g).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(n,e,t,i){let s={},r={};function o(M,C){let E=C.program;i.uniformBlockBinding(M,E,s[M.id])}function a(M,C){let E=s[M.id];E===void 0&&(y(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",u));let I=C.program;i.updateUBOMapping(M,I);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let C=n.createBuffer(),E=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,E,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],E=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let A=0,d=E.length;A<d;A++){let b=E[A];if(Array.isArray(b))for(let _=0,v=b.length;_<v;_++)h(b[_],A,_,I);else h(b,A,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,C,E,I){if(p(M,C,E,I)===!0){let A=M.__offset,d=M.value;if(Array.isArray(d)){let b=0;for(let _=0;_<d.length;_++){let v=d[_],T=m(v,!0);f(v,M.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,M.__data)}}function f(M,C,E){typeof M=="number"||typeof M=="boolean"?C[E]=M:M.isMatrix3?(C[E]=M.elements[0],C[E+1]=M.elements[1],C[E+2]=M.elements[2],C[E+3]=0,C[E+4]=M.elements[3],C[E+5]=M.elements[4],C[E+6]=M.elements[5],C[E+7]=0,C[E+8]=M.elements[6],C[E+9]=M.elements[7],C[E+10]=M.elements[8],C[E+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-E),E):M.toArray(C,E)}function p(M,C,E,I){let A=M.value,d=C+"_"+E;if(Array.isArray(A)){I[d]===void 0&&(I[d]=[]);let b=I[d],_=!1;for(let v=0;v<A.length;v++)x(A[v],b,v)===!0&&(_=!0);return _}return x(A,I,d)}function x(M,C,E){if(C[E]===void 0)return typeof M=="number"||typeof M=="boolean"?C[E]=M:ArrayBuffer.isView(M)?C[E]=M.slice():C[E]=M.clone(),!0;{let I=C[E];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return C[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function y(M){let C=M.uniforms,E=0,I=16;for(let d=0,b=C.length;d<b;d++){let _=Array.isArray(C[d])?C[d]:[C[d]];for(let v=0,T=_.length;v<T;v++){let w=_[v],R=Array.isArray(w.value)?w.value:[w.value],D=Array.isArray(C[d])||Array.isArray(w.value),k=E;for(let z=0,W=R.length;z<W;z++){let G=R[z],Z=m(G,D),$=E%I,re=$%Z.boundary,Se=$+re;E+=re,Se!==0&&I-Se<Z.storage&&(E+=I-Se),z===0&&(k=E),E+=Z.storage}let O=w.type==="int"?Int32Array:w.type==="uint"?Uint32Array:Float32Array;w.__data=new O((E-k)/Float32Array.BYTES_PER_ELEMENT),w.__offset=k}}let A=E%I;return A>0&&(E+=I-A),M.__size=E,M.__cache={},this}function m(M,C){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function u(M){let C=M.target;C.removeEventListener("dispose",u),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var k_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function U_(){return Di===null&&(Di=new Ri(k_,16,16,cs,yn),Di.name="DFG_LUT",Di.minFilter=rn,Di.magFilter=rn,Di.wrapS=Ti,Di.wrapT=Ti,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var mc=class{constructor(e={}){let{canvas:t=Pp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:x=On}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;let m=x,u=new Set([Ll,Il,Pl]),g=new Set([On,xi,Mr,Is,Al,Cl]),M=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,A=null,d=[],b=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1,w=null,R=null,D=null,k=null;this._outputColorSpace=dn;let O=0,z=0,W=null,G=-1,Z=null,$=new ht,re=new ht,Se=null,J=new Ge(0),pe=0,de=t.width,Le=t.height,ue=1,Ye=null,Dt=null,Xe=new ht(0,0,de,Le),U=new ht(0,0,de,Le),K=!1,ee=new is,ye=new cl,Re=!1,Ce=!1,Ie=new st,mt=new V,St=new ht,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function qt(){return W===null?ue:1}let H=i;function Yt(L,B){return t.getContext(L,B)}let Et,At,me,Vt,ze,Qe,N,P,X,oe,se,ge,ve,te,ie,xe,De,F,Q,ae,he,Me,Te;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",we,!1),H===null){let B="webgl2";if(H=Yt(B,L),H===null)throw Yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(L){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",we,!1),je("WebGLRenderer: "+L.message),L}function $e(){Et=new Yy(H),Et.init(),he=new R_(H,Et),At=new Uy(H,Et,e,he),me=new A_(H,Et),At.reversedDepthBuffer&&p&&me.buffers.depth.setReversed(!0),R=H.createFramebuffer(),D=H.createFramebuffer(),k=H.createFramebuffer(),Vt=new Zy(H),ze=new d_,Qe=new C_(H,Et,me,ze,At,he,Vt),N=new qy(v),P=new jg(H),Me=new Ny(H,P),X=new $y(H,P,Vt,Me),oe=new Ky(H,X,P,Me,Vt),F=new Jy(H,At,Qe),ie=new zy(ze),se=new f_(v,N,Et,At,Me,ie),ge=new D_(v,ze),ve=new m_,te=new b_(Et),De=new Dy(v,N,me,oe,y,l),xe=new E_(v,oe,At),Te=new N_(H,Vt,At,me),Q=new ky(H,Et,Vt),ae=new jy(H,Et,Vt),Vt.programs=se.programs,v.capabilities=At,v.extensions=Et,v.properties=ze,v.renderLists=ve,v.shadowMap=xe,v.state=me,v.info=Vt}m!==On&&(_=new ev(m,t.width,t.height,a,s,r));let le=new Cu(v,H);this.xr=le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let L=Et.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Et.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(L){L===void 0||L===ue||(ue=L,this.setSize(de,Le,!1))},this.getSize=function(L){return L.set(de,Le)},this.setSize=function(L,B,j=!0){if(le.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=L,Le=B,t.width=Math.floor(L*ue),t.height=Math.floor(B*ue),j===!0&&(t.style.width=L+"px",t.style.height=B+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,B)},this.getDrawingBufferSize=function(L){return L.set(de*ue,Le*ue).floor()},this.setDrawingBufferSize=function(L,B,j){de=L,Le=B,ue=j,t.width=Math.floor(L*j),t.height=Math.floor(B*j),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,B)},this.setEffects=function(L){if(m===On){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let B=0;B<L.length;B++)if(L[B].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy($)},this.getViewport=function(L){return L.copy(Xe)},this.setViewport=function(L,B,j,q){L.isVector4?Xe.set(L.x,L.y,L.z,L.w):Xe.set(L,B,j,q),me.viewport($.copy(Xe).multiplyScalar(qt()).round())},this.getScissor=function(L){return L.copy(U)},this.setScissor=function(L,B,j,q){L.isVector4?U.set(L.x,L.y,L.z,L.w):U.set(L,B,j,q),me.scissor(re.copy(U).multiplyScalar(qt()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(L){me.setScissorTest(K=L)},this.setOpaqueSort=function(L){Ye=L},this.setTransparentSort=function(L){Dt=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,B=!0,j=!0){let q=0;if(L){let Y=!1;if(W!==null){let _e=W.texture.format;Y=u.has(_e)}if(Y){let _e=W.texture.type,Ne=g.has(_e),be=De.getClearColor(),Ae=De.getClearAlpha(),We=be.r,Ze=be.g,ft=be.b;Ne?(M[0]=We,M[1]=Ze,M[2]=ft,M[3]=Ae,H.clearBufferuiv(H.COLOR,0,M)):(C[0]=We,C[1]=Ze,C[2]=ft,C[3]=Ae,H.clearBufferiv(H.COLOR,0,C))}else q|=H.COLOR_BUFFER_BIT}B&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),w=L},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",we,!1),_!==null&&_.dispose(),De.dispose(),ve.dispose(),te.dispose(),Qe.dispose(),ze.dispose(),N.dispose(),oe.dispose(),X.dispose(),Me.dispose(),Te.dispose(),se.dispose(),le.dispose(),le.removeEventListener("sessionstart",sd),le.removeEventListener("sessionend",rd),ys.stop()};function it(L){L.preventDefault(),fu("WebGLRenderer: Context Lost."),T=!0}function Ve(){fu("WebGLRenderer: Context Restored."),T=!1;let L=Vt.autoReset,B=xe.enabled,j=xe.autoUpdate,q=xe.needsUpdate,Y=xe.type;$e(),Vt.autoReset=L,xe.enabled=B,xe.autoUpdate=j,xe.needsUpdate=q,xe.type=Y}function we(L){je("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ot(L){let B=L.target;B.removeEventListener("dispose",ot),Jt(B)}function Jt(L){oi(L),ze.remove(L)}function oi(L){let B=ze.get(L).programs;B!==void 0&&(B.forEach(function(j){se.releaseProgram(j)}),(L.isShaderMaterial||L.isNodeMaterial)&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,B,j,q,Y,_e){B===null&&(B=wt);let Ne=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=Xm(L,B,j,q,Y);me.setMaterial(q,Ne);let Ae=j.index,We=1;if(q.wireframe===!0){if(Ae=X.getWireframeAttribute(j),Ae===void 0)return;We=2}let Ze=j.drawRange,ft=j.attributes.position,Oe=Ze.start*We,at=(Ze.start+Ze.count)*We;_e!==null&&(Oe=Math.max(Oe,_e.start*We),at=Math.min(at,(_e.start+_e.count)*We)),Ae!==null?(Oe=Math.max(Oe,0),at=Math.min(at,Ae.count)):ft!=null&&(Oe=Math.max(Oe,0),at=Math.min(at,ft.count));let Gt=at-Oe;if(Gt<0||Gt===1/0)return;Me.setup(Y,q,be,j,Ae);let Nt,Rt=Q;if(Ae!==null&&(Nt=P.get(Ae),Rt=ae,Rt.setIndex(Nt)),Y.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*qt()),Rt.setMode(H.LINES)):Rt.setMode(H.TRIANGLES);else if(Y.isLine){let Sn=q.linewidth;Sn===void 0&&(Sn=1),me.setLineWidth(Sn*qt()),Y.isLineSegments?Rt.setMode(H.LINES):Y.isLineLoop?Rt.setMode(H.LINE_LOOP):Rt.setMode(H.LINE_STRIP)}else Y.isPoints?Rt.setMode(H.POINTS):Y.isSprite&&Rt.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Sn=Y._multiDrawStarts,ke=Y._multiDrawCounts,Dn=Y._multiDrawCount,vt=Ae?P.get(Ae).bytesPerElement:1,vs=ze.get(q).currentProgram.getUniforms();for(let Tn=0;Tn<Dn;Tn++)vs.setValue(H,"_gl_DrawID",Tn),Rt.render(Sn[Tn]/vt,ke[Tn])}else if(Y.isInstancedMesh)Rt.renderInstances(Oe,Gt,Y.count);else if(j.isInstancedBufferGeometry){let Sn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,Sn);Rt.renderInstances(Oe,Gt,ke)}else Rt.render(Oe,Gt)};function id(L,B,j,q){w!==null&&L.isNodeMaterial&&w.setObject(q,L),Re===!0&&ie.setState(L,j,!1),L.transparent===!0&&L.side===Fn&&L.forceSinglePass===!1?(L.side=kn,L.needsUpdate=!0,Xr(L,B,q),L.side=as,L.needsUpdate=!0,Xr(L,B,q),L.side=Fn):Xr(L,B,q)}this.compile=function(L,B,j=null){j===null&&(j=L),w!==null&&w.renderStart(L,B,j),A=te.get(j),A.init(B),b.push(A),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),L!==j&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),w!==null&&w.updateLights(A.state.lightsArray),Ce=this.localClippingEnabled,Re=ie.init(this.clippingPlanes,Ce),Re===!0&&ie.setGlobalState(this.clippingPlanes,B),w!==null&&xe.render(A.state.shadowsArray,j,B);let q=new Set;return L.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _e=Y.material;if(_e)if(Array.isArray(_e))for(let Ne=0;Ne<_e.length;Ne++){let be=_e[Ne];id(be,j,B,Y),q.add(be)}else id(_e,j,B,Y),q.add(_e)}),A=b.pop(),w!==null&&w.renderEnd(),q},this.compileAsync=function(L,B,j=null){let q=this.compile(L,B,j);return new Promise(Y=>{function _e(){if(q.forEach(function(Ne){let Ae=ze.get(Ne).currentProgram;(Ae===void 0||Ae.isReady())&&q.delete(Ne)}),q.size===0){Y(L);return}setTimeout(_e,10)}Et.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let nh=null;function Gm(L){nh&&nh(L)}function sd(){ys.stop()}function rd(){ys.start()}let ys=new s0;ys.setAnimationLoop(Gm),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(L){nh=L,le.setAnimationLoop(L),L===null?ys.stop():ys.start()},le.addEventListener("sessionstart",sd),le.addEventListener("sessionend",rd),this.render=function(L,B){if(B!==void 0&&B.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;w!==null&&w.renderStart(L,B);let j=le.enabled===!0&&le.isPresenting===!0,q=_!==null&&(W===null||j)&&_.begin(v,W);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(B),B=le.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,B,W),A=te.get(L,b.length),A.init(B),A.state.textureUnits=Qe.getTextureUnits(),b.push(A),Ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ye.setFromArrayCamera(B):ee.setFromProjectionMatrix(Ie,Jn,B.reversedDepth),Ce=this.localClippingEnabled,Re=ie.init(this.clippingPlanes,Ce),I=ve.get(L,d.length),I.init(),d.push(I),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ne=v.xr.getDepthSensingMesh();Ne!==null&&ih(Ne,B,-1/0,v.sortObjects)}ih(L,B,0,v.sortObjects),I.finish(),w!==null&&w.updateLights(A.state.lightsArray),v.sortObjects===!0&&I.sort(Ye,Dt),kt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,kt&&De.addToRenderList(I,L),this.info.autoReset===!0&&this.info.reset(),Re===!0&&ie.beginShadows();let Y=A.state.shadowsArray;if(xe.render(Y,L,B),Re===!0&&ie.endShadows(),(q&&_.hasRenderPass())===!1){let Ne=I.opaque,be=I.transmissive;if(A.setupLights(),B.isArrayCamera){let Ae=B.cameras;if(be.length>0)for(let We=0,Ze=Ae.length;We<Ze;We++){let ft=Ae[We];ad(Ne,be,L,ft)}kt&&De.render(L);for(let We=0,Ze=Ae.length;We<Ze;We++){let ft=Ae[We];od(I,L,ft,ft.viewport)}}else be.length>0&&ad(Ne,be,L,B),kt&&De.render(L),od(I,L,B)}W!==null&&z===0&&(Qe.updateMultisampleRenderTarget(W),Qe.updateRenderTargetMipmap(W)),q&&_.end(v),L.isScene===!0&&L.onAfterRender(v,L,B),Me.resetDefaultState(),G=-1,Z=null,b.pop(),b.length>0?(A=b[b.length-1],Qe.setTextureUnits(A.state.textureUnits),Re===!0&&ie.setGlobalState(v.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?I=d[d.length-1]:I=null,w!==null&&w.renderEnd()};function ih(L,B,j,q){if(L.visible===!1)return;if(L.layers.test(B.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(B);else if(L.isLight)A.pushLight(L),L.castShadow&&A.pushShadow(L);else if(L.isSprite){let Ne=B.isArrayCamera?ye:ee;if(!L.frustumCulled||L.intersectsFrustum(Ne)){q&&St.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ie);let be=oe.update(L),Ae=L.material;Ae.visible&&I.push(L,be,Ae,j,St.z,null,B)}}else if(L.isMesh||L.isLine||L.isPoints){let Ne=B.isArrayCamera?ye:ee;if(!L.frustumCulled||L.intersectsFrustum(Ne)){let be=oe.update(L),Ae=L.material;if(q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),St.copy(L.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),St.copy(be.boundingSphere.center)),St.applyMatrix4(L.matrixWorld).applyMatrix4(Ie)),Array.isArray(Ae)){let We=be.groups;for(let Ze=0,ft=We.length;Ze<ft;Ze++){let Oe=We[Ze],at=Ae[Oe.materialIndex];at&&at.visible&&I.push(L,be,at,j,St.z,Oe,B)}}else Ae.visible&&I.push(L,be,Ae,j,St.z,null,B)}}}let _e=L.children;for(let Ne=0,be=_e.length;Ne<be;Ne++)ih(_e[Ne],B,j,q)}function od(L,B,j,q){let{opaque:Y,transmissive:_e,transparent:Ne}=L;A.setupLightsView(j),Re===!0&&ie.setGlobalState(v.clippingPlanes,j),q&&me.viewport($.copy(q)),Y.length>0&&xa(Y,B,j),_e.length>0&&xa(_e,B,j),Ne.length>0&&xa(Ne,B,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ad(L,B,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Oe=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Qt(1,1,{generateMipmaps:!0,type:Oe?yn:On,minFilter:Ii,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let _e=A.state.transmissionRenderTarget[q.id],Ne=q.viewport||$;_e.setSize(Ne.z*v.transmissionResolutionScale,Ne.w*v.transmissionResolutionScale);let be=v.getRenderTarget(),Ae=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(_e),v.getClearColor(J),pe=v.getClearAlpha(),pe<1&&v.setClearColor(16777215,.5),v.clear(),kt&&De.render(j);let Ze=v.toneMapping;v.toneMapping=Qn;let ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Re===!0&&ie.setGlobalState(v.clippingPlanes,q),xa(L,j,q),Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let at=0,Gt=B.length;at<Gt;at++){let Nt=B[at],{object:Rt,geometry:Sn,material:ke,group:Dn}=Nt;if(ke.side===Fn&&Rt.layers.test(q.layers)){let vt=ke.side;ke.side=kn,ke.needsUpdate=!0,ld(Rt,j,q,Sn,ke,Dn),ke.side=vt,ke.needsUpdate=!0,Oe=!0}}Oe===!0&&(Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e))}v.setRenderTarget(be,Ae,We),v.setClearColor(J,pe),ft!==void 0&&(q.viewport=ft),v.toneMapping=Ze}function xa(L,B,j){let q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,_e=L.length;Y<_e;Y++){let Ne=L[Y],{object:be,geometry:Ae,group:We}=Ne,Ze=Ne.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),be.layers.test(j.layers)&&ld(be,B,j,Ae,Ze,We)}}function ld(L,B,j,q,Y,_e){w!==null&&Y.isNodeMaterial&&w.setObject(L,Y),L.onBeforeRender(v,B,j,q,Y,_e),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(v,B,j,q,L,_e),Y.transparent===!0&&Y.side===Fn&&Y.forceSinglePass===!1?(Y.side=kn,Y.needsUpdate=!0,v.renderBufferDirect(j,B,q,Y,L,_e),Y.side=as,Y.needsUpdate=!0,v.renderBufferDirect(j,B,q,Y,L,_e),Y.side=Fn):v.renderBufferDirect(j,B,q,Y,L,_e),L.onAfterRender(v,B,j,q,Y,_e)}function cd(L){let B=0;for(let j of L)j.texture!==null&&B++;return B}function Xr(L,B,j){B.isScene!==!0&&(B=wt);let q=ze.get(L),Y=A.state.lights,_e=A.state.shadowsArray,Ne=Y.state.version,be=se.getParameters(L,Y.state,_e,B,j,A.state.lightProbeGridArray),Ae=se.getProgramCacheKey(be),We=q.programs;q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let Ze=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;q.envMap=N.get(L.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&L.envMap===null?B.environmentRotation:L.envMapRotation,We===void 0&&(L.addEventListener("dispose",ot),We=new Map,q.programs=We,q.programVariants=new Map);let ft=We.get(Ae);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Ne)return ud(L,be),ft}else be.uniforms=se.getUniforms(L),w!==null&&L.isNodeMaterial&&w.build(L,j,be),L.onBeforeCompile(be,v),ft=se.acquireProgram(be,Ae),We.set(Ae,ft),q.uniforms=be.uniforms;let Oe=q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Oe.clippingPlanes=ie.uniform),ud(L,be),q.needsLights=Ym(L),q.lightsStateVersion=Ne,q.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.sunLights.value=Y.state.sun,Oe.sunLightShadows.value=Y.state.sunShadow,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Oe.sunShadowCascade.value=Y.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=cd(A.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function Wm(L,B,j,q,Y){let _e=ze.get(L),Ne=_e.currentProgram.id+","+q+","+Y,be=_e.programVariants.get(Ne);return be===void 0?(be=Xr(L,B,j),_e.programVariants.set(Ne,be)):(_e.currentProgram=be,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=Y),be}function hd(L){if(L.uniformsList===null){let B=L.currentProgram.getUniforms();L.uniformsList=Tr.seqWithValue(B.seq,L.uniforms)}return L.uniformsList}function ud(L,B){let j=ze.get(L);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function Xm(L,B,j,q,Y){B.isScene!==!0&&(B=wt),Qe.resetTextureUnits();let _e=B.fog,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,be=W===null?v.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,We=N.get(q.envMap||Ne,Ae),Ze=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,Gt=!!j.morphAttributes.color,Nt=Qn;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let Rt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Sn=Rt!==void 0?Rt.length:0,ke=ze.get(q),Dn=A.state.lights;if(Re===!0&&(Ce===!0||L!==Z)){let Ut=L===Z&&q.id===G;ie.setState(q,L,Ut)}let vt=!1,vs=!1;q.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Dn.state.version||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==We||q.fog===!0&&ke.fog!==_e||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ie.numPlanes||ke.numIntersection!==ie.numIntersection)||ke.vertexAlphas!==Ze||ke.vertexTangents!==ft||ke.morphTargets!==Oe||ke.morphNormals!==at||ke.morphColors!==Gt||ke.morphTargetsCount!==Sn||ke.numLightProbeGrids!==cd(A.state.lightProbeGridArray)?vt=!0:(ke.outputColorSpace!==be||ke.toneMapping!==Nt)&&(vs=!0):(vt=!0,ke.__version=q.version);let Tn=ke.currentProgram;(vt===!0||vs===!0)&&(Tn=vs===!0?Wm(q,B,Y,be,Nt):Xr(q,B,Y),w&&q.isNodeMaterial&&w.onUpdateProgram(q,Tn,ke));let ya=!1,Ji=!1,_s=!1,gt=Tn.getUniforms(),fn=ke.uniforms;if(me.useProgram(Tn.program)&&(ya=!0,Ji=!0,_s=!0),q.id!==G&&(G=q.id,Ji=!0),ya||Z!==L){me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),gt.setValue(H,"projectionMatrix",L.projectionMatrix),gt.setValue(H,"viewMatrix",L.matrixWorldInverse);let sn=gt.map.cameraPosition;sn!==void 0&&sn.setValue(H,mt.setFromMatrixPosition(L.matrixWorld)),At.logarithmicDepthBuffer&&gt.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&gt.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),Z!==L&&(Z=L,Ji=!0,_s=!0)}if(ke.needsLights&&(Dn.state.sunShadowMap.length>0&&gt.setValue(H,"sunShadowMap",Dn.state.sunShadowMap,Qe),Dn.state.directionalShadowMap.length>0&&gt.setValue(H,"directionalShadowMap",Dn.state.directionalShadowMap,Qe),Dn.state.spotShadowMap.length>0&&gt.setValue(H,"spotShadowMap",Dn.state.spotShadowMap,Qe),Dn.state.pointShadowMap.length>0&&gt.setValue(H,"pointShadowMap",Dn.state.pointShadowMap,Qe)),Y.isSkinnedMesh){gt.setOptional(H,Y,"bindMatrix"),gt.setOptional(H,Y,"bindMatrixInverse");let Ut=Y.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),gt.setValue(H,"boneTexture",Ut.boneTexture,Qe))}Y.isBatchedMesh&&(gt.setOptional(H,Y,"batchingTexture"),gt.setValue(H,"batchingTexture",Y._matricesTexture,Qe),gt.setOptional(H,Y,"batchingIdTexture"),gt.setValue(H,"batchingIdTexture",Y._indirectTexture,Qe),gt.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&gt.setValue(H,"batchingColorTexture",Y._colorsTexture,Qe));let ai=j.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&F.update(Y,j,Tn),(Ji||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,gt.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(fn.envMapIntensity.value=B.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=U_()),Ji){if(gt.setValue(H,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&qm(fn,_s),_e&&q.fog===!0&&ge.refreshFogUniforms(fn,_e),ge.refreshMaterialUniforms(fn,q,ue,Le,A.state.transmissionRenderTarget[L.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Ut=E,sn=0;for(let bi of A.state.lightProbeGridArray)bi.texture!==null&&(Ut.textures[sn]=bi.texture,Ut.min[sn]=bi.boundingBox.min,Ut.max[sn]=bi.boundingBox.max,Ut.resolution[sn]=bi.resolution,Ut.intensity[sn]=bi.intensity,sn++);for(let bi in Ut)Ut[bi].length=sn;fn.probesSH.value=Ut.textures,fn.probesMin.value=Ut.min,fn.probesMax.value=Ut.max,fn.probesResolution.value=Ut.resolution,fn.probesIntensity.value=Ut.intensity}Tr.upload(H,hd(ke),fn,Qe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Tr.upload(H,hd(ke),fn,Qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&gt.setValue(H,"center",Y.center),gt.setValue(H,"modelViewMatrix",Y.modelViewMatrix),gt.setValue(H,"normalMatrix",Y.normalMatrix),gt.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Ut=q.uniformsGroups;for(let sn=0,bi=Ut.length;sn<bi;sn++){let dd=Ut[sn];Te.update(dd,Tn),Te.bind(dd,Tn)}}return Tn}function qm(L,B){L.ambientLightColor.needsUpdate=B,L.sunLights.needsUpdate=B,L.sunLightShadows.needsUpdate=B,L.directionalLights.needsUpdate=B,L.directionalLightShadows.needsUpdate=B,L.pointLights.needsUpdate=B,L.pointLightShadows.needsUpdate=B,L.spotLights.needsUpdate=B,L.spotLightShadows.needsUpdate=B,L.rectAreaLights.needsUpdate=B,L.hemisphereLights.needsUpdate=B}function Ym(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(L,B,j){let q=ze.get(L);q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(L.texture).__webglTexture=B,ze.get(L.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,B){let j=ze.get(L);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(L,B=0,j=0){W=L,O=B,z=j;let q=null,Y=!1,_e=!1;if(L){let be=ze.get(L);if(be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(H.FRAMEBUFFER,be.__webglFramebuffer),$.copy(L.viewport),re.copy(L.scissor),Se=L.scissorTest,me.viewport($),me.scissor(re),me.setScissorTest(Se),G=-1;return}else if(be.__webglFramebuffer===void 0)Qe.setupRenderTarget(L);else if(be.__hasExternalTextures)Qe.rebindTextures(L,ze.get(L.texture).__webglTexture,ze.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ze=L.depthTexture;if(be.__boundDepthTexture!==Ze){if(Ze!==null&&ze.has(Ze)&&(L.width!==Ze.image.width||L.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(L)}}let Ae=L.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(_e=!0);let We=ze.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(We[B])?q=We[B][j]:q=We[B],Y=!0):L.samples>0&&Qe.useMultisampledRTT(L)===!1?q=ze.get(L).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[j]:q=We,$.copy(L.viewport),re.copy(L.scissor),Se=L.scissorTest}else $.copy(Xe).multiplyScalar(ue).round(),re.copy(U).multiplyScalar(ue).round(),Se=K;if(j!==0&&(q=R),me.bindFramebuffer(H.FRAMEBUFFER,q)&&me.drawBuffers(L,q),me.viewport($),me.scissor(re),me.setScissorTest(Se),Y){let be=ze.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,j)}else if(_e){let be=B;for(let Ae=0;Ae<L.textures.length;Ae++){let We=ze.get(L.textures[Ae]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ae,We.__webglTexture,j,be)}}else if(L!==null&&j!==0){let be=ze.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,be.__webglTexture,j)}G=-1};function fd(L){let B=ze.get(L);return(B.__readFormat!==L.format||B.__readType!==L.type)&&(B.__readFormat=L.format,B.__readType=L.type,B.__formatReadable=At.textureFormatReadable(L.format),B.__typeReadable=At.textureTypeReadable(L.type)),B}this.readRenderTargetPixels=function(L,B,j,q,Y,_e,Ne,be=0){if(!(L&&L.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ae=Ae[Ne]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let We=me.getBoundFramebuffer(H.READ_FRAMEBUFFER);me.bindFramebuffer(H.READ_FRAMEBUFFER,Ae);try{let Ze=L.textures[be],ft=Ze.format,Oe=Ze.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);let at=fd(Ze);if(at.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=L.width-q&&j>=0&&j<=L.height-Y&&H.readPixels(B,j,q,Y,he.convert(ft),he.convert(Oe),_e)}finally{me.bindFramebuffer(H.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(L,B,j,q,Y,_e,Ne,be=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ae=Ae[Ne]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(B>=0&&B<=L.width-q&&j>=0&&j<=L.height-Y){let We=me.getBoundFramebuffer(H.READ_FRAMEBUFFER);me.bindFramebuffer(H.READ_FRAMEBUFFER,Ae);let Ze=L.textures[be],ft=Ze.format,Oe=Ze.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+be);let at=fd(Ze);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Gt),H.bufferData(H.PIXEL_PACK_BUFFER,_e.byteLength,H.STREAM_READ),H.readPixels(B,j,q,Y,he.convert(ft),he.convert(Oe),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(H.READ_FRAMEBUFFER,We);let Nt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Lp(H,Nt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Gt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,_e),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Gt),H.deleteSync(Nt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,B=null,j=0){let q=Math.pow(2,-j),Y=Math.floor(L.image.width*q),_e=Math.floor(L.image.height*q),Ne=B!==null?B.x:0,be=B!==null?B.y:0;Qe.setTexture2D(L,0),me.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Ne,be,Y,_e),me.unbindTexture()},this.copyTextureToTexture=function(L,B,j=null,q=null,Y=0,_e=0){let Ne,be,Ae,We,Ze,ft,Oe,at,Gt,Nt=L.isCompressedTexture?L.mipmaps[_e]:L.image;if(j!==null)Ne=j.max.x-j.min.x,be=j.max.y-j.min.y,Ae=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,Ze=j.min.y,ft=j.isBox3?j.min.z:0;else{let gt=Math.pow(2,-Y);Ne=Math.floor(L.width*gt),be=Math.floor(L.height*gt),L.isDataArrayTexture?Ae=Nt.depth:L.isData3DTexture?Ae=Math.floor(Nt.depth*gt):Ae=1,We=0,Ze=0,ft=0}q!==null?(Oe=q.x,at=q.y,Gt=q.z):(Oe=0,at=0,Gt=0);let Rt=he.convert(B.format),Sn=he.convert(B.type),ke;B.isData3DTexture?(Qe.setTexture3D(B,0),ke=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qe.setTexture2DArray(B,0),ke=H.TEXTURE_2D_ARRAY):(Qe.setTexture2D(B,0),ke=H.TEXTURE_2D),me.activeTexture(H.TEXTURE0),me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),me.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Dn=me.getParameter(H.UNPACK_ROW_LENGTH),vt=me.getParameter(H.UNPACK_IMAGE_HEIGHT),vs=me.getParameter(H.UNPACK_SKIP_PIXELS),Tn=me.getParameter(H.UNPACK_SKIP_ROWS),ya=me.getParameter(H.UNPACK_SKIP_IMAGES);me.pixelStorei(H.UNPACK_ROW_LENGTH,Nt.width),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nt.height),me.pixelStorei(H.UNPACK_SKIP_PIXELS,We),me.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),me.pixelStorei(H.UNPACK_SKIP_IMAGES,ft);let Ji=L.isDataArrayTexture||L.isData3DTexture,_s=B.isDataArrayTexture||B.isData3DTexture;if(L.isDepthTexture){let gt=ze.get(L),fn=ze.get(B),ai=ze.get(gt.__renderTarget),Ut=ze.get(fn.__renderTarget);me.bindFramebuffer(H.READ_FRAMEBUFFER,ai.__webglFramebuffer),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let sn=0;sn<Ae;sn++)Ji&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,Y,ft+sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,_e,Gt+sn)),H.blitFramebuffer(We,Ze,We+Ne,Ze+be,Oe,at,Oe+Ne,at+be,H.DEPTH_BUFFER_BIT,H.NEAREST);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||L.isRenderTargetTexture||ze.has(L)){let gt=ze.get(L),fn=ze.get(B);me.bindFramebuffer(H.READ_FRAMEBUFFER,D),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let ai=0;ai<Ae;ai++)Ji?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,Y,ft+ai):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,Y),_s?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fn.__webglTexture,_e,Gt+ai):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fn.__webglTexture,_e),Y!==0?H.blitFramebuffer(We,Ze,We+Ne,Ze+be,Oe,at,Oe+Ne,at+be,H.COLOR_BUFFER_BIT,H.NEAREST):_s?H.copyTexSubImage3D(ke,_e,Oe,at,Gt+ai,We,Ze,Ne,be):H.copyTexSubImage2D(ke,_e,Oe,at,We,Ze,Ne,be);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else _s?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(ke,_e,Oe,at,Gt,Ne,be,Ae,Rt,Sn,Nt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,_e,Oe,at,Gt,Nt.width,Nt.height,Ae,Rt,Nt.data):H.texSubImage3D(ke,_e,Oe,at,Gt,Ne,be,Ae,Rt,Sn,Nt):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,_e,Oe,at,Ne,be,Rt,Sn,Nt.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,_e,Oe,at,Nt.width,Nt.height,Rt,Nt.data):H.texSubImage2D(H.TEXTURE_2D,_e,Oe,at,Ne,be,Rt,Sn,Nt);me.pixelStorei(H.UNPACK_ROW_LENGTH,Dn),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),me.pixelStorei(H.UNPACK_SKIP_PIXELS,vs),me.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),me.pixelStorei(H.UNPACK_SKIP_IMAGES,ya),_e===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(ke),me.unbindTexture()},this.initRenderTarget=function(L){ze.get(L).__webglFramebuffer===void 0&&Qe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Qe.setTextureCube(L,0):L.isData3DTexture?Qe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Qe.setTexture2DArray(L,0):Qe.setTexture2D(L,0),me.unbindTexture()},this.resetState=function(){O=0,z=0,W=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Un=[[1,0],[0,1],[-1,0],[0,-1]];function Bo(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ho=(n,e)=>{let t=Math.imul(n^2654435769,2246822507)^Math.imul(e+1,3266489909);return t=Math.imul(t^t>>>15,668265263),(t^t>>>13)>>>0},Ru=class{constructor(){this.a=[]}push(e,t){let i=this.a,s=i.length;for(i.push([e,t]);s;){let r=s-1>>1;if(i[r][0]<=i[s][0])break;[i[r],i[s]]=[i[s],i[r]],s=r}}pop(){let e=this.a,t=e[0],i=e.pop();if(e.length){e[0]=i;let s=0;for(;;){let r=2*s+1;if(r>=e.length||(r+1<e.length&&e[r+1][0]<e[r][0]&&r++,e[s][0]<=e[r][0]))break;[e[r],e[s]]=[e[s],e[r]],s=r}}return t}get n(){return this.a.length}};function y0(n,e,t,i,s=0){let r=new Float32Array(n*n).fill(1e9),o=new Int32Array(n*n).fill(-1),a=new Ru,l=t%n,c=t/n|0;for(r[e]=0,a.push(0,e);a.n;){let[,h]=a.pop();if(h===t){let y=[h],m=h;for(;m!==e;)y.push(m=o[m]);return y.reverse()}let f=h%n,p=h/n|0,x=o[h]<0?0:h-o[h];for(let[y,m]of Un){let u=f+y,g=p+m;if(u<0||g<0||u>=n||g>=n)continue;let M=g*n+u,C=i(M,M===t);if(C<0)continue;let E=r[h]+C+(x&&M-h!==x?s:0);E<r[M]-1e-6&&(r[M]=E,o[M]=h,a.push(E+.5*(Math.abs(u-l)+Math.abs(g-c)),M))}}return null}var v0={bed:{w:.95,d:2},desk:{w:1.5,d:.75,h:.78},cabinet:{w:.95,d:.45},shelf:{w:1.8,d:.5},optable:{w:.8,d:2,h:.95},gurney:{w:.7,d:1.9,h:.8,side:1},sink:{w:.6,d:.5},tub:{w:1.7,d:.8},drawers:{w:2.15,d:.8},boxes:{w:1.1,d:.9},iv:{w:.4,d:.4,thin:1},wheelchair:{w:.7,d:.9,thin:1},generator:{w:2,d:1.1},barrel:{w:.65,d:.65},locker:{w:.8,d:.6},chair:{w:.5,d:.5,thin:1},panel:{w:1.1,d:.25,thin:1}},m0={ward:["bed","bed","bed","iv","cabinet","locker","wheelchair","chair"],office:["desk","desk","cabinet","cabinet","chair","shelf","locker"],storage:["shelf","shelf","boxes","boxes","barrel","locker"],surgery:["cabinet","sink","iv","gurney","desk","locker"],bath:["sink","sink","tub","tub","locker"],morgue:["drawers","drawers","gurney","sink","cabinet","locker"],tech:["barrel","boxes","generator","locker","shelf"]},g0=["listener","doll","crawler","moth","orderly"];function _0(n,e,t){for(let i=0;i<40;i++){let s=z_(Ho(n,i),e,t);if(s)return s}throw new Error("generator")}function z_(n,e,t){let i=Bo(n),s=(U,K)=>U+Math.floor(i()*(K-U+1)),r=U=>U[Math.floor(i()*U.length)],o=U=>{for(let K=U.length-1;K>0;K--){let ee=Math.floor(i()*(K+1));[U[K],U[ee]]=[U[ee],U[K]]}return U},a=27+Math.min(e,6)*3,l=new Uint8Array(a*a),c=new Uint8Array(a*a),h=new Int16Array(a*a).fill(-1),f=(U,K)=>K*a+U,p=[],x=7+e*2,y=(U,K)=>{for(let ee=0;ee<90;ee++){let ye=s(3,a-4-U),Re=s(3,a-4-K);if(p.every(Ce=>ye+U+3<=Ce.x||Ce.x+Ce.w+3<=ye||Re+K+3<=Ce.y||Ce.y+Ce.h+3<=Re))return p.push({x:ye,y:Re,w:U,h:K,i:p.length,doors:[]}),1}};y(5,5);for(let U=0;U<x*3&&p.length<x;U++)y(s(3,6),s(3,6));if(p.length<6)return null;let m=p[0];for(let U of p)for(let K=U.y-1;K<=U.y+U.h;K++)for(let ee=U.x-1;ee<=U.x+U.w;ee++){let ye=f(ee,K);ee<U.x||K<U.y||ee>=U.x+U.w||K>=U.y+U.h?c[ye]=1:(l[ye]=1,h[ye]=U.i)}for(let U=0;U<5;U++)if(U!==2){let K=f(m.x+U,m.y);l[K]=0,c[K]=1,h[K]=-1}else l[f(m.x+U,m.y)]=4;let u={cx:m.x+2,cy:m.y,x:(m.x+2.5)*2.2,z:(m.y+.5)*2.2},g=U=>[U.x+U.w/2,U.y+U.h/2],M=(U,K)=>{let[ee,ye]=g(U),[Re,Ce]=g(K);return Math.abs(ee-Re)+Math.abs(ye-Ce)},C=[],E=[p[0]],I=p.slice(1);for(;I.length;){let U=null;for(let K of E)for(let ee of I){let ye=M(K,ee);(!U||ye<U[2])&&(U=[K,ee,ye])}C.push(U),E.push(U[1]),I.splice(I.indexOf(U[1]),1)}for(let U of p)for(let K of p)U.i<K.i&&M(U,K)<18&&i()<.5&&!C.some(ee=>ee[0]===U&&ee[1]===K||ee[0]===K&&ee[1]===U)&&C.push([U,K]);let A=[],d=new Int16Array(a*a).fill(-1),b=(U,K)=>{let[ee,ye]=g(U),[Re,Ce]=g(K),Ie=Math.abs(Re-ee)>Math.abs(Ce-ye)?Re>ee?0:2:Ce>ye?1:3;i()<.25&&(Ie=s(0,3)),U.i===0&&Ie===3&&(Ie=r([0,1,2]));let mt=U.doors.find(Yt=>Yt.d===Ie);if(mt&&(i()<.6||U.w<5&&U.h<5))return mt;let St=U.i===0&&Ie!==1?2:1,wt,kt;Ie===0||Ie===2?(wt=Ie===0?U.x+U.w:U.x-1,kt=U.y+s(St,U.h-2)):(kt=Ie===1?U.y+U.h:U.y-1,wt=U.x+s(1,U.w-2));let qt=U.doors.find(Yt=>Math.abs(Yt.x-wt)+Math.abs(Yt.y-kt)<2);if(qt)return qt;let H={i:A.length,x:wt,y:kt,d:Ie,axis:Ie%2,open:i()<.3,ox:wt+Un[Ie][0],oy:kt+Un[Ie][1],wx:(wt+.5)*2.2,wz:(kt+.5)*2.2,metal:i()<.4};return l[f(wt,kt)]=3,d[f(wt,kt)]=H.i,A.push(H),U.doors.push(H),H};for(let[U,K]of C){let ee=b(U,K),ye=b(K,U),Re=y0(a,f(ee.ox,ee.oy),f(ye.ox,ye.oy),Ce=>{let Ie=Ce%a,mt=Ce/a|0;return Ie<1||mt<1||Ie>a-2||mt>a-2||c[Ce]||l[Ce]===1||l[Ce]===4?-1:l[Ce]===2?.55:1},.8);if(!Re)return null;for(let Ce of Re)l[Ce]=2}let _={N:a,g:l,rooms:p,doors:A,doorAt:d,roomAt:h,elev:u,seed:n,floor:e,night:t,props:[],cols:[],colAt:new Map,blocked:new Uint8Array(a*a),items:[],nodes:[],lamps:[],lockers:[],mov:[],decals:[]},v=(U,K)=>U>=0&&K>=0&&U<a&&K<a&&l[f(U,K)]!==0;_.obj=r(["fuse","valve","candle"]),_.mod=e===1?"none":r(["none","blackout","fog","flood","red","none"]);let T=p.slice(1).sort((U,K)=>M(K,m)-M(U,m));m.kind="lobby";let w=o(["ward","office","storage","surgery","bath","morgue"]);p.slice(1).forEach((U,K)=>U.kind=K<6?w[K]:r(w)),T[0].kind="tech";let R=(U,K,ee,ye)=>{let Re={x0:U,z0:K,x1:ee,z1:ye};_.cols.push(Re);for(let Ce=Math.floor(K/2.2);Ce<=Math.floor(ye/2.2);Ce++)for(let Ie=Math.floor(U/2.2);Ie<=Math.floor(ee/2.2);Ie++){let mt=f(Ie,Ce);_.colAt.has(mt)?_.colAt.get(mt).push(Re):_.colAt.set(mt,[Re])}};for(let U of A)U.axis===0?(R(U.wx-.14,U.wz-1.1,U.wx+.14,U.wz-.55),R(U.wx-.14,U.wz+.55,U.wx+.14,U.wz+1.1)):(R(U.wx-1.1,U.wz-.14,U.wx-.55,U.wz+.14),R(U.wx+.55,U.wz-.14,U.wx+1.1,U.wz+.14));let D=new Set(A.map(U=>f(U.x-Un[U.d][0],U.y-Un[U.d][1]))),k=new Set(D);k.add(f(u.cx,u.cy+1));let O=U=>{let K=[];for(let Re=U.y;Re<U.y+U.h;Re++)for(let Ce=U.x;Ce<U.x+U.w;Ce++){let Ie=f(Ce,Re);l[Ie]!==0&&!_.blocked[Ie]&&K.push(Ie)}let ee=new Set([K[0]]),ye=[K[0]];for(;ye.length;){let Re=ye.pop();for(let Ce of[1,-1,a,-a])h[Re+Ce]===U.i&&!_.blocked[Re+Ce]&&l[Re+Ce]!==0&&!ee.has(Re+Ce)&&(ee.add(Re+Ce),ye.push(Re+Ce))}return ee.size===K.length},z=(U,K,ee,ye,Re,Ce)=>{let Ie=v0[U],mt=f(K,ee);if(k.has(mt))return null;if(!Ie.thin&&Re&&(_.blocked[mt]=1,!O(Re)))return _.blocked[mt]=0,null;let St=Ie.w,wt=Ie.d,kt,[qt,H]=Un[ye];kt=Math.atan2(-qt,-H);let Yt=Ce?0:2.2/2-wt/2-.04;Ie.side&&!Ce&&(Yt=2.2/2-St/2-.05,kt+=Math.PI/2,[St,wt]=[wt,St]);let Et=(K+.5)*2.2+qt*Yt,At=(ee+.5)*2.2+H*Yt,me=(qt?wt:St)/2,Vt=(qt?St:wt)/2,ze={type:U,x:Et,z:At,ry:kt,fx:-qt,fz:-H,h:Ie.h,s:s(0,1e6),r:Re};return k.add(mt),_.props.push(ze),ze.i=_.props.length-1,b0[U]?(ze.mv=!0,ze.thin=Ie.thin,U==="gurney"&&(ze.body=Bo(ze.s)()<.45),U==="chair"&&(ze.tilt=Bo(ze.s)()<.3),_.mov.push(ze),Iu(ze)):R(Et-me,At-Vt,Et+me,At+Vt),U==="locker"&&x0(_,ze),ze},W=U=>{let K=[];for(let ee=U.y;ee<U.y+U.h;ee++)for(let ye=U.x;ye<U.x+U.w;ye++)l[f(ye,ee)]===1&&Un.forEach(([Re,Ce],Ie)=>{l[f(ye+Re,ee+Ce)]===0&&K.push([ye,ee,Ie])});return o(K)},G=Math.min(2+Math.ceil(e/2)+(t>2?1:0),p.length-2),Z=o(p.slice(2).filter(U=>U!==T[0])).slice(0,G-(_.obj==="fuse"?0:1));_.obj!=="fuse"&&Z.push(T[0]);let $=_.obj==="fuse"?[T[0]]:Z;for(let U of $){let K=0;for(let[ee,ye,Re]of W(U)){if(k.has(f(ee,ye)))continue;let[Ce,Ie]=Un[Re],mt=_.obj==="candle"?.35:.97;k.add(f(ee,ye)),_.nodes.push({i:_.nodes.length,type:_.obj==="fuse"?"panel":_.obj,x:(ee+.5)*2.2+Ce*mt,z:(ye+.5)*2.2+Ie*mt,y:_.obj==="candle"?.3:1.25,ry:Math.atan2(-Ce,-Ie),done:!1}),K=1;break}if(!K)return null}_.need=_.obj==="fuse"?Z.length:_.nodes.length;for(let U of p){if(U.kind==="lobby"){for(let[Ce,Ie,mt]of W(U).slice(0,5))z(r(["chair","chair","wheelchair","cabinet","locker"]),Ce,Ie,mt,U);continue}(U.kind==="surgery"||U.kind==="morgue")&&U.w>3&&U.h>3&&z("optable",U.x+(U.w>>1),U.y+(U.h>>1),1,U,!0);let K=W(U),ee=Math.min(3+(U.w*U.h>>2),11),ye=0,Re=0;for(let[Ce,Ie,mt]of K){if(ye>=ee)break;let St=r(m0[U.kind]);St==="locker"&&Re++&&(St=m0[U.kind][0]),z(St,Ce,Ie,mt,U)&&ye++}}let re=[];for(let U=1;U<a-1;U++)for(let K=1;K<a-1;K++)l[f(K,U)]===2&&re.push([K,U]);let Se=(U,K)=>Un.some(([ee,ye])=>l[f(U+ee,K+ye)]===3);for(let[U,K]of re)if(i()<.13&&!Se(U,K)){let ee=[0,1,2,3].filter(ye=>!v(U+Un[ye][0],K+Un[ye][1]));ee.length&&z(r(["locker","locker","gurney","chair","wheelchair","barrel","iv"]),U,K,r(ee),null)}let J=_.mod==="blackout"?0:Math.max(.2,.55-e*.05),pe=(U,K,ee)=>{let ye=_.mod==="red"||i()<.1;_.lamps.push({x:U,z:K,y:2.9-.1,on:i()<J,flick:i()<.5?i()*.9+.1:0,ph:i()*100,col:ye?[1,.12,.06]:ee&&i()<.5?[1,.72,.42]:[.72,.9,1],ax:i()<.5})};for(let U of p)U.i&&pe((U.x+U.w/2)*2.2,(U.y+U.h/2)*2.2,1);_.lamps.push({x:u.x,z:u.z,y:2.9-.1,on:!0,flick:.3,ph:3,col:[.75,1,.85],elev:!0}),pe((m.x+2.5)*2.2,(m.y+3)*2.2,1),_.lamps.at(-1).on=!0;let de=[];for(let[U,K]of o(re.slice()))de.every(ee=>Math.abs(ee[0]-U)+Math.abs(ee[1]-K)>4)&&(de.push([U,K]),pe((U+.5)*2.2,(K+.5)*2.2,0));let Le=U=>{let K=_.props.filter(ee=>ee.r===U&&ee.h&&!ee.mv&&!ee.item&&!_.blocked[vn(_,ee.x+ee.fx*1.6,ee.z+ee.fz*1.6)]&&!Pu(_,ee.x+ee.fx*1.6,ee.z+ee.fz*1.6)).map(ee=>({x:ee.x,z:ee.z,y:ee.h,p:ee}));for(let ee=U.y;ee<U.y+U.h;ee++)for(let ye=U.x;ye<U.x+U.w;ye++){let Re=f(ye,ee);l[Re]===1&&!_.blocked[Re]&&!k.has(Re)&&K.push({x:(ye+.25+i()*.5)*2.2,z:(ee+.25+i()*.5)*2.2,y:0,c:Re})}return o(K)},ue=(U,K)=>{let ee=Le(K);if(!ee.length)return!1;let ye=i()<.6&&ee.find(Re=>Re.p)||ee[0];return ye.p?ye.p.item=1:k.add(ye.c),_.items.push({i:_.items.length,type:U,x:ye.x,y:ye.y,z:ye.z,ry:i()*6,taken:!1}),!0};if(_.obj==="fuse"){for(let U of Z)if(!ue("fuse",U))return null}let Ye=()=>r(p.slice(1));for(let[U,K]of[["battery",4+e],["medkit",1+(i()<.5)],["flare",2+(e>2)],["bottle",3],["file",2]])for(let ee=0;ee<K;ee++)ue(U,Ye());for(let U=0;U<14+e*7;U++){let[K,ee]=i()<.5?r(re):(Ce=>[s(Ce.x,Ce.x+Ce.w-1),s(Ce.y+(Ce.i?0:1),Ce.y+Ce.h-1)])(r(p)),ye=[0,1,2,3].filter(Ce=>!v(K+Un[Ce][0],ee+Un[Ce][1])),Re=ye.length&&i()<.45?r(ye):-1;_.decals.push({x:(K+.5)*2.2,z:(ee+.5)*2.2,w:Re,a:i()*6.28,s:.6+i()*1.3,k:s(0,3),oy:.8+i()*.9})}for(let U of _.props)["bed","desk","optable","tub","drawers"].includes(U.type)&&x0(_,U);let Dt=Math.min(1+e+(t>1?1:0),7),Xe=o(g0.slice());_.spawns=[];for(let U=0;U<Dt;U++){let K=T[U%Math.max(3,T.length>>1)]||T[0];_.spawns.push({type:U<5?Xe[U]:r(g0),x:(K.x+(K.w>>1)+.5)*2.2,z:(K.y+(K.h>>1)+.5)*2.2})}for(let U=0;U<1+(e>2);U++){let K=r(p.slice(1));_.spawns.push({type:"shy",x:(K.x+(K.w>>1)+.5)*2.2,z:(K.y+(K.h>>1)+.5)*2.2})}return _.spawns.push({type:"guest",x:(T[0].x+(T[0].w>>1)+.5)*2.2,z:(T[0].y+(T[0].h>>1)+.5)*2.2}),_}var vn=(n,e,t)=>Math.floor(t/2.2)*n.N+Math.floor(e/2.2),Pu=(n,e,t)=>{let i=Math.floor(e/2.2),s=Math.floor(t/2.2);return i<0||s<0||i>=n.N||s>=n.N||n.g[s*n.N+i]===0};function Ds(n,e,t,i,s,r,o){let a=Math.floor(e/2.2),l=Math.floor(t/2.2),c=i>0?1:-1,h=s>0?1:-1,f=Math.abs(2.2/(i||1e-9)),p=Math.abs(2.2/(s||1e-9)),x=(i>0?(a+1)*2.2-e:e-a*2.2)/Math.abs(i||1e-9),y=(s>0?(l+1)*2.2-t:t-l*2.2)/Math.abs(s||1e-9),m=0;for(let u=0;u<90;u++){if(a<0||l<0||a>=n.N||l>=n.N||n.g[l*n.N+a]===0)return Math.min(m,r);let g=n.doorAt[l*n.N+a];if(g>=0){let M=n.doors[g],C=M.axis===0?(M.wx-e)/(i||1e-9):(M.wz-t)/(s||1e-9),E=Math.min(x,y);if(C>=m&&C<=E){let I=M.axis===0?t+s*C-M.wz:e+i*C-M.wx;if(!(M.open||o&&M.ajar)||Math.abs(I)>(o?.62:.55))return Math.min(C,r)}}if(x<y?(m=x,x+=f,a+=c):(m=y,y+=p,l+=h),m>r)return r}return r}function Tt(n,e,t,i,s,r){let o=i-e,a=s-t,l=Math.hypot(o,a);return l<.01||Ds(n,e,t,o/l,a/l,l,r)>=l-.02}var b0={chair:[.25,.25],wheelchair:[.34,.42],gurney:[.33,.94]};function Iu(n){let[e,t]=b0[n.type],i=Math.abs(Math.cos(n.ry)),s=Math.abs(Math.sin(n.ry));n.hx=e*i+t*s,n.hz=e*s+t*i}function x0(n,e){let t=(x,y)=>[e.x+x*Math.cos(e.ry)+y*Math.sin(e.ry),e.z-x*Math.sin(e.ry)+y*Math.cos(e.ry)],i=v0[e.type],s=(e.type==="optable"?.42:e.type==="bed"?.5:i.d/2)+.4,r={locker:[0,.31,1.55,.6,.4],bed:[0,0,.24,1.2,.25],desk:[.18,-.12,.5,.9,.4],optable:[0,0,.5,1.4,.3],tub:[.5,0,.68,1.3,1.2],drawers:[0,.42,1.02,.5,.3]}[e.type],o=[[e.x+e.fx*s,e.z+e.fz*s]];(e.type==="optable"||e.type==="bed")&&(o=[t(s,0),t(-s,0),t(0,1.4),t(0,-1.4)].sort((x,y)=>(y[0]-e.x)*e.fx+(y[1]-e.z)*e.fz-((x[0]-e.x)*e.fx+(x[1]-e.z)*e.fz)));let a=o.find(([x,y])=>{let m={x,z:y};return hs(n,m,.29),Math.hypot(m.x-x,m.z-y)<.3&&Tt(n,e.x,e.z,m.x,m.z)});if(!a)return;let[l,c]=t(r[0],r[1]),h=e.type==="tub"?e.ry+Math.PI/2:e.type==="bed"||e.type==="optable"?Math.atan2(e.x-a[0],e.z-a[1]):Math.atan2(-e.fx,-e.fz),f=e.type==="bed"?.3:-.12,p=e.type==="bed"||e.type==="optable"?[(a[0]-e.x)*f,(a[1]-e.z)*f]:[0,0];e.hi=n.lockers.length,n.lockers.push({k:e.type,pi:e.i,x:e.x,z:e.z,fx:e.fx,fz:e.fz,ex:l+p[0],ey:r[2],ez:c+p[1],yaw:h,lim:r[3],pl:r[4],xx:a[0],xz:a[1]})}function hs(n,e,t,i){for(let s=0;s<2;s++){let r=Math.floor(e.x/2.2),o=Math.floor(e.z/2.2),a=(l,c,h,f)=>{let p=Math.max(l,Math.min(h,e.x)),x=Math.max(c,Math.min(f,e.z)),y=e.x-p,m=e.z-x,u=Math.hypot(y,m);if(!(u>=t))if(u>1e-5)e.x=p+y/u*t,e.z=x+m/u*t;else{let g=[e.x-l,h-e.x,e.z-c,f-e.z],M=g.indexOf(Math.min(...g));M===0?e.x=l-t:M===1?e.x=h+t:M===2?e.z=c-t:e.z=f+t}};for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=r+c,f=o+l,p=f*n.N+h;if(h<0||f<0||h>=n.N||f>=n.N||n.g[p]===0){a(h*2.2,f*2.2,h*2.2+2.2,f*2.2+2.2);continue}if(!c&&!l)for(let y of n.mov)y!==i&&!y.off&&Math.abs(y.x-e.x)<1.6&&Math.abs(y.z-e.z)<1.6&&a(y.x-y.hx,y.z-y.hz,y.x+y.hx,y.z+y.hz);for(let y of n.colAt.get(p)||[])a(y.x0,y.z0,y.x1,y.z1);let x=n.doorAt[p];if(x>=0&&!n.doors[x].open){let y=n.doors[x];y.axis===0?a(y.wx-.06,y.wz-.55,y.wx+.06,y.wz+.55):a(y.wx-.55,y.wz-.06,y.wx+.55,y.wz+.06)}}}}function Lu(n,e,t,i,s){let r=vn(n,e,t),o=vn(n,i,s);return n.g[o]===0||n.g[r]===0?null:y0(n.N,r,o,(a,l)=>n.g[a]===0||n.blocked[a]&&!l?-1:n.g[a]===3?1.6:1)}var M0=(n,e,t)=>{let i=Math.tan(e*Math.PI/360);return Math.atan2(i*n,Math.cos(t)-i*Math.abs(Math.sin(t)))};function qi(n,e,t,i,s){let r=t-e.x,o=i-e.z,a=Math.hypot(r,o);if(a>30)return!1;if(a<.25)return!0;let l=-o/a,c=r/a,h=(e.va||1.1)+.06+.05/Math.max(a,.1);for(let f=-14;f<=14;f++){let p=f/14*s,x=r+l*p,y=o+c*p,m=Math.atan2(-x,-y)-e.yaw;if(m=Math.abs(Math.atan2(Math.sin(m),Math.cos(m))),m<h&&Tt(n,e.x,e.z,e.x+x,e.z+y,!0))return!0}return!1}function Cr(n,e,t,i,s,r,o,a){if(e.st==="dead")return!1;let l=e.hid>=0&&n.lockers[e.hid],c=[l?{x:l.ex,z:l.ez,yaw:e.yaw,va:e.va}:e.ox||e.oz?{x:e.x+e.ox,z:e.z+e.oz,yaw:e.yaw,va:e.va}:e];!e.me&&!l&&e.tx!==void 0&&c.push({x:e.tx,z:e.tz,yaw:e.tyaw??e.yaw,va:e.va});let h=s+Math.sin(a)*.7,f=r+Math.cos(a)*.7;for(let p of c){if(!qi(n,p,s,r,o)&&!qi(n,p,h,f,.2))continue;if(Math.hypot(p.x-s,p.z-r)<5||e.fl||i?.(s,r)||i?.(p.x,p.z)||t.some(y=>y.fl&&y.st==="ok"&&Math.hypot(y.x-s,y.z-r)<22))return!0}return!1}var Yn=1024,S0=Yn-1,Du=(n,e,t)=>{let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function yc(n,e,t,i){let s=new Float32Array(Yn*Yn),r=1,o=0;for(let a=0;a<e;a++,r*=.5){let l=n<<a;o+=r;let c=new Float32Array(l*l);for(let x=0;x<l*l;x++)c[x]=Du(x%l,x/l|0,t+a);let h=new Int32Array(Yn),f=new Int32Array(Yn),p=new Float32Array(Yn);for(let x=0;x<Yn;x++){let y=x/Yn*l,m=y|0,u=y-m;h[x]=m,f[x]=(m+1)%l,p[x]=u*u*(3-2*u)}for(let x=0;x<Yn;x++){let y=h[x]*l,m=f[x]*l,u=p[x];for(let g=0;g<Yn;g++){let M=c[y+h[g]],C=c[y+f[g]],E=c[m+h[g]],I=c[m+f[g]],A=p[g],d=M+(C-M)*A,b=E+(I-E)*A,_=d+(b-d)*u;i&&(_=1-Math.abs(_*2-1)),s[x*Yn+g]+=_*r}}}for(let a=0;a<s.length;a++)s[a]/=o;return s}var yt=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Zt=(n,e,t)=>n+(e-n)*t;async function T0(n,e){let t=async p=>{n(p),await new Promise(x=>setTimeout(x))};await t(.02);let i=yc(4,7,1),s=yc(8,6,40),r=yc(64,3,80);await t(.15);let o=yc(3,6,120,!0),a=(p,x,y)=>p[(y&S0)*Yn+(x&S0)],l={},c=(p,x,y,m,u,g)=>{let M=x*x,C=new Uint8Array(M*4),E=new Uint8Array(M*4),I=new Uint8Array(M*4),A=new Float32Array(M),d={r:0,g:0,b:0,h:0,rough:.8,metal:0},b=Yn/x;for(let w=0;w<x;w++)for(let R=0;R<x;R++){let D=w*x+R;d.metal=0,g(R/x,w/x,R*b,w*b,d),A[D]=d.h,C[D*4]=Math.max(0,Math.min(255,d.r)),C[D*4+1]=Math.max(0,Math.min(255,d.g)),C[D*4+2]=Math.max(0,Math.min(255,d.b)),C[D*4+3]=255,I[D*4+1]=Math.max(0,Math.min(1,d.rough))*255,I[D*4+2]=d.metal*255,I[D*4+3]=255}let _=x-1;for(let w=0;w<x;w++)for(let R=0;R<x;R++){let D=w*x+R,k=(A[w*x+(R+1&_)]-A[w*x+(R-1&_)])*u*x/512,O=(A[(w+1&_)*x+R]-A[(w-1&_)*x+R])*u*x/512,z=1/Math.hypot(k,O,1);E[D*4]=(-k*z*.5+.5)*255,E[D*4+1]=(-O*z*.5+.5)*255,E[D*4+2]=(z*.5+.5)*255,E[D*4+3]=255}let v=(w,R)=>{let D=new Ri(w,x,x);return D.wrapS=D.wrapT=or,D.magFilter=rn,D.minFilter=Ii,D.generateMipmaps=!0,D.anisotropy=e,R&&(D.colorSpace=dn),D.repeat.set(1/y,1/m),D.needsUpdate=!0,D},T=v(I);l[p]={map:v(C,!0),normalMap:v(E),roughnessMap:T,metalnessMap:T}},h=(p,x,y,m,u)=>{p.r=x*u,p.g=y*u,p.b=m*u},f=(p,x,y=38,m=30,u=20)=>{p.r=Zt(p.r,y,x),p.g=Zt(p.g,m,x),p.b=Zt(p.b,u,x)};await t(.25),c("paint",1024,4.4,2.9,3,(p,x,y,m,u)=>{let g=a(i,y,m),M=a(s,y,m),C=a(r,y,m),E=x<.43,I=Math.abs(x-.435)<.007,A=g*.62+M*.38+(x<.12?.06:0)+(x>.9?.05:0),d=yt(.565,.58,A),b=yt(.54,.565,A)*(1-d),_=yt(.68,.7,A);if(I?h(u,40,44,38,.9+C*.3):E?h(u,74,96,82,.8+M*.4):h(u,164,158,136,.75+M*.4),d){let w=118+50*C;u.r=Zt(u.r,w,d),u.g=Zt(u.g,w*.94,d),u.b=Zt(u.b,w*.84,d)}if(_){let w=.7+C*.6;u.r=Zt(u.r,98*w,_),u.g=Zt(u.g,58*w,_),u.b=Zt(u.b,44*w,_)}u.h=C*.12+M*.1+(1-d)*.35+b*.3-_*.2,u.rough=Zt(E?.42:.66,.95,d)+(C-.5)*.2;let v=yt(.52,.75,a(s,y*3,m>>4))*yt(.2,1,x+(g-.5)),T=a(o,y,m)>.925?1:0;f(u,v*.55,58,40,22),f(u,yt(.14,0,x+(M-.5)*.12)*.8+yt(.9,1.02,x)*.5),T&&(f(u,.75,20,17,14),u.h-=.5),u.rough-=v*.15}),await t(.38),c("tile",1024,2.2,2.9,7,(p,x,y,m,u)=>{let C=p*14,E=x*19,I=C|0,A=E|0,d=C-I,b=E-A,_=Math.min(d,1-d,b,1-b),v=Du(I,A,7),T=v>.955,w=a(s,y,m),R=a(r,y,m),D=a(i,y,m),k=yt(.03,.055,_);T||k<.5?(h(u,92,88,78,.55+R*.6),u.h=R*.15-(T?.3:0),u.rough=.95):(h(u,176,182,170,.82+v*.16+(w-.5)*.25),u.h=.6*yt(.03,.1,_)+(v-.5)*.12*d,u.rough=.14+w*.25,v>.8&&Math.abs(d-b+(R-.5)*.5)<.018&&(f(u,.8),u.h-=.3));let O=yt(.5,.75,a(s,y*2,m>>3))*yt(.45,.65,D);f(u,O*.75,66,44,20),f(u,yt(.2,0,x+(w-.5)*.2)*.65),u.rough+=O*.4}),await t(.5),c("concrete",1024,3,3,5,(p,x,y,m,u)=>{let g=a(i,y,m),M=a(s,y,m),C=a(r,y,m),E=yt(.52,.66,g),I=a(o,y,m)>.93;h(u,112,108,100,.55+M*.5+C*.25),u.h=C*.3+M*.5,u.rough=.92-E*.55,f(u,E*.55,24,24,22),I&&(f(u,.8,14,13,12),u.h-=.6),C>.74&&(u.h-=.3)}),await t(.6),c("floor",1024,2.2,2.2,5,(p,x,y,m,u)=>{let M=p*6,C=x*6,E=M|0,I=C|0,A=M-E,d=C-I,b=Math.min(A,1-A,d,1-d),_=Du(E,I,3),v=a(i,y,m),T=a(s,y,m),w=a(r,y,m),R=E+I&1,D=yt(.5,.6,v);_>.94?(h(u,70,62,52,.6+w*.7),u.rough=.95,u.h=w*.3-.4):(R?h(u,70,78,74,.7+T*.5):h(u,142,136,118,.7+T*.45),u.rough=.38+T*.35,u.h=.3*yt(0,.025,b)+w*.06,b<.012&&f(u,.8,16,14,12)),f(u,yt(.48,.75,T)*.7,30,25,18),f(u,D*.35,12,12,11),u.rough=Zt(u.rough,.13+w*.08,D),u.h*=1-D*.85}),await t(.7),c("ceil",512,2.2,2.2,5,(p,x,y,m,u)=>{let g=p*4%1,M=x*4%1,C=Math.min(g,1-g,M,1-M),E=a(i,y,m),I=a(s,y,m),A=a(r,y,m),d=yt(.5,.6,E)*(1-yt(.62,.75,E)*.5);h(u,128,124,110,.7+A*.4),u.h=(A>.62?-.4:0)+yt(.02,.05,C)*.5,u.rough=.95,f(u,d*.7,62,42,20),C<.03&&(h(u,70,70,66,.8),u.rough=.5),I>.68&&(f(u,.85,10,9,8),u.h-=.4)}),c("metal",512,1.2,1.2,5,(p,x,y,m,u)=>{let g=a(i,y,m),M=a(s,y,m),C=a(r,y,m),E=yt(.53,.57,g*.55+M*.45);if(h(u,122,134,128,.75+M*.3),u.rough=.36+C*.2,u.metal=.25,u.h=.4+C*.05,E){let I=.55+C*.9;u.r=Zt(u.r,104*I,E),u.g=Zt(u.g,54*I,E),u.b=Zt(u.b,26*I,E),u.h=Zt(u.h,C*.5,E),u.rough=Zt(u.rough,.95,E),u.metal*=1-E}}),await t(.8),c("steel",512,.9,.9,1,(p,x,y,m,u)=>{let g=a(r,y>>4,m*3),M=a(s,y,m);h(u,150,154,156,.7+g*.3),u.metal=.85,u.rough=.24+g*.2+yt(.5,.7,M)*.35,u.h=g*.25,f(u,yt(.55,.75,M)*.6,60,40,26)}),c("wood",512,1.1,2.1,5,(p,x,y,m,u)=>{let g=a(r,y*2,m>>3),M=a(i,y,m),C=a(s,y,m),E=Math.sin((p*9+M*5)*6.28)*.5+.5;h(u,96,70,46,.5+g*.5+E*.18),u.rough=.55+g*.3,u.h=g*.5;let I=yt(.55,.58,C);if(I<1){let A=.8+M*.3;u.r=Zt(118*A,u.r,I),u.g=Zt(126*A,u.g,I),u.b=Zt(112*A,u.b,I),u.h=Zt(.7,u.h,I),u.rough=Zt(.5,.85,I)}f(u,yt(.25,0,x)*.5)}),c("cloth",512,.9,.9,4,(p,x,y,m,u)=>{let g=a(i,y,m),M=a(s,y,m),C=a(r,y,m),E=(Math.sin(p*900)+Math.sin(x*900))*.06;h(u,156,148,126,.7+M*.35+E),u.h=M*1.2+E,u.rough=.97,f(u,yt(.5,.66,g)*.75,74,48,26),f(u,yt(.62,.7,M)*.7,52,14,9)}),await t(.9),l.blood=[0,1,2,3].map(p=>{let y=new Uint8Array(262144);for(let u=0;u<256;u++)for(let g=0;g<256;g++){let M=g/256*2-1,C=u/256*2-1,E=(u*256+g)*4,I=a(i,g*2+p*260,u*2+p*97),A=a(s,g*3+p*200,u*3),d=Math.hypot(M,C),b=yt(.48,.56,I*.7+A*.45-d*.55+(p===3?0:.1));p>1&&(b=Math.max(b,yt(.56,.62,a(s,g*3+p*70,u>>2))*yt(.95,.3,Math.abs(M)+(C>0?C:-C*.6))*(C<.1?1:0))),b*=yt(1,.8,d);let _=.6+A*.6;y[E]=72*_,y[E+1]=7*_,y[E+2]=5*_,y[E+3]=b*235}let m=new Ri(y,256,256);return m.colorSpace=dn,m.magFilter=rn,m.minFilter=Ii,m.generateMipmaps=!0,m.needsUpdate=!0,m});{let x=new Uint8Array(262144);for(let m=0;m<256;m++)for(let u=0;u<256;u++){let g=Math.hypot(u/256*2-1,m/256*2-1),M=a(s,u*2,m*2),C=(Math.exp(-g*g*9)*.75+.3*yt(1,.55,g)+.13*Math.exp(-((g-.62)**2)*220)+.07*Math.exp(-((g-.4)**2)*300))*(.82+M*.3)*yt(1,.86,g),E=(m*256+u)*4;x[E]=Math.min(255,C*255),x[E+1]=Math.min(255,C*247),x[E+2]=Math.min(255,C*228),x[E+3]=255}let y=new Ri(x,256,256);y.magFilter=y.minFilter=rn,y.needsUpdate=!0,l.cookie=y}return await t(1),l}var Vo=new V;function ti(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Vo.copy(e),Vo[i]=0,Vo.normalize();let c=.5*o/(o+a),h=1-Vo.angleTo(n)/l;return Math.sign(Vo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Go=class n extends jt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,h=new V(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,x=this.attributes.uv.array,y=f.length/6,m=new V,u=.5/o;for(let g=0,M=0;g<f.length;g+=3,M+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,p[g+0]=c.x,p[g+1]=c.y,p[g+2]=c.z,Math.floor(g/y)){case 0:m.set(1,0,0),x[M+0]=ti(m,c,"z","y",r,i),x[M+1]=1-ti(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),x[M+0]=1-ti(m,c,"z","y",r,i),x[M+1]=1-ti(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),x[M+0]=1-ti(m,c,"x","z",r,e),x[M+1]=ti(m,c,"z","x",r,i);break;case 3:m.set(0,-1,0),x[M+0]=1-ti(m,c,"x","z",r,e),x[M+1]=1-ti(m,c,"z","x",r,i);break;case 4:m.set(0,0,1),x[M+0]=1-ti(m,c,"x","y",r,e),x[M+1]=1-ti(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),x[M+0]=ti(m,c,"x","y",r,e),x[M+1]=1-ti(m,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var us=new V,gn=(n=0,e=0,t=0,i=0,s=0,r=0)=>new st().compose(new V(n,e,t),new Kn().setFromEuler(new Xn(i,s,r,"YXZ")),new V(1,1,1));function E0(n){let e={};for(let t of["paint","tile","concrete","floor","ceil","metal","steel","wood","cloth"])e[t]=new Pt({...n[t],roughness:1,metalness:1,vertexColors:!0});return e.cloth.side=Fn,e.dark=new Pt({color:1381391,roughness:.7,vertexColors:!0}),e.plain=new Pt({roughness:.55,vertexColors:!0}),e.blood=n.blood.map(t=>new Pt({map:t,transparent:!0,roughness:.13,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),e}var Xo=class{constructor(){this.b=new Map}buf(e,t,i){let s=e+"|"+Math.floor(t/15.4)+"|"+Math.floor(i/15.4),r=this.b.get(s);return r||this.b.set(s,r={mat:e,p:[],n:[],u:[],c:[]}),r}geo(e,t,i,s=[1,1,1],r){let o=t.index?t.toNonIndexed():t,a=o.attributes.position,l=o.attributes.normal,c=o.attributes.uv,h=new Je().getNormalMatrix(i),f=i.elements,p=this.buf(e,r?r.x:f[12],r?r.z:f[14]);for(let x=0;x<a.count;x++)us.fromBufferAttribute(a,x).applyMatrix4(i),p.p.push(us.x,us.y,us.z),us.fromBufferAttribute(l,x).applyMatrix3(h).normalize(),p.n.push(us.x,us.y,us.z),p.u.push(c.getX(x),c.getY(x)),p.c.push(...s)}quad(e,t,i,s,r,o,a,l=[1,1,1]){let c=this.buf(e,t[0],t[2]);for(let[h,f]of[[t,0],[i,1],[s,2],[t,0],[s,2],[r,3]])c.p.push(...h),c.n.push(...o),c.u.push(...a[f]),c.c.push(...l)}build(e,t){for(let i of this.b.values()){let s=new Ct,r=(a,l)=>new et(a,l);s.setAttribute("position",r(i.p,3)),s.setAttribute("normal",r(i.n,3)),s.setAttribute("uv",r(i.u,2)),s.setAttribute("color",r(i.c,3));let o=new pt(s,t[i.mat]);o.castShadow=i.mat!=="floor",o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o)}}};function Rn(n,e,t){let i=new jt(n,e,t),s=i.attributes.uv,r=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let o=0;o<24;o++){let[a,l]=r[o>>2];s.setXY(o,s.getX(o)*a+.13,s.getY(o)*l+.21)}return i}function F_(n,e,t,i){let s=new Go(n,e,t,3,i),r=s.attributes.uv,o=s.attributes.position;for(let a=0;a<r.count;a++)r.setXY(a,o.getX(a)+o.getY(a)*.5,o.getZ(a)+o.getY(a)*.5);return s}function Rr(n,e,t,i=12,s=!1){let r=new Ft(n,e,t,i,1,s),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*n*6.28,o.getY(a)*t);return r}var w0={bed(n,e){let{b:t,c:i}=n;for(let s of[-.42,.42]){for(let r of[-.93,.93])i("metal",.022,.022,r<0?1.05:.8,s,r<0?.52:.4,r);t("metal",.04,.05,1.86,s,.42,0)}for(let[s,r]of[[-.93,1.02],[.93,.78]]){i("metal",.02,.02,.84,0,r,s,0,Math.PI/2),i("metal",.014,.014,.84,0,r-.3,s,0,Math.PI/2);for(let o=-2;o<3;o++)i("metal",.01,.01,r-.42,o*.14,.42+(r-.42)/2,s)}n.r("cloth",.84,.17,1.8,.05,0,.54,0,0,0,(e()-.5)*.03),e()<.75&&n.r("cloth",.5,.12,.33,.055,(e()-.5)*.15,.68,-.7,0,(e()-.5)*.8),e()<.6&&(n.r("cloth",.9,.06,.8,.03,.03,.64,.35,0,.1,.04,[.55,.6,.58]),t("cloth",.02,.35,.7,.45,.47,.38,0,0,.1,[.55,.6,.58]))},desk(n,e){let{b:t}=n;t("wood",1.5,.05,.75,0,.755,0),t("wood",.42,.7,.68,-.5,.37,0),t("wood",.05,.73,.7,.7,.365,0),t("wood",1.2,.4,.03,.1,.5,-.32);for(let i=0;i<3;i++)t("wood",.38,.2,.02,-.5,.16+i*.225,.35,0,0,0,[.8,.8,.8]),t("steel",.12,.015,.03,-.5,.18+i*.225,.37);for(let i=0;i<6;i++)t("plain",.2,.003,.28,-.5+e()*1.1,.783+i*.002,(e()-.5)*.4,0,e()*3,0,[.5,.47,.38]);e()<.6&&(t("dark",.4,.32,.36,.35,.95,-.1,0,-.3),t("steel",.33,.25,.01,.29,.96,.078,0,-.3,0,[.1,.12,.12]))},chair(n){let{b:e,c:t}=n;for(let i of[-.19,.19])for(let s of[-.19,.19])t("steel",.014,.014,s<0?.88:.45,i,s<0?.44:.22,s);n.r("wood",.44,.035,.42,.015,0,.46,0),e("wood",.42,.2,.02,0,.76,-.2,-.08)},cabinet(n,e){let{b:t}=n;t("metal",.95,1.9,.43,0,.97,0);for(let i of[-.235,.235]){let s=e()<.25?.5:0;t("metal",.455,1.8,.02,i,.97,.225,0,0,0,s?[.7,.7,.7]:[.92,.95,.92]),t("steel",.02,.14,.03,i*.2,1,.245)}for(let i=0;i<4;i++)t("dark",.3,.008,.01,-.235,1.55+i*.04,.236);e()<.6&&t("wood",.4,.28,.32,(e()-.5)*.3,2.06,0,0,e()*.5)},shelf(n,e){let{b:t}=n;for(let i of[-.88,.88])for(let s of[-.22,.22])t("metal",.04,2,.04,i,1,s);for(let i=0;i<4;i++){let s=.2+i*.55;t("metal",1.76,.025,.46,0,s,0);let r=-.8;for(;r<.6;){let o=.12+e()*.35,a=.1+e()*.33;e()<.72&&(e()<.4?n.c("plain",o*.3,o*.3,a,r+o/2,s+a/2+.013,(e()-.5)*.15,0,0,e()<.5?[.16,.09,.03]:[.2,.28,.24]):t("wood",o,a,.3,r+o/2,s+a/2+.013,0,0,(e()-.5)*.3,0,[.9,.8,.6])),r+=o+.06}}},optable(n){let{b:e,c:t}=n;t("steel",.3,.34,.06,0,.03,0),t("steel",.09,.12,.8,0,.45,0),n.r("steel",.62,.06,1.95,.02,0,.87,0),n.r("cloth",.58,.08,1.9,.035,0,.92,0,0,0,0,[.35,.42,.38]);for(let i of[-.36,.36])e("cloth",.06,.015,.5,i,.86,-.2,.3);t("steel",.025,.025,.7,0,2.9-.35,0),t("steel",.42,.3,.12,0,2.15,0,.25);for(let i=0;i<6;i++)t("plain",.08,.08,.02,Math.cos(i*1.047)*.24,2.09-Math.sin(i*1.047)*.06,Math.sin(i*1.047)*.24,.25,0,[.6,.62,.55])},gurney(n,e){let{b:t,c:i}=n;for(let s of[-.3,.3])for(let r of[-.8,.8])i("steel",.016,.016,.68,s,.4,r),i("dark",.06,.06,.03,s,.06,r,0,Math.PI/2);t("steel",.64,.03,1.86,0,.72,0),n.r("cloth",.6,.08,1.8,.035,0,.77,0,0,0,0,[.5,.52,.5])},body(n){n.r("cloth",.44,.24,1,.11,0,.9,-.1),n.r("cloth",.2,.22,.26,.1,0,.9,-.72),n.r("cloth",.36,.17,.7,.08,0,.87,.6)},sink(n){let{b:e,c:t}=n;n.r("plain",.56,.2,.44,.06,0,.84,0,0,0,0,[.42,.42,.38]),e("dark",.42,.02,.3,0,.942,.02),t("steel",.012,.012,.24,0,1.05,-.16),t("steel",.012,.012,.16,0,1.16,-.09,Math.PI/2),t("steel",.025,.025,.74,0,.37,-.05),e("steel",.5,.6,.015,0,1.6,-.235,0,0,0,[.6,.65,.62])},tub(n,e){let{b:t}=n,i=[.4,.4,.36];n.r("plain",1.65,.1,.78,.04,0,.12,0,0,0,0,i);for(let s of[-.35,.35])n.r("plain",1.65,.52,.08,.035,0,.35,s,0,0,0,i);for(let s of[-.79,.79])n.r("plain",.08,.52,.76,.035,s,.35,0,0,0,0,i);t("dark",1.5,.01,.64,0,.42+e()*.1,0,0,0,0,e()<.5?[2.5,.25,.15]:[.8,.9,.7]),n.c("steel",.015,.015,.3,-.7,.75,0)},drawers(n,e){let{b:t}=n;t("steel",2.15,2.1,.74,0,1.05,-.02,0,0,0,[.5,.52,.52]);for(let i=0;i<3;i++)for(let s=0;s<3;s++){let r=-.7+i*.7,o=.4+s*.66;e()<.14?(t("dark",.6,.56,.02,r,o,.352),t("steel",.52,.03,.5,r,o-.15,.55)):(t("steel",.63,.59,.04,r,o,.365),t("steel",.2,.03,.05,r,o+.1,.41),t("plain",.12,.07,.01,r,o-.12,.39,0,0,0,[.5,.47,.35]))}},boxes(n,e){for(let t=0;t<5;t++){let i=.35+e()*.25,s=.28+e()*.2;n.b("wood",i,s,i*.9,t<3?-.32+t*.32:(e()-.5)*.5,t<3?s/2:.4+s/2,(e()-.5)*.3,0,e()-.5,0,[1,.85,.6])}},iv(n){let{c:e}=n;for(let t=0;t<5;t++){let i=t*1.257;n.b("steel",.26,.02,.025,Math.cos(i)*.13,.05,Math.sin(i)*.13,0,-i)}e("steel",.012,.012,1.85,0,.95,0),e("steel",.008,.008,.34,0,1.86,0,0,Math.PI/2),n.r("plain",.13,.2,.04,.018,.13,1.7,0,0,0,0,[.35,.2,.14]),e("dark",.004,.004,1,.13,1.1,.02,.1)},wheelchair(n){let{b:e,c:t}=n;for(let i of[-.29,.29]){n.g("dark",new Pi(.29,.018,8,28),i,.3,-.08,0,Math.PI/2),n.g("steel",new Pi(.25,.008,6,24),i*1.1,.3,-.08,0,Math.PI/2);for(let s=0;s<6;s++)t("steel",.003,.003,.56,i,.3,-.08,s*Math.PI/6);t("dark",.08,.08,.03,i*.9,.08,.36,0,Math.PI/2),t("steel",.013,.013,.92,i*.85,.55,-.28),e("dark",.05,.03,.34,i*.9,.72,-.05),t("steel",.012,.012,.5,i*.85,.3,.3,-.3)}e("cloth",.48,.02,.44,0,.48,0,0,0,0,[.2,.2,.22]),e("cloth",.48,.42,.02,0,.76,-.27,-.05,0,0,[.2,.2,.22]);for(let i of[-.13,.13])e("steel",.14,.015,.2,i,.12,.44,.3)},generator(n){let{b:e,c:t}=n;e("metal",2,.14,1.05,0,.07,0),n.r("metal",1.2,.8,.8,.05,-.3,.6,0,0,0,0,[.55,.7,.5]),t("steel",.36,.36,.6,.6,.58,0,0,Math.PI/2);for(let i=0;i<7;i++)e("dark",.02,.5,.82,-.75+i*.14,.62,0);t("metal",.06,.06,1.7,-.6,1.75,-.2),t("steel",.12,.12,.5,-.6,1.3,-.2),e("metal",.4,.4,.3,.55,1.16,-.1)},barrel(n,e){let t=e()<.5?[.9,.5,.3]:[.5,.65,.75];n.c("metal",.29,.29,.88,0,.44,0,0,0,t,20);for(let i of[.02,.3,.6,.87])n.g("metal",new Pi(.292,.012,6,24),0,i,0,Math.PI/2)},locker(n){let{b:e}=n,t=[.7,.82,.85];e("metal",.03,2,.58,-.385,1,0,0,0,0,t),e("metal",.03,2,.58,.385,1,0,0,0,0,t),e("metal",.8,.03,.58,0,1.99,0,0,0,0,t),e("metal",.8,2,.02,0,1,-.28,0,0,0,t),e("metal",.76,1.92,.02,0,1,.28,0,0,0,t);for(let i=0;i<6;i++)e("dark",.42,.014,.012,0,1.52+i*.045,.288);e("steel",.03,.16,.04,.3,1.02,.3),e("plain",.14,.07,.005,0,1.4,.292,0,0,0,[.5,.45,.3])}};function A0(n,e){let t=new Ot,i=new Xo,{N:s,g:r}=n,o=(u,g)=>u<0||g<0||u>=s||g>=s?0:r[g*s+u],a={group:t,doors:[],items:[],nodes:[],L:n},l=u=>{let g=n.roomAt[u];if(g<0)return"paint";let M=n.rooms[g].kind;return{bath:"tile",surgery:"tile",morgue:"tile",tech:"concrete",storage:"concrete"}[M]||"paint"},c=u=>{let g=n.roomAt[u];return g>=0&&["tech","storage","morgue"].includes(n.rooms[g].kind)?"concrete":"floor"},h=n.mod==="red"?[1,.92,.88]:[1,1,1];for(let u=0;u<s;u++)for(let g=0;g<s;g++){let M=u*s+g,C=r[M];if(C===0)continue;let E=g*2.2,I=u*2.2,A=E+2.2,d=I+2.2,b=C===4,_=(D,k)=>[D,k];i.quad(b?"steel":c(M),[E,0,d],[A,0,d],[A,0,I],[E,0,I],[0,1,0],[_(E,-d),_(A,-d),_(A,-I),_(E,-I)],b?[.35,.35,.35]:h),i.quad(b?"steel":C===2||n.roomAt[M]>=0&&l(M)!=="concrete"?"ceil":"concrete",[E,2.9,I],[A,2.9,I],[A,2.9,d],[E,2.9,d],[0,-1,0],[_(E,I),_(A,I),_(A,d),_(E,d)],h);let v=b?"steel":C===3?"paint":l(M),T=[o(g+1,u),o(g,u+1),o(g-1,u),o(g,u-1)],w=[[[A,I],[A,d],[-1,0,0]],[[A,d],[E,d],[0,0,-1]],[[E,d],[E,I],[1,0,0]],[[E,I],[A,I],[0,0,1]]],R=v==="paint"?"wood":v==="concrete"?null:"metal";T.forEach((D,k)=>{if(D!==0)return;let[O,z,W]=w[k],G=k%2?O[0]:O[1],Z=k%2?z[0]:z[1];i.quad(v,[O[0],0,O[1]],[z[0],0,z[1]],[z[0],2.9,z[1]],[O[0],2.9,O[1]],W,[_(G,0),_(Z,0),_(Z,2.9),_(G,2.9)],b?[.5,.5,.5]:h);let $=(O[0]+z[0])/2+W[0]*.012,re=(O[1]+z[1])/2+W[2]*.012,Se=k%2?0:Math.PI/2;R&&!b&&i.geo(R,Rn(2.2,.11,.024),gn($,.055,re,0,Se),[.45,.42,.4]),C===2&&k<2&&(i.geo("metal",Rr(.045,.045,2.2,10,!0),gn($+W[0]*.1,2.9-.16,re+W[2]*.1,k%2?0:Math.PI/2,0,k%2?Math.PI/2:0),[.9,.8,.7]),i.geo("steel",Rr(.022,.022,2.2,8,!0),gn($+W[0]*.06,2.9-.29,re+W[2]*.06,k%2?0:Math.PI/2,0,k%2?Math.PI/2:0),[.5,.4,.35]),(g+u)%2&&i.geo("steel",Rn(.03,.26,.16),gn($+W[0]*.06,2.9-.2,re+W[2]*.06,0,Se+Math.PI/2))),C===2&&(g*7+u*3)%5===0&&i.geo("wood",Rn(2.2,.14,.035),gn($+W[0]*.02,.95,re+W[2]*.02,0,Se),[.8,.8,.8])})}for(let u of n.doors){let g=gn(u.wx,0,u.wz,0,u.axis===0?Math.PI/2:0),M=(v,T,w,R,D,k,O,z)=>i.geo(v,Rn(T,w,R),g.clone().multiply(gn(D,k,O)),z),C=2.2/2-.55,E="paint";for(let v of[-1,1])M(E,C,2.9,.28,v*(.55+C/2),2.9/2,0),M("metal",.07,2.15,.34,v*.55,1.075,0,[.5,.55,.5]);M(E,1.1,2.9-2.15,.28,0,2.15+(2.9-2.15)/2,0),M("metal",1.17,.07,.34,0,2.15,0,[.5,.55,.5]);let I=new Ot;I.position.set(u.axis===0?u.wx:u.wx-.51,0,u.axis===0?u.wz+.51:u.wz);let A=u.axis===0?Math.PI/2:0,d=new Xo,b=(v,T,w,R,D,k=0,O=0,z)=>d.geo(v,T,gn(w,R,D,k,0,O),z,{x:0,z:0}),_=u.metal?"metal":"wood";if(u.metal){b(_,Rn(1.02,2.1,.05),.51,1.06,0);for(let v of[-.03,.03])b("steel",Rn(.9,.3,.008),.51,.2,v),b("dark",Rn(.3,.4,.006),.51,1.6,v)}else{b(_,Rn(1.02,1.35,.045),.51,.69,0),b(_,Rn(1.02,.18,.045),.51,2.02,0);for(let v of[.14,.88])b(_,Rn(.28,.57,.045),v,1.645,0);for(let v of[-.026,.026])b("wood",Rn(.7,.5,.01),.51,.42,v,0,0,[.8,.8,.8]);for(let v=0;v<3;v++)b("steel",Rr(.006,.006,.57,6),.37+v*.14,1.645,0)}for(let v of[-.06,.06])b("steel",Rr(.012,.012,.07,8),.93,1.02,v*.8,Math.PI/2),b("steel",Rn(.13,.02,.02),.88,1.02,v*1.3);d.build(I,e),I.rotation.y=A,t.add(I),a.doors.push({piv:I,b0:A,a:u.open?1:0,D:u}),I.rotation.y=A+(u.open?1.75:0)}let f=u=>({b:(g,M,C,E,I,A,d,b,_,v,T)=>u(g,Rn(M,C,E),I,A,d,b,_,v,T),r:(g,M,C,E,I,A,d,b,_,v,T,w)=>u(g,F_(M,C,E,I),A,d,b,_,v,T,w),c:(g,M,C,E,I,A,d,b,_,v,T)=>u(g,Rr(M,C,E,T),I,A,d,b,0,_,v),g:(g,M,C,E,I,A,d)=>u(g,M,C,E,I,A,d)});for(let u of n.props){let g=Bo(u.s);if(u.mv){let C=u.o=new Ot,E=new Ot,I=(A,d)=>{let b=new Xo;w0[A](f((_,v,T,w,R,D=0,k=0,O=0,z)=>b.geo(_,v,gn(T,w,R,D,k,O),z,{x:0,z:0})),g),b.build(d,e)};g()<.3&&u.tilt&&(E.matrixAutoUpdate=!1,E.matrix.copy(gn(0,.2,0,-Math.PI/2,g()*3))),I(u.type,E),C.add(E),u.body&&(u.bo=new Ot,I("body",u.bo),C.add(u.bo)),C.position.set(u.x,0,u.z),C.rotation.y=u.ry,t.add(C);continue}let M=gn(u.x,0,u.z,0,u.ry);w0[u.type](f((C,E,I,A,d,b=0,_=0,v=0,T)=>i.geo(C,E,M.clone().multiply(gn(I,A,d,b,_,v)),T,u)),g)}{let u=n.elev,g=u.z+2.2/2;for(let M of[-1,1])i.geo("steel",Rn(.4,2.9,.3),gn(u.x+M*.9,2.9/2,g+.02),[.6,.6,.6]),i.geo("steel",Rn(.36,2.3,.06),gn(u.x+M*.85,1.15,g-.16)),i.geo("steel",Rr(.02,.02,2.2-.3,8),gn(u.x+M*1.02,1,u.z,Math.PI/2));i.geo("steel",Rn(2.2,2.9-2.3,.3),gn(u.x,2.3+(2.9-2.3)/2,g+.02),[.6,.6,.6]),a.sign=Nu("V\xDDTAH","#7dffb0"),a.sign.position.set(u.x,2.55,g+.185),t.add(a.sign)}i.build(t,e);let p=n.lamps.length,x=new ns(new jt(1.15,.035,.07),new mn,p),y=new ns(new jt(1.25,.05,.2),e.steel.clone(),p);y.material.vertexColors=!1,n.lamps.forEach((u,g)=>{let M=u.ax?0:Math.PI/2;x.setMatrixAt(g,gn(u.x,2.9-.085,u.z,0,M)),y.setMatrixAt(g,gn(u.x,2.9-.035,u.z,0,M)),x.setColorAt(g,new Ge(0,0,0))}),x.frustumCulled=y.frustumCulled=!1,t.add(x,y),a.tube=x;let m=new gi(1,1);for(let u of n.decals){let g=new pt(m,e.blood[u.w>=0?2+(u.k&1):u.k&1]);if(u.w<0)g.rotation.set(-Math.PI/2,0,u.a),g.position.set(u.x,.006,u.z);else{let[M,C]=Un[u.w];g.position.set(u.x+M*(2.2/2-.012),u.oy,u.z+C*(2.2/2-.012)),g.rotation.y=Math.atan2(-M,-C)}g.scale.setScalar(u.s),g.receiveShadow=!0,g.renderOrder=1,t.add(g)}if(n.mod==="flood"){let u=new pt(new gi(s*2.2,s*2.2),new Pt({color:725520,roughness:.05,metalness:.2,transparent:!0,opacity:.72,normalMap:e.concrete.normalMap.clone(),normalScale:new Fe(.35,.35)}));u.material.normalMap.repeat.set(s,s),u.material.normalMap.needsUpdate=!0,u.rotation.x=-Math.PI/2,u.position.set(s*2.2/2,.07,s*2.2/2),u.receiveShadow=!0,t.add(u),a.water=u}for(let u of n.items){let g=ku(u.type,e);g.position.set(u.x,u.y,u.z),g.rotation.y=u.ry,t.add(g),a.items.push(g)}for(let u of n.nodes){let g=O_(u.type,e,n);g.position.set(u.x,0,u.z),g.rotation.y=u.ry,t.add(g),a.nodes.push(g)}return t.traverse(u=>{u.isMesh&&!u.matrixAutoUpdate&&u.updateMatrix()}),a.dispose=()=>{t.traverse(u=>{u.geometry&&u.geometry!==m&&u.geometry.dispose()}),t.removeFromParent()},a}function Nu(n,e,t=.7){let i=document.createElement("canvas");i.width=256,i.height=64;let s=i.getContext("2d");s.font="600 44px Bahnschrift, Arial Narrow, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(n,128,34);let r=new Es(i);return r.colorSpace=dn,new pt(new gi(t,t/4),new mn({map:r,transparent:!0,depthWrite:!1}))}var cn=(n,e,t=0,i=0,s=0,r=0,o=0,a=0)=>{let l=new pt(n,e);return l.position.set(t,i,s),l.rotation.set(r,o,a),l.castShadow=l.receiveShadow=!0,l},Pn=(n,e=.5,t=0,i=0,s=1)=>new Pt({color:n,roughness:e,metalness:t,emissive:i,emissiveIntensity:s});function ku(n){let e=new Ot,t=(s,r,o,a=0,l=14)=>{let c=cn(new Ft(s,s,r,l),o,0,a,0);return e.add(c),c},i=s=>e.children.forEach(r=>{let o=r.position.y;r.position.set(o,s,0),r.rotation.z=Math.PI/2});if(n==="fuse"&&(t(.045,.16,Pn(14208432,.3,0,16752688,.12)),t(.05,.04,Pn(11563066,.25,.9),.09),t(.05,.04,Pn(11563066,.25,.9),-.09),i(.05)),n==="battery")for(let s of[-.03,.03]){let r=cn(new Ft(.022,.022,.09,12),Pn(1845792,.4,.3,2162528,.04),0,.024,s,0,0,Math.PI/2),o=cn(new Ft(.0225,.0225,.03,12),Pn(12615728,.3,.8),.035,.024,s,0,0,Math.PI/2);e.add(r,o)}if(n==="medkit"&&e.add(cn(new Go(.3,.11,.2,3,.02),Pn(12170404,.5),0,.055,0),cn(new jt(.11,.004,.035),Pn(10490896,.5,0,16719888,.15),0,.112,0),cn(new jt(.035,.004,.11),Pn(10490896,.5,0,16719888,.15),0,.112,0)),n==="flare"&&(t(.018,.2,Pn(10230290,.55,0,16719888,.1)),t(.02,.03,Pn(2236962,.6),.11),i(.02)),n==="bottle"){let s=new Pt({color:2047270,roughness:.08,transparent:!0,opacity:.75});e.add(cn(new yo([[0,0],[.036,0],[.038,.02],[.038,.15],[.014,.2],[.014,.26],[.017,.265]].map(r=>new Fe(...r)),16),s))}return n==="file"&&e.add(cn(new jt(.23,.015,.31),Pn(9072450,.8,0,16760928,.035),0,.008,0),cn(new jt(.21,.012,.29),Pn(12103834,.9),.01,.02,.005,0,.06)),e}function O_(n,e,t){let i=new Ot,s=r=>{let o=e[r].clone();return o.vertexColors=!1,o};if(n==="panel"){i.add(cn(new jt(.9,1.2,.16),s("metal"),0,1.4,0)),i.add(cn(new jt(.74,1,.02),Pn(1315855,.7),0,1.4,.075)),i.slots=[];for(let r=0;r<t.need;r++){let o=-.24+r%3*.24,a=1.62-(r/3|0)*.36;i.add(cn(new jt(.13,.24,.03),s("steel"),o,a,.09));let l=cn(new Ft(.035,.035,.18,12),Pn(14208432,.3,0,16752688,1.6),o,a,.13);l.visible=!1,i.add(l),i.slots.push(l)}}if(n==="valve"){i.add(cn(new Ft(.09,.09,2.9,14),s("metal"),0,2.9/2,0)),i.add(cn(new Ft(.12,.12,.12,14),s("steel"),0,1.25,0)),i.add(cn(new Ft(.03,.03,.22,10),s("steel"),0,1.25,.12,Math.PI/2));let r=new Ot,o=Pn(9182226,.45,.4,16719888,.06);r.add(cn(new Pi(.17,.018,10,28),o));for(let a=0;a<3;a++)r.add(cn(new Ft(.011,.011,.33,8),o,0,0,0,0,0,a*Math.PI/3));r.position.set(0,1.25,.22),i.add(r),i.wheel=r}if(n==="candle"){let r=Pn(12101768,.6,0,16744496,.05);i.fl=[];for(let a=0;a<7;a++){let l=a*2.4,c=a?.1+a*.028:0,h=.12+a*37%11*.017,f=Math.cos(l)*c,p=Math.sin(l)*c;i.add(cn(new Ft(.026,.031,h,10),r,f,h/2,p));let x=new pt(new on(.013,8,8),new mn({color:new Ge(9,4.2,1.2)}));x.scale.y=2.3,x.position.set(f,h+.035,p),x.visible=!1,i.add(x),i.fl.push(x)}let o=new pt(new vo(.5,.53,40),new Pt({color:4851974,roughness:.3,side:2}));o.rotation.x=-Math.PI/2,o.position.y=.008,i.add(o)}return i}function Uu(n,e,t,i,s){let r=Math.ceil((i[0]-t[0])/s)+1,o=Math.ceil((i[1]-t[1])/s)+1,a=Math.ceil((i[2]-t[2])/s)+1,l=new Float32Array(r*o*a).fill(9),c=(m,u,g)=>{let M=Math.max(g-Math.abs(m-u),0)/g;return Math.min(m,u)-M*M*g*.25};for(let m of n){let[u,g,M]=m.a,[C,E,I]=m.b,A=Math.max(m.ra,m.rb)*(m.sz>1?m.sz:1)+.1,d=C-u,b=E-g,_=I-M,v=d*d+b*b+_*_||1e-9,T=[Math.min(u,C)-A,Math.min(g,E)-A,Math.min(M,I)-A],w=[Math.max(u,C)+A,Math.max(g,E)+A,Math.max(M,I)+A],R=(D,k,O)=>Math.max(0,Math.min(O-1,Math.round((D-t[k])/s)));for(let D=R(T[2],2,a);D<=R(w[2],2,a);D++)for(let k=R(T[1],1,o);k<=R(w[1],1,o);k++)for(let O=R(T[0],0,r);O<=R(w[0],0,r);O++){let z=t[0]+O*s-u,W=t[1]+k*s-g,G=t[2]+D*s-M,Z=Math.max(0,Math.min(1,(z*d+W*b+G*_)/v)),$=z-d*Z,re=W-b*Z,Se=(G-_*Z)/(m.sz||1),J=(Math.sqrt($*$+re*re+Se*Se)-(m.ra+(m.rb-m.ra)*Z))*(m.sz<1?m.sz:1),pe=(D*o+k)*r+O;l[pe]=c(l[pe],J,m.k||.05)}}for(let m of e){let u=m.r*1.6+.05;for(let g=0;g<a;g++){let M=t[2]+g*s-m.p[2];if(!(Math.abs(M)>u))for(let C=0;C<o;C++){let E=t[1]+C*s-m.p[1];if(!(Math.abs(E)>u*1.6))for(let I=0;I<r;I++){let A=t[0]+I*s-m.p[0];if(Math.abs(A)>u*1.6)continue;let d=(g*o+C)*r+I,b=Math.hypot(A/(m.sx||1),E/(m.sy||1),M)-m.r;l[d]=-c(-l[d],b,.02)}}}}let h=[],f=new Int32Array(r*o*a).fill(-1),p=[],x=(m,u,g)=>(g*o+u)*r+m;for(let m=0;m<a-1;m++)for(let u=0;u<o-1;u++)for(let g=0;g<r-1;g++){let M=0;for(let d=0;d<8;d++)l[x(g+(d&1),u+(d>>1&1),m+(d>>2))]<0&&(M|=1<<d);if(!M||M===255)continue;let C=0,E=0,I=0,A=0;for(let d=0;d<8;d++)for(let b of[1,2,4]){if(d&b)continue;let _=d|b;if((M>>d&1)===(M>>_&1))continue;let v=l[x(g+(d&1),u+(d>>1&1),m+(d>>2))],T=l[x(g+(_&1),u+(_>>1&1),m+(_>>2))],w=v/(v-T);C+=(d&1)+(b===1?w:0),E+=(d>>1&1)+(b===2?w:0),I+=(d>>2)+(b===4?w:0),A++}f[x(g,u,m)]=h.length/3,h.push(t[0]+(g+C/A)*s,t[1]+(u+E/A)*s,t[2]+(m+I/A)*s)}let y=(m,u,g,M,C)=>{m<0||u<0||g<0||M<0||(C?p.push(m,u,g,m,g,M):p.push(m,g,u,m,M,g))};for(let m=1;m<a-1;m++)for(let u=1;u<o-1;u++)for(let g=1;g<r-1;g++){let M=l[x(g,u,m)]<0;M!==l[x(g+1,u,m)]<0&&y(f[x(g,u-1,m-1)],f[x(g,u,m-1)],f[x(g,u,m)],f[x(g,u-1,m)],M),M!==l[x(g,u+1,m)]<0&&y(f[x(g-1,u,m-1)],f[x(g-1,u,m)],f[x(g,u,m)],f[x(g,u,m-1)],M),M!==l[x(g,u,m+1)]<0&&y(f[x(g-1,u-1,m)],f[x(g,u-1,m)],f[x(g,u,m)],f[x(g-1,u,m)],M)}return{P:h,I:p}}var B_={listener:{h:2.12,sh:.2,arm:1.02,leg:1.02,th:.78,head:.105,chest:.135,belly:.085,hand:.2,neck:.16,ribs:1,col:[.5,.41,.35],rough:.42,bump:1},doll:{h:1.72,sh:.165,arm:.68,leg:.8,th:.85,head:.105,chest:.105,belly:.08,hand:.12,neck:.1,skirt:1,col:[.68,.64,.58],rough:.2,bump:.12,por:1},crawler:{h:1.7,sh:.19,arm:.92,leg:.9,th:.68,head:.1,chest:.125,belly:.07,hand:.19,neck:.14,ribs:1,col:[.3,.29,.29],rough:.3,bump:1.2},moth:{h:2,sh:.18,arm:1.05,leg:.85,th:.6,head:.095,chest:.12,belly:.07,hand:.24,neck:.13,ribs:1,col:[.15,.145,.16],rough:.6,bump:1.4},orderly:{h:2.18,sh:.3,arm:.92,leg:.98,th:1.6,head:.15,chest:.23,belly:.24,hand:.14,neck:.1,sack:1,col:[.42,.34,.28],rough:.6,bump:.7},shy:{h:1.2,sh:.125,arm:.66,leg:.5,th:.62,head:.118,chest:.09,belly:.082,hand:.15,neck:.05,ribs:1,col:[.56,.5,.46],rough:.38,bump:.8},guest:{h:2.04,sh:.165,arm:.98,leg:.98,th:.66,head:.118,chest:.115,belly:.075,hand:.2,neck:.17,skirt:1,col:[.5,.48,.47],rough:.5,bump:.6},human:{h:1.78,sh:.19,arm:.7,leg:.86,th:1.2,head:.108,chest:.15,belly:.13,hand:.11,neck:.09,cloth:1,col:[.4,.3,.24],rough:.75,bump:.5}},C0={};function H_(n){let e=B_[n],t=[],i=[],s=[],r=(w,R,D,k,O)=>(t.push({n:w,p:R,x:D,y:k,z:O}),w),o=(w,R,D,k,O=k,z,W)=>i.push({bone:w,a:R,b:D,ra:k,rb:O,k:z,sz:W}),a=w=>{w(1,"L"),w(-1,"R")},l=e.leg+.06,c=e.h-l-e.neck-e.head*2.4,h=l+c*.62,f=l+c*.95,p=l+c+0,x=p+e.neck,y=e.th,m=e.head;if(r("hips",null,0,l,0),r("spine","hips",0,l+c*.3,0),r("chest","spine",0,h,-.01),r("neck","chest",0,p,-.01),r("head","neck",0,x,.02),o("hips",[-.07*Math.sqrt(y),l,0],[.07*Math.sqrt(y),l,0],e.belly*1.05),o("spine",[0,l+.04,0],[0,h-.06,0],e.belly,e.belly*.95,.08),o("chest",[0,h,0],[0,f-.05,-.01],e.chest,e.chest*.9,.09,.8),a(w=>o("chest",[w*e.chest*.45,h+.02,0],[w*e.sh*.7,f-.04,-.01],e.chest*.72,e.chest*.55,.06,.85)),e.ribs)for(let w=0;w<5;w++)a(R=>{let D=h-.09+w*.052,k=e.chest*(1.12-w*.03);o("chest",[R*k*1.02,D+.02,-.02],[R*k*.55,D-.012,e.chest*.86],.0095,.0095,.022)});if(e.ribs)for(let w=0;w<9;w++)o(w<4?"spine":"chest",[0,l+.06+w*c*.1,-e.belly*(w<4?1:1.25)],[0,l+.075+w*c*.1,-e.belly*(w<4?1.15:1.45)],.013,.01,.025);a(w=>o("chest",[w*.03,f+.01,.05],[w*e.sh,f+.015,0],.017*Math.sqrt(y),.02*Math.sqrt(y),.04)),o("neck",[0,f-.02,-.02],[0,x+.02,.01],.044*Math.sqrt(y)+(e.sack?.06:0),.038*Math.sqrt(y)+(e.sack?.05:0),.05);let u=x+m*1.05,g=.035;if(o("head",[0,u+m*.15,g-m*.12],[0,u+m*.1,g+m*.06],m*.95,m*.86,.04),o("head",[0,u-m*.5,g+m*.2],[0,u-m*.85,g+m*.42],m*.6,m*.42,.05),e.sack||(a(w=>o("head",[w*m*.55,u-m*.12,g+m*.62],[w*m*.75,u-m*.02,g+m*.2],m*.16,m*.14,.035)),o("head",[0,u+m*.12,g+m*.84],[0,u-m*.22,g+m*1.02],m*.09,m*.15,.03),a(w=>o("head",[w*m*.12,u+m*.22,g+m*.82],[w*m*.62,u+m*.2,g+m*.66],m*.12,m*.1,.03))),n==="listener")s.push({p:[0,u-m*.62,g+m*1],r:m*.42,sx:.85,sy:1.75}),a(w=>s.push({p:[w*m*.36,u+m*.04,g+m*1.06],r:m*.16,sx:1.2})),a(w=>o("head",[w*m*.92,u+m*.25,g-m*.1],[w*m*1.35,u+m*.75,g-m*.5],m*.2,m*.1,.03,.5));else if(n==="guest"){a(w=>s.push({p:[w*m*.39,u+m*.1,g+m*.95],r:m*.27,sx:1,sy:1.15}));for(let w=-4;w<=4;w++)s.push({p:[w*m*.15,u-m*.62+w*w*m*.021,g+m*(.98-w*w*.022)],r:m*.13,sx:1.1,sy:.75})}else n==="shy"?(a(w=>s.push({p:[w*m*.42,u+m*.02,g+m*.93],r:m*.3})),s.push({p:[0,u-m*.72,g+m*.98],r:m*.13,sx:1.2})):!e.sack&&n!=="human"?(a(w=>s.push({p:[w*m*.37,u+m*.02,g+m*.95],r:m*(n==="doll"?.2:.25),sx:1.1})),s.push({p:[0,u-m*.68,g+m*1],r:m*(n==="doll"?.12:.27),sx:n==="doll"?2.1:1.35,sy:n==="doll"?.6:1.2})):n==="human"&&o("head",[0,u+m*.3,g-m*.15],[0,u+m*.32,g],m*1.08,m*.98,.015);if(e.sack&&(o("head",[0,u+m*.5,g-.02],[0,u-m*.8,g+.02],m*.85,m*1.12,.05),o("head",[-.05,x-.02,.02],[.05,x-.02,.02],m*.85,m*.85,.03),a(w=>s.push({p:[w*m*.4,u+m*.15,g+m*1.08],r:m*.15,sy:1.2})),s.push({p:[0,u-m*.55,g+m*1.22],r:m*.13,sx:3})),a((w,R)=>{let k=w*e.sh,O=e.arm*.48,z=e.arm-O,W=Math.sin(.5)*w,G=-Math.cos(.5),Z=[k+W*O,f+G*O,0],$=[Z[0]+W*z,Z[1]+G*z,0],re=.036*y;r("ua"+R,"chest",k,f,0),r("la"+R,"ua"+R,...Z),r("ha"+R,"la"+R,...$),o("ua"+R,[k,f,0],[k+W*.1,f+G*.1,0],re*1.45,re*1.2,.06),o("ua"+R,[k,f,0],Z,re*1.1,re*.85,.04),o("la"+R,Z,[Z[0]+W*z*.35,Z[1]+G*z*.35,0],re*.95,re*1,.03),o("la"+R,Z,$,re*.95,re*.62,.03);let Se=e.hand,J=-G*w,pe=W*w;o("ha"+R,$,[$[0]+W*Se*.4,$[1]+G*Se*.4,0],.024*Math.sqrt(y),.03*Math.sqrt(y),.02,1.3);for(let Ye=0;Ye<4;Ye++){let Dt=(Ye-1.5)*.021*Math.sqrt(y),Xe=[$[0]+W*Se*.42,$[1]+G*Se*.42,Dt],U=[$[0]+W*Se*.78+(n==="human"?0:J*.012*w),$[1]+G*Se*.78,Dt*1.3+.004],K=[U[0]+W*Se*.42-J*w*.015,U[1]+G*Se*.42,Dt*1.45+.012];o("ha"+R,Xe,U,.0105,.0095,.01),o("ha"+R,U,K,.0095,.0062,.008)}o("ha"+R,[$[0]+W*Se*.1,$[1]+G*Se*.1,.02],[$[0]+W*Se*.5,$[1]+G*Se*.5,.062],.012,.008,.012);let de=w*.085*Math.max(1,Math.sqrt(y)*.95),Le=.06+e.leg*.5,ue=.052*y;r("ul"+R,"hips",de,l-.01,0),r("ll"+R,"ul"+R,de,Le,.01),r("fo"+R,"ll"+R,de,.07,0),o("ul"+R,[de,l-.03,0],[de,Le,.01],ue*1.25,ue*.8,.05),o("ll"+R,[de,Le+.01,.018],[de,Le-.02,.016],ue*.85,ue*.8,.03),o("ll"+R,[de,Le,.01],[de,Le-.14,-.012],ue*.75,ue*.85,.03),o("ll"+R,[de,Le-.1,-.008],[de,.08,0],ue*.8,ue*.5,.03),o("fo"+R,[de,.05,-.03],[de,.035,.13],.034,.026,.03),n==="human"&&o("fo"+R,[de,.05,-.03],[de,.045,.15],.05,.045,.03)}),e.skirt)for(let w=0;w<26;w++){let R=w/26*6.283,D=Math.cos(R),k=Math.sin(R),O=w%2?1:.88;o("hips",[D*.07,l+.1,k*.06],[D*.235*O,.3+Math.sin(w*5)*.03,k*.22*O],.034,.03,.035)}e.cloth&&(o("chest",[0,l+.05,0],[0,f-.06,-.01],.15,.16,.05,.82),a((w,R)=>{}),o("chest",[0,h-.1,-.17],[0,f-.06,-.17],.085,.085,.025));let M=n==="orderly"?.018:.0135,C=e.sh+e.arm*.55+e.hand+.08,{P:E,I}=Uu(i,s,[-C,-.02,-.34],[C,e.h+.22,.36],M),A=E.length/3,d=new Uint16Array(A*4),b=new Float32Array(A*4),_=new Float32Array(A*3),v=Object.fromEntries(t.map((w,R)=>[w.n,R]));for(let w=0;w<A;w++){let R=E[w*3],D=E[w*3+1],k=E[w*3+2],O=new Map;for(let $ of i){let re=[$.b[0]-$.a[0],$.b[1]-$.a[1],$.b[2]-$.a[2]],Se=re[0]**2+re[1]**2+re[2]**2||1e-9,J=Math.max(0,Math.min(1,((R-$.a[0])*re[0]+(D-$.a[1])*re[1]+(k-$.a[2])*re[2])/Se)),pe=Math.max(0,Math.hypot(R-$.a[0]-re[0]*J,D-$.a[1]-re[1]*J,k-$.a[2]-re[2]*J)-($.ra+($.rb-$.ra)*J)),de=1/(pe+.012)**4,Le=v[$.bone];O.get(Le)>de||O.set(Le,de)}let z=[...O].sort(($,re)=>re[1]-$[1]).slice(0,4),W=z.reduce(($,re)=>$+re[1],0);z.forEach(([$,re],Se)=>{d[w*4+Se]=$,b[w*4+Se]=re/W});let G=[...e.col],Z=1;for(let $ of s){let re=Math.hypot((R-$.p[0])/($.sx||1),(D-$.p[1])/($.sy||1),k-$.p[2])/$.r;if(re<1.75){let Se=Math.max(0,Math.min(1,(re-.95)/.7));Z*=.03+.97*Se,n!=="doll"&&n!=="orderly"&&(G[1]*=.6+.4*Se,G[2]*=.55+.45*Se)}}if(e.skirt&&D<f+0&&D>.28&&Math.abs(R)<.3+0&&[...O.keys()].length&&!/^[lhu][ae]/.test(t[z[0][0]].n)&&!/a[LR]/.test(t[z[0][0]].n)&&(G=[.36,.34,.29],Math.sin(R*19+D*7)*Math.sin(D*13-R*5)>.45&&(G=[.2,.05,.035])),e.sack){let $=t[z[0][0]].n;$==="head"||$==="neck"?G=[.3,.25,.17]:k>.02&&D>.5&&D<f&&Math.abs(R)<.33&&!/a[LR]|h[a]/.test($)?(G=[.36,.35,.31],Math.sin(R*11+1)*Math.sin(D*7)+Math.sin(R*23+D*17)*.3>.3&&(G=[.2,.03,.02])):/^ul|^ll|^fo|hips/.test($)?G=[.1,.1,.11]:/^ua|chest|spine/.test($)&&(G=[.24,.27,.26])}if(e.cloth){let $=t[z[0][0]].n;$==="head"?(D>u+m*.12||k<g)&&(G=[.05,.05,.055]):/^h/.test($)&&$!=="hips"?G=[.06,.055,.05]:/^fo/.test($)?G=[.04,.035,.03]:/^ul|^ll|hips/.test($)?G=[.09,.1,.12]:G=[-1,-1,-1]}if(n==="listener"||n==="crawler"){let $=t[z[0][0]].n;/^ha/.test($)&&(G[0]*=.5,G[1]*=.35,G[2]*=.32),$==="head"&&D<u-m*.5&&(G[0]*=.8,G[1]*=.5,G[2]*=.45)}_.set(G[0]<0?G:G.map($=>Math.max(.006,$*$*1.05)*Z),w*3)}let T=new Ct;return T.setAttribute("position",new et(E,3)),T.setAttribute("rest",new et(E.slice(),3)),T.setAttribute("color",new $t(_,3)),T.setAttribute("skinIndex",new $t(d,4)),T.setAttribute("skinWeight",new $t(b,4)),T.setIndex(I),T.computeVertexNormals(),{g:T,B:t,s:e,hy:u,hr:m,hz:g,hip:l}}function V_(n,e={}){let t=new Pt({vertexColors:!0,roughness:n.rough,metalness:0,...e});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rest; varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=rest;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; float hB; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float nA=n3(vRest*11.),nB=n3(vRest*38.),nC=n3(vRest*130.); float vein=1.-smoothstep(.0,.06,abs(n3(vRest*vec3(15.,9.,15.)+nA*1.5)-.5));
${n.por?"float cr=1.-smoothstep(.0,.014,abs(n3(vRest*8.+nB*.25)-.5)); diffuseColor.rgb*=(.85+.2*nA)*(1.-cr*.85); hB=-cr*.004; float dA=smoothstep(.55,.8,nA); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.45,.36,.25),dA*.7);":`diffuseColor.rgb*=.5+.55*nA+.45*nB; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.35,.4),vein*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.012,.008),smoothstep(.72,.8,nA*.75+nB*.25)*.8); hB=(nB*.006+nC*.0016+vein*.002)*${n.bump.toFixed(2)};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(nB-.5)*.35,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1)*faceDirection;vec3 gr=sign(dt)*(dFdx(hB)*R1+dFdy(hB)*R2);normal=normalize(abs(dt)*normal-gr);}`)},t.customProgramCacheKey=()=>"skin"+(n.por?"p":n.bump),t}var ks={};function zu(n){C0[n]||=H_(n)}function Yo(n,e){zu(n);let t=C0[n],i=new Ot,s={},r=t.B.map(y=>{let m=new pr;m.name=y.n,s[y.n]=m;let u=y.p&&t.B.find(g=>g.n===y.p);return m.position.set(y.x-(u?u.x:0),y.y-(u?u.y:0),y.z-(u?u.z:0)),u&&s[y.p].add(m),m}),o=t.g;if(e){o=t.g.clone();let y=o.attributes.color,m=new Ge(e);for(let u=0;u<y.count;u++)y.getX(u)<0&&y.setXYZ(u,m.r,m.g,m.b)}let a=new co(o,ks[n]||=V_(t.s,n==="moth"?{side:Fn}:{}));a.add(s.hips),a.updateMatrixWorld(!0),a.bind(new ho(r)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a);let l=s.head,c=t.B.find(y=>y.n==="head"),h=(y,m,u,g,M,C=0,E=0)=>{let I=new pt(y,m);return I.position.set(u,g-c.y,M-c.z),I.rotation.set(C,0,E),l.add(I),I},{hy:f,hr:p,hz:x}=t;if(n==="listener"||n==="crawler"){let y=ks.teeth||=new Pt({color:9273696,roughness:.25}),m=new gr(p*.05,p*.3,5),u=n==="listener",g=p*(u?.32:.3),M=p*(u?.62:.28);for(let C=0;C<18;C++){let E=C/18*6.283;Math.abs(Math.sin(E))<.3||h(m,y,Math.cos(E)*g,f-p*.64+Math.sin(E)*M,x+p*(u?.84:.92)-Math.abs(Math.sin(E))*p*.1,0,E+Math.PI/2)}}if(n==="crawler"||n==="moth"||n==="orderly"){let y={crawler:[2.2,2.1,1.5],moth:[3.5,3.8,4.5],orderly:[2.2,.5,.1]}[n];i.eyes=[-1,1].map(m=>h(new on(p*(n==="crawler"?.1:.055),10,10),new mn({color:new Ge(...y)}),m*p*(n==="orderly"?.4:.37),f+p*(n==="orderly"?.15:.02),x+p*(n==="orderly"?1:.78)))}if(n==="guest"){let y=ks.teeth||=new Pt({color:9273696,roughness:.25});for(let m=-7;m<=7;m++){let u=m*.57;h(new jt(p*.075,p*.11,p*.05),y,u*p*.15,f-p*.62+u*u*p*.021,x+p*(.9-u*u*.03),0,u*.07)}i.eyes=[-1,1].map(m=>h(new on(p*.045,10,10),new mn({color:new Ge(1.5,1.5,1.35)}),m*p*.39,f+p*.1,x+p*.76))}if(n==="shy"){let y=ks.wet||=new Pt({color:460294,roughness:.04,emissive:1578e3});[-1,1].forEach(m=>{h(new on(p*.25,16,12),y,m*p*.42,f+p*.02,x+p*.74),h(new on(p*.04,8,6),new mn({color:new Ge(1.1,1.05,.95)}),m*p*.42+p*.07,f+p*.12,x+p*.955)})}if(n==="doll"){let y=ks.hair||=new Pt({color:723208,roughness:.5,side:2});for(let u=0;u<46;u++){let g=-2.5+u/45*5,M=p*(1+u%3*.05),C=.3+u*7%5*.04,E=new Ft(.012,.003,C,5);E.translate(0,-C/2,0);let I=h(E,y,Math.sin(g)*M*.9,f+p*.55,x-p*.1-Math.cos(g)*M*.85);I.rotation.set(-Math.cos(g)*.12,0,Math.sin(g)*.1),I.castShadow=!0}let m=h(new on(p*1.06,20,12,0,6.3,0,1.35),y,0,f+p*.15,x-p*.1,-.35);m.castShadow=!0}if(n==="moth"){let y=ks.shroud||=(()=>{let m=new Pt({color:789518,roughness:.9,side:2});return m.userData.t={value:0},m.onBeforeCompile=u=>{u.uniforms.uT=m.userData.t,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv; float k=1.-uv.y; transformed.z+=sin(uT*2.3+k*5.+position.x*9.)*.13*k; transformed.x+=sin(uT*1.7+k*4.+position.z*7.)*.09*k;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU; float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(nn(vU*vec2(9.,5.))*.6+nn(vU*vec2(34.,14.))*.4+vU.y*.62<.5+pow(abs(vU.x-.5)*2.,2.)*.62+smoothstep(.82,1.,vU.y)*.4) discard;`)},m})();for(let m=0;m<9;m++){let u=m/9*6.283,g=new gi(.42,1.5,6,18);g.translate(0,-.75,.1);let M=new pt(g,y);M.position.y=.12,M.rotation.y=u,M.rotation.x=.1,M.castShadow=!0,s[m%2?"chest":"spine"].add(M)}["ulL","ulR"].forEach(m=>s[m].scale.setScalar(.01))}if(n==="orderly"){let y=new Ot,m=new Pt({color:2762016,roughness:.5,metalness:.8}),u=(C,E)=>{let I=new pt(C,m);I.position.y=E,y.add(I)};u(new Ft(.07,.08,.04,12),-.34),u(new gr(.08,.07,12),-.1),u(new Pi(.05,.006,6,16),-.03);for(let C=0;C<4;C++){let E=new pt(new Ft(.005,.005,.2,5),m);E.position.set(Math.cos(C*1.57)*.062,-.22,Math.sin(C*1.57)*.062),y.add(E)}let g=new pt(new on(.028,10,10),new mn({color:new Ge(12,3.2,.7)}));g.scale.y=1.5,g.position.y=-.24,y.add(g);let M=new Ot;M.position.set(-.07,-.12,0),M.add(y),s.haR.add(M),i.lantern=g,i.lanG=y}return i.b=s,i.type=n,i.hipY=t.hip,i.ph=Math.random()*9,i.dist=0,i.pose=0,i.crouch=0,i}var yi=.42,G_=(n,e,t)=>n+(e-n)*t;function $o(n,e,t,i,s){let r=n.b,o=(y,m,u=0,g=0)=>r[y].rotation.set(m,u,g),a=Math.sin,l=n.type;n.dist+=i*e,n.sp=(n.sp||0)+(i-(n.sp||0))*Math.min(1,e*8);let c=Math.min(1,n.sp/3.8),h=Math.min(1,n.sp/.8),f=n.dist*(l==="orderly"?3.3:3.6-c*.9)+n.ph,p=a(t*1.6+n.ph),x=(y,m)=>{for(let[u,g]of[["L",0],["R",Math.PI]]){let M=a(f+g);o("ul"+u,-M*y-m*.15-.05*h),o("ll"+u,.06+Math.max(0,a(f+g-1.9+Math.PI))*m+.1*h),o("fo"+u,M*.2*h)}};if(l==="human"){let y=n.crouch+=((n.cr?1:0)-n.crouch)*Math.min(1,e*9),m=n.down=(n.down||0)+((n.dn?1:0)-(n.down||0))*Math.min(1,e*5);if(x((.45+.35*c)*h,(.6+.7*c)*h),y>.01)for(let g of"LR")r["ul"+g].rotation.x-=1.15*y,r["ll"+g].rotation.x+=1.9*y,r["fo"+g].rotation.x-=.75*y;n.children[0].position.y=-.36*y+Math.abs(a(f))*.03*h,o("spine",.1*c+.35*y,0,a(f)*.03*h),o("chest",.05*p*.3,a(f)*.1*h),o("neck",-.1*y),o("head",(n.pitch||0)*-.6-.2*y),o("uaL",-a(f+Math.PI)*.5*h,0,-yi),o("laL",-.3-.7*c),o("uaR",-1-(n.pitch||0)*.9,.25,yi*.7),o("laR",-.75),o("haR",.1);let u=n.sitK=(n.sitK||0)+((n.sit===1?1:0)-(n.sitK||0))*Math.min(1,e*7);if(u>.01){for(let g of"LR")r["ul"+g].rotation.x-=1.5*u,r["ll"+g].rotation.x+=1.45*u;o("laL",-.9*u),o("uaL",-.5*u,0,-yi)}n.sit===2&&(o("uaL",-.75,.1,-yi*.5),o("laL",-.55),o("uaR",-.75,-.1,yi*.5),o("laR",-.55)),n.children[0].rotation.x=-m*1.5,n.children[0].position.y+=m*.16;return}if(l==="listener"){let y=s===2?1:0;n.hunt=(n.hunt||0)+(y-(n.hunt||0))*Math.min(1,e*5);let m=n.hunt,u=a(t*23)*a(t*1.7+n.ph)>.75?a(t*61)*.22:0;x((.42+.35*c)*h,(.65+.6*c)*h),n.children[0].position.y=-.07-.06*m+Math.abs(a(f))*.04*h,o("hips",.06),o("spine",.22+.28*m+p*.02,a(f)*.06),o("chest",.2+.14*m,-a(f)*.1*h,u*.3),o("neck",.1-.1*m,a(t*.7+n.ph)*.4*(1-m),a(t*.9)*.25),o("head",-.32-.3*m+u,a(t*1.1+n.ph)*.5*(1-m),a(t*.53)*.45+u);for(let[g,M]of[["L",1],["R",-1]])o("ua"+g,-.15-1.1*m+a(f*M)*.25*h,0,M*(-yi+.12+.1*m)),o("la"+g,-.35-.5*m+a(t*2.1+M)*.06),o("ha"+g,.25+a(t*3+M)*.1,0,M*u);return}if(l==="doll"){let y=Math.floor(n.dist/.85)+(n.seed||0),m=g=>{let M=Math.sin(y*127.1+g*311.7)*43758.5;return(M-Math.floor(M))*2-1};if(n.pose===y&&!n.scare)return;n.pose=y;let u=n.near?1:0;for(let[g,M,C]of[["L",1,1],["R",-1,2]]){let E=m(C*7);o("ul"+g,-.35*E*M*(y%2?1:-1)),o("ll"+g,.15+Math.abs(m(C*9))*.35),o("ua"+g,u?-1.45+m(C)*.2:-.5-m(C)*.9,0,M*(-yi+Math.abs(m(C+3))*.5)),o("la"+g,-.25-Math.abs(m(C+5))*1.2),o("ha"+g,.3*m(C+8),0,m(C+4)*.4)}o("spine",.12+m(11)*.14,m(12)*.2,m(13)*.12),o("chest",.05,m(14)*.2),o("neck",.05,m(15)*.2,m(16)*.3),o("head",-.1+m(17)*.15,m(18)*.3,m(19)*.55);return}if(l==="crawler"){let y=1-(n.stand||0);n.children[0].position.set(0,.5-n.hipY+Math.abs(a(f*1.6))*.04*h,-.35);let m=f*1.7;o("hips",1.38,a(m)*.08,a(m)*.05),o("spine",.12+p*.02,0,a(m)*.12*h),o("chest",.1,0,-a(m)*.15*h),o("neck",-.55),o("head",-.75,a(t*3.1+n.ph)*.25,a(t*7)*a(t*.9)>.6?a(t*47)*.3:a(t*.8)*.3);for(let[u,g,M]of[["L",1,0],["R",-1,Math.PI]]){let C=a(m+M)*h,E=Math.max(0,Math.cos(m+M))*h;o("ua"+u,-1.35-C*.5-E*.25,0,g*(.5+E*.15)),o("la"+u,-.25-E*.3,0,g*-.95),o("ha"+u,-.7,0,0);let I=-C,A=Math.max(0,Math.cos(m+M+Math.PI))*h;o("ul"+u,-1.75-I*.4-A*.3,0,g*.75),o("ll"+u,1.5+A*.5,0,0),o("fo"+u,.5)}return}if(l==="moth"){ks.shroud.userData.t.value=t,n.children[0].position.y=.12+a(t*1.3+n.ph)*.09;let y=s===2?1:0;n.hunt=(n.hunt||0)+(y-(n.hunt||0))*Math.min(1,e*3);let m=n.hunt;o("hips",.15+.15*m),o("spine",.12,a(t*.6)*.1),o("chest",.14),o("neck",.12),o("head",-.15-.3*m+(a(t*31)*a(t*1.3)>.8?.25:0),a(t*.8)*.2,a(t*.47+n.ph)*.5);for(let[u,g]of[["L",1],["R",-1]])o("ua"+u,-.35-.95*m+a(t*1.1+g)*.12,0,g*(.05+a(t*.9+g)*.1)),o("la"+u,-.7+a(t*1.4+g)*.15),o("ha"+u,.5+a(t*2+g)*.2);return}if(l==="shy"){let y=n.fr=(n.fr||0)+((s===1||s===4?1:0)-(n.fr||0))*Math.min(1,e*14),m=a(t*47)*.035*y,u=s===3?1:0;x((.4+.6*c)*h,(.6+.9*c)*h);let g=.25+.55*y;for(let M of"LR")r["ul"+M].rotation.x-=1.1*g,r["ll"+M].rotation.x+=1.8*g,r["fo"+M].rotation.x-=.7*g;n.children[0].position.y=-.2*g+Math.abs(a(f))*.05*h,o("spine",.3+.3*y+.15*u+p*.015,m),o("chest",.22+.15*y,-a(f)*.12*h),o("neck",-.15),o("head",-.4-.15*y+m,s===0?a(t*1.9+n.ph)*a(t*.37)*.9:u?a(t*5)*.25:0,a(t*.8+n.ph)*.15+m*2);for(let[M,C]of[["L",1],["R",-1]])o("ua"+M,G_(-.7,-1.5,y)+a(f*C)*.7*h*u,0,C*(-yi-.1*y+.15)),o("la"+M,-1.7+.5*u-.3*y+m,0,C*-.35*(1-u)),o("ha"+M,.7+a(t*3.3+C)*.1);return}if(l==="guest"){let y=n.hunt=(n.hunt||0)+((s===2||s===3?1:0)-(n.hunt||0))*Math.min(1,e*6),m=n.tilt=(n.tilt||0)+((s===1?1:0)-(n.tilt||0))*Math.min(1,e*1.6),u=y*a(t*53)*.06;x((.35+.45*c)*h,(.55+.8*c)*h),n.children[0].position.y=Math.abs(a(f))*.04*h,o("spine",.03+.22*y+.1*m,0,a(f)*.06*h),o("chest",.02+.12*y,-a(f)*.1*h),o("neck",.06+.15*m,0,.25*m),o("head",.1-.4*y+u,u,.75*m+u*2);for(let[g,M]of[["L",1],["R",-1]])o("ua"+g,-1.35*y-.1*m+a(f*M)*.2*h*y,-M*.55*y,M*(-yi+.04+.12*y)),o("la"+g,-.05-.35*y-.3*m),o("ha"+g,.1+.3*y,0,u*M*3);return}if(l==="orderly"){let y=n.hunt=(n.hunt||0)+((s===2?1:0)-(n.hunt||0))*Math.min(1,e*4);x((.34+.25*c)*h,(.5+.5*c)*h),n.children[0].position.y=-.03+Math.abs(a(f))*.045*h,n.children[0].rotation.z=a(f)*.035*h,o("spine",.1+.14*y+p*.015,a(f)*.08*h),o("chest",.06,-a(f)*.1*h),o("neck",.1),o("head",.02-.1*y,s===2?0:a(t*.8+n.ph)*.5,a(t*.4)*.12),o("uaL",a(f)*.4*h-1.1*y,0,-yi+.22),o("laL",-.3-.4*y),o("uaR",-.55-.25*y,0,yi-.2),o("laR",-.75);let m=n.lanG;m&&(m.parent.rotation.set(1.3+.25*y,0,0),m.rotation.x=a(f*1)*.16*h,m.rotation.z=a(t*1.9)*.06)}}var vc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},W_=new yr(-1,1,1,-1,0,1),Fu=class extends Ct{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},X_=new Fu,Us=class{constructor(e){this._mesh=new pt(X_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,W_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var _c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var R0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ir=class n extends vc{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Qt(r,o,{type:yn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Qt(r,o,{type:yn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Qt(r,o,{type:yn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=R0;this.highPassUniforms=Uo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Uo.clone(_c.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:_c.vertexShader,fragmentShader:_c.fragmentShader,premultipliedAlpha:!0,blending:Rs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new mn,this._fsQuad=new Us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ir.BlurDirectionX=new Fe(1,0);Ir.BlurDirectionY=new Fe(0,1);var ki=4,fs=8,P0="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",bc=class{constructor(e){let t=this.r=new mc({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=As,t.toneMapping=Qn,t.info.autoReset=!1,this.scale=1,this.q=1;let i={type:yn};this.a=new Qt(4,4,{...i,samples:2,depthTexture:new mi(4,4)}),this.b=new Qt(4,4,{...i,depthBuffer:!1}),this.bloom=new Ir(new Fe(4,4),.55,.75,.9),this.fog=new Us(new en({vertexShader:P0,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},tD:{value:null},iP:{value:new st},cW:{value:new st},cam:{value:new V},res:{value:new Fe},t:{value:0},dens:{value:.02},pr:{value:1},ao:{value:1},sP:{value:Array.from({length:ki},()=>new ht)},sD:{value:Array.from({length:ki},()=>new ht)},sC:{value:Array.from({length:ki},()=>new V)},pP:{value:Array.from({length:fs},()=>new ht)},pC:{value:Array.from({length:fs},()=>new V)}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tD; uniform mat4 iP,cW; uniform vec3 cam; uniform vec2 res; uniform float t,dens,pr,ao;
uniform vec4 sP[${ki}],sD[${ki}]; uniform vec3 sC[${ki}]; uniform vec4 pP[${fs}]; uniform vec3 pC[${fs}];
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 vp(vec2 u){vec4 p=iP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return p.xyz/p.w;}
void main(){ vec3 c=texture2D(tC,vUv).rgb, P=vp(vUv); float d=length(P), j=hash(gl_FragCoord.xy+fract(t)*61.);
 if(ao>.5&&d<22.){ vec2 e=1./res; vec3 r=vp(vUv+vec2(e.x,0.))-P,l=P-vp(vUv-vec2(e.x,0.)),u=vp(vUv+vec2(0.,e.y))-P,b=P-vp(vUv-vec2(0.,e.y)); vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b)); float s=0.,R=.55/max(-P.z,.4); 
  for(int i=0;i<10;i++){float a=(float(i)+j)/10.,g=float(i)*2.4+j*6.283; vec2 o=vec2(cos(g),sin(g)*res.x/res.y)*a*R*.6; vec3 v=vp(vUv+o)-P; float q=dot(v,v); s+=max(0.,dot(N,v)-.02-.004*d)*max(0.,1.-q*1.8)/(q+.02);} c*=mix(1.,clamp(1.-s*.17,0.,1.),.95);}
 vec3 rd=normalize((cW*vec4(P,0.)).xyz); float D=min(d,26.); vec3 f=vec3(0.);
 for(int i=0;i<${ki};i++){ if(sP[i].w<=0.)continue; float len=min(sP[i].w,16.); vec3 o=cam-sP[i].xyz; float mx=min(D,length(o)+len),st=mx/12.; float acc=0.; for(int k=0;k<12;k++){ vec3 p=o+rd*st*(float(k)+j); float l=length(p); if(l>len)continue; float ct=dot(p,sD[i].xyz)/max(l,.001); float cone=smoothstep(sD[i].w,mix(sD[i].w,1.,.75),ct); if(cone>0.){acc+=cone*cone/(1.+l*l*.35)*(.35+1.3*n3((p+sP[i].xyz)*2.2+vec3(t*.12,-t*.07,t*.05)));} } f+=sC[i]*acc*st; }
 for(int i=0;i<${fs};i++){ if(pP[i].w<=0.)continue; vec3 o=pP[i].xyz-cam; float b=dot(o,rd),h=sqrt(max(dot(o,o)-b*b,.0))+.12; f+=pC[i]*pP[i].w*(atan((D-b)/h)-atan(-b/h))/h; }
 c=c*exp(-d*dens*1.6)+f*dens; gl_FragColor=vec4(max(c,0.),1.); }`})),this.fin=new Us(new en({vertexShader:P0,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},t:{value:0},exp:{value:1},hurt:{value:0},fear:{value:0},fade:{value:0},lock:{value:0},asp:{value:1},gray:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform float t,exp,hurt,fear,fade,lock,asp,gray;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){ vec2 u=vUv-.5; float r2=dot(u,u); u*=1.+r2*(-.05-.04*fear); vec2 w=u+.5; w.x+=sin(w.y*24.+t*9.)*.0012*fear*fear+(h(vec2(floor(w.y*90.),floor(t*24.)))-.5)*.05*step(.93,h(vec2(floor(w.y*14.),floor(t*18.))))*hurt; vec2 o=u*(.0022+.006*fear+.012*hurt)*(r2*3.+.15);
 vec3 c=vec3(texture2D(tC,w+o).r,texture2D(tC,w).g,texture2D(tC,w-o).b)*exp; c=aces(c*1.1);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.86-gray*.8); c=mix(c*vec3(.93,1.,1.05),c*vec3(1.04,1.,.94),smoothstep(0.,.55,l));
 c*=1.-smoothstep(.12,.62,r2*(1.+.7*fear))*.85; c=mix(c,vec3(.32,.0,.0)*(l+.12),hurt*smoothstep(.02,.4,r2)); 
 c=pow(max(c,0.),vec3(1./2.2)); float g=h(gl_FragCoord.xy+fract(t*7.)*431.)-.5; c+=g*mix(.062,.02,smoothstep(0.,.6,l));
 if(lock>0.){vec2 q=(vUv-.5)*vec2(asp,1.); float s=0.; for(int i=0;i<6;i++){float y=.2-float(i)*.075; s=max(s,(1.-smoothstep(.012,.021,abs(q.y-y)))*(1.-smoothstep(.55,.585,abs(q.x))));} c*=mix(1.,s,lock);}
 gl_FragColor=vec4(c*(1.-fade),1.); }`})),this.resize()}resize(){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,1.5)*this.scale;this.r.setPixelRatio(1);let s=Math.max(4,e*i|0),r=Math.max(4,t*i|0);this.r.setSize(s,r,!1),this.a.setSize(s,r),this.b.setSize(s,r),this.bloom.setSize(s,r),this.fog.material.uniforms.res.value.set(s,r),this.fin.material.uniforms.asp.value=e/t}render(e,t,i,s){let r=this.r,o=this.fog.material.uniforms,a=this.fin.material.uniforms;r.info.reset(),r.setRenderTarget(this.a),r.clear(),r.render(e,t),o.tC.value=this.a.texture,o.tD.value=this.a.depthTexture,o.iP.value.copy(t.projectionMatrixInverse),o.cW.value.copy(t.matrixWorld),o.cam.value.setFromMatrixPosition(t.matrixWorld),o.t.value=i%100,o.ao.value=this.q,r.setRenderTarget(this.b),this.fog.render(r),this.bloom.render(r,null,this.b,s,!1),a.tC.value=this.b.texture,a.t.value=i%100,r.setRenderTarget(null),this.fin.render(r)}};var I0=`(()=>{var{sin:m,cos:a0,exp:B,PI:T,random:v,tanh:t0,min:F,max:E,abs:S0,floor:h0,tan:R0}=Math,O=T*2,e=(t,o)=>t+v()*(o-t),u=t=>new Float32Array(E(1,t*44100|0)),V=t=>typeof t=="function"?t:()=>t,b=t=>{let o=u(t);for(let r=0;r<o.length;r++)o[r]=v()*2-1;return o},n=(t,o,r=1,s=0)=>{let c=s*44100|0,l=F(o.length,t.length-c);for(let f=0;f<l;f++)t[c+f]+=o[f]*r;return t},C=(t,o)=>{for(let r=0;r<t.length;r++)t[r]*=o(r/44100);return t},p=(t,o)=>{let r=0;for(let s=0;s<t.length;s++){let c=s/44100;for(;r<o.length-2&&c>o[r+1][0];)r++;let[l,f]=o[r],[i,w]=o[r+1],R=E(0,F(1,(c-l)/(i-l||1))),h=R*R*(3-2*R);t[s]*=f+(w-f)*h}return t},d0=(t,o,r=.001)=>C(t,s=>F(1,s/r)*B(-s/o));function s0(t,o,r,s=.7){let c=V(r),l=new Float32Array(t.length),f=0,i=0,w=0,R=1/s,h=0,g=0,H=0;for(let q=0;q<t.length;q++){q&15||(w=R0(T*F(.45,E(12,c(q/44100))/44100)),h=1/(1+w*(w+R)),g=w*h,H=w*g);let M=t[q]-i,K=h*f+g*M,z=i+g*f+H*M;f=2*K-f,i=2*z-i,l[q]=o==="lp"?z:o==="bp"?K*R:t[q]-R*K-z}return l}var S=(t,o,r)=>s0(t,"lp",o,r),X=(t,o,r)=>s0(t,"hp",o,r),y=(t,o,r)=>s0(t,"bp",o,r);function d(t,o,r=0){let s=new Float32Array(t.length+(r*44100|0));for(let[c,l,f]of o){if(c>44100*.45)continue;let i=B(-1/(l*44100)),w=2*i*a0(O*c/44100),R=i*i,h=f*(1-R)*6,g=0,H=0;for(let q=0;q<s.length;q++){let M=w*g-R*H+(q<t.length?t[q]:0)*h;H=g,g=M,s[q]+=M}}return s}var a=(t=.004)=>d0(b(t*5),t,2e-4),D=(t,o,r,s=1.4)=>Array.from({length:o},(c,l)=>[t*(1+l*e(.55,.75)*s+l*l*.035)*e(.97,1.03),r/(1+l*.22)*e(.6,1.2),e(.4,1)/(1+l*.12)]);function G(t,o,r=.15,s=1){let c=u(t),l=V(o),f=V(s),i=0,w=1,R=0;for(let h=0;h<c.length;h++){let g=h/44100;if(R>0){R--;continue}if(i+=l(g)/44100*(1+(v()-.5)*r*6),i>=1){i-=1,w=.75*w+.25*e(.2,1.5);let H=w*f(g),q=e(6,22)|0;for(let M=0;M<q&&h+M<c.length;M++)c[h+M]+=H*(1-M/q)*(M&1?-.55:1)*e(.6,1);v()<r*.06&&(R=e(.004,.035)*44100)}}return c}var A=(t,o=e(0,99))=>r=>.5+.5*m(r*t+o)*a0(r*t*.617+o*2)*.7+.15*m(r*t*2.71+o*3);function L(t,{f0:o=110,jit:r=.02,rough:s=0,breath:c=.3,voice:l=1,form:f,drive:i=1,sub:w=0}){let R=u(t),h=V(o),g=V(s),H=V(c),q=V(l),M=0,K=0,z=0,$=1,x=0;for(let P=0;P<R.length;P++){let N=P/44100,I=g(N);P&63||(K=K*.9+(v()-.5)*r),M+=h(N)*(1+K)/44100,M>=1&&(M-=1,z++,$=1-I*v()*.9,w&&z&1&&($*=1-w));let J=M<.6?m(T*M/.6)**2*(M/.6):0,w0=J-(M>.55&&M<.62?.9:0);x=x*.3+(v()*2-1)*.7,R[P]=(w0*$*q(N)+x*H(N)*(.45+.55*J))*1}let W=u(t);for(let[P,N,I]of f)n(W,y(R,P,N),I);if(i>1)for(let P=0;P<W.length;P++)W[P]=t0(W[P]*i);return W}function k(t,o=.2){let r=0,s=0;for(let h=0;h<t.length;h++){let g=t[h];r=g-s+.9965*r,s=g,t[h]=r}let c=44100*.06|0,l=0,f=1e-9,i=1e-9;for(let h=0;h<t.length;h++)l+=t[h]*t[h],h>=c&&(l-=t[h-c]*t[h-c]),f=E(f,l/F(c,t.length)),i=E(i,S0(t[h]));let w=F(o/Math.sqrt(f),.98/i),R=F(t.length>>2,44100*.012|0);for(let h=0;h<t.length;h++)t[h]*=w;for(let h=0;h<R;h++)t[t.length-1-h]*=h/R;return t}var j=(t,o,r=1)=>{let s=u(o*5),c=0;for(let l=0;l<s.length;l++){let f=l/44100;c+=t*(1+1.1*B(-f/.012))/44100,s[l]=m(O*c)*B(-f/o)*F(1,f/.0015)*r}return s},U=(t,o,r=1800,s=6500)=>{let c=u(t+.02);for(let l=0;l<o;l++)n(c,d(a(4e-4),[[e(r,s),e(8e-4,.003),1]]),e(.1,1)**2,v()**1.4*t);return c},o0=(t,o,r)=>{let s=u(r*5),c=0;for(let l=0;l<s.length;l++){let f=l/44100;c+=t*(1+o*f/r)/44100,s[l]=m(O*c)*B(-f/r)*F(1,f/.001)}return s},Z=()=>{let t=u(.16);return n(t,d(a(8e-4),[[1350,.012,1],[2870,.009,.8],[4300,.006,.6],[620,.016,.7]]),.8),n(t,d(a(9e-4),[[980,.014,1],[2210,.01,.8],[3900,.005,.5]]),1,.055),n(t,j(170,.018),.25,.056),t};function r0(t){let o=u(.42),r=t?.3:1,s=e(.065,.095),c=e(.92,1.08);n(o,j(78*c,.03),.95*r),n(o,S(a(.006),900*c),1.6*r),n(o,d(a(.0012),[[245*c,.018,1],[410*c,.013,.8],[830*c,.007,.55],[1650*c,.004,.35]]),.7*r);let l=p(y(b(.17),f=>1500+1800*f/.17,.8),[[0,0],[.03,.5],[.07,1],[.17,0]]);return n(o,l,t?.16:.1,.02),n(o,S(a(.005),1500),.55*r,s),n(o,d(a(.001),[[520*c,.009,1],[1300*c,.005,.6]]),.3*r,s),n(o,U(.17,t?16:26),t?.13:.2,.008),o}function n0(){let t=u(.75);n(t,p(S(b(.3),o=>2800*B(-o*7)+500),[[0,0],[.012,1],[.09,.4],[.3,0]]),.5);for(let o=0;o<34;o++)n(t,o0(e(380,1700),e(.1,.7),e(.006,.022)),e(.04,.22),.02+v()**1.8*.5);return n(t,j(90,.03),.5),t}function c0(t,o){let r=A(e(5,8)),s=A(e(9,14)),c=o?e(120,175):e(62,95),l=g=>{let H=g/t;return c*(.55+1.5*m(T*F(1,H*1.08))**.8*(.55+.75*r(g))+.25*s(g))},f=g=>{let H=g/t;return E(0,s(g)*1.5-.28)*F(1,H*14)*F(1,(1-H)*7)},i=G(t,l,o?.05:.1,f),w=e(.93,1.08),h=d(i,(o?[[410,.03,.7],[905,.035,1],[1480,.03,.9],[2350,.024,.8],[3380,.015,.5],[4700,.01,.3]]:[[215,.012,.8],[398,.014,1],[640,.013,1],[985,.011,.85],[1480,.008,.6],[2260,.006,.45],[3300,.004,.25]]).map(g=>[g[0]*w,g[1],g[2]]),.15);return n(h,C(y(b(t),g=>l(g)*9,1.1),f),.035),h}var u0=t=>{let o=e(.95,1.25),r=u(o+.5);return n(r,k(Z()),.55),n(r,k(c0(o,t)),.8,.13),n(r,j(68,.05),.12,o+.1),r},i0=t=>{let o=e(.4,.55),r=u(o+1);n(r,k(c0(o,t)),.5);let s=o-.02;return n(r,k(t?n(d(a(.002),D(150,14,.16),.7),j(62,.07),.8):n(d(a(.003),[[92,.05,1],[148,.04,.9],[236,.03,.7],[410,.018,.5],[760,.01,.3]],.3),j(70,.05),.7)),1,s),n(r,k(Z()),.4,s+.02),r};function Q(t,o){let r=t?o?.52:1.15:o?.68:1.5,s=b(r),c=t?.62:.24,l=e(1.5,2.4),f=A(e(26,40)),i=e(.95,1.06),w=u(r),R=t?[[g=>(560+260*g/r)*i,3,.55],[g=>(1450+420*g/r)*i,5.5,1.1],[2650*i,6,.6],[4e3*i,4,.22]]:[[g=>(620-170*g/r)*i,3.4,1.1],[g=>(1240-300*g/r)*i,5,.9],[2380*i,6,.28],[3500*i,4,.07]];for(let[g,H,q]of R)n(w,y(s,g,H),q*(o?1:.8));let h=p(C(w,g=>.82+.3*f(g)),[[0,0],[r*c*.55,.5],[r*c,1],[r*(c+.3*(1-c)),t?.6:.55],[r,0]]);return!t&&o&&n(h,p(L(r,{f0:g=>118-26*g/r,voice:.5,breath:.6,rough:.5,form:[[540,5,1],[1050,7,.5],[2300,8,.15]]}),[[0,0],[.08,1],[r*.55,.25],[r,0]]),.16),X(S(S(h,t?o?5200:3e3:o?3600:2200),7e3),160)}var e0=(t,o)=>d(a(6e-4),[[t,o,1],[t*2.003,o*.5,.5],[t*2.98,o*.35,.3],[t*4.21,o*.2,.22],[t*5.42,o*.13,.14]],o*4);function Y(t,o,{att:r=.4,rel:s=.5,cut:c=1400,trem:l=0,scr:f=.02,n:i=4,gl:w=0}={}){let R=u(o);for(let H of t)for(let q=0;q<i;q++){let M=1+e(-.007,.007),K=e(4.6,6.2),z=e(0,6),$=e(.002,.005),x=e(11,14.5),W=e(0,6),P=v(),N=u(o);for(let I=0;I<N.length;I++){let J=I/44100;P+=H*M*(1+$*m(O*K*J+z)+w*J/o)/44100,P-=h0(P),N[I]=(P*2-1+(v()-.5)*f*6)*(l?1-l*(.5+.5*m(O*x*J+W)):1)}n(R,N,.3)}let h=S(R,V(c),.8),g=n(y(h,290,1.4),y(h,1150,1.2),.55);return p(n(g,h,.5),[[0,0],[r,1],[E(r,o-s),.9],[o,0]])}var _=(t,o,r,s,c=.5)=>p(L(t,{f0:l=>o+(r-o)*m(T*F(1,l/t*.8))+40*m(l*41),jit:.09,rough:.75,breath:c,sub:.45,form:[[l=>720+380*m(T*l/t),3,1],[l=>1500+500*m(T*l/t),4,.9],[2900,5,.8],[4100,4,.45]],drive:s}),[[0,0],[.05,1],[t*.7,.8],[t,0]]),l0={step:[8,()=>r0(!1)],soft:[6,()=>r0(!0)],wet:[6,()=>n(n0(),r0(!1),.5)],doorO:[4,()=>u0(!1)],doorC:[3,()=>i0(!1)],doorOM:[4,()=>u0(!0)],doorCM:[3,()=>i0(!0)],slam:[3,()=>{let t=u(1.6);n(t,k(n(d(a(.004),[[58,.12,1],[91,.1,1],[147,.07,.8],[262,.04,.6],[520,.02,.4]],.8),j(48,.13),1.2)),1),n(t,k(d(a(.001),D(380,9,.09),.4)),.3,.03);for(let o=0;o<6;o++)n(t,Z(),e(.05,.25),.09+o*e(.05,.08));return t}],inhS:[3,()=>Q(!0,!1)],exhS:[3,()=>Q(!1,!1)],inhH:[5,()=>Q(!0,!0)],exhH:[5,()=>Q(!1,!0)],cloth:[4,()=>{let t=e(.5,.8),o=A(21);return p(C(y(b(t),r=>1300+900*o(r*.6),.6),r=>.15+o(r)**2),[[0,0],[.06,1],[t*.5,.5],[t,0]])}],wood:[4,()=>{let t=u(.5),o=e(.88,1.15);for(let r=0;r<2;r++){let s=r*e(.05,.1);n(t,d(a(.0015),[[210*o,.03,1],[465*o,.022,.8],[930*o,.012,.5],[1750*o,.006,.3]]),1-r*.35,s),n(t,j(95*o,.025),.6-r*.2,s)}return n(t,U(.15,14),.15),t}],wheel:[6,()=>{let t=e(.75,.95),o=A(9),r=e(.9,1.1),s=p(S(b(t),c=>260+220*o(c)),[[0,0],[.15,.7],[t*.6,.7],[t,0]]);n(s,p(d(G(t,c=>46*r+30*o(c),.03,c=>E(0,o(c*1.3)*1.5-.75)),[[1450*r,.02,1],[2320*r,.014,.7],[3650*r,.008,.35]]),[[0,0],[.12,1],[t-.15,1],[t,0]]),.35);for(let c=0;c<3;c++)n(s,d(a(6e-4),[[e(700,1100),.01,1],[e(2100,3e3),.005,.6]]),e(.15,.4),e(.05,t-.1));return s}],crash:[4,()=>{let t=u(2);n(t,k(d(a(.002),D(e(170,230),22,.28,1.1),.9)),1),n(t,j(70,.05),.8);let o=.06;for(let r=0;r<7;r++)o+=e(.04,.16),n(t,d(a(.001),D(e(350,900),9,.09,1.2),.3),e(.15,.6)*B(-r*.25),o);return t}],knock:[3,()=>{let t=u(2.8),o=e(82,96);for(let r=0;r<3;r++){let s=r*e(.27,.33);n(t,k(d(a(.003),D(o,18,.5,.95),1.5)),.9-r*.1,s),n(t,j(58,.07),.7,s)}return t}],splash:[3,()=>{let t=u(1.8);n(t,n0(),1),n(t,n0(),.7,e(.15,.25));let o=A(8);n(t,p(C(S(b(1.5),900),r=>o(r)),[[0,0],[.1,.5],[.6,.2],[1.5,0]]),.4);for(let r=0;r<9;r++)n(t,o0(e(420,1e3),e(.3,.7),e(.012,.025)),e(.15,.5),e(.2,1.4));return t}],water:[3,()=>{let o=A(13),r=p(C(n(y(b(2.7),1900,.5),S(b(2.7),480),.9),s=>.7+.4*o(s)),[[0,0],[.3,1],[2.7-.35,1],[2.7,0]]);for(let s=0;s<90;s++)n(r,o0(e(380,1500),e(.2,.7),e(.004,.012)),e(.1,.5),e(.05,2.7-.1));return r}],rummage:[5,()=>{let t=u(1),o=A(17);n(t,p(C(y(b(.9),2100,.6),r=>o(r)**2),[[0,0],[.1,1],[.9,0]]),.5);for(let r=0;r<6;r++)n(t,d(a(.001),[[e(260,700),.015,1],[e(1100,2600),.008,.7]]),e(.2,.7),e(.02,.8));return t}],crank:[3,()=>{let t=u(1.1),o=e(.92,1.08);n(t,S(d(G(.8,r=>30+45*r,.08),[[120*o,.03,1],[310*o,.02,.8],[760*o,.01,.5]]),1800),1);for(let r=0;r<4;r++)n(t,j(62+r*5,.05),.7,.1+r*.2);return t}],engine:[2,()=>{let o=u(2.9),r=[];for(let s=0;s<2.9-.12;s+=e(.052,.058))r.push(s);for(let[s,c]of r.entries())n(o,j(s%2?58:66,.022),e(.7,1),c),n(o,S(a(.004),700),e(.8,1.3),c);return n(o,d(C(b(2.9),()=>.02),[[118,.2,1],[237,.1,.7],[470,.05,.4]]),1.2),p(o,[[0,0],[.25,1],[2.9-.3,1],[2.9,0]])}],heart:[2,()=>{let t=u(.6);return n(t,j(44,.05)),n(t,S(a(.01),160),1.2),n(t,j(52,.035),.65,.23),n(t,S(a(.007),200),.7,.23),S(t,210)}],click:[3,()=>{let t=u(.12);return n(t,d(a(4e-4),[[2600,.004,1],[4700,.003,.7],[1200,.006,.6]])),n(t,d(a(4e-4),[[3300,.003,1],[1700,.005,.7]]),.6,e(.022,.035)),t}],pick:[4,()=>{let t=u(.4),o=A(30);return n(t,p(C(y(b(.32),2300,.7),r=>.3+o(r)),[[0,0],[.05,1],[.13,.3],[.2,.7],[.32,0]]),.3),n(t,d(a(8e-4),[[e(600,900),.012,1],[e(1700,2300),.008,.6]]),.5,.03),t}],locker:[3,()=>{let t=u(1.5);return n(t,k(d(a(.0015),D(e(120,150),26,.22,1.1),.9)),.9),n(t,k(c0(.35,!0)),.3,.12),n(t,k(d(a(.002),D(e(100,130),22,.3,1.1),.9)),1,.47),n(t,k(Z()),.35,.5),t}],glass:[3,()=>{let t=u(1.5);n(t,d0(X(b(.09),2500),.014),.9),n(t,j(210,.012),.4);for(let o=0;o<75;o++){let r=e(2100,9500);n(t,d(a(2e-4),[[r,e(.006,.05),1],[r*e(1.4,1.9),e(.004,.02),.5]],.15),e(.1,1)**2*1.5,o<24?v()*.03:.03+v()**1.7*.85)}return t}],flare:[2,()=>{let o=A(23),r=p(C(X(b(3),s=>1100+2600*B(-s*4)),s=>.5+.7*o(s)),[[0,0],[.04,1],[.35,.5],[2,.3],[3,0]]);n(r,p(y(b(.25),2900,2),[[0,0],[.05,.8],[.25,0]]),1);for(let s=0;s<60;s++)n(r,U(.01,2,900,5e3),e(.4,1.6),v()*2.6);return r}],candle:[2,()=>{let t=u(1.6),o=A(60);return n(t,p(C(y(b(.26),r=>3e3+3500*r,1.1),r=>.3+o(r)),[[0,0],[.05,1],[.2,.8],[.26,0]]),.8),n(t,p(S(b(1.1),r=>900+2600*B(-r*6)),[[0,0],[.07,1],[.3,.35],[1.1,0]]),.8,.22),n(t,U(1,24,800,4e3),.5,.25),t}],valve:[3,()=>{let o=A(6),r=e(260,330),s=G(.95,l=>r*(.8+.5*o(l)),.035,l=>E(0,o(l*1.6)*1.4-.2)),c=d(s,[[690,.05,1],[1130,.06,1],[1870,.05,.8],[2790,.04,.6],[4100,.02,.3]],.25);return n(c,S(C(b(.95),o),260),.15),p(c,[[0,0],[.08,1],[.95*.8,.8],[.95+.25,0]])}],steam:[2,()=>{let o=A(17),r=p(C(n(X(b(3.2),2200),y(b(3.2),s=>5200-900*s,1.6),.9),s=>.8+.3*o(s)),[[0,0],[.05,1],[1.1,.7],[3.2,0]]);return n(r,k(d(a(.002),D(210,12,.2),.4)),.5),r}],insert:[2,()=>{let t=u(1.9);n(t,k(d(a(.0012),[[330,.03,1],[720,.02,.9],[1610,.012,.7],[3100,.006,.4]],.1)),.8),n(t,j(95,.05),.5,.07),n(t,k(Z()),.7,.07);let o=u(1.6);for(let r=0;r<o.length;r++){let s=r/44100;o[r]=t0(3*m(O*50*s))*.5+m(O*100*s)*.6+m(O*300*s)*.16}n(t,p(o,[[0,0],[.2,.8],[.8,.45],[1.6,0]]),.22,.12);for(let r=0;r<9;r++)n(t,U(.02,6),1.2,.1+v()*.25);return t}],zap:[4,()=>{let t=u(.4),o=0;for(;o<.3;)n(t,U(.012,9,1500,9e3),e(.4,1.4),o),n(t,y(a(.002),3500,1),.5,o),o+=v()<.7?.01:e(.02,.08);return t}],bang:[5,()=>{let t=u(4);return n(t,S(d(a(.005),D(e(48,80),24,1.1,1),3),e(420,800))),n(t,j(e(38,52),.16),1.2),v()<.5&&n(t,S(d(a(.004),D(e(60,100),16,.7,1),2),500),.5,e(.25,.7)),t}],groan:[4,()=>{let t=e(2.6,3.8),o=A(2.2),r=e(24,40),s=G(t,c=>r*(.6+1.1*o(c)),.05,c=>o(c*.7));return p(S(d(s,D(e(62,95),14,.16,1),.6),900),[[0,0],[t*.3,1],[t*.7,.7],[t+.6,0]])}],drip:[5,()=>{let t=u(.5),o=e(700,1250);return n(t,d(a(4e-4),[[o*2.7,.004,1]]),.3),n(t,o0(o,e(.25,.6),e(.016,.03)),1,.006),v()<.6&&n(t,o0(o*1.5,.5,.012),.35,e(.05,.1)),t}],whisper:[5,()=>{let t=u(2.2),o=.05;for(;o<1.8;){let r=e(.09,.24),s=b(r),c=e(420,850),l=e(1100,2400),f=u(r);if(v()<.35)n(f,y(s,e(5e3,6800),2),1.1);else for(let[i,w,R]of[[c,4,.8],[l,5,1],[2900,5,.5]])n(f,y(s,h=>i*(1+.25*h/r),w),R);n(t,p(f,[[0,0],[r*.3,1],[r,0]]),e(.4,1),o),o+=r*e(.75,1.1)+(v()<.22?.2:0)}return t}],heal:[2,()=>{let t=u(2),o=A(26);return n(t,p(C(y(b(.7),1900,.6),r=>.2+o(r)),[[0,0],[.1,1],[.4,.6],[.7,0]]),.35),n(t,k(Q(!1,!1)),.8,.5),t}],burn:[3,()=>{let t=A(40),o=p(C(X(b(.5),1800),r=>.3+t(r)),[[0,0],[.05,1],[.5,0]]);return n(o,U(.42,50,900,5e3),1.6),o}],lisClick:[6,()=>{let t=u(1.5),o=0,r=e(.13,.2);for(;o<1.2;){let s=e(.9,1.12);n(t,d(a(7e-4),[[980*s,.006,1],[1740*s,.005,.9],[2900*s,.003,.5],[420*s,.009,.6]]),e(.6,1),o),o+=r,r=E(.028,r*e(.68,.97)),v()<.06&&(o+=.25)}return n(t,p(L(1.2,{f0:34,rough:.8,voice:.7,breath:.5,form:[[480,3,1],[1100,4,.6]]}),[[0,0],[.4,1],[1.2,0]]),.1),t}],lisHunt:[3,()=>n(_(1.5,230,560,3.2),_(1.5,118,270,2.5),.7)],doll:[5,()=>{let t=e(.28,.5),o=A(9),r=G(t,l=>150+160*o(l),.12,o),s=e(.9,1.12),c=d(r,[[1180*s,.012,.8],[2140*s,.014,1],[3370*s,.01,.8],[5200*s,.006,.4]],.2);return n(c,d(a(5e-4),[[1720*s,.03,1],[2950*s,.02,.7],[4600*s,.012,.4]],.2),1.4,t*.9),c}],dollhum:[2,()=>{let t=u(6.5);return[659.3,523.3,587.3,440,493.9,415.3,440].forEach((o,r)=>n(t,e0(o*2*(1+e(-.006,.004)),.55),.8-r*.05,r*.52+r*r*.035)),t}],crawl:[5,()=>{let t=u(1.3),o=.02;for(;o<1.15;)n(t,d(a(5e-4),[[e(1500,2600),.005,1],[e(3200,5200),.003,.7],[e(300,500),.008,.6]]),e(.4,1),o),v()<.5&&n(t,p(y(b(.05),e(2500,4500),2),[[0,0],[.01,1],[.05,0]]),.35,o),o+=v()<.2?e(.13,.24):e(.035,.075);return t}],crawlRasp:[4,()=>p(L(1.7,{f0:o=>27+12*m(o*2.4),jit:.2,rough:.9,voice:1,breath:o=>.5+.3*m(o*5),form:[[390,3,1],[980,4,.8],[2250,5,.6],[3600,4,.3]],drive:2}),[[0,0],[.35,1],[1.1,.7],[1.7,0]])],crawlHunt:[3,()=>n(_(1.05,420,760,4,.9),p(y(b(1),t=>5200-2600*t,1.5),[[0,0],[.04,1],[1,0]]),.35)],moth:[4,()=>{let o=u(2.4),r=S(b(2.4),1500),s=A(3),c=e(19,25),l=0;for(let f=0;f<o.length;f++){let i=f/44100;l+=c*(.85+.4*s(i))/44100;let w=l%1;o[f]=r[f]*(w<.3?m(T*w/.3):.06)*(.4+s(i))}return n(o,L(2.4,{f0:f=>71+5*m(f*3),rough:.4,voice:.6,breath:.5,form:[[330,4,1],[760,5,.5]]}),.3),p(o,[[0,0],[.5,1],[1.7,.8],[2.4,0]])}],mothHunt:[3,()=>{let o=u(2.2);for(let r of[196,207.6,293.7,311])n(o,L(2.2,{f0:s=>r*(1+.03*m(s*4+r)+.06*s),rough:.3,voice:.6,breath:1,form:[[620,5,1],[1250,6,.8],[2800,5,.5]]}),.5);return p(o,[[0,0],[.6,1],[1.5,.8],[2.2,0]])}],ordBreath:[4,()=>{let t=u(3.1);return n(t,k(S(Q(!0,!1),1300)),.7),n(t,p(L(1.6,{f0:o=>68-12*o,rough:.6,voice:.55,breath:.9,form:[[310,3,1],[700,4,.7],[1500,5,.25]]}),[[0,0],[.2,1],[.9,.5],[1.6,0]]),.9,1.35),S(t,1500)}],ordHunt:[3,()=>{let o=p(L(1.6,{f0:r=>72+48*m(T*r/1.6),jit:.08,rough:.7,sub:.5,breath:.6,form:[[r=>380+260*m(T*r/1.6),3,1],[980,4,.9],[2300,5,.4]],drive:4}),[[0,0],[.09,1],[1,.8],[1.6,0]]);return S(o,2600)}],ostep:[5,()=>{let t=u(.95);n(t,j(46,.085),1.3),n(t,S(a(.012),420),2.2),n(t,d(a(.002),[[130,.035,1],[240,.02,.6]]),.8),n(t,U(.25,30,900,4200),.3,.02);let o=.06;for(let r=0;r<9;r++){let s=e(2300,5200);n(t,d(a(3e-4),[[s,.035,1],[s*1.53,.02,.6]],.12),e(.06,.22),o),o+=e(.02,.085)}return t}],ratSqueak:[5,()=>{let t=u(.5),o=.005,r=1+(v()*3|0);for(let s=0;s<r;s++){let c=e(.05,.12),l=e(2600,3900),f=u(c),i=0;for(let w=0;w<f.length;w++){let R=w/f.length;i+=l*(1+.45*m(T*R)-.25*R+.02*m(R*90))/44100,f[w]=m(O*i)+.35*m(O*i*2)+.12*(v()*2-1)}n(t,p(f,[[0,0],[c*.2,1],[c*.7,.7],[c,0]]),e(.6,1),o),o+=c+e(.02,.06)}return t}],scurry:[5,()=>{let t=u(.42),o=0;for(;o<.36;)n(t,d(a(3e-4),[[e(1900,3400),.004,1],[e(4200,6500),.002,.6],[e(500,800),.005,.3]]),e(.3,1),o),o+=e(.014,.034);return t}],roach:[3,()=>{let t=u(1.9);for(let o=0;o<230;o++)n(t,d(a(15e-5),[[e(3500,9e3),e(8e-4,.002),1]]),e(.1,1)**2,v()**1.5*1.7);return n(t,p(X(b(1.6),5200),[[0,0],[.08,1],[.5,.4],[1.6,0]]),.05),t}],shy:[4,()=>{let t=u(1.5),o=.02,r=2+(v()*2|0);for(let s=0;s<r;s++){let c=e(.22,.4),l=e(380,480);n(t,p(L(c,{f0:f=>l*(1.12-.3*f/c)+14*m(f*46),jit:.05,voice:.55,breath:.7,form:[[780,5,1],[1550,6,.7],[3300,6,.3]]}),[[0,0],[c*.3,1],[c,0]]),1-s*.18,o),o+=c+e(.05,.14)}return t}],shyYelp:[4,()=>{let t=e(.4,.6),o=e(560,700);return p(L(t,{f0:r=>o*(1+.8*m(T*F(1,r/t*1.25))**.6)+25*m(r*90),jit:.07,rough:.3,voice:1,breath:.5,form:[[r=>900+500*m(T*r/t),4,1],[2100,5,.8],[3500,5,.5]],drive:1.8}),[[0,0],[.025,1],[t*.6,.7],[t,0]])}],patter:[5,()=>{let t=u(.2),o=e(.9,1.15);return n(t,j(135*o,.014),.7),n(t,S(a(.005),1700*o),1.2),n(t,y(a(.007),950*o,1.5),.6,.006),t}],guestSee:[3,()=>{let t=u(3.6);return n(t,k(Y([554.4,587.3,830.6,880,1244.5,1318.5],2.9,{att:.006,rel:2.1,cut:o=>7500*B(-o*1.5)+700,trem:.35,scr:.12,n:2,gl:-.05})),1),n(t,k(n(j(39,.33),S(a(.02),900),2.4)),1.05),n(t,k(d(a(.002),D(e(170,210),16,.5,1.2),1.4)),.45),n(t,k(p(y(b(.7),o=>900+1700*o,2.2),[[0,0],[.5,1],[.7,0]])),.22,.1),t}],guestWarn:[3,()=>{let o=p(L(1.9,{f0:r=>31-7*r/1.9,jit:.25,rough:.85,voice:1,breath:.22,form:[[430,4,1],[1080,5,.75],[2450,6,.4]],drive:2}),[[0,0],[.3,1],[1.3,.8],[1.9,0]]);for(let r=0;r<6;r++)n(o,d(a(8e-4),[[e(500,900),.007,1],[e(1500,2400),.004,.8]]),e(.3,.9),.15+r*e(.12,.2));return o}],guestHunt:[3,()=>n(n(_(1.45,300,690,4,.7),_(1.45,96,170,3.5),.8),p(y(b(1.4),2600,1.2),[[0,0],[.05,1],[1.4,0]]),.25)],scare:[3,()=>{let t=u(2.4);return n(t,k(n(_(1.3,330,820,5,.8),_(1.3,150,340,4),.8)),1),n(t,k(n(j(41,.28),S(a(.03),700),2)),1.1),n(t,k(Y([311,329.6,466,493.9,740,784],1.9,{att:.02,rel:1.1,cut:5200,trem:.5,scr:.09,n:2,gl:.05})),.75),t}],sting:[2,()=>{let t=u(4);return n(t,k(n(j(36,.4),S(a(.02),300),2)),.9),n(t,k(Y([55,58.3,82.4,87.3,116.5],3.8,{att:.06,rel:2.8,cut:o=>1700*B(-o*.8)+250,scr:.05,n:3})),.8),t}],power:[1,()=>{let t=u(8.5);n(t,k(d(a(.003),D(75,20,.5,1),1.5)),1);let o=u(8.3),r=0;for(let s=0;s<o.length;s++){let c=s/44100,l=100*(1-B(-c*1.6));r+=l/44100,o[s]=m(O*r)+.5*m(O*r*2)+.3*m(O*r*3.01)}n(t,p(o,[[0,0],[1.4,1],[6,.7],[8.3,0]]),.07);for(let s=0;s<4;s++){let l=u(1.25),f=0;for(let i=0;i<l.length;i++){let w=i/44100;f+=(310+190*m(T*F(1,w/1.25))**.7)/44100,l[i]=t0(2.5*m(O*f))+.3*t0(3*m(O*f*1.006))}n(t,p(n(y(l,950,1.3),y(l,1900,2),.7),[[0,0],[.12,1],[1,.8],[1.25,0]]),.22,1.3+s*1.75)}return t}],lift:[1,()=>{let o=A(4),r=u(6),s=0;for(let c=0;c<r.length;c++){let l=c/44100;s+=(26+22*F(1,l/1.6))/44100,r[c]=(t0(2*m(O*s))*.5+m(O*s*3.02)*.25+m(O*s*7.1)*.08)*(.8+.3*o(l))}n(r,C(S(b(6),340),o),.7);for(let c=0;c<16;c++)n(r,S(Z(),1900),e(.1,.4),.4+c*.33+e(0,.08));return n(r,k(d(a(.003),D(85,18,.4,1),1)),.8),p(r,[[0,1],[.1,1],[4.6,1],[6,0]])}],ding:[1,()=>n(e0(988,.7),e0(784,.9),.8)],win:[1,()=>{let t=u(9);return[[130.8,196,261.6,329.6],[174.6,220,261.6,349.2],[130.8,196,329.6,392]].forEach((o,r)=>n(t,Y(o,4,{att:1.2,rel:1.8,cut:1900,n:3,scr:.02}),.5,r*2.4)),t}],mTaiko:[3,()=>{let t=u(1.3);return n(t,j(e(50,56),.2),1.2),n(t,d(a(.005),[[84,.1,1],[133,.07,.7],[210,.04,.5]],.4),.9),n(t,S(a(.004),1500),.8),t}],mTick:[3,()=>n(n(u(.25),d(a(.001),[[e(700,800),.012,1],[1650,.009,.7],[2600,.006,.4]])),S(a(.003),2600),.3)],mStac:[3,()=>Y([55,110],.34,{att:.012,rel:.24,cut:t=>2300*B(-t*7)+300,scr:.08,n:4})],mBrass:[2,()=>{let o=u(2.2);for(let r of[55,82.4,110,116.5])for(let s=0;s<2;s++){let c=v(),l=r*(1+e(-.004,.004));for(let f=0;f<o.length;f++)c+=l/44100,c-=h0(c),o[f]+=(c*2-1)*.3}return p(S(o,r=>260+1900*F(1,r/.25)*B(-r*1.1),1.1),[[0,0],[.09,1],[.9,.6],[2.2,0]])}],mTrem:[2,()=>Y([440,466.2,622.3,659.3],7,{att:1.6,rel:1.6,cut:3e3,trem:.75,scr:.05,n:2})],mPad:[3,()=>{let t=[[55,82.4,98],[51.9,77.8,116.5],[58.3,87.3,103.8]][e(0,3)|0];return Y(t,13,{att:4.5,rel:5,cut:o=>300+260*m(T*o/13),n:3,scr:.012})}],mPiano:[3,()=>S(d(a(.0016),[1,2.002,3.01,4.03,5.07,6.12,7.2].map((o,r)=>[110*o,1.5/(1+r*.5),1/(1+r*.8)]).concat([[110*1.004,1.3,.7]]),4.5),1700)],mScrape:[3,()=>{let o=A(2.5),r=G(3.4,s=>90+110*o(s),.04,o);return p(d(r,[[520,.1,1],[770,.12,1],[1240,.1,.8],[1990,.07,.6]],.6),[[0,0],[1.4,1],[2.4,.8],[3.4+.6,0]])}]};function g0(){return[0,1].map(()=>{let o=b(2.3),r=S(o,l=>5200*B(-l*2.6)+420),s=u(2.3);n(s,C(r,l=>B(-l*3.1)*F(1,l/.02)*.5));let c=.006;for(let l=0;l<14;l++)n(s,S(a(5e-4),5e3-l*250),e(.5,1)*(v()<.5?-1:1)*B(-c*9)*2.2,c),c+=e(.004,.014);return s})}function p0(){return[0,1].map(()=>{let r=b(12.5),s=A(.8),c=n(S(r,150),C(y(r,340,1.2),s),.16),l=u(11),f=1.5*44100|0;for(let i=0;i<l.length;i++)l[i]=i<f?c[i]*Math.sqrt(i/f)+c[l.length+i]*Math.sqrt(1-i/f):c[i];return k(l,.12)})}var f0=(t,o)=>postMessage({k:t,a:o},o.map(r=>r.buffer));f0("room",g0());f0("tone",p0());var m0=["step","click","doorO","doorC","doorOM","doorCM","mPad","mPiano","ding","inhS","exhS","inhH","exhH","scare","guestSee","ratSqueak","scurry"];for(let t of[...m0,...Object.keys(l0).filter(o=>!m0.includes(o))]){let[o,r]=l0[t];f0(t,Array.from({length:o},()=>k(r())))}postMessage({end:1});})();
`;var{sin:DT,cos:NT,exp:kT,PI:Y_,random:UT,tanh:zT,min:FT,max:OT,abs:BT,floor:HT,tan:VT}=Math,GT=Y_*2;var lt,vi,Dr,zs,U0=.8,z0=.7,Mc=0;var F0,Yi={},O0={},L0={},Mt=(n,e)=>n+Math.random()*(e-n),B0=n=>{let e=O0[n];if(!e)return null;let t=Math.random()*e.length|0;return e.length>1&&t===L0[n]&&(t=(t+1)%e.length),L0[n]=t,e[t]},fe={occl:()=>0,ready:!1,log:null},$_=n=>{let e=44100/lt.sampleRate,t=new Float32Array(n.length/e|0);for(let i=0;i<t.length;i++){let s=i*e,r=s|0;t[i]=n[r]+((n[r+1]||0)-n[r])*(s-r)}return t},H0=n=>{if(!(!lt||!Yi[n])){if(n==="room"&&(Yi[n]=Yi[n].map($_)),n==="room"||n==="tone"){let e=lt.createBuffer(2,Yi[n][0].length,n==="room"?lt.sampleRate:44100);if(Yi[n].forEach((t,i)=>e.copyToChannel(t,i)),n==="room")Dr.buffer=e;else{let t=lt.createBufferSource(),i=lt.createGain();t.buffer=e,t.loop=!0,i.gain.value=.16,t.connect(i).connect(vi),t.start(),F0=i}}else O0[n]=Yi[n].map(e=>{let t=lt.createBuffer(1,e.length,44100);return t.copyToChannel(e,0),t});delete Yi[n]}};{let n=new Worker(URL.createObjectURL(new Blob([I0],{type:"text/javascript"})));n.onmessage=e=>{if(e.data.end){fe.ready=!0,n.terminate();return}Yi[e.data.k]=e.data.a,H0(e.data.k)}}fe.init=()=>{if(lt){lt.resume();return}lt=new AudioContext,vi=lt.createGain(),vi.gain.value=U0;let n=lt.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=6,n.attack.value=.004,vi.connect(n).connect(lt.destination),Dr=lt.createConvolver();let e=lt.createGain();e.gain.value=.85,Dr.connect(e).connect(vi),zs=lt.createGain(),zs.gain.value=z0*2.3,zs.connect(vi);let t=lt.createGain();t.gain.value=.35,zs.connect(t).connect(Dr),Object.keys(Yi).forEach(H0)};fe.volume=n=>{U0=n,vi&&(vi.gain.value=n)};fe.music=n=>{z0=n,zs&&(zs.gain.value=n*2.3)};fe.ctx=()=>lt;fe.out=()=>vi;fe.rev=()=>Dr;fe.voiceOut=n=>V0(n,.5);fe.listener=(n,e,t,i,s,r)=>{if(!lt)return;let o=lt.listener;o.positionX?(o.positionX.value=n,o.positionY.value=e,o.positionZ.value=t,o.forwardX.value=i,o.forwardY.value=s,o.forwardZ.value=r,o.upY.value=1):(o.setPosition(n,e,t),o.setOrientation(i,s,r,0,1,0))};function V0(n,e=.4){let t=lt.createGain(),i=lt.createGain();if(i.connect(Dr),!n)return t.connect(vi),i.gain.value=e,t.connect(i),t.kill=()=>{t.disconnect(),i.disconnect()},t;let s=lt.createPanner(),r=lt.createBiquadFilter(),o=fe.occl(n.x,n.z),a=o?.75:1;s.panningModel=Mc<14?"HRTF":"equalpower",s.distanceModel="inverse",s.refDistance=1.6,s.rolloffFactor=1.25,s.positionX.value=n.x,s.positionY.value=n.y??1.2,s.positionZ.value=n.z,r.frequency.value=o?620:15e3;let l=lt.createGain();return l.gain.value=a,t.connect(r).connect(l).connect(s).connect(vi),i.gain.value=e*(o?.9:.6),s.connect(i),t.kill=()=>{for(let c of[t,r,l,s,i])c.disconnect()},t}var j_={cloth:.3,wood:.6,wheel:.34,crash:1,knock:1.4,splash:.6,water:.5,rummage:.4,crank:.7,engine:1,step:.42,soft:.16,wet:.4,doorO:.6,doorC:.75,doorOM:.55,doorCM:.75,slam:1.7,inhS:.13,exhS:.11,inhH:.24,exhH:.25,heart:.7,click:.16,pick:.22,locker:.7,glass:.9,flare:.5,candle:.4,valve:.55,steam:.7,insert:.7,zap:.5,bang:1.1,groan:.7,drip:.5,whisper:.35,heal:.35,burn:.55,lisClick:.9,lisHunt:1.5,doll:.8,dollhum:.5,crawl:.7,crawlRasp:.8,crawlHunt:1.3,moth:.8,mothHunt:1,ordBreath:.9,ordHunt:1.5,ostep:1.4,ratSqueak:.5,scurry:.4,roach:.4,shy:.5,shyYelp:.95,patter:.45,guestSee:1.75,guestWarn:1.1,guestHunt:1.5,scare:1.7,sting:.6,power:.8,lift:.6,ding:.35,win:.5};function Hn(n,e,t=1,i=0,s=Mt(.95,1.05),r){let o=B0(n);if(!o||Mc>34)return 0;let a=V0(e,r??(e?.55:.22)),l=lt.createBufferSource();return Mc++,a.gain.value=t*(j_[n]??.5),l.buffer=o,l.playbackRate.value=s,l.connect(a),l.start(lt.currentTime+i),l.onended=()=>{Mc--,a.kill()},o.duration/s}var D0=(n,e,t,i=0)=>{e<.2?Hn("soft",n,t,i,Mt(.93,1.07),n?.3:.1):Hn("step",n,t*(.35+e),i,Mt(.93,1.07),n?.5:.16),fe.wet&&Hn("wet",n,t*(.3+e),i,Mt(.9,1.1))},jo=(n,e,t)=>(i,s,r)=>Hn(r===2?e:n,i,s,0,Mt(...t||[.94,1.05])),Z_={step:(n,e,t)=>D0(n,t,e),door:(n,e,t)=>Hn((t&1?"doorO":"doorC")+(t&2?"M":""),n,e,0,Mt(.94,1.06)),listener:jo("lisClick","lisHunt"),crawler:(n,e,t)=>{if(t===2)return Hn("crawlHunt",n,e);Hn("crawl",n,e),Math.random()<.45&&Hn("crawlRasp",n,e,.3)},moth:jo("moth","mothHunt",[.96,1.04]),orderly:jo("ordBreath","ordHunt",[.95,1.03]),shy:jo("shy","shyYelp",[.92,1.1]),guest:jo("guestHunt","guestHunt"),mimstep:(n,e)=>{for(let t=0,i=0;t<5+Math.random()*5;t++)D0(n,.55,e,i),i+=Mt(.4,.5)},mimclick:(n,e)=>{for(let t=0;t<3;t++)Hn("click",n,e*1.6,t*Mt(.3,.6))},breath:(n,e,t)=>Hn((t&1?"inh":"exh")+(t&2?"H":"S"),n,e,0,Mt(.94,1.07),.08),heart:(n,e,t)=>Hn("heart",n,t,0,1,0)};fe.play=(n,e,t=1,i=1)=>{!lt||lt.state!=="running"||(fe.log?.push(n),(Z_[n]||((s,r)=>Hn(n,s,r)))(e,t,i))};var Bu={listener:{bpm:138,dr:"x..x..x.x..x..xx",st:"0.00.1.00.0.3.1.",br:1},crawler:{bpm:172,dr:"x.x.xx..x.x.x.xx",st:"0010006000100081",br:1.06},orderly:{bpm:104,dr:"x...x...x...x.xx",st:"0...0.1.0...3...",br:.94,heavy:1},moth:{bpm:92,dr:"x.......x..x....",st:"0..1..0..6..0...",br:1.12,eerie:1},guest:{bpm:156,dr:"x.xx..x.x.xx..xx",st:"0100600001007.6.",br:1.1},alarm:{bpm:150,dr:"x..xx..xx..xx.xx",st:"0000330011006655",br:1}},nt={on:0,hold:0,I:0,th:Bu.listener,step:0,next:0,pad:0,pno:6,trem:0,scr:5,pulse:0,state:"ticho"};fe.M=nt;function Bn(n,e,t=0,i=0,s=0){let r=B0(n);if(!r)return;let o=lt.createBufferSource(),a=lt.createGain(),l=lt.createStereoPanner();return o.buffer=r,o.playbackRate.value=2**(t/12),a.gain.value=e,l.pan.value=s,o.connect(a).connect(l).connect(zs),o.start(Math.max(lt.currentTime,i)),o.onended=()=>l.disconnect(),a}function N0(n,e){let t=lt.currentTime;for(let i of n)i?.gain.setTargetAtTime(0,t,e);n.length=0}var Lr=[];function J_(n,e,t,i){let s=lt.currentTime;i.play&&(t>.14||i.alarm)?nt.hold=3.2:nt.hold-=n,i.play||(nt.hold=0);let o=nt.hold>0;if(nt.I+=((o?Math.max(i.alarm?.62:.3,Math.min(1,t*1.25)):0)-nt.I)*Math.min(1,n*1.6),o){let l=t>.14&&Bu[i.who]||(i.alarm?Bu.alarm:nt.th);nt.on?nt.step%16===0&&(nt.th=l):(nt.on=1,nt.th=l,nt.step=0,nt.next=s+.05,nt.trem=.8,N0(Lr,.5),Bn("mBrass",.55,0,s),Bn("mTaiko",.8,-2,s))}else nt.on&&(nt.on=0,N0(Lr,1.2),Bn("mTaiko",.5,-5,s),nt.pad=1.5,nt.pno=5);if(nt.state=o?t>.14?"honi\u010Dka "+i.who:"\xFAt\u011Bk":e>.4&&i.play?"nap\u011Bt\xED":"bloud\u011Bn\xED",o){nt.next<s-.3&&(nt.next=s);let l=nt.th,c=60/l.bpm/4;for(;nt.next<s+.16;){let h=nt.step%16,f=nt.step/16|0,p=nt.next+Mt(0,.006),x=nt.I;l.dr[h]==="x"&&(x>.42||h%8===0)&&Bn("mTaiko",(h%8?.3:.5)*(.55+x*.7),h%8?Mt(2,4):l.heavy?-4:0,p,Mt(-.2,.2)),!l.eerie&&x>.45&&h%2&&Bn("mTick",.13*x,Mt(-1,2),p,h%4===1?-.5:.5);let y=l.st[h];y!=="."&&Bn("mStac",(h%4?.2:.29)*(.5+x*.7),+y+(f%8>5?1:0)+(l.eerie?6:0),p,-.15),h===0&&f%(l.heavy?1:2)===0&&f&&x>.5&&Bn("mBrass",.3*x,[0,1,0,3][f%4],p),l.eerie&&h===4&&Bn("mScrape",.22*x,Mt(-3,5),p,Mt(-.7,.7)),nt.step++,nt.next+=c}}let a=o?nt.I:i.play?Math.max(0,(e-.32)/.68):0;if((nt.trem-=n)<0&&(a>.06?(Lr.push(Bn("mTrem",.05+.15*a,o?[0,1,3][Math.random()*3|0]:-12,s,Mt(-.4,.4))),nt.trem=o?4.6:5.4):nt.trem=.4),!o){if((nt.pad-=n)<0&&(Lr.push(Bn("mPad",i.menu?.3:.22,0,s,Mt(-.25,.25))),Lr.length>4&&Lr.shift(),nt.pad=Mt(8,11.5)),(nt.pno-=n)<0){let l=[0,1,3,7,8,12,13][Math.random()*7|0];Bn("mPiano",Mt(.14,.26),l,s,Mt(-.5,.5)),Math.random()<.4&&Bn("mPiano",.13,l+[1,6,-1][Math.random()*3|0],s+Mt(.35,.9),Mt(-.5,.5)),nt.pno=Mt(6,15)}a>.12&&((nt.pulse-=n)<0&&(Bn("mTaiko",.2+.25*a,-7,s),nt.pulse=2.2-a),(nt.scr-=n)<0&&(Bn("mScrape",.1+.16*a,Mt(-6,3),s,Mt(-.8,.8)),nt.scr=Mt(6,12)))}}var k0=6;fe.update=(n,e,t,i,s={})=>{if(!(!lt||lt.state!=="running")&&(F0?.gain.setTargetAtTime(.16+e*.1,lt.currentTime,.6),J_(n,e,t,s),(k0-=n)<0)){k0=Mt(6,16);let r=Mt(0,6.28),o=Mt(7,16),a=Math.random(),l={x:i.x+Math.cos(r)*o,y:2,z:i.z+Math.sin(r)*o};if(a<.4){let c=1+Math.random()*3|0;for(let h=0;h<c;h++)Hn("drip",l,1,h*Mt(.8,1.3))}else Hn(a<.62?"bang":a<.85?"groan":"whisper",l)}};var xt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Nr=n=>n[Math.random()*n.length|0],Vu={listener:{n:"Nasloucha\u010D",s:"Slep\xFD. Sly\u0161\xED kroky, dve\u0159e i sklo.",d:"Nevid\xED t\u011B ani ve sv\u011Btle, ale sly\u0161\xED ka\u017Ed\xFD krok i tv\u016Fj hlas. Pl\xED\u017E se (C) a odl\xE1kej ho hozenou lahv\xED (Q)."},doll:{n:"Sestra Porcel\xE1n",s:"H\xFDbe se, jen kdy\u017E se nikdo ned\xEDv\xE1.",d:"Dokud vid\xED\u0161 aspo\u0148 kousek z n\xED, ani se nehne. P\u0159ibli\u017Euje se za z\xE1dy, za rohem a v \xFApln\xE9 tm\u011B. Zav\u0159en\xE9 dve\u0159e ji na chv\xEDli zdr\u017E\xED, zap\u0159en\xE9 \u017Eidl\xED neotev\u0159e v\u016Fbec."},crawler:{n:"Plazivec",s:"Lov\xED ve tm\u011B ze stropu. Sv\u011Btlo ho p\xE1l\xED.",d:"Dr\u017E\xED se na strop\u011B a \u010Dek\xE1, a\u017E zhasne\u0161 nebo odvr\xE1t\xED\u0161 baterku. Zaost\u0159en\xFD ku\u017Eel (prav\xE9 tla\u010D\xEDtko) ho za\u017Eene. Kdy\u017E u\u017E t\u011B hon\xED, vleze za tebou i pod postel."},moth:{n:"M\u016Fra",s:"P\u0159itahuje ji sv\u011Btlo. Projde zd\xED.",d:"Let\xED za rozsv\xEDcenou baterkou a zhas\xEDn\xE1 lampy. Zhasni (F) a po\u010Dkej, nebo ji odl\xE1kej sv\u011Btlic\xED (G). Kdy\u017E si umyje\u0161 obli\u010Dej, ztrat\xED o tebe z\xE1jem."},orderly:{n:"Sanit\xE1\u0159",s:"Hl\xEDdkuje s lucernou. Vid\xED t\u011B.",d:"Obch\xE1z\xED odd\u011Blen\xED s lucernou. Se zapnutou baterkou t\u011B vid\xED zdaleka. Schovej se, ale ne p\u0159ed jeho o\u010Dima. Do vany a pod st\u016Fl ob\u010Das nahl\xE9dne."},guest:{n:"N\xE1v\u0161t\u011Bva",s:"Objev\xED se za tebou. Jen stoj\xED a kouk\xE1.",d:"Nic ti neud\u011Bl\xE1, kdy\u017E ji nech\xE1\u0161 b\xFDt: odvra\u0165 se a zmiz\xED. Kdy\u017E se k n\xED za\u010Dne\u0161 p\u0159ibli\u017Eovat, zachropt\xED. Je\u0161t\u011B o krok bl\xED\u017E a rozb\u011Bhne se za tebou. Studen\xE1 voda z umyvadla ji za\u017Eene."},shy:{n:"Pla\u0161an",s:"Boj\xED se t\u011B v\xEDc ne\u017E ty jeho.",d:"Neubl\xED\u017E\xED ti. Lekne se sv\u011Btla, krok\u016F i hlasu a ute\u010De. Stejn\u011B jako krysy a \u0161v\xE1bi."}};function wc(n,e,t,i,s){let r=[];for(let o=0;o<40;o++){let a=Nr(e),l=xt(a,t);l>6&&l<24&&r.push([Math.min(30,...i.map(c=>xt(a,c)))-l*.25,a])}r.sort((o,a)=>a[0]-o[0]);for(let[,o]of r.slice(0,9)){let a=Lu(n,t.x,t.z,o.x,o.z);if(a&&a.length>2&&(s||a.slice(1,5).every((l,c)=>{let h={x:(l%n.N+.5)*2.2,z:((l/n.N|0)+.5)*2.2};return i.every(f=>xt(h,f)>Math.min(xt(t,f)-(c?.2:.9),6))})))return{x:o.x,z:o.z,path:a}}return null}var Hu=class{constructor(e,t){Object.assign(this,{id:e,type:t.type,x:t.x,z:t.z,yaw:0,st:t.type==="guest"?5:0,up:0,t:0,tm:25+Math.random()*25,by:{},cool:0,burn:0,path:null,pk:-1,rp:0,wait:Math.random()*3,goal:null,seen:0,last:null,agg:0,home:{x:t.x,z:t.z}})}},Tc=class{constructor(e,t,i){this.L=e,this.api=t,this.k=i,this.noises=[],this.time=0,this.ms=e.spawns.map((s,r)=>new Hu(r,s)),this.open=[];for(let s=0;s<e.g.length;s++)(e.g[s]===1||e.g[s]===2)&&!e.blocked[s]&&this.open.push({x:(s%e.N+.5)*2.2,z:((s/e.N|0)+.5)*2.2});this.alarm=!1}noise(e,t,i){this.noises.push({x:e,z:t,r:i*(this.L.mod==="flood"?1.35:1)})}roam(e,t){let i=t?this.open.filter(r=>xt(r,t)<14&&xt(r,t)>5):this.open;return Nr(i.length?i:this.open)}farFrom(e,t){let i=this.open.filter(s=>xt(s,e)>t);return Nr(i.length?i:this.open)}face(e,t,i,s,r=7){let o=Math.atan2(t-e.x,i-e.z)-e.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),e.yaw+=o*Math.min(1,s*r)}walk(e,t,i,s){let r=this.L;if(!t)return!0;e.rp-=s;let o=vn(r,t.x,t.z);if(!e.path||o!==e.pk&&e.rp<0||e.rp<-3){let l=Lu(r,e.x,e.z,t.x,t.z);if(e.path=l,e.pi=1,e.pk=o,e.rp=.35,!l)return!0}let a=i*this.k*s;for(;a>0;){let l,c;if(e.pi>=e.path.length){if(r.blocked[o]||o!==e.pk)return!0;l=t.x,c=t.z}else{let y=e.path[e.pi];l=(y%r.N+.5)*2.2,c=((y/r.N|0)+.5)*2.2;let m=r.doorAt[y];if(m>=0&&!r.doors[m].open){if(e.type==="crawler"&&e.st<2)return e.path=null,!0;if(e.type==="doll"){let u=Math.hypot(l-e.x,c-e.z)<1.5;if(this.dollDoor(e,m,u,s),u)return!1}else e.dw=(e.dw||0)+s;if(e.type!=="doll"&&Math.hypot(l-e.x,c-e.z)<1.5){if(r.doors[m].bar){if(e.type==="shy"||e.st<2&&!this.alarm)return e.path=null,!0;if(e.dw<1.15)return!1;e.dw=0;let u=r.doors[m];return u.bh=(u.bh||0)+1,this.noise(u.wx,u.wz,8),u.bh<(e.type==="orderly"?4:6)?(this.api.bang(m),!1):(u.bh=0,this.api.smash(m),!1)}if(e.dw<(e.st===2?.25:e.type==="shy"?.12:.7))return!1;this.api.door(m,1,e.st===2),e.dw=0}}}let h=l-e.x,f=c-e.z,p=Math.hypot(h,f);if(p<.05){if(e.pi>=e.path.length)return!0;e.pi++;continue}let x=Math.min(a,p);e.x+=h/p*x,e.z+=f/p*x,a-=x,this.face(e,l+h,c+f,s,9)}return!1}wash(e){e.wash=this.time+40;for(let t of this.ms)xt(t,e)>16||(t.type==="moth"&&(t.st=3,t.cool=10,t.tg=null,t.memo=0,t.goal=this.farFrom(e,16),t.path=null),t.type==="guest"&&t.st!==5&&(t.st=3,t.goal=this.farFrom(e,12),t.path=null))}grab(e,t,i,s){let r=t.find(l=>l.id===e.catch);if(!r||r.hid<0)return e.catch=0,!1;let o=this.L.lockers[r.hid],a={x:o.xx,z:o.xz};return(this.go(e,a,s,i)||xt(e,a)<.9)&&(e.catch=0,xt(e,a)<2.4&&this.hit(e,r)),!0}hit(e,t){this.api.hit(t,e),e.cool=7,e.st=3,e.agg=0,e.last=null,e.path=null,e.goal=this.farFrom(t,16)}retreat(e,t,i){(this.go(e,e.goal,t,i)||e.cool<=0)&&(e.st=0,e.goal=null,e.wait=2)}watched(e,t,i,s){let r=this.ps||[];return r.some(o=>Cr(this.L,o,r,this.api.glow,e,t,i,s))}go(e,t,i,s){if(e.type!=="doll")return this.walk(e,t,i,s);let{x:r,z:o,yaw:a,path:l,pi:c}=e,h=this.walk(e,t,i,s);return(e.x!==r||e.z!==o)&&this.watched(e.x,e.z,.75,e.yaw)?(e.x=r,e.z=o,e.yaw=a,e.path===l&&(e.pi=c),!1):h}dollDoor(e,t,i,s){let r=this.L.doors[t];if(e.dd!==t||!i||(this.ps||[]).some(o=>o.st!=="dead"&&qi(this.L,o,r.wx,r.wz,.5))){e.dd=t,e.dw=0;return}r.bar||(e.dw||this.api.ev("door",e),e.dw+=s,e.dw>4&&(this.api.door(t,1,!1),e.dw=0))}update(e,t,i){this.time+=e,this.ps=t;let s=this.L,r=t.filter(l=>l.st==="ok"),o=r.filter(l=>l.hid<0);for(let l of o)l.n>.5&&this.noise(l.x,l.z,l.n);for(let l of r)l.hid>=0&&l.n>.5&&this.noise(l.x,l.z,l.n);let a=this.time<14&&!this.alarm;for(let l of this.ms){if(l.cool-=e,l.t+=e,l.stun>0){l.stun-=e;continue}if(!a){if(l.type==="shy"||l.type==="guest"){this[l.type](l,e,o);continue}if(l.type==="doll"&&(l.sn=this.watched(l.x,l.z,.42,l.yaw))&&l.st===3){l.cool<=0&&(l.st=0,l.goal=null);continue}if(l.st===3){this.retreat(l,l.type==="moth"?3:4.6,e);continue}this.alarm&&!l.al&&(l.al=1,l.goal={x:s.elev.x+(Math.random()-.5)*2,z:s.elev.z+2.2*2},l.path=null),this[l.type](l,e,o,i,r)}}this.noises.length=0}wander(e,t,i,s,r=3){if(e.wait>0){e.wait-=i;return}e.goal||(e.goal=this.roam(e,s)),this.go(e,e.goal,t,i)&&(e.goal=null,e.path=null,e.wait=Math.random()*r)}mimic(e){let t=e.filter(s=>s.st==="ok"),i=[];for(let s of this.ms)if(!(s.st===2||s.st===3||s.type==="shy"||s.type==="guest"))for(let r of t){let o=xt(s,r);if(!(o<4.5||o>15))for(let a of e)a!==r&&xt(r,a)>7&&i.push([s.id,a.id])}return i.length?Nr(i):null}near(e,t){let i=null,s=1e9;for(let r of t){let o=xt(r,e);o<s&&(s=o,i=r)}return[i,s]}shy(e,t,i){let s=this.L,[r,o]=this.near(e,i),a=f=>{let p=wc(s,this.open,e,i,f);return p?(e.goal={x:p.x,z:p.z},e.path=null,e.rp=0,e.st=3,e.t=0,!0):!1},l=r&&o<12&&Tt(s,r.x,r.z,e.x,e.z),c=r?((e.x-r.x)*-Math.sin(r.yaw)+(e.z-r.z)*-Math.cos(r.yaw))/(o||1):0,h=l&&(o<(r.cr?3:6.5)||r.fl&&c>.93&&o<11)||this.noises.some(f=>xt(f,e)<Math.min(6,f.r*.6));e.st===0&&(h?(e.st=1,e.t=0,e.cool<0&&(e.cool=4,this.api.ev("yelp",e))):this.wander(e,.8,t,null,7)),e.st===1?(r&&this.face(e,r.x,r.z,t,12),e.t>.32&&!a()&&(e.st=4,e.t=0)):e.st===3?this.go(e,e.goal,4.9,t)?(e.goal=null,e.path=null,h&&!a()?(e.st=4,e.t=0):h||(e.st=0,e.wait=3+Math.random()*5)):e.t>1&&l&&o<3.5&&(e.t=0,a()):e.st===4&&(r&&this.face(e,2*e.x-r.x,2*e.z-r.z,t,5),e.t>(o<2.4?.5:1.1)&&(e.t=0,!h&&o>7?(e.st=0,e.wait=2):a()||a(!0)))}hide(e,t){e.st=5,e.by={},e.path=e.goal=null,e.tm=t??(Math.random()<.2?7:35+Math.random()*40)}notice(e,t){let i=this.ms[e],s=(this.ps||[]).find(r=>r.id===t);i?.type==="guest"&&s&&i.st<2&&(i.by[t]??=xt(s,i))}appear(e,t){t=t.filter(h=>!(h.wash>this.time));let i=this.L,s=Nr(t),r=s&&vn(i,s.x,s.z),o=s&&i.g[r]===1&&i.rooms.find(h=>{let f=r%i.N,p=r/i.N|0;return f>=h.x&&p>=h.y&&f<h.x+h.w&&p<h.y+h.h});if(!o)return!1;let a=this.ps.filter(h=>h.st!=="dead").flatMap(h=>[{x:h.x,z:h.z,yaw:h.yaw},{x:h.tx||h.x,z:h.tz||h.z,yaw:h.me?h.yaw:h.tyaw??h.yaw}].map(f=>({...f,va:(h.va||1.1)+.3}))),l=this.open.filter(h=>h.x>o.x*2.2&&h.z>o.y*2.2&&h.x<(o.x+o.w)*2.2&&h.z<(o.y+o.h)*2.2&&xt(h,s)>2.9&&xt(h,s)<9.5&&this.ps.every(f=>xt(h,f)>2.6)&&Tt(i,s.x,s.z,h.x,h.z)&&i.doors.every(f=>Math.hypot(f.wx-h.x,f.wz-h.z)>2.3)&&!a.some(f=>qi(i,f,h.x,h.z,.5)));if(!l.length)return!1;let c=Nr(l);return Object.assign(e,{x:c.x,z:c.z,yaw:Math.atan2(s.x-c.x,s.z-c.z),st:0,by:{},un:0,life:0,path:null,goal:null,lost:0}),!0}guest(e,t,i){let s=this.L;if(e.st===5){if((e.tm-=t)>0)return;e.tm=.7,!this.alarm&&!this.ms.some(l=>l.st===2&&l.type!=="doll")&&this.appear(e,i);return}let r=this.watched(e.x,e.z,.45,e.yaw);if(e.st===3){r?this.go(e,e.goal,4.4,t)&&(e.goal=this.farFrom(e,10),e.path=null):this.hide(e);return}if(e.st===2){let l=i.find(h=>h.id===e.tg),c=l?xt(l,e):99;l&&(e.lost=Tt(s,e.x,e.z,l.x,l.z)?0:e.lost+t,e.t>.35&&this.go(e,l,3.9,t),c<1.15&&!e.lost&&(this.api.hit(l,e),e.t=99)),(!l||e.t>12||e.lost>4)&&(e.st=3,e.goal=this.farFrom(e,14),e.path=null);return}e.life+=t,e.un=r?0:e.un+t;let o=0,a=0;for(let l of i){let c=e.by[l.id];if(c===void 0)continue;a++;let h=xt(l,e);if(h<Math.max(c-1.8,1.6)){e.st=2,e.t=0,e.lost=0,e.tg=l.id,this.api.ev("spot",e);return}h<c-.7&&(o=1)}if(e.st=o,!r){let[l,c]=this.near(e,i);(a?e.un>1.1:c<1.7||e.life>45||e.un>3&&(!l||c>12||!Tt(s,l.x,l.z,e.x,e.z)))&&this.hide(e,a?void 0:9)}}listener(e,t,i){let s=null,r=0;for(let l of this.noises){let c=xt(l,e),h=Tt(Zo(this),e.x,e.z,l.x,l.z)?1:.72,f=l.r*h-c;f>r&&(r=f,s=l)}s&&(e.last={x:s.x,z:s.z},xt(s,e)<6.5||e.st===2?(e.st!==2&&(e.t=0),e.st=2,e.heard=2.6):e.st<1&&(e.st=1),e.goal=null,e.wait=0),e.st===2?(e.heard-=t,e.t>.45&&this.go(e,e.last,4.3,t)&&e.heard<0&&(e.st=1,e.wait=3,e.last=null)):e.st===1?e.last?this.go(e,e.last,2.2,t)&&(e.last=null,e.wait=3.5):(e.wait-=t)<0&&(e.st=0):this.wander(e,1.15,t,null,5);let[o,a]=this.near(e,i);o&&e.cool<0&&a<(e.st===2?1.25:.85)&&Tt(Zo(this),e.x,e.z,o.x,o.z)&&this.hit(e,o)}doll(e,t,i,s,r){let o=e.sn,[a,l]=this.near(e,i);if(!e.wake){o&&l<15?(e.wake=1,e.agg=0,this.api.ev("doll",e)):o||this.wander(e,.9,t,a&&Math.random()<.5?a:null,8);return}if(o){e.st=4,e.held=(e.held||0)+t;return}if(!a){e.st=0;return}if(e.st=2,e.agg+=t,e.agg>38){e.wake=0,e.st=3,e.cool=14,e.goal=this.farFrom(a,18),e.path=null;return}if(l<1.15&&e.cool<0&&Tt(Zo(this),e.x,e.z,a.x,a.z)){this.hit(e,a),e.wake=0;return}l>.95&&this.go(e,a,l>9?3.1:3.7,t);let c=e.yaw;this.face(e,a.x,a.z,t,20),this.watched(e.x,e.z,.42,e.yaw)&&(e.yaw=c)}crawler(e,t,i,s,r){let o=Zo(this),[a,l]=this.near(e,i),c=0;for(let x of i){if(!x.fl)continue;let y=xt(x,e);if(y>(x.foc?15:10))continue;((e.x-x.x)*-Math.sin(x.yaw)+(e.z-x.z)*-Math.cos(x.yaw))/(y||1)>(x.foc?.95:.9)&&Tt(o,x.x,x.z,e.x,e.z)&&(c+=(x.foc?2.8:.8)*(x.bp||1))}for(let x of s)xt(x,e)<4.5&&Tt(o,x.x,x.z,e.x,e.z)&&(c+=2);if(e.burn=Math.max(0,e.burn+(c?c*t:-t*.4)),e.hot=c>0,e.burn>1.15){e.burn=0,e.st=3,e.cool=13,e.up=1,e.goal=this.farFrom(a||e,14),e.path=null,this.api.ev("flee",e);return}if(e.st===2){a&&e.t>.5&&(e.tgId=a.id);let x=r.find(y=>y.hid>=0&&y.id===e.tgId&&!e.catch&&["bed","desk","optable"].includes(o.lockers[y.hid].k)&&xt(y,e)<6);if(x&&(e.catch=x.id),e.catch&&(e.up=0,this.grab(e,r,t,4.2)))return}else e.catch=0,e.tgId=a&&xt(a,e)<9?a.id:0;if(!a){e.up=1,e.st=0,this.wander(e,1.6,t);return}let h=!a.fl&&!this.api.lit(a.x,a.z),f=a.fl&&((e.x-a.x)*-Math.sin(a.yaw)+(e.z-a.z)*-Math.cos(a.yaw))/(l||1)>.75,p=Tt(o,e.x,e.z,a.x,a.z);if(e.st===2){e.up=0,e.t>.5&&this.go(e,a,4.75,t),this.face(e,a.x,a.z,t),l<1.2&&e.cool<0&&p?this.hit(e,a):e.t>9&&(e.st=3,e.cool=8,e.goal=this.farFrom(a,12),e.path=null);return}if(e.up=1,e.st=l<13?1:0,l<12&&(e.agg+=t*(h?1.6:f?-.7:.32)*(this.api.lit(a.x,a.z)?.3:1)),e.agg=Math.max(0,e.agg),e.agg>6&&l<9&&p&&e.cool<0&&!f){e.st=2,e.t=0,e.agg=0,e.path=null,this.api.ev("lunge",e);return}l>7?this.go(e,a,2.5,t)&&(e.path=null,this.wander(e,1.8,t,a,1)):l<4||f?((!e.goal||xt(e.goal,a)<5)&&(e.goal=this.roam(e,a),e.path=null),this.go(e,e.goal,2.7,t)&&(e.goal=null)):this.face(e,a.x,a.z,t)}moth(e,t,i,s){let r=null,o=0;for(let l of s){let c=34-xt(l,e);c>o&&(o=c,r=l)}for(let l of i)if(l.fl&&!(l.wash>this.time)){let c=19+(l.foc?6:0)-xt(l,e);c>o&&(o=c,r=l)}if(r?(e.memo=1.6,e.tg={x:r.x,z:r.z,id:r.id,p:r.st?r:null},e.st=2):e.memo>0?e.memo-=t:(e.st=0,e.tg=null),e.tg){let l=xt(e.tg,e);this.face(e,e.tg.x,e.tg.z,t,3);let c=(l>8?2.3:1.75)*this.k*t;l>.9&&(e.x+=(e.tg.x-e.x)/l*c,e.z+=(e.tg.z-e.z)/l*c),r&&e.tg.p&&l<1.35&&e.cool<0&&this.hit(e,e.tg.p);return}(!e.goal||xt(e,e.goal)<.6)&&(e.goal=this.roam(e)),this.face(e,e.goal.x,e.goal.z,t,1.5);let a=xt(e,e.goal)||1;e.x+=(e.goal.x-e.x)/a*.85*t,e.z+=(e.goal.z-e.z)/a*.85*t}orderly(e,t,i,s,r){let o=Zo(this),a=null,l=1e9;for(let c of r){let h=xt(c,e),f=c.hid>=0&&o.lockers[c.hid].k;if((f==="tub"||f==="desk")&&e.cool<0&&h<1.9&&Tt(o,e.x,e.z,c.x,c.z)&&((c.x-e.x)*Math.sin(e.yaw)+(c.z-e.z)*Math.cos(e.yaw))/h>.3&&(e.peek=(e.peek||0)+t,e.peek>1.6)){e.peek=0,e.catch=0,this.api.ev("spot",e),this.hit(e,c);return}let p=((c.x-e.x)*Math.sin(e.yaw)+(c.z-e.z)*Math.cos(e.yaw))/(h||1);if(c.hid>=0)continue;let x=c.fl||this.api.lit(c.x,c.z),y=(x?17:c.cr?3:6)*(e.st===2?1.35:1);h>y||p<.45&&h>1.6||h<l&&Tt(o,e.x,e.z,c.x,c.z)&&(a=c,l=h)}if(a)if(e.seen=Math.min(1,e.seen+t*(e.st===2?9:l<5?3:1.3)),e.last={x:a.x,z:a.z,id:a.id},e.tgId=a.id,e.seen>=1)e.st!==2&&(e.t=0,this.api.ev("spot",e)),e.st=2,e.lost=0;else{e.st<1&&(e.st=1),this.face(e,a.x,a.z,t,4);return}else e.seen=Math.max(0,e.seen-t*.4);if(e.st===2){e.lost+=t;let c=r.find(h=>h.id===e.tgId);if(c&&c.hid>=0&&e.lost<1.3&&!e.catch&&(e.catch=c.id),e.catch){let h=r.find(f=>f.id===e.catch);if(!h||h.hid<0)e.catch=0;else{this.grab(e,r,t,3.6);return}}e.t>.5&&(this.go(e,e.last,3.95,t)||e.lost>6)&&e.lost>1.2&&(e.st=1,e.wait=5,e.goal=null),a&&l<1.4&&e.cool<0&&this.hit(e,a);return}if(e.st===1){e.wait-=t,e.yaw+=Math.sin(e.t*1.4)*t*1.5,e.wait<0&&(e.st=0,e.goal=e.last?this.roam(e,e.last):null,e.last=null,e.path=null);return}this.wander(e,1.55,t,null,2)}pack(){return this.ms.map(e=>[e.id,+e.x.toFixed(2),+e.z.toFixed(2),+e.yaw.toFixed(2),e.st,e.up,e.hot?1:0])}unpack(e){for(let[t,i,s,r,o,a]of e){let l=this.ms[t];l&&Object.assign(l,{x:i,z:s,yaw:r,st:l.type==="guest"?5:l.type==="shy"?0:o===4?2:o,up:a,path:null,wake:o===4||o===2?1:0,goal:null}),l&&l.st===3&&(l.goal=this.farFrom(l,10),l.cool=6),l&&l.st===2&&(l.last={x:i,z:s})}}},Zo=n=>n.L;var Gu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return K_(e).buffer}};function K_(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function qu(n){return new Wu(n).unpack()}function Yu(n){let e=new Xu,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Wu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Xu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Gu,this._textEncoder=new TextEncoder}};var W0=!0,X0=!0;function kr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ui(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Jo("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let f=t(h);f&&(l.handleEvent?l.handleEvent(f):l(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function q0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(W0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Y0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(X0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Jo(){if(typeof window=="object"){if(W0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ur(n,e){X0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function $0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(kr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(kr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(kr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=kr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function G0(n){return Object.prototype.toString.call(n)==="[object Object]"}function ju(n){return G0(n)?Object.keys(n).reduce(function(e,t){let i=G0(n[t]),s=i?ju(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function $u(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?$u(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{$u(n,n.get(s),t)})}))}function Zu(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&$u(n,a,s)})}),s}var Cc={};va(Cc,{fixNegotiationNeeded:()=>nf,shimAddTrackRemoveTrack:()=>tf,shimAddTrackRemoveTrackWithNative:()=>Z0,shimGetSendersWithDtmf:()=>Qu,shimGetUserMedia:()=>Ec,shimMediaStream:()=>Ju,shimOnTrack:()=>Ku,shimPeerConnection:()=>Ac,shimSenderReceiverGetStats:()=>ef});var j0=Jo;function Ec(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let f=function(p,x){return p?p+x.charAt(0).toUpperCase()+x.slice(1):x==="deviceId"?"sourceId":x};if(h.ideal!==void 0){l.optional=l.optional||[];let p={};typeof h.ideal=="number"?(p[f("min",c)]=h.ideal,l.optional.push(p),p={},p[f("max",c)]=h.ideal,l.optional.push(p)):(p[f("",c)]=h.ideal,l.optional.push(p))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[f("",c)]=h.exact):["min","max"].forEach(p=>{h[p]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[f(p,c)]=h[p])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,f,p){f in h&&!(p in h)&&(h[p]=h[f],delete h[f])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let f;if(c.exact==="environment"||c.ideal==="environment"?f=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(p=>{p=p.filter(y=>y.kind==="videoinput");let x=p.find(y=>f.some(m=>y.label.toLowerCase().includes(m)));return!x&&p.length&&f.includes("back")&&(x=p[p.length-1]),x&&(a.video.deviceId=c.exact?{exact:x.deviceId}:{ideal:x.deviceId}),a.video=i(a.video),j0("chrome: "+JSON.stringify(a)),l(a)})}a.video=i(a.video)}return j0("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,f=>{c&&c(r(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Ju(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Ku(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ui(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Qu(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function ef(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Zu(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ui(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Zu(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Z0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(f=>f.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function tf(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Z0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(f=>this._reverseStreams[f.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(f=>{if(this.getSenders().find(x=>x.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let f=new n.MediaStream(h.getTracks());this._streams[h.id]=f,this._reverseStreams[f.id]=h,h=f}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let p=[].slice.call(arguments,1);if(p.length!==1||!p[0].getTracks().find(m=>m===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(m=>m.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let y=this._streams[f.id];if(y)y.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let m=new n.MediaStream([h]);this._streams[f.id]=m,this._reverseStreams[m.id]=f,this.addStream(m)}return this.getSenders().find(m=>m.track===h)};function r(c,h){let f=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(p=>{let x=c._reverseStreams[p],y=c._streams[x.id];f=f.replace(new RegExp(y.id,"g"),x.id)}),new RTCSessionDescription({type:h.type,sdp:f})}function o(c,h){let f=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(p=>{let x=c._reverseStreams[p],y=c._streams[x.id];f=f.replace(new RegExp(x.id,"g"),y.id)}),new RTCSessionDescription({type:h.type,sdp:f})}["createOffer","createAnswer"].forEach(function(c){let h=n.RTCPeerConnection.prototype[c],f={[c](){let p=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[y=>{let m=r(this,y);p[0].apply(null,[m])},y=>{p[1]&&p[1].apply(null,y)},arguments[2]]):h.apply(this,arguments).then(y=>r(this,y))}};n.RTCPeerConnection.prototype[c]=f[c]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let p;Object.keys(this._streams).forEach(x=>{this._streams[x].getTracks().find(m=>h.track===m)&&(p=this._streams[x])}),p&&(p.getTracks().length===1?this.removeStream(this._reverseStreams[p.id]):p.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Ac(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function nf(n,e){e.version>102||Ui(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Ic={};va(Ic,{shimAddTransceiver:()=>hf,shimCreateAnswer:()=>df,shimCreateOffer:()=>ff,shimGetDisplayMedia:()=>J0,shimGetParameters:()=>uf,shimGetStats:()=>rf,shimGetUserMedia:()=>Rc,shimOnTrack:()=>sf,shimPeerConnection:()=>Pc,shimRTCDataChannel:()=>cf,shimReceiverGetStats:()=>af,shimRemoveStream:()=>lf,shimSenderGetStats:()=>of});function Rc(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Ur("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function J0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function sf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Pc(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function rf(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,f)=>{l.set(f,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function of(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function af(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ui(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function lf(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Ur("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function cf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function hf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function uf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ff(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function df(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Lc={};va(Lc,{shimAudioContext:()=>bf,shimCallbacksAPI:()=>gf,shimConstraints:()=>K0,shimCreateOfferLegacy:()=>_f,shimGetUserMedia:()=>xf,shimLocalStreamsAPI:()=>pf,shimRTCIceServerUrls:()=>yf,shimRemoteStreamsAPI:()=>mf,shimTrackEventTransceiver:()=>vf});function pf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function mf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function gf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let f=arguments.length>=2?arguments[2]:arguments[0],p=t.apply(this,[f]);return h?(p.then(c,h),Promise.resolve()):p},e.createAnswer=function(c,h){let f=arguments.length>=2?arguments[2]:arguments[0],p=i.apply(this,[f]);return h?(p.then(c,h),Promise.resolve()):p};let a=function(l,c,h){let f=s.apply(this,[l]);return h?(f.then(c,h),Promise.resolve()):f};e.setLocalDescription=a,a=function(l,c,h){let f=r.apply(this,[l]);return h?(f.then(c,h),Promise.resolve()):f},e.setRemoteDescription=a,a=function(l,c,h){let f=o.apply(this,[l]);return h?(f.then(c,h),Promise.resolve()):f},e.addIceCandidate=a}function xf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(K0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function K0(n){return n&&n.video!==void 0?Object.assign({},n,{video:ju(n.video)}):n}function yf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Ur("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function vf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function _f(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function bf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Tf={};va(Tf,{removeExtmapAllowMixed:()=>kc,shimAddIceCandidateNullOrEmpty:()=>ta,shimConnectionState:()=>Nc,shimMaxMessageSize:()=>Qo,shimParameterlessSetLocalDescription:()=>na,shimRTCIceCandidate:()=>Ko,shimRTCIceCandidateRelayProtocol:()=>Dc,shimSendThrowTypeError:()=>ea});var zr=pd(Sf());function Ko(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=zr.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ui(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Dc(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ui(n,"icecandidate",e=>{if(e.candidate){let t=zr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Qo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=zr.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=zr.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=zr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=s(l),h=r(arguments[0],l),f;c===0&&h===0?f=Number.POSITIVE_INFINITY:c===0||h===0?f=Math.max(c,h):f=Math.min(c,h);let p={};Object.defineProperty(p,"maxMessageSize",{get(){return f}}),this._sctp=p}return o.apply(this,arguments)}}function ea(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ui(n,"datachannel",s=>(t(s.channel,s.target),s))}function Nc(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function kc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ta(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function na(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Q_=pd(Sf());function Q0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Jo,i=$0(n),s={browserDetails:i,commonShim:Tf,extractVersion:kr,disableLog:q0,disableWarnings:Y0,sdp:Q_};switch(i.browser){case"chrome":if(!Cc||!Ac||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Cc,ta(n,i),na(n,i),Ec(n,i),Ju(n,i),Ac(n,i),Ku(n,i),tf(n,i),Qu(n,i),ef(n,i),nf(n,i),Ko(n,i),Dc(n,i),Nc(n,i),Qo(n,i),ea(n,i),kc(n,i);break;case"firefox":if(!Ic||!Pc||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Ic,ta(n,i),na(n,i),Rc(n,i),Pc(n,i),rf(n,i),sf(n,i),lf(n,i),of(n,i),af(n,i),cf(n,i),hf(n,i),uf(n,i),ff(n,i),df(n,i),Ko(n,i),Nc(n,i),Qo(n,i),ea(n,i);break;case"safari":if(!Lc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Lc,ta(n,i),na(n,i),yf(n,i),_f(n,i),gf(n,i),pf(n,i),mf(n,i),vf(n,i),xf(n,i),bf(n,i),Ko(n,i),Dc(n,i),Qo(n,i),ea(n,i),kc(n,i);break;default:t("Unsupported browser!");break}return s}var eb=Q0({window:typeof window>"u"?void 0:window}),wf=eb;function Os(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var zc=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function tb(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Ef=wf.default||wf,ia=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Ef.browserDetails.browser}getVersion(){return Ef.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Ef.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},nb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),tm=()=>Math.random().toString(36).slice(2),em={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Af=class extends zc{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=em,this.browser=ia.getBrowser(),this.browserVersion=ia.getVersion(),this.pack=Yu,this.unpack=qu,this.supports=(function(){let t={browser:ia.isBrowserSupported(),webRTC:ia.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(em),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!ia.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=nb,this.randomToken=tm}},Vn=new Af,ib="PeerJS: ";var Cf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[ib,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ue=new Cf,kf={},sb=Object.prototype.hasOwnProperty,zn="~";function ra(){}Object.create&&(ra.prototype=Object.create(null),new ra().__proto__||(zn=!1));function rb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function nm(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new rb(t,i||n,s),o=zn?zn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function Uc(n,e){--n._eventsCount===0?n._events=new ra:delete n._events[e]}function Ln(){this._events=new ra,this._eventsCount=0}Ln.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)sb.call(t,i)&&e.push(zn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Ln.prototype.listeners=function(e){var t=zn?zn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};Ln.prototype.listenerCount=function(e){var t=zn?zn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Ln.prototype.emit=function(e,t,i,s,r,o){var a=zn?zn+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,f;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,s),!0;case 5:return l.fn.call(l.context,t,i,s,r),!0;case 6:return l.fn.call(l.context,t,i,s,r,o),!0}for(f=1,h=new Array(c-1);f<c;f++)h[f-1]=arguments[f];l.fn.apply(l.context,h)}else{var p=l.length,x;for(f=0;f<p;f++)switch(l[f].once&&this.removeListener(e,l[f].fn,void 0,!0),c){case 1:l[f].fn.call(l[f].context);break;case 2:l[f].fn.call(l[f].context,t);break;case 3:l[f].fn.call(l[f].context,t,i);break;case 4:l[f].fn.call(l[f].context,t,i,s);break;default:if(!h)for(x=1,h=new Array(c-1);x<c;x++)h[x-1]=arguments[x];l[f].fn.apply(l[f].context,h)}}return!0};Ln.prototype.on=function(e,t,i){return nm(this,e,t,i,!1)};Ln.prototype.once=function(e,t,i){return nm(this,e,t,i,!0)};Ln.prototype.removeListener=function(e,t,i,s){var r=zn?zn+e:e;if(!this._events[r])return this;if(!t)return Uc(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&Uc(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:Uc(this,r)}return this};Ln.prototype.removeAllListeners=function(e){var t;return e?(t=zn?zn+e:e,this._events[t]&&Uc(this,t)):(this._events=new ra,this._eventsCount=0),this};Ln.prototype.off=Ln.prototype.removeListener;Ln.prototype.addListener=Ln.prototype.on;Ln.prefixed=zn;Ln.EventEmitter=Ln;kf=Ln;var Bs={};Os(Bs,"ConnectionType",()=>ps);Os(Bs,"PeerErrorType",()=>tn);Os(Bs,"BaseConnectionErrorType",()=>Rf);Os(Bs,"DataConnectionErrorType",()=>Uf);Os(Bs,"SerializationType",()=>Gc);Os(Bs,"SocketEventType",()=>ds);Os(Bs,"ServerMessageType",()=>In);var ps=(function(n){return n.Data="data",n.Media="media",n})({}),tn=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Rf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Uf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Gc=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ds=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),In=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),im="1.5.5",Pf=class extends kf.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+im),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ue.log("Server message received:",r)}catch{Ue.log("Invalid server message",s.data);return}this.emit(ds.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ue.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ds.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ue.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ue.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:In.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ds.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Fc=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ps.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ue.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ue.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ue.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:In.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ue.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Rf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ue.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Rf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ue.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ue.log("Listening for data channel"),e.ondatachannel=o=>{Ue.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Ue.log("Listening for remote stream"),e.ontrack=o=>{Ue.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,i);if(l.type===ps.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){Ue.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ue.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ue.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ps.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:In.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(tn.WebRTC,s),Ue.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(tn.WebRTC,i),Ue.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ue.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ue.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:In.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(tn.WebRTC,s),Ue.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(tn.WebRTC,i),Ue.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Ue.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Ue.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(tn.WebRTC,o),Ue.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ue.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ue.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(tn.WebRTC,t),Ue.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ue.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ue.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ue.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Oc=class extends kf.EventEmitter{emitError(e,t){Ue.error("Error:",t),this.emit("error",new If(`${e}`,t))}},If=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Bc=class extends Oc{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Hc=class n extends Bc{static#e=this.ID_PREFIX="mc_";get type(){return ps.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Vn.randomToken(),this._negotiator=new Fc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ue.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ue.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ue.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case In.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case In.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ue.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ue.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Lf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",im),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ue.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Vn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Vn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ue.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Vc=class n extends Bc{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ps.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+tm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Fc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ue.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ue.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ue.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Uf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case In.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case In.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ue.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},oa=class extends Vc{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Vc.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ue.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},sa=class extends oa{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new zc,this.serialization=Gc.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=qu(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=tb(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Yu(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ue.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Df=class extends oa{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Gc.None}},Nf=class extends oa{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Vn.chunkedMTU){this.emitError(Uf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Gc.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var aa=class n extends Oc{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Df,json:Nf,binary:sa,"binary-utf8":sa,default:sa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Vn.CLOUD_HOST,port:Vn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Vn.randomToken(),config:Vn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Vn.CLOUD_HOST?this._options.secure=Vn.isSecure():this._options.host==Vn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ue.setLogFunction(this._options.logFunction),Ue.logLevel=this._options.debug||0,this._api=new Lf(t),this._socket=this._createServerConnection(),!Vn.supports.audioVideo&&!Vn.supports.data){this._delayedAbort(tn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Vn.validateId(i)){this._delayedAbort(tn.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(tn.ServerError,s))}_createServerConnection(){let e=new Pf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ds.Message,t=>{this._handleMessage(t)}),e.on(ds.Error,t=>{this._abort(tn.SocketError,t)}),e.on(ds.Disconnected,()=>{this.disconnected||(this.emitError(tn.Network,"Lost connection to server."),this.disconnect())}),e.on(ds.Close,()=>{this.disconnected||this._abort(tn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case In.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case In.Error:this._abort(tn.ServerError,i.msg);break;case In.IdTaken:this._abort(tn.UnavailableID,`ID "${this.id}" is taken`);break;case In.InvalidKey:this._abort(tn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case In.Leave:Ue.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case In.Expire:this.emitError(tn.PeerUnavailable,`Could not connect to peer ${s}`);break;case In.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Ue.warn(`Offer received for existing Connection ID:${r}`)),i.type===ps.Media){let l=new Hc(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(i.type===ps.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{Ue.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!i){Ue.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ue.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ue.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(tn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ue.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(tn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ue.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Hc(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ue.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ue.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ue.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ue.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ue.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ue.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(tn.ServerError,t))}};var Of="oddeleni0-",sm=4,rm="ABCDEFGHJKLMNPRSTUVXYZ",Fr=n=>String(n??"").slice(0,14)||"Hr\xE1\u010D",ob=()=>Array.from(crypto.getRandomValues(new Uint32Array(5)),n=>rm[n%rm.length]).join(""),ne={peer:null,door:null,id:null,host:null,code:"",name:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map,on:{},stream:()=>null},zf={"peer-unavailable":"M\xEDstnost s t\xEDmhle k\xF3dem neexistuje.",network:"Nejde se spojit se seznamovac\xEDm serverem. Zkontroluj internet.","browser-incompatible":"Prohl\xED\u017Ee\u010D neum\xED WebRTC.","server-error":"Seznamovac\xED server neodpov\xEDd\xE1, zkus to za chv\xEDli."},Bf=n=>new Promise((e,t)=>{let i=n?new aa(n):new aa,s=setTimeout(()=>{i.destroy(),t({type:"network"})},12e3);i.once("open",()=>{clearTimeout(s),e(i)}),i.once("error",r=>{clearTimeout(s),i.destroy(),t(r)})}),la=(n,e)=>{let t=ne.conns.get(n);if(t?.open)try{return t.send(e),!0}catch{}return!1};ne.send=n=>{for(let e of n.to?[n.to]:ne.order)e!==ne.id&&!la(e,n)&&e!==ne.host&&ne.id!==ne.host&&la(ne.host,{s:"via",to:e,m:n})};var ca=()=>ne.host===ne.id;function Wc(n,e){ne.conns.set(e,n),ne.last.set(e,performance.now()),n.on("data",t=>{!t||typeof t!="object"||(ne.last.set(e,performance.now()),ab(e,t))}),n.on("close",()=>Hf(e,n)),n.on("error",()=>{})}function ab(n,e){if(e.s!=="ping"){if(e.s==="bye"){let t=ne.conns.get(n);Hf(n,t),t?.close();return}if(e.s==="via"){ca()&&ne.order.includes(n)&&ne.order.includes(e.to)&&e.m&&typeof e.m=="object"&&la(e.to,{s:"rel",f:n,m:e.m});return}if(e.s==="rel"){n===ne.host&&ne.order.includes(e.f)&&e.m&&!e.m.s&&ne.on.msg({...e.m,f:e.f});return}if(e.s==="peer"){if(n===ne.host&&!ne.order.includes(e.id)){ne.order.push(e.id),ne.names[e.id]=Fr(e.name),ne.on.peer(e.id,ne.names[e.id]);let t=ne.wait.get(e.id);t&&(ne.wait.delete(e.id),am(t))}return}if(e.s==="left"){n===ne.host&&Ff(e.id);return}!e.s&&ne.order.includes(n)&&ne.on.msg({...e,f:n})}}function Hf(n,e){e&&ne.conns.get(n)!==e||(ne.conns.delete(n),ne.order.includes(n)&&(ca()?(Ff(n),ne.send({s:"left",id:n})):n===ne.host&&Ff(n)))}function Ff(n){if(!ne.order.includes(n)||n===ne.id)return;ne.order=ne.order.filter(i=>i!==n);let e=ne.conns.get(n);ne.conns.delete(n),e?.close(),ne.calls.get(n)?.close(),ne.calls.delete(n),n===ne.host&&(ne.host=ne.order[0],ca()&&lb(ne.code)),ne.on.left(n,ne.host)}async function lb(n){for(let e=0;e<8&&ne.peer&&ne.code===n&&ca();e++){await new Promise(t=>setTimeout(t,2500+e*1500));try{let t=await Bf(Of+n);if(ne.code!==n||!ne.peer){t.destroy();return}ne.door=t,om(t);return}catch{}}}function om(n){n.on("connection",e=>e.on("open",()=>{let t=e.metadata||{};if(t.join){if(!ca()||ne.order.length>=sm){e.send({s:"err",msg:ne.order.length>=sm?"M\xEDstnost je pln\xE1.":"M\xEDstnost u\u017E neexistuje."}),setTimeout(()=>e.close(),600);return}let i=e.peer;if(ne.order.includes(i))return e.close();let s=Fr(t.name);Wc(e,i),e.send({s:"joined",host:ne.id,peers:ne.order.map(r=>({id:r,name:ne.names[r]}))}),ne.send({s:"peer",id:i,name:s}),ne.order.push(i),ne.names[i]=s,ne.on.peer(i,s)}else ne.conns.has(e.peer)||Wc(e,e.peer)})),n.on("call",e=>ne.order.includes(e.peer)?am(e):ne.wait.set(e.peer,e))}function am(n){ne.calls.set(n.peer,n),n.on("stream",e=>ne.on.voice(n.peer,e)),n.localStream||n.answer(ne.stream())}function lm(n){ne.peer=n,ne.id=n.id,om(n),n.on("disconnected",()=>setTimeout(()=>{ne.peer===n&&!n.destroyed&&n.reconnect()},3e3)),n.on("error",e=>console.warn("peer",e.type))}ne.create=async n=>{ne.close();for(let e=0;;e++){let t=ob();try{let i=await Bf(Of+t);lm(i),Object.assign(ne,{code:t,host:i.id,order:[i.id],names:{[i.id]:Fr(n)}});return}catch(i){if(i.type!=="unavailable-id"||e>4)throw zf[i.type]||"M\xEDstnost se nepoda\u0159ilo zalo\u017Eit."}}};ne.join=async(n,e)=>{ne.close();let t;try{t=await Bf()}catch(i){throw zf[i.type]||"Spojen\xED selhalo."}lm(t);try{await new Promise((i,s)=>{let r=t.connect(Of+n,{reliable:!0,serialization:"json",metadata:{join:1,name:Fr(e)}}),o=setTimeout(()=>s("Nepoda\u0159ilo se spojit nap\u0159\xEDmo. N\u011Bkter\xFD z router\u016F to nejsp\xED\u0161 blokuje, zkuste jinou s\xED\u0165."),15e3);t.on("error",a=>{a.type==="peer-unavailable"&&s(zf[a.type])}),r.once("data",a=>{if(clearTimeout(o),a.s!=="joined")return s(a.msg?String(a.msg):"Spojen\xED selhalo.");Object.assign(ne,{code:n,host:a.host,order:[...a.peers.map(l=>l.id),t.id],names:{[t.id]:Fr(e)}}),a.peers.forEach(l=>ne.names[l.id]=Fr(l.name)),Wc(r,a.host);for(let l of a.peers)if(l.id!==a.host){let c=t.connect(l.id,{reliable:!0,serialization:"json",metadata:{}});c.on("open",()=>Wc(c,l.id))}i()})})}catch(i){throw ne.close(),i}};ne.callAll=()=>{for(let n of ne.order)if(n!==ne.id&&!ne.calls.has(n)){let e=ne.peer.call(n,ne.stream());e&&(ne.calls.set(n,e),e.on("stream",t=>ne.on.voice(n,t)))}};ne.bye=()=>{for(let n of ne.conns.keys())la(n,{s:"bye"})};ne.close=()=>{ne.bye();let n=ne.peer,e=ne.door;Object.assign(ne,{peer:null,door:null,id:null,host:null,code:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map}),n?.destroy(),e?.destroy()};ne.tick=()=>{if(!ne.peer)return;let n=performance.now(),e=n-(ne.tk||n)>4e3;ne.tk=n;for(let[t]of ne.conns)if(la(t,{s:"ping"}),e&&ne.last.set(t,n),n-(ne.last.get(t)||n)>2e4){let i=ne.conns.get(t);Hf(t,i),i?.close()}};function Xc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0,x=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in f.attributes){if(!i.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;r[y]===void 0&&(r[y]=[]),r[y].push(f.attributes[y]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in f.morphAttributes){if(!s.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[y].length!==n[0].morphAttributes[y].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+y+'" morph attribute.'),null;o[y]===void 0&&(o[y]=[]),o[y].push(f.morphAttributes[y]),x++}if(x!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let y;if(t)y=f.index.count;else if(f.attributes.position!==void 0)y=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,y,h),c+=y}}if(t){let h=0,f=[];for(let p=0;p<n.length;++p){let x=n[p].index;for(let y=0;y<x.count;++y)f.push(x.getX(y)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=cm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let x=[];for(let m=0;m<o[h].length;++m)x.push(o[h][m][p]);let y=cm(x);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(y)}}}return l}function cm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new $t(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let p=0,x=h.count;p<x;p++)for(let y=0;y<t;y++){let m=h.getComponent(p,y);a.setComponent(p+f,y,m)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var cb=new Float64Array(1),gw=new Int32Array(cb.buffer);var It=(n,e)=>n+Math.random()*(e-n),$n=new pn,Or=7,Hs,Br;function hb(){let n=[],e=(m,u,g,M,C=.02)=>n.push({a:m,b:u,ra:g,rb:M,k:C});e([0,.042,-.055],[0,.046,.02],.036,.031),e([0,.046,.02],[0,.05,.07],.029,.021),e([0,.05,.07],[0,.04,.112],.019,.008);for(let m of[-1,1])e([m*.014,.066,.066],[m*.021,.078,.062],.008,.009,.004),e([m*.024,.03,-.055],[m*.03,.02,-.03],.017,.012,.012);let{P:t,I:i}=Uu(n,[],[-.06,-.005,-.11],[.06,.1,.13],.0058),s=t.length/3,r=new Float32Array(s*3),o=new Ct;for(let m=0;m<s;m++){let u=t[m*3+1],g=t[m*3+2],M=t[m*3],C=.75+.5*Math.abs(Math.sin(M*410+g*270)*Math.sin(u*390-g*330)),E=g>.104?[.2,.09,.08]:u>.066&&g>.054&&Math.abs(M)>.011?[.12,.06,.05]:u<.025?[.05,.043,.038]:[.02,.0165,.0145];r.set(E.map(I=>I*C),m*3)}o.setAttribute("position",new et(t,3)),o.setAttribute("color",new $t(r,3)),o.setIndex(i),o.computeVertexNormals();let a=new go(.0052,.024,3,6);a.translate(0,-.013,0);let l=new on(.0065,6,5);l.scale(1,.5,1.7),l.translate(0,-.028,.005);let c=new Ft(.0042,.0048,.03,6);c.rotateX(Math.PI/2),c.translate(0,0,-.014);let h=Xc([-1,1].map(m=>{let u=new on(.0036,8,6);return u.translate(m*.0145,.058,.086),u})),f=new on(1,12,8);f.scale(.0095,.0052,.018),f.translate(0,.006,0);let p=new on(.0055,8,6);p.translate(0,.005,.018);let x=[f,p],y=(m,u,g,M,C=.004)=>{let E=new Ft(5e-4,9e-4,M,4);E.rotateZ(Math.PI/2),E.translate(M/2,0,0),E.rotateY(g),E.translate(m,C,u),x.push(E)};for(let m of[-.007,.002,.01])y(.006,m,m*60,.019),y(-.006,m,Math.PI-m*60,.019);y(.002,.021,-1.2,.026,.008),y(-.002,.021,Math.PI+1.2,.026,.008),Hs={rat:o,leg:Xc([a,l]),tail:c,eye:h,roach:Xc(x)},Br={fur:new Pt({vertexColors:!0,roughness:.78}),skin:new Pt({color:4861739,roughness:.55}),eye:new Pt({color:328451,roughness:.05,emissive:2755076}),roach:new Pt({color:2888198,roughness:.22})}}var qc=class{constructor(e,t,i){Hs||hb(),this.L=t,this.g=new Ot,e.add(this.g),this.open=[];for(let a=0;a<t.g.length;a++)(t.g[a]===1||t.g[a]===2)&&!t.blocked[a]&&this.open.push({x:(a%t.N+.5)*2.2,z:((a/t.N|0)+.5)*2.2});let s=a=>{for(let l=0;l<40;l++){let c=this.open[Math.random()*this.open.length|0];if(Math.hypot(c.x-t.elev.x,c.z-t.elev.z)>a)return c}return this.open[0]};this.rats=[];for(let a=0;a<4+i;a++){let l=s(6),c=1+(Math.random()*2.4|0);for(let h=0;h<c;h++)this.rats.push({x:l.x+It(-.8,.8),z:l.z+It(-.8,.8),yaw:It(0,6.28),s:It(1.05,1.5),st:0,t:It(0,3),d:0,ph:It(0,9),ox:It(-.7,.7),oz:It(-.7,.7),v:0,path:null,snd:0,cool:0})}if(this.nests=[],t.mod!=="flood")for(let a=0;a<4+i;a++){let l=s(5),c={x:l.x,z:l.z,on:!1,t:0,a:[]};for(let h=0;h<13;h++)c.a.push({});this.fill(c),this.nests.push(c)}let r=(a,l,c,h)=>{let f=new ns(a,l,Math.max(1,c));return f.count=c,f.frustumCulled=!1,f.castShadow=!!h,f.receiveShadow=!0,this.g.add(f),f},o=this.rats.length;this.body=r(Hs.rat,Br.fur,o,1),this.leg=r(Hs.leg,Br.skin,o*4),this.tail=r(Hs.tail,Br.skin,o*Or,1),this.eye=r(Hs.eye,Br.eye,o),this.bug=r(Hs.roach,Br.roach,this.nests.length*13)}fill(e){e.on=!1;for(let t of e.a){let i=It(0,6.28),s=It(.05,.85);Object.assign(t,{x:e.x+Math.cos(i)*s,z:e.z+Math.sin(i)*s,yaw:It(0,6.28),k:1,s:It(.8,1.5),v:0,w:It(0,2),dl:It(0,.35)})}}burst(e){let t=this.L,i=this.open.slice().sort((r,o)=>Math.hypot(r.x-e.x,r.z-e.z)-Math.hypot(o.x-e.x,o.z-e.z))[0],s=this.rats.slice().sort((r,o)=>Math.hypot(o.x-e.x,o.z-e.z)-Math.hypot(r.x-e.x,r.z-e.z));if(i)for(let r of s.slice(0,2)){r.x=e.x+e.fx*.5+It(-.2,.2),r.z=e.z+e.fz*.5+It(-.2,.2),r.cool=.9;let o=wc(t,this.open,i,[e],!0);o&&(r.st=2,r.path=o.path,r.pi=1,r.sp=It(3.6,4.8))}}threat(e,t,i,s){for(let r of t){if(r.st!=="ok"||r.hid>=0)continue;let o=Math.hypot(r.x-e.x,r.z-e.z);if(o>9)continue;let a=((e.x-r.x)*-Math.sin(r.yaw)+(e.z-r.z)*-Math.cos(r.yaw))/(o||1);if((o<i*(r.cr?.5:r.mv===2?1.5:1)||r.fl&&a>.93&&o<s)&&Tt(this.L,r.x,r.z,e.x,e.z))return r}return null}update(e,t,i,s){let r=this.L,o=(c,h)=>{$n.updateMatrix(),c.setMatrixAt(h,$n.matrix)},a=(c,h)=>{$n.scale.setScalar(0),o(c,h)};this.rats.forEach((c,h)=>{c.t-=e,c.cool-=e;let f=Math.hypot(c.x-s.x,c.z-s.z);if(f<12&&c.cool<0&&this.threat(c,i,3.6,6.5)){c.cool=c.st===2?.8:1.2;let w=wc(r,this.open,c,i.filter(R=>R.st==="ok"),c.st===2);w&&(c.st!==2&&Math.random()<.75&&fe.play("ratSqueak",{x:c.x,y:.1,z:c.z},1),c.st=2,c.path=w.path,c.pi=1,c.sp=It(3.4,4.6))}let p,x,y=0;if(c.st===2){let T=c.path[c.pi];if(T===void 0)c.st=0,c.t=It(1,4),c.cool=0;else{let w=[c.path[c.pi-1],T,c.path[c.pi+1]].some(R=>R!==void 0&&r.g[R]===3)?.12:1;p=(T%r.N+.5)*2.2+c.ox*w,x=((T/r.N|0)+.5)*2.2+c.oz*w,y=c.sp,Math.hypot(p-c.x,x-c.z)<.14&&c.pi++}}else if(c.st===1)p=c.gx,x=c.gz,y=.55,(c.t<0||Math.hypot(p-c.x,x-c.z)<.06)&&(c.st=0,c.t=It(1,5));else if(c.t<0){let T=vn(r,c.x,c.z),w=(T%r.N+.5)*2.2,R=((T/r.N|0)+.5)*2.2;c.gx=w+It(-.8,.8),c.gz=R+It(-.8,.8),c.st=1,c.t=2.5}if(c.v+=(y-c.v)*Math.min(1,e*12),p!==void 0&&c.st){let T=p-c.x,w=x-c.z,R=Math.hypot(T,w)||1,D=Math.min(R,c.v*e);c.x+=T/R*D,c.z+=w/R*D,c.d+=D;let k=Math.atan2(T,w)+(c.st===2?Math.sin(t*9+c.ph)*.12:0)-c.yaw;c.yaw+=Math.atan2(Math.sin(k),Math.cos(k))*Math.min(1,e*14)}if(c.st===2&&f<11&&(c.snd-=e)<0&&(c.snd=.3,fe.play("scurry",{x:c.x,y:.05,z:c.z},.8)),f>17){for(let T of[this.body,this.eye])a(T,h);for(let T=0;T<4;T++)a(this.leg,h*4+T);for(let T=0;T<Or;T++)a(this.tail,h*Or+T);return}let m=Math.min(1,c.v/2),u=c.d*30,g=c.s,M=Math.sin(c.yaw),C=Math.cos(c.yaw),E=(T,w,R)=>$n.position.set(c.x+(T*C+R*M)*g,w*g,c.z+(-T*M+R*C)*g),I=Math.abs(Math.sin(u))*.012*m,A=c.v<.1?Math.sin(t*13+c.ph)*.02+Math.max(0,Math.sin(t*.7+c.ph))*-.35:Math.sin(u*2)*.1*m;$n.scale.setScalar(g),$n.rotation.set(A,c.yaw,0,"YXZ"),E(0,I+(A<-.05?.008:0),0),o(this.body,h),o(this.eye,h);for(let T=0;T<4;T++){let w=T<2,R=T&1?1:-1;$n.rotation.set(Math.sin(u+(w?0:2.4)+(T&1)*.7)*.95*Math.min(1,c.v*1.6),c.yaw,0,"YXZ"),E(R*.022,.03+I*.6,w?.045:-.052),o(this.leg,h*4+T)}let d=0,b=-.088,_=.034+I,v=0;for(let T=0;T<Or;T++){v+=Math.sin(t*(c.st===2?11:1.6)+c.ph-T*.8)*(.09+.05*m);let w=1-T/Or*.72;$n.rotation.set(0,c.yaw+v,0,"YXZ"),E(d,_,b),$n.scale.set(g*w,g*w,g),o(this.tail,h*Or+T),d-=Math.sin(v)*.027,b-=Math.cos(v)*.027,_+=(Math.max(.006,.02-T*.004)+m*.02-_)*.6}$n.scale.setScalar(g)});for(let c of[this.body,this.leg,this.tail,this.eye])c.instanceMatrix.needsUpdate=!0;let l=0;for(let c of this.nests){let h=Math.hypot(c.x-s.x,c.z-s.z);if(!c.on&&h<9){let f=this.threat(c,i,2.8,5.5);if(f){c.on=!0,c.t=0,fe.play("roach",{x:c.x,y:.05,z:c.z},1);for(let p of c.a)p.yaw=Math.atan2(p.x-f.x,p.z-f.z)+It(-1,1),p.v=It(1.5,2.6)}}c.on&&(c.t+=e)>28&&h>12&&this.fill(c);for(let f of c.a){if(h>12||f.k<=0){a(this.bug,l++);continue}if(c.on){if(c.t>f.dl){f.yaw+=Math.sin(t*17+f.dl*60)*e*5;let p=f.x+Math.sin(f.yaw)*f.v*e,x=f.z+Math.cos(f.yaw)*f.v*e;f.out||Pu(r,p+Math.sin(f.yaw)*.05,x+Math.cos(f.yaw)*.05)||c.t>1.6+f.dl*3?(f.out=!0,f.k=Math.max(0,f.k-e*5),f.k||(f.out=!1)):(f.x=p,f.z=x)}}else if((f.w-=e)<0)f.w=It(.3,3),f.yaw+=It(-1.5,1.5),f.mv=It(.03,.12);else if(f.mv>0){let p=Math.min(f.mv,e*.3),x=f.x+Math.sin(f.yaw)*p,y=f.z+Math.cos(f.yaw)*p;f.mv-=p,Math.hypot(x-c.x,y-c.z)<.9&&(f.x=x,f.z=y)}$n.position.set(f.x,0,f.z),$n.rotation.set(0,f.yaw,c.on?Math.sin(t*60+f.dl*99)*.08:0,"YXZ"),$n.scale.setScalar(f.s*f.k),o(this.bug,l++)}}this.bug.instanceMatrix.needsUpdate=!0}dispose(){this.g.removeFromParent();for(let e of[this.body,this.leg,this.tail,this.eye,this.bug])e.dispose()}};var Hr=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Vr=(n,e,t)=>Math.max(e,Math.min(t,n)),Gr=n=>Math.atan2(Math.sin(n),Math.cos(n)),$i=(n,e,t)=>({x:n.x+e*Math.cos(n.ry)+t*Math.sin(n.ry),z:n.z-e*Math.sin(n.ry)+t*Math.cos(n.ry)}),hm=["","sit","push","carry","rest"],ub={locker:"Schovat se do sk\u0159\xEDn\u011B",bed:"Schovat se pod postel",desk:"Schovat se pod st\u016Fl",optable:"Schovat se pod opera\u010Dn\xED st\u016Fl",tub:"Lehnout si do vany",drawers:"Zal\xE9zt do chladic\xEDho boxu"},fb={chair:"Sednout si",wheelchair:"Sednout si na voz\xEDk",gurney:"Lehnout si na leh\xE1tko"},um={chair:1.14,wheelchair:1.18,gurney:1.08},db={wheelchair:.74,gurney:1.32},fm={listener:"Za dve\u0159mi n\u011Bco cvak\xE1.",doll:"Za dve\u0159mi prask\xE1 porcel\xE1n.",crawler:"Za dve\u0159mi n\u011Bco \u0161kr\xE1be po strop\u011B.",moth:"Za dve\u0159mi se n\u011Bco t\u0159epot\xE1.",orderly:"Za dve\u0159mi n\u011Bkdo t\u011B\u017Ece d\xFDch\xE1.",shy:"Za dve\u0159mi n\u011Bkdo popotahuje."};function dm({G:n,net:e,keys:t,toast:i,msg:s,take:r,heal:o,PERK:a}){let l={src:[]},c=(d,b)=>{let _=n.me?.a;return _&&_.k===d&&(b===void 0||_.i===b)},h=(d,...b)=>[...n.players.values()].find(_=>_.a&&_.a.i===d&&b.includes(_.a.k)&&_.st!=="dead"),f=d=>n.L.props[d],p=(d,b,_)=>e.act({a:"use",i:d,k:b,..._}),x=(d,b,_=1,v)=>fe.play(d,{x:b.x,y:b.y??.7,z:b.z},_,v),y=d=>d.type==="gurney"?[-.62,0,.62].map(b=>({...$i(d,0,b),r:.3})):[{x:d.x,z:d.z,r:d.type==="chair"?.24:.34}],m=d=>{let b=0,_=0;for(let v=0;v<2;v++)for(let T of y(d)){let w=T.x,R=T.z;hs(n.L,T,T.r,d),d.x+=T.x-w,d.z+=T.z-R,b+=T.x-w,_+=T.z-R}return Math.hypot(b,_)},u=d=>{if(d.moved)return;d.moved=!0;let b=vn(n.L,d.x,d.z);d.thin||(n.L.blocked[b]=0),d.tilt&&(d.tilt=!1,d.o.children[0].matrix.identity(),d.o.children[0].matrixWorldNeedsUpdate=!0)},g=d=>{d.body=!1,d.bo&&(d.bo.visible=!1)},M=d=>{d.o&&(d.o.position.set(d.x,d.lift||0,d.z),d.o.rotation.y=d.ry,Iu(d))};l.reset=()=>{l.src=[];let d=n.me;d&&(d.a=null,d.ox=d.oz=0);for(let b of n.players.values())b.a=null},l.leave=d=>{let b=n.me,_=b?.a;if(!_)return;let v=f(_.i);if(b.a=null,b.ox=b.oz=0,!!v){if(_.k==="sit"){let T=v.type==="gurney"?[[.72,0],[-.72,0],[0,1.3],[0,-1.3]]:[[0,.62],[.62,0],[-.62,0],[0,-.75]];for(let[w,R]of T){let D=$i(v,w,R),k={...D};if(hs(n.L,k,.29),Hr(k,D)<.25&&Tt(n.L,v.x,v.z,k.x,k.z)){b.x=k.x,b.z=k.z;break}}}_.k!=="rest"&&(_.k==="carry"&&(v.off=!1,v.lift=0,m(v)),p(v.i,"put",{x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(2)})),d||fe.play("cloth",null,.6)}};let C=d=>{let b=n.me;b.a={k:"sit",i:d.i},b.vx=b.vz=0,b.yaw=d.ry+Math.PI,b.pitch=d.type==="gurney"?.35:0,l.lastRy=d.ry,b.ct=!1};l.hide=d=>{let b=n.me,_=n.L.lockers[d];b.hid=d,b.fl=!1,b.x=_.x,b.z=_.z,b.yaw=_.yaw,b.pitch=_.k==="tub"?.3:0,b.h=_.ey,b.ct=!1,_.k==="tub"&&e.act({a:"noise",x:_.x,z:_.z,r:6}),b.vx=b.vz=0,n.swal=!0,l.air=0,fe.play({locker:"locker",drawers:"locker",tub:"splash"}[_.k]||"cloth",_)},l.unhide=()=>{let d=n.me,b=n.L.lockers[d.hid];d.hid=-1,d.x=b.xx,d.z=b.xz,fe.play({locker:"locker",drawers:"locker",tub:"splash"}[b.k]||"cloth",d),n.swal=!0},l.options=d=>{let b=n.L,_=n.me,v=[...n.players.values()].filter(T=>!T.me);for(let T of b.props){if(Math.abs(T.x-_.x)>3.2||Math.abs(T.z-_.z)>3.2||T.off)continue;let w={x:T.fx,z:T.fz},R="u"+T.i,D=!T.u,k=(G,Z,$,re)=>({txt:G,hold:Z,fn:()=>p(T.i,$),snd:re}),O=D?k("Prohledat",1.6,"search","rummage"):null,z=T.hi!==void 0&&![...n.players.values()].some(G=>G.hid===T.hi)?{txt:ub[T.type],hold:0,fn:()=>l.hide(T.hi)}:null,W=(G,Z,$,re,Se,J)=>{Se||(Se=J,J=null),Se&&d(G,Z,$,re,Se.txt,Se.hold,Se.fn,R,J,Se.snd)};switch(T.type){case"locker":W(T.x+w.x*.25,1.2,T.z+w.z*.25,1.9,z);break;case"bed":W(T.x+w.x*.3,.5,T.z+w.z*.3,2.4,z,{txt:D&&_.hp<_.maxHp?"Lehnout si a nabrat s\xEDly":"Lehnout si",hold:0,fn:()=>{_.a={k:"rest",i:T.i},_.fl=!1,_.yaw=T.ry+Math.PI,_.pitch=.5,l.rest=0;let G=b.lockers[T.hi];G&&(_.x=G.xx,_.z=G.xz),fe.play("cloth")}});break;case"desk":W(T.x+w.x*.3,.6,T.z+w.z*.3,2.1,z,O);break;case"optable":W(T.x,.75,T.z,2.4,z,k("Zhasnout / rozsv\xEDtit lampu",0,"lamp"));break;case"tub":W(T.x,.5,T.z,2.3,z,k("Pustit vodu (hluk)",0,"tap"));break;case"drawers":W(T.x+w.x*.35,1.05,T.z+w.z*.35,2.2,z,O);break;case"cabinet":W(T.x+w.x*.2,1.2,T.z+w.z*.2,2,O,null);break;case"boxes":W(T.x,.4,T.z,2.1,O,null);break;case"shelf":W(T.x+w.x*.2,1.1,T.z+w.z*.2,2.1,O,T.u2?null:k("Shodit v\u011Bci (hluk)",0,"spill"));break;case"sink":W(T.x,.95,T.z,1.9,T.cd>n.t?null:k("Um\xFDt si obli\u010Dej",2.4,"wash","water"),k("Pustit vodu (hluk)",0,"tap"));break;case"iv":D&&W(T.x,1.4,T.z,1.9,k("P\xEDchnout si kapa\u010Dku",2.5,"iv","cloth"));break;case"barrel":W(T.x,.8,T.z,1.9,k("Zabu\u0161it na sud (velk\xFD hluk)",0,"knock"));break;case"generator":W(T.x+w.x*.3,.8,T.z+w.z*.3,2.4,T.cd>n.t?null:k("Nahodit gener\xE1tor (velk\xFD hluk)",3,"gen","crank"));break;default:{let G=h(T.i,"sit");if(h(T.i,"push","carry"))break;let $=T.type==="chair"?{txt:"Vz\xEDt \u017Eidli",hold:0,fn:()=>p(T.i,"carry")}:{txt:G?"Tla\u010Dit: "+G.name:"Tla\u010Dit",hold:0,fn:()=>p(T.i,"push")};T.body?W(T.x,.85,T.z,2.3,D?k("Odkr\xFDt plachtu",1.4,"uncover","cloth"):null,$):G?T.type!=="chair"&&W(T.x,.9,T.z,2.3,$):W(T.x,T.type==="gurney"?.8:.6,T.z,2.2,{txt:T.tilt?"Postavit \u017Eidli a sednout si":fb[T.type],hold:0,fn:()=>p(T.i,"sit")},$)}}}for(let T of v)if(T.st==="ok"&&T.hid<0&&(_.spare>0||_.med>0)){let w=(O,z)=>({txt:z,hold:0,fn:()=>{_[O==="battery"?"spare":"med"]--,e.act({a:"give",id:T.id,k:O})}}),R=_.spare>0?w("battery","D\xE1t baterii: "+T.name):null,D=_.med>0?w("medkit","D\xE1t l\xE9k\xE1rni\u010Dku: "+T.name):null,k=R||D;d(T.x,1.25,T.z,1.9,k.txt,0,k.fn,"g"+T.id,R?D:null)}},l.doorAlt=d=>d.open?null:{txt:"Poslouchat za dve\u0159mi",hold:1.3,fn:()=>{let b=n.me,_=d.axis===0?Math.sign(d.wx-b.x):Math.sign(d.wz-b.z),v=null,T=11;for(let w of n.mon){if(!fm[w.type])continue;let R=d.axis===0?(w.x-d.wx)*_:(w.z-d.wz)*_,D=Math.hypot(w.x-d.wx,w.z-d.wz);R>0&&D<T&&(T=D,v=w)}v?(fe.play(v.type==="doll"?"doll":v.type,{x:d.wx,y:1.2,z:d.wz},.5,0),s(fm[v.type]+(T<4.5?" Je to hned za nimi.":""),3.5)):s("Za dve\u0159mi je ticho.",2.5)}},l.loadAlt=d=>{if(d.a)return null;let b=n.L.props.find(_=>_.mv&&_.type!=="chair"&&!_.body&&Hr(_,d)<3&&!h(_.i,"sit"));return b?{txt:b.type==="gurney"?"Nalo\u017Eit na leh\xE1tko":"Nalo\u017Eit na voz\xEDk",hold:1.6,fn:()=>p(b.i,"load",{id:d.id}),snd:"cloth"}:null},l.busy=d=>{let b=n.me,_=b.a,v=f(_.i),T="a"+_.i,w,R=null;return _.k==="sit"&&(w={txt:v.type==="wheelchair"&&!h(v.i,"push")?"Vst\xE1t (WSAD: jet)":"Vst\xE1t",fn:()=>l.leave()}),_.k==="rest"&&(w={txt:"Vst\xE1t",fn:()=>l.leave()}),_.k==="push"&&(w={txt:"Pustit",fn:()=>l.leave()},R={txt:"Odstr\u010Dit",hold:0,fn:()=>{b.a=null,p(v.i,"shove",{x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(3)})}}),_.k==="carry"&&(w={txt:"Postavit \u017Eidli",fn:()=>l.leave()},d&&!d.D.open&&!d.D.bar)?{txt:"Zap\u0159\xEDt dve\u0159e \u017Eidl\xED",hold:.8,fn:()=>{b.a=null,p(v.i,"bar",{d:d.D.i,s:d.D.axis===0?Math.sign(b.x-d.D.wx):Math.sign(b.z-d.D.wz)})},key:T,alt:{...w,hold:0}}:(w.hold=0,d&&_.k!=="rest"?{txt:d.txt,hold:0,fn:d.fn,key:d.key,alt:w}:{...w,key:T,alt:R})};let E=[["",.24],["battery",.3],["bottle",.13],["flare",.11],["medkit",.08],["rat",.14]],I=()=>{let d=Math.random();for(let[b,_]of E)if((d-=_)<0)return b;return""};l.host=(d,b)=>{let _=n.players.get(b),v=n.L,T=Number.isInteger(d.i)?v.props[d.i]:null,w=z=>e.all({t:"use",i:d.i,k:d.k,by:b,...z}),R=(z,W=T)=>n.dir.noise(W.x,W.z,z),D=z=>Number.isFinite(z);if(!_)return;if(d.k==="unbar"){v.doors[d.d]?.bar&&e.all({t:"use",k:"unbar",d:d.d,by:b});return}if(d.k==="ram"){let z=v.doors[d.d];z?.bar&&(n.dir.noise(z.wx,z.wz,15),e.all({t:"use",k:"smash",d:d.d}));return}if(!T)return;if(_.a?.i!==T.i&&Hr(_,T)>5){T.mv&&["put","shove","bar"].includes(d.k)&&e.all({t:"use",k:"put",i:T.i,x:T.x,z:T.z,ry:T.ry});return}let k=T.lock>n.t&&T.lockBy!==b,O=()=>{T.lock=n.t+.8,T.lockBy=b};switch(d.k){case"sit":T.mv&&!T.body&&!h(d.i,"sit","carry")&&!k&&(O(),w());break;case"push":T.mv&&T.type!=="chair"&&!h(d.i,"push")&&!k&&(O(),w());break;case"carry":T.type==="chair"&&!h(d.i,"sit","carry")&&!k&&(O(),w());break;case"load":{let z=n.players.get(d.id);T.mv&&!T.body&&z?.st==="down"&&!h(d.i,"sit")&&Hr(z,T)<3.5&&w({id:d.id});break}case"put":T.mv&&D(d.x)&&D(d.z)&&D(d.ry)&&w({x:d.x,z:d.z,ry:d.ry});break;case"shove":T.mv&&D(d.x)&&D(d.z)&&D(d.ry)&&(R(9),w({x:d.x,z:d.z,ry:d.ry}));break;case"bar":{let z=v.doors[d.d];T.type==="chair"&&z&&!z.open&&!z.bar?(n.dir.noise(z.wx,z.wz,5),w({d:d.d,s:d.s<0?-1:1})):w({k:"put",x:_.x,z:_.z,ry:T.ry});break}case"search":if(T.u)return;R(3.5),w({v:I()});break;case"uncover":{if(T.u)return;let z=Math.random()<.55?["battery","medkit","flare"][Math.random()*3|0]:"gone";if(w({v:z}),z==="gone")for(let W of n.dir.ms)W.type==="guest"&&W.st===5&&(W.tm=Math.min(W.tm,5));break}case"rested":case"iv":T.u||w();break;case"spill":T.u2||(R(15),w());break;case"knock":R(16),w();break;case"wash":if(T.cd>n.t)return;R(5),n.dir.wash(_),w();break;case"tap":case"lamp":w();break;case"gen":if(T.cd>n.t)return;R(14),w();break}},l.give=(d,b)=>{n.players.get(d.id)&&["battery","medkit"].includes(d.k)&&e.all({t:"give",id:d.id,k:d.k,by:b})},l.api={bang:d=>e.all({t:"use",k:"thud",d}),smash:d=>e.all({t:"use",k:"smash",d})};let A={battery:"baterii",bottle:"lahev",flare:"sv\u011Btlici",medkit:"l\xE9k\xE1rni\u010Dku"};return l.apply=d=>{let b=n.L,_=b.props[d.i],v=n.me,T=d.by===e.id,w=b.doors[d.d],R=n.players.get(d.by),D=()=>{_.x=d.x,_.z=d.z,_.ry=d.ry,_.off=!1,_.lift=0,_.t=null},k=()=>{for(let O of b.doors)O.bar===_&&(O.bar=null)};switch(d.k){case"sit":k(),u(_),_.v=0,x("cloth",_,.7),T&&v.st==="ok"?C(_):R&&(R.a={k:"sit",i:d.i});break;case"load":u(_),x("cloth",_);{let O=n.players.get(d.id);d.id===e.id?v.st==="down"&&(C(_),s("Vezou t\u011B. Krv\xE1c\xED\u0161 pomaleji.",3)):O&&(O.a={k:"sit",i:d.i})}break;case"push":case"carry":k(),u(_),_.v=0,x(d.k==="carry"?"wood":"wheel",_,.8),d.k==="carry"&&(_.off=!0),T&&v.st==="ok"?(v.a={k:d.k,i:d.i,b:0},v.ct=!1):R&&(R.a={k:d.k,i:d.i});break;case"put":u(_),_.v=0,T&&v.a?.i===d.i||D(),!T&&R?.a?.i===d.i&&(R.a=null),m(_),M(_),_.type==="chair"&&x("wood",_,.7);break;case"shove":u(_),D(),_.v=d.v||5.2,_.dir=d.d??_.ry,_.hits={},!T&&R&&(R.a=null),x("wheel",_,1.2);break;case"bar":u(_),_.off=!1,_.lift=0,_.v=0,R&&!T&&(R.a=null);{let O=w.axis===0;_.x=w.wx+(O?d.s*.36:0),_.z=w.wz+(O?0:d.s*.36),_.ry=Math.atan2(O?d.s:0,O?0:d.s),w.bar=_,M(_),x("wood",_,1.3),T&&i("Dve\u0159e jsou zap\u0159en\xE9")}break;case"unbar":w?.bar&&(x("wood",w.bar),l.clear(w,.75));break;case"thud":w&&fe.play("slam",{x:w.wx,y:1,z:w.wz},.55);break;case"smash":w?.bar&&(x("crash",w.bar,1.1),l.clear(w,1.3));break;case"bonk":x("crash",_,1.2);break;case"search":case"uncover":_.u=1,d.k==="uncover"&&g(_),d.v==="gone"?(x("groan",_,.5),T&&(fe.play("whisper",null,1),n.fear=1,s("Pod plachtou je jen otisk t\u011Bla. Je\u0161t\u011B tepl\xFD.",4))):d.v==="rat"?(x("locker",_,.5),x("ratSqueak",_,1.6),n.pets?.burst(_),T&&(n.fear=.9)):d.v?(x("pick",_,.8),T&&(i("Na\u0161el jsi "+A[d.v]),r(d.v))):T&&i("Nic tu nen\xED");break;case"rested":_.u=1,T&&(o(),i("Nabral jsi s\xEDly"));break;case"iv":_.u=1,x("pick",_,.6),T&&(v.boost=14,v.sta=100,fe.play("heal"),s("Srdce bu\u0161\xED. Chv\xEDli pob\u011B\u017E\xED\u0161 skoro bez \xFAnavy.",3.5));break;case"spill":_.u2=1,x("crash",_,1.2),x("glass",_,1),x("knock",_,.8);break;case"knock":x("knock",_,1.3);break;case"wash":_.cd=n.t+45,T&&(v.sta=100,v.ex=0,n.fear=0,v.washT=n.t+40,s("Studen\xE1 voda t\u011B probrala. M\u016Fra a N\xE1v\u0161t\u011Bva o tebe chv\xEDli nestoj\xED.",4.5));break;case"tap":{let O=l.src.findIndex(z=>z.i===d.i);O>=0?(l.src.splice(O,1),x("click",_,.8)):l.src.push({i:d.i,x:_.x,y:.9,z:_.z,r:11,until:n.t+30,k:"water",every:2.4,nt:0,st:0});break}case"gen":_.cd=n.t+120,x("bang",_,.8),l.src.push({i:d.i,x:_.x,y:.8,z:_.z,r:15,until:n.t+50,k:"engine",every:2.6,nt:0,st:0});for(let O of b.lamps)Math.hypot(O.x-_.x,O.z-_.z)<22&&(O.gen=n.t+50);T&&s("Sv\u011Btla nasko\u010Dila. Dlouho to nevydr\u017E\xED a je to sly\u0161et.",4);break;case"lamp":{let O=null,z=5;for(let W of b.lamps){let G=Math.hypot(W.x-_.x,W.z-_.z);G<z&&(z=G,O=W)}if(x("click",_,1.4),!O)break;if(b.mod==="blackout"&&!(O.gen>n.t)){T&&i("Nejde proud");break}O.on=!O.on,O.on&&O.flick>.4&&(O.flick=.25);break}}},l.clear=(d,b)=>{let _=d.bar;d.bar=null;let v=d.axis===0?Math.sign(_.x-d.wx)||1:Math.sign(_.z-d.wz)||1;d.axis===0?(_.x=d.wx+v*b,_.z=d.wz+.75):(_.z=d.wz+v*b,_.x=d.wx+.75),m(_),M(_)},l.gave=d=>{let b=n.players.get(d.by);d.id===e.id&&(r(d.k),i(`${b?.name||"Spoluhr\xE1\u010D"} ti dal ${A[d.k]}`),fe.play("pick"))},l.snap=()=>({p:n.L.props.filter(d=>d.u||d.u2||d.moved).map(d=>[d.i,d.u|0,d.u2|0,d.moved?1:0,+d.x.toFixed(2),+d.z.toFixed(2),+d.ry.toFixed(2)]),d:n.L.doors.filter(d=>d.bar).map(d=>[d.i,d.bar.i])}),l.load=d=>{for(let[b,_,v,T,w,R,D]of d?.p||[]){let k=f(b);k&&(k.u=_,k.u2=v,_&&k.type==="gurney"&&g(k),T&&k.mv&&(u(k),k.x=w,k.z=R,k.ry=D,M(k)))}for(let[b,_]of d?.d||[])n.L.doors[b]&&f(_)&&(n.L.doors[b].bar=f(_))},l.me=d=>{let b=n.me,_=b.a;if(!_)return!1;let v=f(_.i);if(!v)return b.a=null,!1;if(_.k==="push"||_.k==="carry")return!1;if(b.n=0,b.mv=0,b.spd=0,b.vx=b.vz=0,b.foc=!!n.rmb&&b.fl,b.sta=Math.min(100,b.sta+d*26),b.cr=!1,_.k==="rest"){b.h+=(.86-b.h)*Math.min(1,d*6);let T=$i(v,0,-.72);b.ox=T.x-b.x,b.oz=T.z-b.z,b.sta=100,b.pitch=Vr(b.pitch,-.3,1.3);let w=v.ry+Math.PI;return b.yaw=w+Vr(Gr(b.yaw-w),-1.3,1.3),!v.u&&b.hp<b.maxHp&&(l.rest=(l.rest||0)+d)>9&&(l.rest=-99,p(v.i,"rested")),!0}if(v.type==="wheelchair"&&!h(v.i,"push")&&!(v.v>.2)){let T=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?.7:0),w=(t.KeyA||t.ArrowLeft?1:0)-(t.KeyD||t.ArrowRight?1:0);v.sv=(v.sv||0)+(T*1.7-(v.sv||0))*Math.min(1,d*3),v.ry+=w*d*1.7,Math.abs(v.sv)>.05&&(v.x+=Math.sin(v.ry)*v.sv*d,v.z+=Math.cos(v.ry)*v.sv*d,m(v),b.n=3),v.own=Math.abs(v.sv)>.05||w!==0}else v.own=!1;return!0},l.speed=()=>{let d=n.me.a;return d?.k==="push"?f(d.i).type==="gurney"?.9:.97:d?.k==="carry"?.85:1},l.after=d=>{let b=n.me,_=b.a;if(!_)return;let v=f(_.i);if(_.k==="carry"){v.x=b.x-Math.sin(b.yaw)*.5,v.z=b.z-Math.cos(b.yaw)*.5,v.ry=b.yaw,v.lift=.42;return}if(_.k!=="push")return;let T=b.yaw+Math.PI,w=db[v.type];if(_.b<1){_.b+=d/.4;let O=Math.min(1,d*11);v.ry+=Gr(T-v.ry)*O,v.x+=(b.x+Math.sin(T)*w-v.x)*O,v.z+=(b.z+Math.cos(T)*w-v.z)*O,m(v);return}v.ry+=Gr(T-v.ry)*Math.min(1,d*(v.type==="gurney"?4:7)),v.x=b.x+Math.sin(v.ry)*w,v.z=b.z+Math.cos(v.ry)*w;let R=v.x,D=v.z;m(v),b.x+=v.x-R,b.z+=v.z-D;let k={x:b.x,z:b.z};hs(n.L,b,.29,v),Hr(k,b)>.001&&(v.x=b.x+Math.sin(v.ry)*w,v.z=b.z+Math.cos(v.ry)*w),b.mv&&(b.n=Math.max(b.n,b.mv===2?12:6))},l.skip=()=>n.me.a?.k==="push"?f(n.me.a.i):void 0,l.packet=()=>{let d=n.me.a,b=d&&f(d.i);return d?{ac:[hm.indexOf(d.k),d.i],...d.k==="push"||d.k==="sit"&&b.own?{o:[+b.x.toFixed(2),+b.z.toFixed(2),+b.ry.toFixed(2)]}:{}}:{ac:0}},l.remote=(d,b)=>{let _=Array.isArray(b.ac)&&hm[b.ac[0]],v=_&&n.L?.props[b.ac[1]];d.a=v?{k:_,i:v.i}:null,v?.mv&&Array.isArray(b.o)&&b.o.every(Number.isFinite)&&(v.t=b.o)},l.step=d=>{let b=n.L,_=n.me;for(let v of b.mov){let T=v.x,w=v.z,R=v.type==="chair"?h(v.i,"carry"):null;if(R&&!R.me?(v.off=!0,v.lift=.42,v.x=R.x-Math.sin(R.yaw)*.5,v.z=R.z-Math.cos(R.yaw)*.5,v.ry=R.yaw):v.off&&!R&&!(v.lock>n.t)&&!c("carry",v.i)?(v.lost=(v.lost||0)+d)>1&&(v.off=!1,v.lift=0,v.lost=0):v.lost=0,v.t&&!c("push",v.i)&&!(c("sit",v.i)&&v.own)){let k=Math.min(1,d*12);Math.hypot(v.t[0]-v.x,v.t[1]-v.z)>3&&(v.x=v.t[0],v.z=v.t[1]),v.x+=(v.t[0]-v.x)*k,v.z+=(v.t[1]-v.z)*k,v.ry+=Gr(v.t[2]-v.ry)*k,Math.hypot(v.t[0]-v.x,v.t[1]-v.z)<.01&&(v.t=null)}if(v.v>0){let k=v.v*d;v.x+=Math.sin(v.dir)*k,v.z+=Math.cos(v.dir)*k;let O=m(v);if(v.v-=d*(1.1+v.v*.28),O>k*.55&&(v.v>1.2&&(x("crash",v,Vr(v.v/4,.3,1.2)),n.host&&n.dir.noise(v.x,v.z,15)),v.v=0),n.host&&((v.nt=(v.nt||0)-d)<0&&(v.nt=.4,n.dir.noise(v.x,v.z,10)),v.v>1.5))for(let z of n.dir.ms)!v.hits[z.id]&&!["moth","doll","guest"].includes(z.type)&&!z.up&&y(v).some(W=>Math.hypot(W.x-z.x,W.z-z.z)<W.r+.45)&&(v.hits[z.id]=1,z.stun=3,z.x+=Math.sin(v.dir)*.3,z.z+=Math.cos(v.dir)*.3,hs(b,z,.3),v.v*=.4,e.all({t:"use",k:"bonk",i:v.i}));v.v<=.15&&(v.v=0,n.host&&e.all({t:"use",k:"put",i:v.i,x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(3)}))}if(n.host&&v.moved&&!v.v&&!v.off&&!(v.lock>n.t)&&!h(v.i,"sit","push","carry")&&!b.doors.some(k=>k.bar===v)){let k=n.dir.ms.find(O=>["listener","orderly","crawler"].includes(O.type)&&!O.up&&y(v).some(z=>Math.hypot(z.x-O.x,z.z-O.z)<z.r+.3));k&&(v.lock=n.t+1.2,e.all({t:"use",k:"shove",i:v.i,x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(3),v:2.4,d:Math.atan2(v.x-k.x,v.z-k.z)}))}let D=Math.hypot(v.x-T,v.z-w);v.moved&&(M(v),v.type!=="chair"&&D>0&&D<1&&(v.sd=(v.sd||0)+D)>.75&&(v.sd=0,x("wheel",{x:v.x,y:.2,z:v.z},Vr(D/d/3.2,.35,1))))}for(let v of n.players.values())if(!v.me){let T=v.a&&f(v.a.i),w=T&&(v.a.k==="rest"?$i(T,0,-.72):v.a.k==="sit"?$i(T,0,T.type==="gurney"?-.55:-.02):null);v.ox=w?w.x-v.x:0,v.oz=w?w.z-v.z:0}if(c("sit")){let v=f(_.a.i);_.x=v.x,_.z=v.z,_.yaw+=Gr(v.ry-(l.lastRy??v.ry)),l.lastRy=v.ry;let T=v.ry+Math.PI;_.yaw=T+Vr(Gr(_.yaw-T),-2.1,2.1),_.st==="ok"&&(_.pitch=Vr(_.pitch,-1.1,1.4));let w=$i(v,0,v.type==="gurney"?-.55:-.02);_.ox=w.x-v.x,_.oz=w.z-v.z,_.h+=((_.st==="down"?um[v.type]-.12:um[v.type])-_.h)*Math.min(1,d*7)}l.src=l.src.filter(v=>v.until<n.t?!1:((v.nt-=d)<0&&(v.nt=.35,n.host&&n.dir.noise(v.x,v.z,v.r)),(v.st-=d)<0&&(v.st=v.every,Hr(v,_)<26&&fe.play(v.k,v,1)),!0)),_.hid>=0&&b.lockers[_.hid].k==="drawers"?(l.air=(l.air||0)+d,l.air>14&&!l.warn&&(l.warn=1,i("Doch\xE1z\xED ti vzduch")),l.air>24&&(l.unhide(),n.swal=!1,_.sta=0,_.ex=1,n.host?n.dir.noise(_.x,_.z,9):e.act({a:"noise",x:_.x,z:_.z,r:9}),i("Musel ses nadechnout"))):(l.air=0,l.warn=0)},l.pose=(d,b)=>{b.sit=0;let _=d.hid>=0?n.L.lockers[d.hid]:null;if(_?.k==="tub"){let T=f(_.pi),w=$i(T,-1.05,0);b.position.set(w.x,.66,w.z),b.rotation.y=T.ry-Math.PI/2,b.dn=b.cr=!0;return}let v=d.a&&f(d.a.i);if(v)if(d.a.k==="rest"||d.a.k==="sit"&&v.type==="gurney"){let T=$i(v,0,.84);b.position.set(T.x,v.type==="bed"?.62:.8,T.z),b.rotation.y=v.ry,b.dn=!0}else if(d.a.k==="sit"){let T=$i(v,0,.1);b.position.set(T.x,-.36,T.z),b.rotation.y=v.ry,b.dn=!1,b.sit=1,b.cr=!1}else d.a.k==="push"&&(b.sit=2)},l.who=h,l.prop=f,l}var Gf=16,pm=1.8,mm=10,nn,Vf,$c,ha,Wr,Yc,gm,ni=new Map,Be={state:"none",level:0,on:!0,vol:1,record:!1},pb="registerProcessor('cap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})";Be.setup=()=>{nn||(fe.init(),nn=fe.ctx(),Vf=nn.createMediaStreamDestination(),ha=nn.createGain(),ha.connect(Vf),gm=nn.audioWorklet?.addModule(URL.createObjectURL(new Blob([pb],{type:"text/javascript"}))).then(()=>!0,()=>!1)||Promise.resolve(!1))};Be.stream=()=>(Be.setup(),Vf.stream);Be.enable=async()=>{if(Be.setup(),$c)return!0;try{let n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});$c=n;let e=nn.createMediaStreamSource(n);return Wr=nn.createAnalyser(),Wr.fftSize=1024,Yc=new Float32Array(1024),e.connect(ha),e.connect(Wr),Be.state="ok",!0}catch{return Be.state=navigator.mediaDevices?"denied":"insecure",!1}};Be.stopMic=()=>{$c?.getTracks().forEach(n=>n.stop()),$c=null,Wr=null,Be.state="none",Be.level=0};Be.attach=async(n,e)=>{Be.setup(),Be.detach(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=nn.createMediaStreamSource(e),s=nn.createGain(),r=nn.createBiquadFilter(),o=nn.createPanner(),a=nn.createGain();o.panningModel="HRTF",o.rolloffFactor=0,s.gain.value=0,a.gain.value=.22,r.frequency.value=15e3,i.connect(r).connect(s).connect(o).connect(fe.out()),o.connect(a).connect(fe.rev());let l={el:t,s:i,g:s,l:r,p:o,w:a,rms:0,clips:[],cur:null,pre:[],quiet:0,ok:!0};if(ni.set(n,l),await gm&&ni.get(n)===l){let c=new AudioWorkletNode(nn,"cap",{numberOfOutputs:0});c.port.onmessage=h=>mb(l,h.data),i.connect(c),l.n=c}};Be.detach=n=>{let e=ni.get(n);if(e){ni.delete(n),e.el.srcObject=null;for(let t of["s","g","l","p","w","n"])e[t]?.disconnect()}};Be.clear=()=>{for(let n of[...ni.keys()])Be.detach(n)};function mb(n,e){let t=0;for(let r of e)t+=r*r;n.rms=Math.sqrt(t/e.length);let i=e.length/nn.sampleRate,s=n.rms>.012;if(!Be.record||!n.ok){n.cur=null,n.pre=[],n.ok||(n.clips=[]);return}if(!n.cur){n.pre.push(e),n.pre.length>3&&n.pre.shift(),s&&(n.cur=n.pre,n.pre=[],n.loud=i,n.quiet=0);return}if(n.cur.push(e),s?(n.loud+=i,n.quiet=0):n.quiet+=i,n.quiet>.4||n.cur.length*i>3.2){if(n.loud>.35){let r=n.cur.length*e.length,o=nn.createBuffer(1,r,nn.sampleRate),a=o.getChannelData(0),l=.01;n.cur.forEach((f,p)=>a.set(f,p*e.length));for(let f of a)l=Math.max(l,Math.abs(f));let c=Math.min(6,.6/l),h=nn.sampleRate*.03|0;for(let f=0;f<r;f++)a[f]*=c*Math.min(1,f/h,(r-f)/h);n.clips.length<mm?n.clips.push(o):n.clips[Math.random()*mm|0]=o}n.cur=null}}var gb=n=>Math.pow(Math.max(0,Math.min(1,1-(n-pm)/(Gf-pm))),1.7);Be.place=(n,e,t,i,s)=>{let r=ni.get(n);if(!r)return;let o=nn.currentTime,a=e?Math.hypot(e.x-t.x,e.z-t.z):0,l=s?0:e?gb(a)*(i?.5:1):.85;r.gain=l*Be.vol,r.g.gain.setTargetAtTime(r.gain,o,.07),r.l.frequency.setTargetAtTime(i&&e?850:15e3,o,.09);let c=e&&a>.4?e:{x:t.x+t.fx,y:t.y,z:t.z+t.fz};r.p.positionX.value=c.x,r.p.positionY.value=c.y??1.5,r.p.positionZ.value=c.z};Be.allow=(n,e)=>{let t=ni.get(n);t&&(t.ok=e)};Be.talking=n=>{let e=ni.get(n);return!!e&&e.rms>.012&&e.gain>.02};Be.gain=n=>ni.get(n)?.gain;Be.node=n=>ni.get(n)?.g.gain.value;Be.clips=n=>ni.get(n)?.clips.length||0;Be.mimic=(n,e)=>{let t=ni.get(n)?.clips;if(!t?.length)return!1;let i=t[Math.random()*t.length|0],s=nn.createBufferSource(),r=fe.voiceOut(e);return s.buffer=i,s.playbackRate.value=.9+Math.random()*.1,r.gain.value=1.5*Be.vol,s.connect(r),s.start(),s.onended=()=>setTimeout(()=>r.kill(),1500),!0};Be.tick=n=>{if(ha&&ha.gain.setTargetAtTime(n?1:0,nn.currentTime,.02),!Wr||!n){Be.level=0;return}Wr.getFloatTimeDomainData(Yc);let e=0;for(let i of Yc)e+=i*i;let t=Math.sqrt(e/Yc.length);Be.level=Math.max(t,Be.level*.9)};var ut=n=>document.querySelector(n),Kc=location.search.includes("debug"),Sm=5,Mn=(n,e,t)=>Math.max(e,Math.min(t,n)),Lt=(n,e,t)=>n+(e-n)*t,Gw=Math.PI*2,pa=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),fa=["Den 1. Pacienti z nult\xE9ho odd\u011Blen\xED nesp\xED. Pr\xFD \u010Dekaj\xED, a\u017E zhasneme.","Prim\xE1\u0159 nechal zazd\xEDt okna. \u201ENa sv\u011Btlo si zvykli moc rychle.\u201C","Nasloucha\u010Dovi jsme vzali o\u010Di. Od t\xE9 doby sly\u0161\xED i to, co si jen mysl\xEDm.","Sestra Al\u017Eb\u011Bta st\xE1la r\xE1no u m\xE9 postele. Porcel\xE1n na jej\xEDch rukou byl tepl\xFD.","Ve strop\u011B n\u011Bco \u0161kr\xE1be. \xDAdr\u017Eb\xE1\u0159 tam vlezl v \xFAter\xFD. \u0160kr\xE1be to d\xE1l.","Nesvi\u0165te na m\u016Fry. Nesvi\u0165te na m\u016Fry. NESVI\u0164TE.","Sanit\xE1\u0159 Hrub\xFD nem\xE1 v dokumentaci datum n\xE1stupu. Ani datum \xFAmrt\xED.","V\xFDtah jezd\xED jen dol\u016F. Nahoru jede teprve z p\xE1t\xE9ho patra. Kdo to navrhl?","Po\u010D\xEDtal jsem dve\u0159e. Dvakr\xE1t. Dnes je jich o t\u0159i v\xEDc ne\u017E v\u010Dera.","Chodby se p\u0159es noc p\u0159eskl\xE1d\xE1vaj\xED. Mapu kreslete v\u017Edycky znovu.","Sv\xED\u010Dky nejsou pro bohy. Sv\xED\u010Dky jsou, aby se vid\u011Blo, kdo stoj\xED za v\xE1mi.","Pokud tohle \u010Dtete, jste nov\xFD pacient. V\xEDtejte na odd\u011Blen\xED 0."],xb=[["bat","Lep\u0161\xED \u010Dl\xE1nky","Baterka vydr\u017E\xED o 40 % d\xE9le."],["sta","Druh\xFD dech","O 40 % v\xEDc v\xFDdr\u017Ee p\u0159i b\u011Bhu."],["quiet","M\u011Bkk\xE9 podr\xE1\u017Eky","Kroky jsou o 35 % ti\u0161\u0161\xED."],["hp","Morfium","O jeden \u017Eivot v\xEDc a pln\xE9 uzdraven\xED."],["burn","Halogen","Sv\u011Btlo p\xE1l\xED Plazivce dvakr\xE1t tolik."],["flare","Krabice sv\u011Btlic","T\u0159i sv\u011Btlice nav\xEDc."],["bottle","Pr\xE1zdn\xE9 lahve","\u010Cty\u0159i lahve nav\xEDc."],["fast","Adrenalin","Pohyb o 7 % rychlej\u0161\xED."],["hands","Zru\u010Dnost","V\u0161echny \u010Dinnosti trvaj\xED polovi\u010Dn\xED dobu."],["eyes","Ko\u010Di\u010D\xED o\u010Di","Ve tm\u011B vid\xED\u0161 o n\u011Bco v\xEDc."]],yb={none:"",blackout:"V\xFDpadek: nesv\xEDt\xED jedin\xE1 lampa.",fog:"Mlha: sv\u011Btlo dos\xE1hne sotva p\xE1r metr\u016F.",flood:"Zatopeno: kroky ve vod\u011B je sly\u0161et d\xE1l.",red:"Nouzov\xE9 osv\u011Btlen\xED: v\u0161echno je rud\xE9."},vb={fuse:["Najdi pojistky a zapoj je do rozvad\u011B\u010De","pojistky"],valve:["Otev\u0159i parn\xED ventily","ventily"],candle:["Zapal ritu\xE1ln\xED sv\xEDce","sv\xEDce"]},_b={fuse:"pojistku",battery:"baterie",medkit:"l\xE9k\xE1rni\u010Dku",flare:"sv\u011Btlici",bottle:"lahev",file:"spis pacienta"},bb=["#5a2a1e","#1f3d4f","#3f4a22","#4a3a55"],Pe=Object.assign({best:0,night:1,wins:0,runs:0,notes:0,name:"",sens:1,bright:1,vol:.8,q:"auto",maxF:0,mic:"open",vv:1,mim:!0,mus:.7},(()=>{try{return JSON.parse(localStorage.oddeleni0||"{}")}catch{return{}}})()),Gs=()=>{try{localStorage.oddeleni0=JSON.stringify(Pe)}catch{}};{let n="lights_fragment_begin",e=tt[n],t=e.indexOf("RE_Direct("),i=e.indexOf(";",t)+1;tt[n]=e.slice(0,t)+"{ vec3 sp0 = reflectedLight.directSpecular; "+e.slice(t,i)+" if ( UNROLLED_LOOP_INDEX < 2 ) reflectedLight.directSpecular = sp0; }"+e.slice(i)}var _n=new bc(ut("#c")),un=new ao,He=new xn(72,innerWidth/innerHeight,.04,60);He.rotation.order="YXZ";un.add(He);un.background=new Ge(0);var S=window.__g={mode:"load",players:new Map,me:null,host:!0,L:null,W:null,dir:null,mon:[],flares:[],t:0,night:1,floor:1,score:0,bank:0,done:0,alarm:!1,ready:new Set,perks:{},solo:!0,keys:{},fear:0,chase:0,scene:un,cam:He,pipe:_n},Tm,Wf,wm=new Mo(5926016,1709584,.1);un.add(wm);var Yf=(n,e)=>{let t=new wo(16777215,0,26,.5,.6,2);return t.castShadow=n,t.shadow.mapSize.set(e,e),t.shadow.bias=-.0012,t.shadow.normalBias=.018,t.shadow.camera.near=.12,t.shadow.radius=2.2,un.add(t,t.target),t},Wt=Yf(!0,1024),Qc=Array.from({length:4},()=>{let n=Yf(!0,512);return n.angle=1.2,n.distance=9,n.penumbra=.8,n.lamp=null,n.k=0,n}),da=[],Mb=Array.from({length:5},()=>{let n=new Eo(16777215,0,8,2);return un.add(n),n}),[ii,ua,ms,Sb,Tb]=Mb,si=new Ot;{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,40,64);t.addColorStop(0,"#3a3d42"),t.addColorStop(.3,"#8a8f96"),t.addColorStop(.42,"#2a2c30"),t.addColorStop(1,"#08090a"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=si.mat=new _o({matcap:new Es(n)}),s=(o,a,l,c)=>{let h=new pt(new Ft(o,a,l,20),i);h.rotation.x=Math.PI/2,h.position.z=c,si.add(h)};s(.017,.017,.16,0),s(.027,.019,.045,-.1),s(.028,.028,.02,-.13);for(let o=0;o<5;o++)s(.0185,.0185,.006,-.03+o*.02);let r=new pt(new xo(.024,20),new mn({color:0,side:2}));r.position.z=-.141,si.add(r),si.lens=r,He.add(si)}var wb=(()=>{let e=new Float32Array(2100);for(let r=0;r<700*3;r++)e[r]=Math.random()*9;let t=new Ct;t.setAttribute("position",new $t(e,3));let i=new en({transparent:!0,depthWrite:!1,blending:Rs,uniforms:{t:{value:0},c:{value:new V},o:{value:new V},d:{value:new V},I:{value:0},co:{value:.9}},vertexShader:"uniform float t,I,co; uniform vec3 c,o,d; varying float a; void main(){vec3 p=position+vec3(sin(t*.21+position.y*3.)*.4+t*.03,sin(t*.17+position.x*5.)*.3-t*.02,cos(t*.19+position.z*4.)*.4); p=mod(p-c,9.)-4.5+c; vec3 q=p-o; float l=length(q); a=I*smoothstep(co,mix(co,1.,.6),dot(q/l,d))/(1.+l*l*.7)*smoothstep(.35,.9,l); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(5.5/-v.z,1.,4.5);}",fragmentShader:"varying float a; void main(){float r=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.94,.82)*a*smoothstep(.5,.1,r),1.);}"}),s=new uo(t,i);return s.frustumCulled=!1,un.add(s),s})(),Ke={id:1,code:"",send(n){S.solo||ne.send(n)},all(n){Ke.send(n),Nm(n,Ke.id)},act(n){n.t="act",S.host?Pm(n,Ke.id):Ke.send({...n,to:ne.host})}};async function Eb(n){Be.setup(),ne.stream=Be.stream,Pe.mic!=="off"&&await Be.enable();let e=Pe.name||"Hr\xE1\u010D";n?await ne.join(n,e):await ne.create(e),Ke.id=ne.id,Ke.code=ne.code,S.solo=!1,S.host=ne.host===ne.id,[...S.players.values()].forEach(jf),S.players.clear();for(let t of ne.order)$f(t,ne.names[t],t===ne.id);ne.callAll()}ne.on.voice=(n,e)=>Be.attach(n,e);ne.on.peer=(n,e)=>{$f(n,e),S.host&&(Ke.send({t:"lobby",night:S.night,to:n}),(S.mode==="play"||S.mode==="between")&&Ke.send({...Ab(),to:n})),xs(e+" se p\u0159ipojil"),S.mode==="lobby"&&th()};ne.on.msg=n=>{S.solo||(n.t==="act"?S.host&&Pm(n,n.f):(n.t==="p"||n.t==="rev"||n.f===ne.host)&&Nm(n,n.f))};ne.on.left=(n,e)=>{let t=S.players.get(n);t&&(xs(t.name+" ode\u0161el"),jf(t)),Be.detach(n),S.ready.delete(n),e===Ke.id&&!S.host&&(S.host=!0,S.mode==="play"&&(Am(),S.dir.unpack(S.mon.map(i=>[i.id,i.tx,i.tz,i.yaw,i.st,i.up])),S.dir.time=99,xs("Te\u010F hostuje\u0161 hru ty"))),S.mode==="lobby"&&th(),S.host&&Im(),S.mode==="over"&&nd()};var Ab=()=>({t:"snap",st:S.startEv,door:S.L.doors.map(n=>+n.open),item:S.L.items.filter(n=>n.taken).map(n=>n.i),node:S.L.nodes.filter(n=>n.done).map(n=>n.i),done:S.done,bank:S.bank,alarm:S.alarm,score:S.score,th:Ht.snap(),lamp:S.L.lamps.map(n=>+n.on)});function $f(n,e,t){let i={id:n,name:e,me:t,x:0,z:0,yaw:0,pitch:0,fl:!1,foc:!1,cr:!1,mv:0,n:0,hp:3,st:"ok",hid:-1,bp:1,inv:0,idx:0,tx:0,tz:0,tyaw:0,sd:0,sp:0},s=[...S.players.values()].map(r=>r.idx);for(;s.includes(i.idx);)i.idx++;if(S.players.set(n,i),t)S.me=Object.assign(i,{bat:100,sta:100,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,vy:0,h:1.62,bob:0,bleed:0});else{i.m=Yo("human",bb[i.idx%4]),un.add(i.m);let r=new pt(new Ft(.02,.016,.16,12),new Pt({color:1513498,roughness:.4})),o=new pt(new on(.018,10,8),new mn);if(r.position.set(-.06,-.1,.03),r.rotation.x=-1.4,o.position.y=-.08,r.add(o),i.len=o,i.m.b.haR.add(r),i.torch=r,i.tag=Nu(e,"#c9c6b8",.5),i.tag.position.y=2.05,i.m.add(i.tag),!da.find(a=>!a.owner)){let a=Yf(!0,512);a.angle=.5,a.color.set(16773336),da.push(a)}i.l=da.find(a=>!a.owner),i.l.owner=i,i.l.visible=!0}return Em(),i}function jf(n){n.m&&un.remove(n.m),n.l&&(n.l.owner=null,n.l.visible=!1),S.players.delete(n.id),Em()}var Em=()=>{let n=da.filter(e=>e.owner).length>=2?3:4;Qc.forEach((e,t)=>e.visible=t<n)};function Am(){S.dir=new Tc(S.L,{door:(n,e,t)=>Ke.all({t:"door",i:n,o:e,bang:t}),hit:Rb,lit:Dm,glow:ma,...Ht.api,ev:(n,e)=>Ke.all({t:"mev",k:n,i:e.id})},1+.035*(S.floor-1)+.06*(S.night-1)),S.dir.alarm=S.alarm}function Cb(){S.W?.dispose(),S.pets?.dispose(),S.pets=null,S.mon.forEach(n=>{un.remove(n.m),n.m.children[0].skeleton.dispose()}),S.flares.forEach(n=>un.remove(n.o)),S.mon=[],S.flares=[],S.shards=[],S.dir=null,Qc.forEach(n=>{n.lamp=null,n.k=0,n.intensity=0})}function Cm(n,e,t){Cb();let i=S.L=_0(n,e,t);S.W=A0(i,Tm),un.add(S.W.group),S.pets=new qc(un,i,e),S.seen=new Uint8Array(i.N*i.N),S.mon=i.spawns.map((s,r)=>{let o=Yo(s.type);return o.seed=r*7,o.position.set(s.x,0,s.z),un.add(o),{id:r,type:s.type,m:o,x:s.x,z:s.z,tx:s.x,tz:s.z,yaw:0,ty:0,st:s.type==="guest"?5:0,up:0,y:0,snd:Math.random()*6,stp:0}})}function xm(n,e){n={...n,seed:n.seed|0,run:n.run|0,floor:Mn(n.floor|0,1,Sm),night:Mn(n.night|0,1,5)},S.startEv=n,S.floor=n.floor,S.night=n.night,n.reset&&(S.score=0,S.perks={},Object.assign(S.me,{hp:3,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,bat:100}),Pe.runs++,Gs()),S.done=0,S.bank=0,S.alarm=!1,S.lift=0,S.ready.clear(),S.time=0,S.over=!1,S.stats={files:0},Cm(n.seed,n.floor,n.night),Ht.reset();let t=S.me,i=S.L.elev;[...S.players.values()].forEach(r=>{r.st="ok",r.hid=-1,r.inv=0,r.wash=0}),t.hp<=0&&(t.hp=1);let s=t.idx;Object.assign(t,{x:i.x+(s%2?.5:-.5)*(S.players.size>1),z:i.z+(s>1?.5:-.3),yaw:Math.PI,pitch:0,fl:!0,sta:100,hid:-1,bat:Math.max(t.bat,55)}),t.tx=t.x,S.host&&Am(),ga("play"),fe.wet=S.L.mod==="flood",e||(fe.play("ding"),fe.play("bang",null,.5)),Xb(),ed()}var Zf=n=>{let e=new Date,t=n?Ho(e.getFullYear()*400+e.getMonth()*31+e.getDate(),77):Math.random()*2**31|0;S.run=t,Ke.all({t:"start",seed:Ho(t,1),run:t,floor:1,night:S.night,reset:1})},Rm=()=>Ke.all({t:"start",seed:Ho(S.startEv.run,S.floor+1),run:S.startEv.run,floor:S.floor+1,night:S.night});function Pm(n,e){let t=S.players.get(e),i=S.L;if(t){if(n.a==="ready")return S.ready.add(e),Im();if(S.mode==="play"){if(n.a==="door"){let s=i.doors[n.i];if(!s||s.bar)return;Ke.all({t:"door",i:n.i,o:s.open?0:1}),S.dir.noise(s.wx,s.wz,t.cr?4:8.5)}if(n.a==="use")return Ht.host(n,e);if(n.a==="give")return Ht.give(n,e);if(n.a==="item"&&i.items[n.i]&&!i.items[n.i].taken&&Ke.all({t:"item",i:n.i,by:e}),n.a==="node"){let s=i.nodes[n.i];if(!s||s.done||S.alarm)return;if(s.type==="panel"){if(!S.bank)return;Ke.all({t:"node",i:n.i,k:S.bank,by:e})}else Ke.all({t:"node",i:n.i,k:1,by:e});S.dir.noise(s.x,s.z,s.type==="candle"?5:15),S.done>=i.need&&(Ke.all({t:"power"}),S.dir.alarm=!0)}n.a==="throw"&&Ke.all({t:"throw",k:n.k,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz}),n.a==="noise"&&S.dir.noise(n.x,n.z,Math.min(n.r,16)),n.a==="see"&&S.dir.notice(n.i,e),n.a==="rev"&&Ke.all({t:"rev",id:n.id,by:e})}}}function Im(){S.mode==="between"&&S.host&&[...S.players.keys()].every(n=>S.ready.has(n))&&Rm()}function Rb(n,e){n.inv>S.t||(n.inv=S.t+3.5,Ke.all({t:"hit",id:n.id,k:e.type}))}var ma=(n,e)=>{let t=(i,s)=>Math.hypot(i.x-n,i.z-e)<s;return S.L.lamps.some(i=>(i.on||S.alarm||i.elev||i.flick>.8)&&!(i.dead>S.t)&&t(i,11))||S.L.lamps.some(i=>i.gen>S.t&&t(i,11))||S.flares.some(i=>t(i,12))||S.L.nodes.some(i=>i.done&&i.type==="candle"&&t(i,10))||S.mon.some(i=>i.type==="orderly"&&t(i,10))},Lm=n=>{if(n.dead>S.t)return .02;if(S.alarm&&!n.elev)return .35+.65*Math.pow(Math.sin(S.t*2.6+n.x*.1)*.5+.5,2);if(n.gen>S.t&&!n.on)return Math.sin(S.t*31+n.ph)>.93?.3:.8;if(!n.on)return n.flick>.8&&Math.sin(S.t*.7+n.ph)>.86&&Math.sin(S.t*47+n.ph)>.3?.5:0;if(!n.flick)return 1;let e=Math.sin(Math.floor(S.t*21+n.ph)*91.7)*4371.3,t=e-Math.floor(e);return Math.sin(S.t*.9+n.ph)*Math.sin(S.t*2.3+n.ph*2)>.75-n.flick*.7&&t<.6?.12:1};function Dm(n,e){for(let t of S.L.lamps)if(Math.hypot(t.x-n,t.z-e)<4.2&&(S.alarm||t.on||t.gen>S.t)&&!(t.dead>S.t)&&Tt(S.L,n,e,t.x,t.z))return!0;for(let t of S.L.nodes)if(t.done&&t.type==="candle"&&Math.hypot(t.x-n,t.z-e)<3.5)return!0;for(let t of S.flares)if(Math.hypot(t.x-n,t.z-e)<4.5)return!0;return!1}function Nm(n,e){let t=S.L,i=S.me,s=S.players.get(e);switch(n.t){case"p":s&&!s.me&&(Object.assign(s,{tx:+n.x||0,tz:+n.z||0,tyaw:+n.y||0,va:Mn(+n.va||1.1,.3,3.14),tp:+n.p||0,fl:!!(n.fg&1),foc:!!(n.fg&2),cr:!!(n.fg&4),mv:+n.mv||0,n:+n.n||0,hp:+n.hp||0,st:["ok","down","dead"].includes(n.st)?n.st:"ok",hid:Number.isInteger(n.hid)&&S.L?.lockers[n.hid]?n.hid:-1,bp:+n.bp||1}),Ht.remote(s,n),Be.allow(e,!(n.fg&8)),Math.hypot(s.x-n.x,s.z-n.z)>4&&(s.x=n.x,s.z=n.z));break;case"lobby":S.night=Mn(n.night|0,1,5),S.mode==="lobby"&&th();break;case"start":xm(n);break;case"snap":xm({...n.st,reset:1},!0),n.door.forEach((r,o)=>S.L.doors[o].open=!!r),n.item.forEach(r=>{S.L.items[r].taken=!0,S.W.items[r].visible=!1}),n.node.forEach(r=>{S.L.nodes[r].done=!0}),S.done=n.done,S.bank=n.bank,S.alarm=n.alarm,S.score=+n.score||0,n.lamp?.forEach((r,o)=>{S.L.lamps[o]&&(S.L.lamps[o].on=!!r)}),Ht.load(n.th),ym();break;case"use":t&&Ht.apply(n);break;case"give":Ht.gave(n);break;case"m":if(!S.host)for(let[r,o,a,l,c,h,f]of n.a){let p=S.mon[r];p&&(p.tx=o,p.tz=a,p.ty=l,p.st=c,p.up=h,p.hot=f)}break;case"door":{let r=t.doors[n.i];r.open=!!n.o,fe.play(n.bang?"slam":"door",{x:r.wx,z:r.wz},1,(n.o?1:0)|(r.metal?2:0));break}case"item":{let r=t.items[n.i];r.taken=!0,S.W.items[n.i].visible=!1,fe.play("pick",r,.8),r.type==="fuse"&&(S.bank++,xs(`Pojistka (${S.done+S.bank}/${t.need})`)),r.type==="file"&&(S.score+=40,S.stats.files++),n.by===Ke.id&&km(r.type);break}case"node":{let r=t.nodes[n.i];S.done+=n.k,S.score+=25*n.k*S.floor,r.type==="panel"?(S.bank=0,r.done=S.done>=t.need):r.done=!0,fe.play({panel:"insert",valve:"steam",candle:"candle"}[r.type],r,1.2),ym(),S.done<t.need&&xs(`${S.done} z ${t.need}`);break}case"power":S.alarm=!0,clearTimeout(S.bt),fe.play("power"),fe.play("sting"),_i("V\xFDtah m\xE1 proud. Sly\u0161ely to i ony. B\u011B\u017E k v\xFDtahu!",6);break;case"throw":{let r=ku(n.k);un.add(r),S.flares&&(n.k==="flare"?S.flares:S.shards||=[]).push({o:r,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,t:0,id:"f"+Math.random()}),n.k==="flare"&&fe.play("flare",n);break}case"mev":{let r=S.mon[n.i];if(!r)break;fe.play(n.k==="doll"?"dollhum":r.type,r,1.6,2),n.k==="spot"&&i.st==="ok"&&Math.hypot(r.x-i.x,r.z-i.z)<12&&fe.play("sting",null,.8);break}case"mim":{let r=S.mon[n.i];if(!r||n.who===Ke.id)break;let o={x:r.x,y:r.y>.5?2.5:1.5,z:r.z};r.spoke=S.t,n.v&&Be.mimic(n.who,o)||fe.play(n.v2<.75?"mimstep":"mimclick",{...o,y:.2},.9);break}case"hit":n.id===Ke.id?Pb(n.k):fe.play("scare",S.players.get(n.id),.5);break;case"rev":n.id===Ke.id&&i.st==="down"&&(i.st="ok",i.hp=1,fe.play("heal"),_i("Jsi zp\xE1tky na nohou.",2)),n.by===Ke.id&&(S.score+=30);break;case"end":S.score=+n.score||0,Db();break;case"over":Nb(+n.score||0);break}}function ym(){S.L.nodes.forEach((n,e)=>{let t=S.W.nodes[e];t.slots?.forEach((i,s)=>i.visible=s<S.done),t.fl?.forEach(i=>i.visible=n.done)})}function km(n){let e=S.me;if(n==="battery"&&(e.spare++,e.bat<40&&Jf()),n==="medkit"&&(e.hp<e.maxHp?Kf():e.med++),n==="flare"&&e.flare++,n==="bottle"&&e.bottle++,n==="file"){let t=fa[Pe.notes%fa.length];Pe.notes<fa.length&&(Pe.notes++,Gs()),_i("\u201E"+t.replace(/[„“]/g,"")+"\u201C",7)}}var Jf=()=>{let n=S.me;n.spare>0&&n.bat<95&&(n.spare--,n.bat=Math.min(100,n.bat+55),fe.play("click"))},Kf=()=>{S.me.hp=Math.min(S.me.maxHp,S.me.hp+1),fe.play("heal")},Ht=dm({G:S,net:Ke,keys:S.keys,toast:n=>xs(n),msg:(...n)=>_i(...n),take:n=>km(n),heal:()=>Kf(),PERK:n=>ji(n)});function Pb(n){let e=S.me;if(e.st==="ok"){if(e.hid>=0){let t=S.L.lockers[e.hid];e.x=t.xx,e.z=t.xz}e.hid=-1,e.hp--,e.a&&(e.a.k!=="sit"||e.hp>0)&&Ht.leave(!0),S.hurt=1,e.boost=4,fe.play("scare"),Lb(n),e.hp<=0&&(S.players.size===1&&e.adren>0?(e.adren--,e.hp=1,e.black=3.2,e.safe=!0,_i("Posledn\xED d\xE1vka adrenalinu. P\u0159\xED\u0161t\u011B u\u017E se neprobere\u0161.",5)):(e.st="down",e.bleed=50,e.fl=!1,S.players.size>1&&_i("Jsi na zemi. Spoluhr\xE1\u010D t\u011B m\u016F\u017Ee zvednout.",5)))}}var Ib={};function Lb(n){let e=Ib[n]||=Yo(n);e.scare=!0,e.visible=!0,e.stand=0,un.add(e),S.scare={s:e,t:0,k:n}}function Db(){let n=S.floor>=Sm;if(Pe.best=Math.max(Pe.best,S.score),Pe.maxF=Math.max(Pe.maxF,S.floor),fe.play("lift"),n){Pe.wins++,Pe.night=Math.max(Pe.night,Math.min(5,S.night+1)),Gs(),fe.play("win"),ga("over"),S.won=!0,nd();return}Gs(),ga("between"),jb()}function Nb(n){S.score=n,S.won=!1,Pe.best=Math.max(Pe.best,n),Pe.maxF=Math.max(Pe.maxF,S.floor-1),Gs(),setTimeout(()=>{S.mode==="play"&&S.over&&(ga("over"),nd())},2600),S.over=!0}var Xt=S.keys,Qf=()=>S.mode==="play"&&!S.paused;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||(S.mode==="play"&&(["Tab","Space","AltLeft"].includes(n.code)||n.ctrlKey&&!n.shiftKey&&n.code!=="KeyR")&&n.preventDefault(),n.repeat)||(Xt[n.code]=!0,!Qf()))return;let e=S.me;(n.code==="Tab"||n.code==="KeyM")&&(S.map=!S.map,ut("#map").classList.toggle("hide",!S.map)),e.st==="ok"&&(n.code==="KeyF"&&e.hid<0&&(e.bat>0&&(e.fl=!e.fl),fe.play("click")),n.code==="KeyR"&&Jf(),n.code==="KeyV"&&!S.solo&&Pe.mic==="open"&&(Be.on=!Be.on,xs(Be.on?"Mikrofon zapnut\xFD":"Mikrofon ztlumen\xFD")),n.code==="KeyH"&&e.med&&e.hp<e.maxHp&&(e.med--,Kf()),n.code==="KeyC"&&(e.ct=!e.ct),n.code==="KeyG"&&e.flare>0&&vm("flare"),n.code==="KeyQ"&&e.bottle>0&&vm("bottle"),n.code==="KeyE"&&e.hid>=0?Ht.unhide():(n.code==="KeyE"||n.code==="KeyX")&&(S.tap=n.code))});addEventListener("keyup",n=>{Xt[n.code]=!1,n.code==="KeyE"&&(S.swal=!1),n.code==="KeyX"&&(S.swalX=!1)});addEventListener("blur",()=>{for(let n in Xt)Xt[n]=!1});function vm(n){let e=S.me;e[n]--;let t=new V(0,0,-1).applyEuler(He.rotation),i=n==="flare"?6:10;Ke.act({a:"throw",k:n,x:He.position.x+t.x*.3,y:He.position.y-.1,z:He.position.z+t.z*.3,vx:t.x*i,vy:t.y*i+1.8,vz:t.z*i})}addEventListener("mousemove",n=>{if(!Qf()||!(document.pointerLockElement||S.noLock&&n.buttons&1))return;let e=S.me,t=.0021*Pe.sens*(e.foc?.6:1),i=Mn(n.movementX,-250,250),s=Mn(n.movementY,-250,250);e.yaw-=i*t,e.pitch=Mn(e.pitch-s*t,-1.45,1.45)});addEventListener("mousedown",n=>{n.button===2&&(S.rmb=!0),n.target.id==="c"&&Qf()&&!document.pointerLockElement&&ed()});addEventListener("mouseup",n=>{n.button===2&&(S.rmb=!1)});addEventListener("contextmenu",n=>n.preventDefault());function ed(){if(fe.init(),Kc){S.noLock=!0;return}try{ut("#c").requestPointerLock()?.catch(()=>{})}catch{}}document.addEventListener("pointerlockerror",()=>{S.noLock=!0});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?(S.noLock=!1,S.menuOpen&&(S.menuOpen=!1,S.paused=!1,ri(""))):S.mode==="play"&&Vm()});addEventListener("pagehide",()=>ne.bye());addEventListener("beforeunload",n=>{S.mode==="play"&&!Kc&&n.preventDefault()});var zi=new V,jn=new V;function kb(){let n=S.me,e=S.L;if(n.st!=="ok"||n.hid>=0)return null;let t=null,i=.72,s=ji("hands")?.5:1,r=(a,l,c,h,f,p,x,y,m,u)=>{zi.set(a,l,c).sub(He.position);let g=zi.length();if(g>h)return;let M=zi.normalize().dot(jn)+(g<.8?.15:0)-g*.02;M>i&&Tt(e,n.x,n.z,a-(a-n.x)*.22,c-(c-n.z)*.22)&&(i=M,t={txt:f,hold:p*s,fn:x,key:y,snd:u,alt:m&&{...m,hold:m.hold*s}})},o=null;for(let a of e.doors){let l=a.open,c=l?a.wx+(a.axis===0?.3:-.45):a.wx,h=l?a.wz+(a.axis===0?.4:.3):a.wz;if(zi.set(c,1.2,h).sub(He.position),zi.length()>2.1)continue;let p=zi.normalize().dot(jn)-.05;if(p>i){i=p;let x="d"+a.i,y=a.bar&&(a.axis===0?(n.x-a.wx)*(a.bar.x-a.wx):(n.z-a.wz)*(a.bar.z-a.wz))>0,m=g=>()=>Ke.act({a:"use",k:g,d:a.i}),u=Ht.doorAlt(a);t=o={D:a,...a.bar?y?{txt:"Odstranit \u017Eidli",hold:.6*s,fn:m("unbar")}:{txt:"Vyrazit zap\u0159en\xE9 dve\u0159e (hluk)",hold:3*s,fn:m("ram"),snd:"slam"}:{txt:l?"Zav\u0159\xEDt":"Otev\u0159\xEDt",hold:0,fn:()=>Ke.act({a:"door",i:a.i})},key:x,alt:u&&{...u,hold:u.hold*s}}}}if(n.a)return Ht.busy(o);for(let a of e.items)a.taken||r(a.x,a.y+.05,a.z,2.3,"Vz\xEDt "+_b[a.type],0,()=>Ke.act({a:"item",i:a.i}),"i"+a.i);for(let a of e.nodes)a.done||(a.type==="panel"?r(a.x,1.4,a.z,2.2,S.bank?"Zapojit pojistky":"Chyb\xED pojistky",S.bank?2:-1,()=>Ke.act({a:"node",i:a.i}),"n"+a.i):r(a.x,a.y,a.z,2.3,a.type==="valve"?"Oto\u010Dit ventilem (hlu\u010Dn\xE9)":"Zap\xE1lit sv\xEDce",a.type==="valve"?3.5:2,()=>Ke.act({a:"node",i:a.i}),"n"+a.i));Ht.options(r);for(let a of S.players.values())!a.me&&a.st==="down"&&r(a.x,a.a?.9:.4,a.z,2.5,"Zvednout: "+a.name,4,()=>Ke.act({a:"rev",id:a.id}),"p"+a.id,a.a?null:Ht.loadAlt(a));return t}var ji=n=>S.perks[n]||0;function Ub(n){let e=S.me,t=S.L;if(S.hurt=Math.max(0,(S.hurt||0)-n*.45),e.boost>0&&(e.boost-=n),e.black>0){e.black-=n,e.mv=0,e.n=0;return}if(e.st==="down"){e.n=0,e.mv=0,e.a||(e.h=Lt(e.h,.35,n*4)),S.players.size>1&&(e.bleed-=n*(e.a?.5:1))<0&&(Ht.leave(!0),e.st="dead",_i("Zem\u0159el jsi. Pokud ostatn\xED dojedou v\xFDtahem, v dal\u0161\xEDm pat\u0159e se vr\xE1t\xED\u0161.",6));return}if(e.st==="dead"){e.n=0,e.mv=0;return}if(e.hid>=0){e.n=0,e.mv=0,e.sta=Math.min(100,e.sta+n*14);let l=t.lockers[e.hid];e.h=l.ey,e.yaw=l.yaw+Mn(pa(l.yaw,e.yaw),-l.lim,l.lim),e.pitch=Mn(e.pitch,-l.pl,l.k==="tub"?1.3:l.pl);return}if(!Ht.me(n)){let l=(Xt.KeyD||Xt.ArrowRight?1:0)-(Xt.KeyA||Xt.ArrowLeft?1:0),c=(Xt.KeyS||Xt.ArrowDown?1:0)-(Xt.KeyW||Xt.ArrowUp?1:0),h=Math.hypot(l,c);h&&(l/=h,c/=h),e.cr=!!(Xt.Space||e.ct);let f=(Xt.ShiftLeft||Xt.ShiftRight)&&h&&!e.cr&&c<=.1;e.sta<=0&&(e.tired=!0),e.sta>25&&(e.tired=!1);let p=f&&!e.tired;e.sta=Mn(e.sta+n*(p?-(e.boost>0?4:15)/(1+.4*ji("sta")):h?9:15),0,100);let x=(e.cr?1.3:p?4.5:2.4)*(1+.07*ji("fast"))*(e.boost>0?1.18:1)*(S.useP>0?.3:1)*Ht.speed(),y=Math.sin(e.yaw),m=Math.cos(e.yaw),u=(l*m+c*y)*x,g=(-l*y+c*m)*x,M=Math.min(1,n*11);e.vx=Lt(e.vx||0,h?u:0,M),e.vz=Lt(e.vz||0,h?g:0,M);let C=e.x,E=e.z;e.x+=e.vx*n,e.z+=e.vz*n,hs(t,e,.29,Ht.skip());let I=Math.hypot(e.x-C,e.z-E);e.spd=I/n,e.mv=e.spd<.3?0:p?2:1,e.n=e.mv===0?0:(e.cr?.9:p?11.5:4.4)*Math.pow(.65,ji("quiet")),e.h=Lt(e.h,e.cr?.95:1.62,Math.min(1,n*9)),e.sd+=I;let A=e.cr?.95:p?1.45:1.05;e.sd>A&&(e.sd=0,fe.play("step",null,1,e.cr?.12:p?.75:.38)),e.bob+=I*Math.PI/A,Ht.after(n)}e.foc=!!S.rmb&&e.fl,e.fl&&(e.bat-=n*(e.foc?1.25:.42)/(1+.4*ji("bat")),e.bat<=0&&(e.bat=0,e.spare?Jf():(e.fl=!1,fe.play("click"),xs("Baterka je vybit\xE1")))),e.bp=1+ji("burn");let i=S.tap,s=Xt.KeyE||i==="KeyE";S.tap="";let r=S.use=kb(),o=!!((Xt.KeyX||i==="KeyX")&&r?.alt&&!S.swalX&&!s),a=o?r.alt:r;if(o||s&&a&&!S.swal&&a.hold>=0){let l=()=>{o?S.swalX=!!Xt.KeyX:S.swal=!!Xt.KeyE},c=r.key+(o?"x":"");if(S.useX=o,a.hold===0)a.fn(),l();else{if(S.useK!==c&&(S.useK=c,S.useP=0,S.ut=0),S.useP+=n,a.snd&&(S.ut-=n)<0&&(S.ut=a.snd==="slam"?.95:.8,fe.play(a.snd,null,.8)),c[0]==="n"&&t.nodes[+c.slice(1)]?.type==="valve"){let h=t.nodes[+c.slice(1)];S.W.nodes[h.i].wheel.rotation.z-=n*3,(S.vt=(S.vt||0)-n)<0&&(S.vt=.7,fe.play("valve",h),Ke.act({a:"noise",x:h.x,z:h.z,r:9}))}S.useP>=a.hold&&(S.useP=0,l(),a.fn())}}else S.useP=0,S.useK=""}function zb(n){let e=S.L,t=S.me;S.time+=n,t.va=Math.min(3.14,M0(He.aspect,He.fov+3,t.pitch)+(t.st==="down"?.5:0));for(let r of S.players.values())if(!r.me){let o=Math.min(1,n*11),a=r.x,l=r.z;r.x=Lt(r.x,r.tx,o),r.z=Lt(r.z,r.tz,o),r.yaw+=pa(r.yaw,r.tyaw||0)*o,r.pitch=Lt(r.pitch,r.tp||0,o),r.sp=Math.hypot(r.x-a,r.z-l)/n,r.sd+=r.sp*n,r.sd>(r.mv===2?1.45:1.05)&&(r.sd=0,fe.play("step",{x:r.x,y:.1,z:r.z},1,r.cr?.12:r.mv===2?1:.5))}Ht.step(n);for(let r of S.W.doors){let o=r.D.open?1:0;r.D.ajar=r.a>.02,r.a!==o&&(r.a=o>r.a?Math.min(1,r.a+n*2.2):Math.max(0,r.a-n*2.8),r.piv.rotation.y=r.b0+1.75*(r.a*r.a*(3-2*r.a)))}let i=(r,o)=>{if(r.rest)return!1;r.vy-=9.8*n;let a=Math.hypot(r.vx,r.vz),l=!1;return a>.05&&(Ds(e,r.x,r.z,r.vx/a,r.vz/a,a*n+.06)<a*n+.05?(s(r.x+Math.sign(r.vx)*.12,r.z)?r.vx*=-o:r.vz*=-o,l=!0):(r.x+=r.vx*n,r.z+=r.vz*n)),r.y+=r.vy*n,r.y>2.9-.05&&(r.vy=-Math.abs(r.vy)*.3),r.y<.025&&(r.y=.025,l=!0,r.vy=-r.vy*.3,r.vx*=.6,r.vz*=.6,Math.abs(r.vy)<.4&&Math.hypot(r.vx,r.vz)<.4&&(r.rest=!0)),r.o.position.set(r.x,r.y,r.z),r.rest||(r.o.rotation.x+=n*9),l},s=(r,o)=>e.g[vn(e,r,o)]===0;if(S.flares=S.flares.filter(r=>(i(r,.4),r.t+=n,r.t>28?(un.remove(r.o),!1):!0)),S.shards=(S.shards||[]).filter(r=>(r.t+=n,i(r,.3)||r.t>6?(fe.play("glass",r,1.4),un.remove(r.o),S.host&&S.dir.noise(r.x,r.z,17),!1):!0)),S.host&&!S.over){let r=[...S.players.values()];if(r.forEach(l=>{l.me&&l.black>0}),t.safe){t.safe=!1;for(let l of S.dir.ms)if(Math.hypot(l.x-t.x,l.z-t.z)<12){if(l.type==="guest"){S.dir.hide(l);continue}if(l.type==="doll"&&r.some(h=>!h.me&&Cr(e,h,r,ma,l.x,l.z,.42,l.yaw)))continue;let c=S.dir.farFrom(t,14);for(let h=0;h<12&&l.type==="doll"&&r.some(f=>Cr(e,f,r,ma,c.x,c.z,.75,l.yaw));h++)c=S.dir.farFrom(t,14);l.x=c.x,l.z=c.z,l.path=null,l.st=0}}S.dir.update(n,r,S.flares);for(let l of S.dir.ms){let c=S.mon[l.id];c.tx=l.x,c.tz=l.z,c.ty=l.yaw,c.st=l.st,c.up=l.up,c.hot=l.hot}if((S.nt=(S.nt||0)-n)<0&&(S.nt=1/13,S.solo||Ke.send({t:"m",a:S.dir.pack()})),!S.solo&&S.time>25&&(S.mt=(S.mt??12)-n)<0){let l=S.dir.mimic(r);S.mt=l?18+Math.random()*32:3,l&&Ke.all({t:"mim",i:l[0],who:l[1],v:Math.random()<.75?1:0,v2:Math.random()})}let o=r.filter(l=>l.st==="ok"),a=()=>Math.round(S.score);!o.length&&!(t.black>0)&&(S.over=!0,Ke.all({t:"over",score:a()})),S.alarm&&o.length&&o.every(l=>e.g[vn(e,l.x,l.z)]===4)?(S.lift+=n,S.lift>2&&(S.over=!0,Ke.all({t:"end",score:Math.round(S.score+(100*S.floor+Math.max(0,420-S.time)/3)*(1+.25*(S.night-1)))}))):S.lift=0}!S.solo&&(S.pt=(S.pt||0)-n)<0&&(S.pt=1/16,Ke.send({t:"p",x:+t.x.toFixed(2),z:+t.z.toFixed(2),y:+t.yaw.toFixed(3),va:+t.va.toFixed(2),p:+t.pitch.toFixed(2),fg:(t.fl?1:0)|(t.foc?2:0)|(t.cr?4:0)|(Pe.mim?0:8),mv:t.mv,n:+t.n.toFixed(1),hp:t.hp,st:t.st,hid:t.hid,bp:t.bp,...Ht.packet()}))}var Um=()=>{let n=S.me;return n.st!=="dead"?n:[...S.players.values()].find(e=>e.st==="ok")||n};function Fb(n,e){let t=S.L,i=e.hid>=0&&t.lockers[e.hid],s={x:i?i.ex:e.x+(e.ox||0),z:i?i.ez:e.z+(e.oz||0),yaw:e.yaw,va:S.me.va};if(n.st===5)return n.vis&&qi(t,s,n.x,n.z,.5)?(n.tx=n.x,n.tz=n.z,!0):(n.vis=n.saw=!1,n.pst=5,n.m.visible=!1,!1);if(!n.vis){if(n.x=n.tx,n.z=n.tz,n.yaw=n.ty,n.st!==2&&qi(t,s,n.x,n.z,.5))return n.m.visible=!1,!1;n.vis=!0}if(!n.saw&&e===S.me&&e.st==="ok"){let r=Math.hypot(n.x-s.x,n.z-s.z),o=((n.x-s.x)*-Math.sin(s.yaw)+(n.z-s.z)*-Math.cos(s.yaw))/(r||1);r<16&&qi(t,{...s,va:s.va*.8},n.x,n.z,.12)&&(r<2.4||e.fl&&o>.84&&Math.abs(e.pitch)<.7||Dm(n.x,n.z)||r<8&&ma(n.x,n.z))&&(n.saw=!0,fe.play("guestSee"),S.fear=1,Ke.act({a:"see",i:n.id}))}return n.st===1&&n.pst!==1&&fe.play("guestWarn",n),n.pst=n.st,!0}function Ob(n){let e=S.L,t=Um(),i=0,s=0;S.moths=[];for(let r of S.mon){if(r.type==="guest"&&!Fb(r,t))continue;let o=r.x,a=r.z,l=r.type==="doll",c=l&&S.host?1:Math.min(1,n*(S.host?30:12)),h=Math.hypot(r.tx-r.x,r.tz-r.z),f=l?[...S.players.values()]:null,p=l?{x:t.x,z:t.z,ox:t.ox||0,oz:t.oz||0,yaw:t.yaw,va:S.me.va,st:"ok",hid:t.hid,fl:t.fl,me:!0}:null,x=(E,I,A,d)=>Cr(e,p,f,ma,E,I,A,d),y=l&&h<2.5&&(x(r.x,r.z,.42,r.yaw)||h>.02&&x(Lt(r.x,r.tx,c),Lt(r.z,r.tz,c),.42,r.yaw));y||(h>5?(r.x=r.tx,r.z=r.tz):(r.x=Lt(r.x,r.tx,c),r.z=Lt(r.z,r.tz,c))),y||(r.yaw+=pa(r.yaw,r.ty)*c);let m=n?Math.min(7,Math.hypot(r.x-o,r.z-a)/n):0,u=Math.hypot(r.x-t.x,r.z-t.z),g=u<24;r.y=Lt(r.y,r.up?1:0,Math.min(1,n*5));let M=r.m;M.near=u<3.5,g&&$o(M,n,S.t,m,r.st),M.visible=g&&u<28,M.position.set(r.x,r.y*(2.9-.02),r.z),M.rotation.set(0,r.yaw,0),r.y>.01&&(M.rotation.z=r.y*Math.PI),r.type==="moth"&&S.moths.push(r);let C=r.type==="shy"?0:r.type==="guest"&&r.st!==2?r.saw?.5:0:r.st===2||r.type==="doll"&&r.st===4?1:.55;if(i=Math.max(i,C*Mn(1-u/13,0,1)),r.st===2&&r.type!=="doll"&&u<16){let E=1-u/18;E>s&&(s=E,S.who=r.type)}u<26&&(r.stp+=m*n,r.type==="orderly"&&r.stp>.95?(r.stp=0,fe.play("ostep",{x:r.x,y:.1,z:r.z})):r.type==="listener"&&r.stp>1.1?(r.stp=0,fe.play("step",{x:r.x,y:.1,z:r.z},.9,.7)):r.type==="shy"&&r.stp>.42?(r.stp=0,fe.play("patter",{x:r.x,y:.1,z:r.z},r.st===3?1:.4)):r.type==="guest"&&r.stp>.95?(r.stp=0,fe.play("step",{x:r.x,y:.1,z:r.z},1,.8)):r.type==="doll"&&r.stp>.85&&(r.stp=0,fe.play("doll",r,.8)),(r.snd-=n)<0&&r.type!=="doll"&&(r.type!=="guest"||r.st===2)&&(r.type!=="shy"||u<11)&&(r.snd=r.st===2?1.6+Math.random():r.type==="moth"?1.7:2.5+Math.random()*5,fe.play(r.type,{x:r.x,y:r.y>.5?2.6:1.5,z:r.z},.75,r.st)),r.hot&&(r.bt=(r.bt||0)-n)<0&&(r.bt=.22,fe.play("burn",r)))}for(let r of e.lamps)for(let o of S.moths)!r.elev&&Math.hypot(r.x-o.x,r.z-o.z)<5.5&&(!(r.dead>S.t)&&Lm(r)>.3&&fe.play("zap",r,.8),r.dead=S.t+2.5);if(S.pets?.update(n,S.t,[...S.players.values()],He.position),S.fear=Lt(S.fear,S.mode==="play"?i:0,n*2),S.chase=Lt(S.chase,s,n*2.5),(S.hb=(S.hb||0)-n)<0){let r=Math.max(S.fear,S.me?.hp===1&&S.mode==="play"?.45:0);S.hb=1.15-r*.65,r>.18&&fe.play("heart",null,r)}Bb(n)}function Bb(n){let e=S.me;if(!e||S.mode!=="play"||e.st==="dead")return;let t=Mn((72-e.sta)/60,0,1),i=e.st==="down"?.75:S.fear>.5||e.hid>=0?.3:0;e.ex=t>(e.ex||0)?Lt(e.ex||0,t,Math.min(1,n*1.5)):Math.max(0,(e.ex||0)-n*.11);let s=Math.max(e.ex,i);if((e.brT=(e.brT||0)-n)>0||s<.16)return;e.brI=!e.brI;let r=s>.42;fe.play("breath",null,r?.45+s*.65:.5+s*1.2,(e.brI?1:0)|(r?2:0)),e.brT=(r?(e.brI?.56:.74)*Lt(1.35,.92,(s-.42)/.58):e.brI?1.35:2.1)*(.94+Math.random()*.12)}var gs={y:0,p:0},hn=new V,Xf=new V;function Hb(n){let e=S.t,t=S.L,i=_n.fog.material.uniforms,s=_n.fin.material.uniforms,r=S.me,o=S.mode==="play"||S.mode==="between",a=o?Um():null;s.hurt.value=(S.hurt||0)*.9,s.fear.value=S.fear,s.gray.value=r&&o?r.st!=="ok"?.8:r.hp===1?.35:0:0,s.exp.value=1.15*Pe.bright,s.lock.value=Lt(s.lock.value,r?.hid>=0&&o&&["locker","drawers"].includes(t.lockers[r.hid].k)?1:0,Math.min(1,n*14));let l=S.mode==="between"?1:r?.black>0&&o?Mn(r.black,0,1):S.over&&r?.st!=="ok"?1:0;if(s.fade.value=Lt(s.fade.value,l,Math.min(1,n*(l?2:1.2))),a)if(a.me&&a.st!=="dead"){let _=Math.sin(a.bob)*.032*(a.cr?.6:1),v=Math.cos(a.bob*.5)*.02,T=a.hid>=0?t.lockers[a.hid]:null;He.position.set((T?T.ex:a.x+(a.ox||0))+Math.cos(a.yaw)*v,a.h+_,(T?T.ez:a.z+(a.oz||0))-Math.sin(a.yaw)*v),He.rotation.set(a.pitch+Math.sin(e*.9)*.003,a.yaw,v*.18+(a.st==="down"?a.a?.22:.7:0)+Math.sin(e*37)*.012*(S.hurt||0))}else He.position.set(a.x,1.62,a.z),He.rotation.set(a.pitch,a.yaw,0);else if(S.menuCam){let _=S.menuCam;He.position.set(_.x+Math.sin(e*.23)*.12,1.5+Math.sin(e*.31)*.04,_.z+Math.cos(e*.19)*.1),He.rotation.set(0,_.yaw+Math.sin(e*.17)*.05,0)}let c=72+(r?.mv===2&&o?5:0)-(r?.foc&&o?9:0)-S.fear*3;He.fov=Lt(He.fov,c,Math.min(1,n*6)),He.updateProjectionMatrix(),He.updateMatrixWorld(),jn.set(0,0,-1).applyQuaternion(He.quaternion),Xf.set(1,0,0).applyQuaternion(He.quaternion),gs.y+=pa(gs.y,He.rotation.y)*Math.min(1,n*11),gs.p=Lt(gs.p,He.rotation.x,Math.min(1,n*11));let h=r?Math.cos((r.bob||0)*.5)*.02:0;hn.set(0,0,-1).applyEuler(new Xn(gs.p+Math.sin(e*1.3)*.008-.02,gs.y+h+Math.sin(e*.8)*.008,0,"YXZ"));let f=a&&a.fl&&a.st==="ok"||!a&&S.menuCam?.fl,p=1;for(let _ of S.moths||[])a&&(p=Math.min(p,Math.hypot(_.x-a.x,_.z-a.z)/7));let x=f?1:0;if(f&&(p<1||r&&a?.me&&r.bat<14)){let _=Math.sin(Math.floor(e*24)*78.2)*4375;_-Math.floor(_)<.35&&(x=.18)}let y=a?.foc?1:0;S.fz=Lt(S.fz||0,y,Math.min(1,n*8));let m=x*Lt(150,430,S.fz)*Mn(Math.pow((S.bd||3)/5,1.85),.004,1)*(a?.me&&r.bat<30?.5+r.bat/60:1);Wt.angle=Lt(.62,.24,S.fz),Wt.intensity=m,Wt.distance=32,Wt.color.setRGB(1,.93,.8),Wt.position.copy(He.position).addScaledVector(Xf,.2),Wt.position.y-=.16,Wt.target.position.copy(Wt.position).add(hn),Wt.target.updateMatrixWorld(),si.visible=!!a?.me&&a.st==="ok"&&a.hid<0&&!["push","carry"].includes(a.a?.k),si.scale.setScalar(.72),si.position.set(.19,-.2+h*.3,-.42),si.rotation.set(gs.p-He.rotation.x+.03,pa(He.rotation.y,gs.y)+.05,0),si.lens.material.color.setScalar(x*9),si.mat.color.setScalar(.04+x*.1);{let _=Math.hypot(hn.x,hn.z)||1e-4,v=Ds(t,Wt.position.x,Wt.position.z,hn.x/_,hn.z/_,14)/_;hn.y<0?v=Math.min(v,Wt.position.y/-hn.y):hn.y>0&&(v=Math.min(v,(2.9-Wt.position.y)/hn.y));for(let w of[-.4,.4]){let R=Math.cos(w),D=Math.sin(w),k=hn.x*R-hn.z*D,O=hn.x*D+hn.z*R;v=Math.min(v,Ds(t,Wt.position.x,Wt.position.z,k/_,O/_,14)*1.7+.15)}for(let w of[...S.mon,...S.players.values()])if(!w.me&&!(w.type==="guest"&&!w.vis)){let R=w.x-He.position.x,D=w.z-He.position.z,k=Math.hypot(R,D);k<v&&(R*hn.x+D*hn.z)/(k*_+1e-4)>.93&&(v=Math.max(.4,k-.3))}S.bd=Lt(S.bd||2,v,Math.min(1,n*14));let T=Math.max(.2,S.bd*.62);ii.position.copy(Wt.position).addScaledVector(hn,T),ii.position.y=Mn(ii.position.y,.3,2.9-.3),ii.color.setRGB(1,.86,.68),ii.decay=1,ii.intensity=x*.62*Mn(S.bd/1.6,.12,1),ii.distance=8}let u=0,g=0,M=(_,v,T,w,R,D)=>{u>=ki||(i.sP.value[u].set(_.x,_.y,_.z,D),i.sD.value[u].set(v.x,v.y,v.z,Math.cos(T)),i.sC.value[u++].set(w[0]*R,w[1]*R,w[2]*R))},C=(_,v,T,w,R)=>{g>=fs||R<=0||(i.pP.value[g].set(_,v,T,1),i.pC.value[g++].set(w[0]*R,w[1]*R,w[2]*R))};x>0&&M(Wt.position,hn,Wt.angle,[1,.92,.78],x*Lt(1,3.2,S.fz),14);for(let _ of da){let v=_.owner;if(!v)continue;let T=v.m;T.visible=(v.hid<0||t.lockers[v.hid].k==="tub")&&v.st!=="dead"&&v!==a&&o,T.position.set(v.x,0,v.z),T.rotation.y=v.yaw+Math.PI,T.cr=v.cr,T.dn=v.st==="down",Ht.pose(v,T),T.pitch=v.pitch,T.visible&&($o(T,n,e,v.sp,0),v.tag.quaternion.copy(T.quaternion).invert().multiply(He.quaternion),v.tag.position.y=v.st==="down"?.8:2.02-(v.cr?.4:0));let w=v.fl&&v.st==="ok"&&v.hid<0&&v!==a&&o;if(v.len.material.color.setScalar(w?14:.05),_.intensity=w?v.foc?260:85:0,_.angle=v.foc?.24:.55,w){let R=Vb.set(-Math.sin(v.yaw)*Math.cos(v.pitch),Math.sin(v.pitch),-Math.cos(v.yaw)*Math.cos(v.pitch));v.torch.getWorldPosition(_.position),_.position.addScaledVector(R,.14),_.target.position.copy(_.position).add(R),_.target.updateMatrixWorld();let D=Math.hypot(R.x,R.z)||1e-4;M(_.position,R,_.angle,[1,.92,.78],v.foc?8:4.5,Math.min(12,Ds(t,_.position.x,_.position.z,R.x/D,R.z/D,12)/D))}}for(;u<ki;u++)i.sP.value[u].w=0;let E=[];t.lamps.forEach((_,v)=>{let T=_.b=Lm(_),w=S.alarm&&!_.elev?[1,.1,.05]:_.col,R=T*6;_m.setRGB(w[0]*R+.02,w[1]*R+.02,w[2]*R+.02),S.W.tube.setColorAt(v,_m);let D=_.x-He.position.x,k=_.z-He.position.z,O=Math.hypot(D,k);if((_.on||S.alarm||T>.1)&&O<24){let z=Tt(t,He.position.x,He.position.z,_.x,_.z);_.v=Lt(_.v||0,z?1:0,Math.min(1,n*6)),E.push([O-(z?9:0)-(D*jn.x+k*jn.z>0?3:0),_,w])}else _.v=0}),S.W.tube.instanceColor.needsUpdate=!0,E.sort((_,v)=>_[0]-v[0]);let I=Qc.filter(_=>_.visible),A=E.slice(0,I.length).map(_=>_[1]);for(let _ of I)_.lamp&&!A.includes(_.lamp)&&(_.k-=n*5,_.k<=0&&(_.lamp=null,_.k=0));for(let _ of A)if(!I.some(v=>v.lamp===_)){let v=I.find(T=>!T.lamp);v&&(v.lamp=_,v.position.set(_.x,_.y-.06,_.z),v.target.position.set(_.x,0,_.z),v.target.updateMatrixWorld())}for(let _ of I){let v=_.lamp;if(!v){_.intensity=0;continue}A.includes(v)&&(_.k=Math.min(1,_.k+n*5));let T=S.alarm&&!v.elev?[1,.1,.05]:v.col;_.color.setRGB(...T),_.intensity=v.b*_.k*(T[1]<.3?19:15)}for(let[,_,v]of E.slice(0,5))C(_.x,_.y-.12,_.z,v,_.b*_.v*.55);{let _=E[0]?.[1];_&&_.v>.01?(ua.position.set(_.x,2.9-.5,_.z),ua.color.setRGB(...E[0][2]),ua.intensity=_.b*_.v*1.1,ua.distance=5):ua.intensity=0}ms.intensity=0;for(let _ of S.mon)if(_.type==="orderly"&&_.m.visible){_.m.lantern.getWorldPosition(ms.position);let v=Tt(t,He.position.x,He.position.z,_.x,_.z),T=.85+Math.sin(e*11)*.08+Math.sin(e*17.3)*.07;ms.color.setRGB(1,.42,.13),ms.intensity=5.5*T,ms.distance=9,_.lv=Lt(_.lv||0,v?1:0,n*6),C(ms.position.x,ms.position.y,ms.position.z,[1,.36,.09],.8*T*_.lv)}let d=[...S.flares.map(_=>[_,[1,.16,.07],11*(_.t>25?(28-_.t)/3:1),.06]),...t.nodes.filter(_=>_.done&&_.type==="candle").map(_=>[{x:_.x,y:.5,z:_.z},[1,.52,.16],3.6,.1])].map(_=>[Math.hypot(_[0].x-He.position.x,_[0].z-He.position.z),..._]).sort((_,v)=>_[0]-v[0]);for([Sb,Tb].forEach((_,v)=>{let T=d[v];if(!T||T[0]>22){_.intensity=0;return}let w=T[3]*(.82+Math.random()*.22+Math.sin(e*13+v)*.06);_.position.set(T[1].x,T[1].y+.14,T[1].z),_.color.setRGB(...T[2]),_.intensity=w,_.distance=10,Tt(t,He.position.x,He.position.z,T[1].x,T[1].z)&&C(T[1].x,T[1].y+.1,T[1].z,T[2],w*T[4]*1.6)});g<fs;g++)i.pP.value[g].w=0;if(S.scare){let _=S.scare,v=_.s;if(_.t+=n,_.t>.95)v.visible=!1,S.scare=null;else{$o(v,n,e*3,0,2),v.position.set(0,0,0),v.rotation.set(0,He.rotation.y+Math.sin(e*60)*.05,0),v.updateMatrixWorld(!0),v.b.head.localToWorld(zi.set(0,.1,.05));let T=.95-.47*Math.min(1,_.t*5),w=.02;v.position.set(He.position.x+jn.x*T-zi.x+(Math.random()-.5)*w,He.position.y+jn.y*T-zi.y+(Math.random()-.5)*w,He.position.z+jn.z*T-zi.z),ii.position.copy(He.position).addScaledVector(Xf,.25),ii.position.y+=.1,ii.intensity=.55*(.4+Math.random()),ii.distance=4,ii.color.setRGB(1,.7,.55),Wt.intensity*=.06,si.visible=!1}}wm.intensity=(.14+.16*ji("eyes"))*(S.mode==="menu"?1.2:1),i.dens.value=t.mod==="fog"?.085:.026;let b=wb.material.uniforms;b.t.value=e,b.c.value.copy(He.position),b.o.value.copy(Wt.position),b.d.value.copy(hn),b.I.value=x*.55*(1+S.fz*2),b.co.value=Math.cos(Wt.angle),S.W.water&&S.W.water.material.normalMap.offset.set(e*.012,Math.sin(e*.3)*.02+e*.008),fe.listener(He.position.x,He.position.y,He.position.z,jn.x,jn.y,jn.z),fe.update(n,S.fear,S.mode==="play"?S.chase:0,He.position,{play:S.mode==="play"&&!S.over,alarm:S.alarm,who:S.who,menu:S.mode==="menu"||S.mode==="lobby"}),_n.render(un,He,e,n)}var Vb=new V,_m=new Ge;fe.occl=(n,e)=>S.L?!Tt(S.L,He.position.x,He.position.z,n,e):0;var Jc=performance.now(),jc=0,qf=0,bm=0,Zc={x:0,y:0,z:0,fx:0,fz:0},zm=()=>{if(S.solo)return;let n=Pe.mic==="ptt"?!!Xt.KeyV:Pe.mic==="open"&&Be.on;Be.tick(n),Be.vol=Pe.vv;let e=S.mode==="play"&&S.L,t=S.me?.st!=="dead";Be.record=!!e,Object.assign(Zc,{x:He.position.x,y:He.position.y,z:He.position.z,fx:jn.x,fz:jn.z});for(let i of S.players.values())i.me||Be.place(i.id,e&&!(i.st==="dead"&&!t)?{x:i.x,y:i.st==="down"?.4:1.6,z:i.z}:null,Zc,e&&!Tt(S.L,Zc.x,Zc.z,i.x,i.z),e&&i.st==="dead"&&t)},Fm=n=>{if(S.t+=n,zm(),S.mode==="play"&&!(S.paused&&S.solo))Ub(n),!S.solo&&Be.level>.018&&S.me.st==="ok"&&(S.me.n=Math.max(S.me.n,Mn(3+Be.level*55,0,13))),zb(n),S.mode==="play"&&Ob(n);else if(S.mode==="menu"&&S.L)for(let e of S.mon)e.m.near=!1,$o(e.m,n,S.t,0,e.st)};function Om(n){requestAnimationFrame(Om);let e=(n-Jc)/1e3;if(Jc=n,!S.L||e<=0)return;let t=Math.min(e,.05),i=Math.min(e,.25);for(;i>1e-4;){let s=Math.min(i,.05);Fm(s),i-=s}if(S.mode!=="load"&&Hb(t),Pe.q==="auto"&&(e<.3&&(jc+=e,qf++),jc>1.5)){let s=jc/qf;s>1/38&&_n.scale>.5?(_n.scale=Math.max(.5,_n.scale-.12),_n.resize()):s<1/58&&_n.scale<1&&(S.up=(S.up||0)+1)>4&&(S.up=0,_n.scale=Math.min(1,_n.scale+.06),_n.resize()),S.fps=1/s,jc=qf=0}(bm-=t)<0&&(bm=.1,Gb())}{let n=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),50)"]))),e=0;n.onmessage=()=>{if(++e%40===0&&ne.tick(),document.hidden&&!S.solo&&S.mode!=="play"&&zm(),document.hidden&&S.mode==="play"&&!S.solo){let t=performance.now(),i=Math.min(1,(t-Jc)/1e3);for(Jc=t;i>.001;)Fm(Math.min(i,.05)),i-=.05}}}addEventListener("resize",()=>{He.aspect=innerWidth/innerHeight,_n.resize()});var Bm=()=>{_n.q=Pe.q==="low"?0:1,_n.scale={low:.6,med:.8,high:1,auto:1}[Pe.q],Qc.forEach(n=>n.castShadow=Pe.q!=="low"),_n.resize()},Mm;function _i(n,e=3){let t=ut("#msg");t.textContent=n,t.style.opacity=1,clearTimeout(Mm),Mm=setTimeout(()=>t.style.opacity=0,e*1e3)}var xs=n=>_i(n,2.2),Zi=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Vs=(n,e)=>{n._h!==e&&(n._h=e,n.innerHTML=e)};function Gb(){if(S.mode!=="play")return;let n=S.me,e=S.L,t=vb[e.obj],i=vn(e,n.x,n.z),s=i%e.N,r=i/e.N|0;for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++){let f=s+h,p=r+c;f>=0&&p>=0&&f<e.N&&p<e.N&&e.g[p*e.N+f]&&(Math.abs(h)+Math.abs(c)<2||Tt(e,n.x,n.z,(f+.5)*2.2,(p+.5)*2.2))&&(S.seen[p*e.N+f]=1)}let o=e.g[i]===4,a=S.alarm&&o&&[...S.players.values()].some(c=>c.st==="ok"&&e.g[vn(e,c.x,c.z)]!==4);Vs(ut("#obj"),S.alarm?`<b>${a?"\u010Cekej na ostatn\xED":o?"V\xFDtah se rozj\xED\u017Ed\xED\u2026":"Vra\u0165 se k v\xFDtahu"}</b><span class="small">Patro \u2212${S.floor}</span>`:`<b>${t[0]}</b><span class="small">${S.done} z ${e.need}${S.bank?` \xB7 nese\u0161 ${S.bank}`:""} \xB7 patro \u2212${S.floor} \xB7 ${Math.round(S.score)} b.</span>`),Vs(ut("#hp"),Array.from({length:n.maxHp},(c,h)=>`<i class="${h<n.hp?"":"o"}"></i>`).join("")),ut("#bat").style.width=n.bat+"%",ut("#bat").style.background=n.bat<20?"var(--red)":"",ut("#sta").style.width=n.sta+"%",Vs(ut("#inv"),[["R","baterie",n.spare],["G","sv\u011Btlice",n.flare],["Q","lahve",n.bottle],["H","l\xE9k\xE1rni\u010Dka",n.med]].filter(c=>c[2]).map(c=>`<div>${c[1]} <b>${c[2]}</b> <kbd>${c[0]}</kbd></div>`).join(""));let l=S.use;if(Vs(ut("#use"),S.scare?"":!document.pointerLockElement&&!Kc&&!S.menuOpen?"Klikni do okna pro ovl\xE1d\xE1n\xED my\u0161\xED":n.hid>=0?'<kbd class="k">E</kbd> Vyl\xE9zt':l&&n.st==="ok"?[["E",l],["X",l.alt]].filter(c=>c[1]).map(([c,h])=>`<div>${h.hold>=0?`<kbd class="k">${c}</kbd> `:""}${h.hold>0?"Dr\u017E: ":""}${Zi(h.txt)}${S.useP>0&&S.useX===(c==="X")?`<div class="bar"><i style="width:${S.useP/h.hold*100}%"></i></div>`:""}</div>`).join(""):n.st==="down"?`${n.a?"Vezou t\u011B. ":""}Vykrv\xE1c\xED\u0161 za ${Math.ceil(n.bleed/(n.a?.5:1))} s`:""),Vs(ut("#mates"),[...S.players.values()].filter(c=>!c.me).map(c=>`<div>${Be.talking(c.id)?'<span style="color:var(--acc)">\u25CF</span> ':""}${Zi(c.name)} <span class="small">${c.st==="ok"?c.hp+" \u2665":c.st==="down"?'<span style="color:#ff7a60">na zemi!</span>':"mrtev"}</span></div>`).join("")),S.map&&Wb(),S.solo)Vs(ut("#mic"),"");else{let c=Be.level>.018;ut("#mic").classList.toggle("t",c),Vs(ut("#mic"),Be.state!=="ok"?"Bez mikrofonu":Pe.mic==="ptt"?c?"Mluv\xED\u0161":"V: mluvit":Be.on?c?"Mluv\xED\u0161":"Mikrofon (V)":"Ztlumeno (V)")}}function Wb(){let n=ut("#map"),e=n.getContext("2d"),t=S.L,i=680/t.N,s=r=>20+r/2.2*i;e.fillStyle="#b9ad8c",e.fillRect(0,0,720,720),e.fillStyle="rgba(90,60,30,.12)";for(let r=0;r<9;r++)e.beginPath(),e.arc(r*263%720,r*181%720,60+r*9,0,7),e.fill();for(let r=0;r<t.N;r++)for(let o=0;o<t.N;o++){let a=r*t.N+o;if(!S.seen[a])continue;let l=t.g[a];e.fillStyle=l===3?"#7a4a2a":l===4?"#2f6b46":l===2?"#d8cda9":"#e6dcbb",e.fillRect(20+o*i,20+r*i,i+.5,i+.5),e.strokeStyle="#2c2417",e.lineWidth=2,e.beginPath(),[[1,0,1,0,1,1],[0,1,0,1,1,1],[-1,0,0,0,0,1],[0,-1,0,0,1,0]].forEach(([c,h,f,p,x,y])=>{t.g[(r+h)*t.N+o+c]||(e.moveTo(20+(o+f)*i,20+(r+p)*i),e.lineTo(20+(o+x)*i,20+(r+y)*i))}),e.stroke()}e.font="600 15px Bahnschrift,sans-serif",e.textAlign="center";for(let r of t.nodes)S.seen[vn(t,r.x,r.z)]&&(e.fillStyle=r.done?"#6d6246":"#a01c10",e.beginPath(),e.arc(s(r.x),s(r.z),7,0,7),e.fill());e.fillStyle="#1d4a30",e.fillText("v\xFDtah",s(t.elev.x),s(t.elev.z)-i*.7);for(let r of S.players.values())r.st!=="dead"&&(e.save(),e.translate(s(r.x),s(r.z)),e.rotate(-r.yaw),e.fillStyle=r.me?"#111":r.st==="down"?"#c01":"#2a4f7a",e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.fill(),e.restore())}function ga(n){S.mode=n,S.paused=!1,S.menuOpen=!1,S.map=!1,ut("#map").classList.add("hide"),ut("#hud").classList.toggle("hide",n!=="play"),n==="play"?ri(""):document.pointerLockElement&&document.exitPointerLock()}var ri=n=>{ut("#ui").innerHTML=n},bn=(n,e)=>{let t=ut("#"+n);t&&(t.onclick=()=>{fe.init(),e()})};function Xb(){let n=S.L,e=[...new Set(n.spawns.map(t=>t.type).filter(t=>t!=="guest"&&t!=="shy"))];_i(`Patro \u2212${S.floor}. ${yb[n.mod]}`,5),clearTimeout(S.bt),S.bt=setTimeout(()=>S.mode==="play"&&_i("N\u011Bco tu je: "+e.map(t=>Vu[t].n).join(", "),5),5200),setTimeout(()=>{S.mode==="play"&&S.floor===1&&Pe.runs<4&&_i("WASD pohyb \xB7 Shift b\u011Bh \xB7 C/mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 Tab mapa",6)},11e3)}function qb(){S.menuCam=null;for(let n=0;n<6;n++){Cm(Math.random()*1e9|0,2,1);let e=S.L,t=null;for(let r of e.lamps){let o=vn(e,r.x,r.z);if(e.g[o]===2)for(let[a,l]of[[1,0],[0,1],[-1,0],[0,-1]]){let c=Ds(e,r.x,r.z,a,l,16);(!t||c>t.d)&&(t={d:c,l:r,dx:a,dz:l})}}if(!t||t.d<9&&n<5)continue;e.lamps.forEach(r=>{r!==t.l&&(r.on=r.on&&Math.random()<.6)}),Object.assign(t.l,{on:!0,flick:.45,col:[.8,.92,1]});let i=Math.min(6.5,t.d-.7);S.menuCam={x:t.l.x+t.dx*i,z:t.l.z+t.dz*i,yaw:Math.atan2(t.dx,t.dz)+.28};let s=Math.random()*S.mon.length|0;S.mon.forEach((r,o)=>{r.m.visible=o===s,o===s&&(r.x=t.l.x-t.dx*.3,r.z=t.l.z-t.dz*.3,r.up=0,r.m.position.set(r.x,0,r.z),r.m.rotation.y=Math.atan2(t.dx,t.dz))});return}}function eh(n=""){ne.close(),Be.clear(),Be.stopMic(),[...S.players.values()].forEach(jf),S.me=null,S.solo=!0,S.host=!0,Ke.id=1,S.night=Math.min(S.night,Pe.night),ga("menu"),S.alarm=!1,qb(),td(n)}function td(n=""){let e=new URLSearchParams(location.search).get("r")||"",t=Array.from({length:Pe.night},(o,a)=>`<option value="${a+1}" ${S.night===a+1?"selected":""}>Noc ${a+1}</option>`).join("");ri(`<div class="scr"><h1>Odd\u011Blen\xED <b>0</b></h1><p class="lead">P\u011Bt pater pod zem\xED. V ka\u017Ed\xE9m obnov v\xFDtah a doje\u010F n\xED\u017E. Z p\xE1t\xE9ho jede kone\u010Dn\u011B nahoru. Chodby jsou poka\u017Ed\xE9 jin\xE9 a ony \u010Dekaj\xED ve tm\u011B.</p><div class="menu"><input id="nm" maxlength="14" placeholder="Tvoje jm\xE9no" value="${Zi(Pe.name)}"><button class="pri" id="solo">Hr\xE1t s\xE1m</button><button id="mk">Zalo\u017Eit co-op (2\u20134 hr\xE1\u010Di)</button><div class="row"><input id="code" maxlength="5" placeholder="K\xF3d m\xEDstnosti" value="${Zi(e)}" style="text-transform:uppercase"><button id="jn">P\u0159ipojit</button></div><div class="row"><button id="day" style="flex:1">Denn\xED v\xFDzva</button><select id="ni" title="Obt\xED\u017Enost">${t}</select></div><div class="row"><button id="how">Jak hr\xE1t a p\u0159\xED\u0161ery</button><button id="set">Nastaven\xED</button></div><div class="err">${Zi(n)}</div><div class="small">Rekord ${Pe.best} b. \xB7 nejhloub\u011Bji patro \u2212${Pe.maxF} \xB7 \xFAt\u011Bky ${Pe.wins} \xB7 spisy ${Pe.notes}/${fa.length}</div></div></div>`);let i=()=>{Pe.name=ut("#nm").value.trim(),Gs()};ut("#ni").onchange=o=>{S.night=+o.target.value};let s=o=>{i(),S.players.clear(),Ke.id=1,$f(1,Pe.name||"Hr\xE1\u010D",!0),S.solo=!0,S.host=!0,Zf(o)};bn("solo",()=>s()),bn("day",()=>s(!0)),bn("how",$b),bn("set",()=>Hm(td));let r=o=>{i(),!S.busy&&(S.busy=!0,ut(".err").textContent="P\u0159ipojuji\u2026 Prohl\xED\u017Ee\u010D se m\u016F\u017Ee zeptat na mikrofon.",Eb(o).then(()=>{S.busy=!1,S.mode==="menu"&&(S.mode="lobby",th())},a=>{S.busy=!1,Be.stopMic();let l=ut(".err");l&&(l.textContent=typeof a=="string"?a:"Spojen\xED selhalo.")}))};bn("mk",()=>r()),bn("jn",()=>{let o=ut("#code").value.trim().toUpperCase();o.length===5?r(o):ut(".err").textContent="K\xF3d m\xE1 p\u011Bt p\xEDsmen."})}var Yb=()=>Pe.mic==="off"?"Mikrofon je vypnut\xFD v nastaven\xED.":Be.state==="ok"?"Mikrofon funguje. Ostatn\xED t\u011B usly\u0161\xED jen zbl\xEDzka, p\u0159\xED\u0161ery taky.":Be.state==="insecure"?"Mikrofon funguje jen na adrese s https.":"Mikrofon nen\xED povolen\xFD. Hr\xE1t m\u016F\u017Ee\u0161, ale ostatn\xED t\u011B neusly\u0161\xED.";function th(){let n=location.protocol!=="file:",e=n?location.origin+location.pathname+"?r="+Ke.code:"";ri(`<div class="scr"><h2>M\xEDstnost ${Zi(Ke.code)}</h2><p class="lead">${n?`Po\u0161li spoluhr\xE1\u010D\u016Fm odkaz:<br><span style="color:#fff;user-select:text">${Zi(e)}</span>`:"Po\u0161li spoluhr\xE1\u010D\u016Fm tenhle k\xF3d. Zadaj\xED ho v menu hry."}</p><div class="menu">${n?'<button id="cp">Zkop\xEDrovat odkaz</button>':""}${[...S.players.values()].map(t=>`<div>${Zi(t.name)}${t.me?' <span class="small">(ty)</span>':""}</div>`).join("")}<div class="small">Noc ${S.night} \xB7 ${S.players.size}/4 hr\xE1\u010D\u016F</div><div class="small">${Yb()}</div>${S.host?'<button class="pri" id="go">Sjet dol\u016F</button>':'<div class="small">\u010Cek\xE1 se, a\u017E hostitel spust\xED hru.</div>'}<button id="bk">Odej\xEDt</button></div></div>`),bn("cp",()=>navigator.clipboard?.writeText(e).then(()=>{ut("#cp").textContent="Zkop\xEDrov\xE1no"},()=>{})),bn("go",()=>Zf()),bn("bk",()=>eh())}function $b(){ri(`<div class="scr full" style="justify-content:flex-start"><h2>Jak p\u0159e\u017E\xEDt</h2><p style="max-width:75ch">Spl\u0148 \xFAkol patra (pojistky, ventily nebo sv\xEDce). V\xFDtah dostane proud, spust\xED se poplach a v\u0161echno se rozb\u011Bhne za tebou. Vra\u0165 se do v\xFDtahu, vyber si vylep\u0161en\xED a je\u010F n\xED\u017E. Po p\xE1t\xE9m pat\u0159e vyv\xE1zne\u0161 a odemkne se t\u011B\u017E\u0161\xED noc. Spisy p\u0159id\xE1vaj\xED body.</p><p class="small" style="margin-top:12px">WASD pohyb \xB7 Shift b\u011Bh \xB7 C nebo mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 prav\xE9 tla\u010D\xEDtko zaost\u0159it \xB7 E pou\u017E\xEDt \xB7 X druh\xE1 mo\u017Enost \xB7 R baterie \xB7 G sv\u011Btlice \xB7 Q lahev \xB7 H l\xE9k\xE1rni\u010Dka \xB7 V mikrofon \xB7 Tab mapa</p><p style="max-width:75ch;margin-top:12px">Na v\u011Bt\u0161inu vybaven\xED jde s\xE1hnout. Schov\xE1\u0161 se do sk\u0159\xEDn\u011B, vany, chladic\xEDho boxu i pod postel nebo st\u016Fl. Na voz\xEDk si sedne\u0161 a spoluhr\xE1\u010D t\u011B m\u016F\u017Ee tla\u010Dit, odstr\u010Den\xFD voz\xEDk omr\xE1\u010D\xED, koho tref\xED. Ran\u011Bn\xE9ho na n\u011Bj nalo\u017E\xED\u0161 a krv\xE1c\xED pomaleji. \u017Didl\xED zap\u0159e\u0161 dve\u0159e. Umyt\xED obli\u010Deje za\u017Eene M\u016Fru a N\xE1v\u0161t\u011Bvu. Tekouc\xED voda, sud nebo gener\xE1tor odl\xE1kaj\xED Nasloucha\u010De. Sk\u0159\xEDn\u011B, police a stoly jde prohledat.</p><p style="max-width:75ch;margin-top:12px">V co-opu se sly\u0161\xEDte jen zhruba na ${Gf} metr\u016F a p\u0159es ze\u010F tlumen\u011B. Mluven\xED l\xE1k\xE1 Nasloucha\u010De. P\u0159\xED\u0161ery si pamatuj\xED va\u0161e hlasy a kroky a ob\u010Das jimi zavolaj\xED na n\u011Bkoho jin\xE9ho, tak\u017Ee ne ka\u017Ed\xFD hlas za rohem pat\u0159\xED \u010Dlov\u011Bku.</p><div class="grid">${Object.values(Vu).map(n=>`<div class="card"><b>${n.n}</b><div>${n.s}</div><div class="small" style="margin-top:6px">${n.d}</div></div>`).join("")}</div>${Pe.notes?`<h2>Nalezen\xE9 spisy</h2><div style="max-width:75ch">${fa.slice(0,Pe.notes).map(n=>`<p class="small">${n}</p>`).join("")}</div>`:""}<div style="margin-top:14px"><button id="bk">Zp\u011Bt</button></div></div>`),bn("bk",()=>td())}function Hm(n){ri(`<div class="scr full"><h2>Nastaven\xED</h2><div class="menu"><label>Citlivost my\u0161i<input id="s1" type="range" min=".2" max="3" step=".05" value="${Pe.sens}" style="width:100%"></label><label>Jas<input id="s2" type="range" min=".6" max="2.2" step=".05" value="${Pe.bright}" style="width:100%"></label><label>Hlasitost<input id="s3" type="range" min="0" max="1" step=".02" value="${Pe.vol}" style="width:100%"></label><label>Hudba<input id="s8" type="range" min="0" max="1.4" step=".02" value="${Pe.mus}" style="width:100%"></label><label>Hlasitost spoluhr\xE1\u010D\u016F<input id="s5" type="range" min="0" max="2" step=".05" value="${Pe.vv}" style="width:100%"></label><label>Mikrofon v co-opu <select id="s6">${[["open","St\xE1le zapnut\xFD (V ztlum\xED)"],["ptt","Mluvit p\u0159i dr\u017Een\xED V"],["off","Vypnut\xFD"]].map(e=>`<option value="${e[0]}" ${Pe.mic===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><label><input id="s7" type="checkbox" ${Pe.mim?"checked":""}> P\u0159\xED\u0161ery sm\xED napodobovat m\u016Fj hlas</label><label>Kvalita obrazu <select id="s4">${[["auto","Automatick\xE1"],["low","N\xEDzk\xE1"],["med","St\u0159edn\xED"],["high","Vysok\xE1"]].map(e=>`<option value="${e[0]}" ${Pe.q===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><button id="bk">Zp\u011Bt</button></div></div>`),ut("#s1").oninput=e=>Pe.sens=+e.target.value,ut("#s2").oninput=e=>Pe.bright=+e.target.value,ut("#s3").oninput=e=>{Pe.vol=+e.target.value,fe.volume(Pe.vol)},ut("#s8").oninput=e=>{Pe.mus=+e.target.value,fe.music(Pe.mus)},ut("#s5").oninput=e=>Pe.vv=+e.target.value,ut("#s7").onchange=e=>Pe.mim=e.target.checked,ut("#s6").onchange=e=>{Pe.mic=e.target.value,Pe.mic==="off"?Be.stopMic():S.solo||Be.enable()},ut("#s4").onchange=e=>{Pe.q=e.target.value,Bm()},bn("bk",()=>{Gs(),n()})}function Vm(){S.menuOpen=!0,S.paused=S.solo;for(let n in Xt)Xt[n]=!1;ri(`<div class="scr"><h2>${S.solo?"Pauza":"Hra b\u011B\u017E\xED d\xE1l"}</h2><div class="menu"><button class="pri" id="re">Pokra\u010Dovat</button><button id="set">Nastaven\xED</button><button id="bk">Opustit hru</button></div></div>`),bn("re",()=>{S.menuOpen=!1,S.paused=!1,ri(""),ed()}),bn("set",()=>Hm(Vm)),bn("bk",()=>eh())}function jb(){let n=xb.slice(),e=[];for(;e.length<3;)e.push(...n.splice(Math.random()*n.length|0,1));let t=Math.floor(S.time);ri(`<div class="scr full"><h2>Patro \u2212${S.floor} m\xE1\u0161 za sebou</h2><p class="small">\u010Cas ${t/60|0}:${String(t%60).padStart(2,"0")} \xB7 spisy ${S.stats.files}/2 \xB7 celkem ${S.score} b.</p><p style="margin-top:14px">Vyber si jedno vylep\u0161en\xED na cestu dol\u016F:</p><div class="grid">${e.map((i,s)=>`<button class="card" id="p${s}"><b>${i[1]}</b>${i[2]}</button>`).join("")}</div><div class="small" id="wt"></div></div>`),e.forEach((i,s)=>bn("p"+s,()=>{document.querySelectorAll("button.card").forEach(a=>a.disabled=!0),ut("#p"+s).classList.add("sel");let r=i[0],o=S.me;S.perks[r]=ji(r)+1,r==="hp"&&(o.maxHp++,o.hp=o.maxHp),r==="flare"&&(o.flare+=3),r==="bottle"&&(o.bottle+=4),S.players.size>1&&(ut("#wt").textContent="\u010Cek\xE1 se na ostatn\xED\u2026"),Ke.act({a:"ready"})}))}function nd(){ri(`<div class="scr full"><h2 style="font-size:52px;color:${S.won?"var(--ink)":"var(--red)"}">${S.won?"Vyjeli jste nahoru":"Z\u016Fst\xE1v\xE1\u0161 na odd\u011Blen\xED"}</h2><p class="lead">${S.won?S.night<5?`Venku sv\xEDt\xE1. Odemkla se Noc ${S.night+1}. Je hor\u0161\xED.`:"Venku sv\xEDt\xE1. P\u0159e\u017Eil jsi i nejt\u011B\u017E\u0161\xED noc.":"Dve\u0159e v\xFDtahu se zav\u0159ely bez tebe."}</p><table><tr><td>Sk\xF3re</td><td>${S.score}</td></tr><tr><td>Rekord</td><td>${Pe.best}</td></tr><tr><td>Patro</td><td>\u2212${S.floor}</td></tr><tr><td>Noc</td><td>${S.night}</td></tr></table><div class="menu" style="margin-top:22px">${S.host?'<button class="pri" id="ag">Zkusit znovu</button>':'<div class="small">\u010Cek\xE1 se na hostitele.</div>'}<button id="bk">Hlavn\xED menu</button></div></div>`),bn("ag",()=>Zf()),bn("bk",()=>eh())}(async()=>{let n=e=>ri(`<div class="scr full"><h1>Odd\u011Blen\xED <b>0</b></h1><div class="bar" style="width:min(340px,80vw);margin-top:26px"><i style="width:${e*100}%"></i></div><p class="small" style="margin-top:8px">P\u0159ipravuji odd\u011Blen\xED\u2026</p></div>`);try{Wf=await T0(t=>n(t*.6),Math.min(8,_n.r.capabilities.getMaxAnisotropy())),Tm=E0(Wf),Wt.map=Wf.cookie;let e=["listener","doll","crawler","moth","orderly","human","shy","guest"];for(let t=0;t<e.length;t++)n(.6+t*.05),await new Promise(i=>setTimeout(i)),zu(e[t]);fe.volume(Pe.vol),fe.music(Pe.mus),Bm(),eh(),requestAnimationFrame(Om)}catch(e){console.error(e),ri(`<div class="scr full"><h2>Hru se nepoda\u0159ilo spustit</h2><p class="lead">${Zi(e.message)}. Hra pot\u0159ebuje prohl\xED\u017Ee\u010D s WebGL 2 (Chrome, Edge, Firefox) a zapnutou hardwarovou akceleraci.</p></div>`)}})();Kc&&Object.assign(window,{__next:Rm,__rtc:ne,__voice:Be,__los:Tt,__make:Yo,__save:Pe,__audio:fe});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
