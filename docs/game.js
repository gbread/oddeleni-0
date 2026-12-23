(()=>{var t0=Object.create;var Dl=Object.defineProperty;var n0=Object.getOwnPropertyDescriptor;var i0=Object.getOwnPropertyNames;var s0=Object.getPrototypeOf,r0=Object.prototype.hasOwnProperty;var o0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Zo=(n,e)=>{for(var t in e)Dl(n,t,{get:e[t],enumerable:!0})},a0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of i0(e))!r0.call(n,s)&&s!==t&&Dl(n,s,{get:()=>e[s],enumerable:!(i=n0(e,s))||i.enumerable});return n};var kd=(n,e,t)=>(t=n!=null?t0(s0(n)):{},a0(e||!n||!n.__esModule?Dl(t,"default",{value:n,enumerable:!0}):t,n));var $u=o0(($T,Yu)=>{"use strict";var le={};le.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};le.localCName=le.generateIdentifier();le.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};le.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};le.getDescription=function(n){let e=le.splitSections(n);return e&&e[0]};le.getMediaSections=function(n){let e=le.splitSections(n);return e.shift(),e};le.matchPrefix=function(n,e){return le.splitLines(n).filter(t=>t.indexOf(e)===0)};le.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};le.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};le.parseIceOptions=function(n){return n.substring(14).split(" ")};le.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};le.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};le.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};le.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};le.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};le.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};le.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};le.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};le.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};le.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};le.getMid=function(n){let e=le.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};le.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};le.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:le.matchPrefix(n+e,"a=fingerprint:").map(le.parseFingerprint)}};le.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};le.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};le.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?le.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};le.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};le.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};le.getCryptoParameters=function(n,e){return le.matchPrefix(n+e,"a=crypto:").map(le.parseCryptoLine)};le.getIceParameters=function(n,e){let t=le.matchPrefix(n+e,"a=ice-ufrag:")[0],i=le.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};le.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};le.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=le.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=le.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=le.parseRtpMap(a),l=le.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?le.parseFmtp(l[0]):{},c.rtcpFeedback=le.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(le.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}le.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(le.parseExtmap(r))});let s=le.matchPrefix(n,"a=rtcp-fb:* ").map(le.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};le.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=le.writeRtpMap(s),t+=le.writeFmtp(s),t+=le.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=le.writeExtmap(s)}),t};le.parseRtpEncodingParameters=function(n){let e=[],t=le.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=le.matchPrefix(n,"a=ssrc:").map(h=>le.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=le.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(p=>parseInt(p,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(f.rtx={ssrc:a}),e.push(f),i&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(f))}}),e.length===0&&o&&e.push({ssrc:o});let l=le.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};le.parseRtcpParameters=function(n){let e={},t=le.matchPrefix(n,"a=ssrc:").map(r=>le.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=le.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=le.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};le.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};le.parseMsid=function(n){let e,t=le.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=le.matchPrefix(n,"a=ssrc:").map(s=>le.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};le.parseSctpDescription=function(n){let e=le.parseMLine(n),t=le.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=le.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=le.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};le.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};le.generateSessionId=function(){return Math.random().toString().substr(2,22)};le.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=le.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};le.getDirection=function(n,e){let t=le.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?le.getDirection(e):"sendrecv"};le.getKind=function(n){return le.splitLines(n)[0].split(" ")[0].substring(2)};le.isRejected=function(n){return n.split(" ",2)[1]==="0"};le.parseMLine=function(n){let t=le.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};le.parseOLine=function(n){let t=le.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};le.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=le.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Yu=="object"&&(Yu.exports=le)});var Mf=0,gh=1,Sf=2;var xs=1,bf=2,rr=3,Ki=0,Pn=1,Nn=2,_s=0,or=1,vs=2,xh=3,_h=4,Tf=5;var ys=100,Ef=101,wf=102,Af=103,Cf=104,Rf=200,Pf=201,If=202,Lf=203,vh=204,yh=205,Df=206,Nf=207,Uf=208,Ff=209,Of=210,kf=211,Bf=212,zf=213,Hf=214,Ca=0,Ra=1,Pa=2,qs=3,Ia=4,La=5,Da=6,Na=7,Mh=0,Vf=1,Gf=2,Yn=0,Sh=1,bh=2,Th=3,Eh=4,wh=5,Ah=6,Ch=7,oh="attached",Wf="detached",Rh=300,zi=301,Qi=302,ro=303,oo=304,Ys=1e3,_i=1001,Ua=1002,Dt=1003,nc=1004;var Ph=1005;var Kt=1006,Xf=1007;var Ei=1008;var Un=1009,Ih=1010,Lh=1011,ar=1012,ic=1013,pi=1014,Fn=1015,fn=1016,sc=1017,rc=1018,Ms=1020,Dh=35902,Nh=35899,Uh=1021,Fh=1022,$n=1023,yi=1026,wi=1027,oc=1028,ac=1029,es=1030,cc=1031;var lc=1033,ao=33776,co=33777,lo=33778,ho=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,uo=37490,vc=37491,yc=37808,Mc=37809,Sc=37810,bc=37811,Tc=37812,Ec=37813,wc=37814,Ac=37815,Cc=37816,Rc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,kc=36284,fo=36285,Bc=36286;var Ir=2300,Fa=2301,wa=2302,ah=2303,ch=2400,lh=2401,hh=2402;var qf=3200;var po=0,Yf=1,Hi="",ln="srgb",Lr="srgb-linear",Dr="linear",yt="srgb";var Aa=7680;var $f=519,jf=512,Zf=513,Jf=514,Oh=515,Kf=516,Qf=517,kh=518,Bh=519,ep=35044;var zh="300 es",Xn=2e3,$s=2001;function c0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l0.Float16Array=Float16Array);function h0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=Nr("canvas");return n.style.display="block",n}var Bd={},js=null;function Hh(...n){let e="THREE."+n.shift();js?js("log",e,...n):console.log(e,...n)}function np(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=np(n);let e="THREE."+n.shift();if(js)js("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=np(n);let e="THREE."+n.shift();if(js)js("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vi(...n){let e=n.join(" ");e in Bd||(Bd[e]=!0,qe(...n))}function ip(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var sp={[Ca]:Ca,[Pa]:Da,[Ia]:Ia,[qs]:La,[Ra]:Ra,[Da]:Pa,[Na]:Na,[La]:qs},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,Ur=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function u0(n,e){return(n%e+e)%e}function Ul(n,e,t){return(1-t)*n+t*e}function zc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Vh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function f0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],g=r[o+1],x=r[o+2],d=r[o+3];if(f!==d||c!==p||l!==g||h!==x){let u=c*p+l*g+h*x+f*d;u<0&&(p=-p,g=-g,x=-x,d=-d,u=-u);let m=1-a;if(u<.9995){let v=Math.acos(u),A=Math.sin(v);m=Math.sin(m*v)/A,a=Math.sin(a*v)/A,c=c*m+p*a,l=l*m+g*a,h=h*m+x*a,f=f*m+d*a}else{c=c*m+p*a,l=l*m+g*a,h=h*m+x*a,f=f*m+d*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],p=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+h*f+c*g-l*p,e[t+1]=c*x+h*p+l*f-a*g,e[t+2]=l*x+h*g+a*p-c*f,e[t+3]=h*x-a*f-c*p-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),p=c(i/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*h*f+l*g*x,this._y=l*g*f-p*h*x,this._z=l*h*x+p*g*f,this._w=l*h*f-p*g*x;break;case"YXZ":this._x=p*h*f+l*g*x,this._y=l*g*f-p*h*x,this._z=l*h*x-p*g*f,this._w=l*h*f+p*g*x;break;case"ZXY":this._x=p*h*f-l*g*x,this._y=l*g*f+p*h*x,this._z=l*h*x+p*g*f,this._w=l*h*f-p*g*x;break;case"ZYX":this._x=p*h*f-l*g*x,this._y=l*g*f+p*h*x,this._z=l*h*x-p*g*f,this._w=l*h*f+p*g*x;break;case"YZX":this._x=p*h*f+l*g*x,this._y=l*g*f+p*h*x,this._z=l*h*x-p*g*f,this._w=l*h*f-p*g*x;break;case"XZY":this._x=p*h*f-l*g*x,this._y=l*g*f-p*h*x,this._z=l*h*x+p*g*f,this._w=l*h*f+p*g*x;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],p=i+a+f;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(h-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new z,zd=new qn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],g=i[5],x=i[8],d=s[0],u=s[3],m=s[6],v=s[1],A=s[4],S=s[7],R=s[2],b=s[5],_=s[8];return r[0]=o*d+a*v+c*R,r[3]=o*u+a*A+c*b,r[6]=o*m+a*S+c*_,r[1]=l*d+h*v+f*R,r[4]=l*u+h*A+f*b,r[7]=l*m+h*S+f*_,r[2]=p*d+g*v+x*R,r[5]=p*u+g*A+x*b,r[8]=p*m+g*S+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,p=a*c-h*r,g=l*r-o*c,x=t*f+i*p+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/x;return e[0]=f*d,e[1]=(s*l-h*i)*d,e[2]=(a*i-s*o)*d,e[3]=p*d,e[4]=(h*t-s*c)*d,e[5]=(s*r-a*t)*d,e[6]=g*d,e[7]=(i*c-l*t)*d,e[8]=(o*t-i*r)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Je,Hd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:e,whitePoint:i,transfer:Dr,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var ut=p0();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=Nr("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kl(s[o].image)):r.push(kl(s[o]))}else r=kl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var g0=0,Bl=new z,Rn=class n extends Mi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_i,s=_i,r=Kt,o=Ei,a=$n,c=Un,l=n.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=cr(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ys:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ys:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Rh;Rn.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],p=c[1],g=c[5],x=c[9],d=c[2],u=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-d)<.01&&Math.abs(x-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+d)<.1&&Math.abs(x+u)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(g+1)/2,R=(m+1)/2,b=(h+p)/4,_=(f+d)/4,T=(x+u)/4;return A>S&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=b/i,r=_/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=b/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((u-x)*(u-x)+(f-d)*(f-d)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(u-x)/v,this.y=(f-d)/v,this.z=(p-h)/v,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Mi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ka{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fr=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,h,f,p,g,x,d,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,f,p,g,x,d,u)}set(e,t,i,s,r,o,a,c,l,h,f,p,g,x,d,u){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=p,m[3]=g,m[7]=x,m[11]=d,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=o*h,g=o*f,x=a*h,d=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=g+x*l,t[5]=p-d*l,t[9]=-a*c,t[2]=d-p*l,t[6]=x+g*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,g=c*f,x=l*h,d=l*f;t[0]=p+d*a,t[4]=x*a-g,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=g*a-x,t[6]=d+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,g=c*f,x=l*h,d=l*f;t[0]=p-d*a,t[4]=-o*f,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*h,t[9]=d-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,g=o*f,x=a*h,d=a*f;t[0]=c*h,t[4]=x*l-g,t[8]=p*l+d,t[1]=c*f,t[5]=d*l+p,t[9]=g*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,g=o*l,x=a*c,d=a*l;t[0]=c*h,t[4]=d-p*f,t[8]=x*f+g,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=g*f+x,t[10]=p-d*f}else if(e.order==="XZY"){let p=o*c,g=o*l,x=a*c,d=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=p*f+d,t[5]=o*h,t[9]=g*f-x,t[2]=x*f-g,t[6]=a*h,t[10]=d*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x0,e,_0)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Wi.crossVectors(i,kn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Wi.crossVectors(i,kn)),Wi.normalize(),Jo.crossVectors(kn,Wi),s[0]=Wi.x,s[4]=Jo.x,s[8]=kn.x,s[1]=Wi.y,s[5]=Jo.y,s[9]=kn.y,s[2]=Wi.z,s[6]=Jo.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],g=i[13],x=i[2],d=i[6],u=i[10],m=i[14],v=i[3],A=i[7],S=i[11],R=i[15],b=s[0],_=s[4],T=s[8],M=s[12],C=s[1],D=s[5],P=s[9],I=s[13],N=s[2],O=s[6],G=s[10],H=s[14],j=s[3],V=s[7],Z=s[11],Y=s[15];return r[0]=o*b+a*C+c*N+l*j,r[4]=o*_+a*D+c*O+l*V,r[8]=o*T+a*P+c*G+l*Z,r[12]=o*M+a*I+c*H+l*Y,r[1]=h*b+f*C+p*N+g*j,r[5]=h*_+f*D+p*O+g*V,r[9]=h*T+f*P+p*G+g*Z,r[13]=h*M+f*I+p*H+g*Y,r[2]=x*b+d*C+u*N+m*j,r[6]=x*_+d*D+u*O+m*V,r[10]=x*T+d*P+u*G+m*Z,r[14]=x*M+d*I+u*H+m*Y,r[3]=v*b+A*C+S*N+R*j,r[7]=v*_+A*D+S*O+R*V,r[11]=v*T+A*P+S*G+R*Z,r[15]=v*M+A*I+S*H+R*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],p=e[10],g=e[14],x=e[3],d=e[7],u=e[11],m=e[15],v=c*g-l*p,A=a*g-l*f,S=a*p-c*f,R=o*g-l*h,b=o*p-c*h,_=o*f-a*h;return t*(d*v-u*A+m*S)-i*(x*v-u*R+m*b)+s*(x*A-d*R+m*_)-r*(x*S-d*b+u*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],p=e[10],g=e[11],x=e[12],d=e[13],u=e[14],m=e[15],v=t*a-i*o,A=t*c-s*o,S=t*l-r*o,R=i*c-s*a,b=i*l-r*a,_=s*l-r*c,T=h*d-f*x,M=h*u-p*x,C=h*m-g*x,D=f*u-p*d,P=f*m-g*d,I=p*m-g*u,N=v*I-A*P+S*D+R*C-b*M+_*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(a*I-c*P+l*D)*O,e[1]=(s*P-i*I-r*D)*O,e[2]=(d*_-u*b+m*R)*O,e[3]=(p*b-f*_-g*R)*O,e[4]=(c*C-o*I-l*M)*O,e[5]=(t*I-s*C+r*M)*O,e[6]=(u*S-x*_-m*A)*O,e[7]=(h*_-p*S+g*A)*O,e[8]=(o*P-a*C+l*T)*O,e[9]=(i*C-t*P-r*T)*O,e[10]=(x*b-d*S+m*v)*O,e[11]=(f*S-h*b-g*v)*O,e[12]=(a*M-o*D-c*T)*O,e[13]=(t*D-i*M+s*T)*O,e[14]=(d*A-x*R-u*v)*O,e[15]=(h*R-f*A+p*v)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,p=r*l,g=r*h,x=r*f,d=o*h,u=o*f,m=a*f,v=c*l,A=c*h,S=c*f,R=i.x,b=i.y,_=i.z;return s[0]=(1-(d+m))*R,s[1]=(g+S)*R,s[2]=(x-A)*R,s[3]=0,s[4]=(g-S)*b,s[5]=(1-(p+m))*b,s[6]=(u+v)*b,s[7]=0,s[8]=(x+A)*_,s[9]=(u-v)*_,s[10]=(1-(p+d))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),c=Ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let l=1/o,h=1/a,f=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),g=(i+s)/(i-s),x,d;if(c)x=r/(o-r),d=o*r/(o-r);else if(a===Xn)x=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===$s)x=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),g=-(i+s)/(i-s),x,d;if(c)x=1/(o-r),d=o/(o-r);else if(a===Xn)x=-2/(o-r),d=-(o+r)/(o-r);else if(a===$s)x=-1/(o-r),d=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ls=new z,si=new it,x0=new z(0,0,0),_0=new z(1,1,1),Wi=new z,Jo=new z,kn=new z,Gd=new it,Wd=new qn,zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,Xd=new z,Ds=new qn,Ni=new it,Ko=new z,br=new z,y0=new z,M0=new qn,qd=new z(1,0,0),Yd=new z(0,1,0),$d=new z(0,0,1),jd={type:"added"},S0={type:"removed"},Ns={type:"childadded",child:null},zl={type:"childremoved",child:null},Hl=!0,Vl=!0,Mn=class n extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new zn,i=new qn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Je}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ko.copy(e):Ko.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(br,Ko,this.up):Ni.lookAt(Ko,br,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,M0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=e}};Mn.DEFAULT_UP=new z(0,1,0);var Jt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let d of e.hand.values()){let u=t.getJointPose(d,i),m=this._getHandJoint(l,d);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),g=.02,x=.005;l.inputState.pinching&&p>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},us={h:0,s:0,l:0};function Gl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=u0(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gl(o,r,e+1/3),this.g=Gl(o,r,e),this.b=Gl(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=rp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return ut.workingToColorSpace(yn.copy(this),e),Math.round(ct(yn.r*255,0,255))*65536+Math.round(ct(yn.g*255,0,255))*256+Math.round(ct(yn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ln){ut.workingToColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(us),ri.s===0&&(ri.h=us.h),us.s===0&&(us.h=ri.h);let i=Ul(ri.h,us.h,t),s=Ul(ri.s,us.s,t),r=Ul(ri.l,us.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new We;We.NAMES=rp;var kr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new z,Ui=new z,Wl=new z,Fi=new z,Us=new z,Fs=new z,Zd=new z,Xl=new z,ql=new z,Yl=new z,$l=new dt,jl=new dt,Zl=new dt,Br=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Ui.subVectors(i,t),Wl.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Ui),c=oi.dot(Wl),l=Ui.dot(Ui),h=Ui.dot(Wl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,g=(l*c-a*h)*p,x=(o*h-a*c)*p;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return $l.setScalar(0),jl.setScalar(0),Zl.setScalar(0),$l.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,i),Zl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($l,r.x),o.addScaledVector(jl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Ui.subVectors(e,t),oi.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),oi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Us.subVectors(s,i),Fs.subVectors(r,i),Xl.subVectors(e,i);let c=Us.dot(Xl),l=Fs.dot(Xl);if(c<=0&&l<=0)return t.copy(i);ql.subVectors(e,s);let h=Us.dot(ql),f=Fs.dot(ql);if(h>=0&&f<=h)return t.copy(s);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(Us,o);Yl.subVectors(e,r);let g=Us.dot(Yl),x=Fs.dot(Yl);if(x>=0&&g<=x)return t.copy(r);let d=g*l-c*x;if(d<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(Fs,a);let u=h*x-g*f;if(u<=0&&f-h>=0&&g-x>=0)return Zd.subVectors(r,s),a=(f-h)/(f-h+(g-x)),t.copy(s).addScaledVector(Zd,a);let m=1/(u+d+p);return o=d*m,a=p*m,t.copy(i).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Tr),ea.subVectors(this.max,Tr),Os.subVectors(e.a,Tr),ks.subVectors(e.b,Tr),Bs.subVectors(e.c,Tr),!Jl(T0,Os,ks,Bs,ea)))return!1;Xi.subVectors(ks,Os),qi.subVectors(Bs,ks),ds.subVectors(Os,Bs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ds.y,ds.x,0];return Jl(t,Os,ks,Bs,ea)?(ta.crossVectors(Xi,qi),t=[ta.x,ta.y,ta.z],Jl(t,Os,ks,Bs,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new z,new z,new z,new z,new z,new z,new z,new z],ai=new z,Qo=new li,Os=new z,ks=new z,Bs=new z,Xi=new z,qi=new z,ds=new z,Tr=new z,ea=new z,ta=new z,fs=new z,T0=[1,0,0,0,1,0,0,0,1];function Jl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){fs.fromArray(n,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),c=e.dot(fs),l=t.dot(fs),h=i.dot(fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wt=new z,na=new Fe,E0=0,dn=class extends Mi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ep,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?Vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):d0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):f0(e,this.array)}};var zr=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Hr=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},w0=new li,Er=new z,Kl=new z,hi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):w0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Kl)),this.expandByPoint(Er.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,Wn=new it,Ql=new Mn,zs=new z,Bn=new li,wr=new li,gi=new z,ia=new z,sa=new z,Nt=class n extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(c0(e)?Hr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,Bn.min),sa.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(ia.addVectors(Bn.min,wr.min),sa.addVectors(Bn.max,wr.max),Bn.expandByPoint(ia),Bn.expandByPoint(sa)):(Bn.expandByPoint(wr.min),Bn.expandByPoint(wr.max))}Bn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)gi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)gi.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),gi.add(zs)),s=Math.max(s,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let M=0;M<i.count;M++)a[M]=new z,c[M]=new z;let h=new z,f=new z,p=new z,g=new Fe,x=new Fe,d=new Fe,u=new z,m=new z;function v(M,C,D){l[M]=l[C]=l[D]=1,h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,C),p.fromBufferAttribute(i,D),g.fromBufferAttribute(r,M),x.fromBufferAttribute(r,C),d.fromBufferAttribute(r,D),f.sub(h),p.sub(h),x.sub(g),d.sub(g);let P=1/(x.x*d.y-d.x*x.y);isFinite(P)&&(u.copy(f).multiplyScalar(d.y).addScaledVector(p,-x.y).multiplyScalar(P),m.copy(p).multiplyScalar(x.x).addScaledVector(f,-d.x).multiplyScalar(P),a[M].add(u),a[C].add(u),a[D].add(u),c[M].add(m),c[C].add(m),c[D].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let M=0,C=A.length;M<C;++M){let D=A[M],P=D.start,I=D.count;for(let N=P,O=Math.min(e.count,P+I);N<O;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new z,R=new z,b=new z,_=new z;function T(M){b.fromBufferAttribute(s,M),_.copy(b);let C=a[M];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,C);let P=R.dot(c[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,P)}for(let M=0,C=i.count;M<C;++M)l[M]&&T(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,f=new z;if(e)for(let p=0,g=e.count;p<g;p+=3){let x=e.getX(p+0),d=e.getX(p+1),u=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,d),o.fromBufferAttribute(t,u),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),l.fromBufferAttribute(i,u),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(d,c.x,c.y,c.z),i.setXYZ(u,l.x,l.y,l.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gi.fromBufferAttribute(e,t),gi.normalize(),e.setXYZ(t,gi.x,gi.y,gi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),g=0,x=0;for(let d=0,u=c.length;d<u;d++){a.isInterleavedBufferAttribute?g=c[d]*a.data.stride+a.offset:g=c[d]*h;for(let m=0;m<h;m++)p[x++]=l[g++]}return new dn(p,h,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],g=e(p,i);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let g=l[f];h.push(g.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let p=0,g=f.length;p<g;p++)h.push(f[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eh=new z,C0=new z,R0=new Je,ci=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=eh.subVectors(i,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||R0.getNormalMatrix(e),s=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},P0=0,Si=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=or,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new z,th=new z,ra=new z,oa=new z,Ks=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){th.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),c=-oa.dot(ra),l=oa.lengthSq(),h=Math.abs(1-o*o),f,p,g,x;if(h>0)if(f=o*c-a,p=o*a-c,x=r*h,f>=0)if(p>=-x)if(p<=x){let d=1/h;f*=d,p*=d,g=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),g=-f*f+p*(p+2*c)+l):p<=x?(f=0,p=Math.min(Math.max(-r,-c),r),g=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),g=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),g=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(th).addScaledVector(ra,p),g}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=e.x-o.x,p=e.y-o.y,g=e.z-o.z,x=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=i.x-o.x,v=i.y-o.y,A=i.z-o.z,S=Math.abs(c),R=Math.abs(l),b=Math.abs(h),_,T,M,C,D,P,I,N,O,G,H,j;if(S>=R&&S>=b?(M=c,P=f,O=x,j=m,c>=0?(_=l,T=h,C=p,D=g,I=d,N=u,G=v,H=A):(_=h,T=l,C=g,D=p,I=u,N=d,G=A,H=v)):R>=b?(M=l,P=p,O=d,j=v,l>=0?(_=h,T=c,C=g,D=f,I=u,N=x,G=A,H=m):(_=c,T=h,C=f,D=g,I=x,N=u,G=m,H=A)):(M=h,P=g,O=u,j=A,h>=0?(_=c,T=l,C=f,D=p,I=x,N=d,G=m,H=v):(_=l,T=c,C=p,D=f,I=d,N=x,G=v,H=m)),M===0)return null;let V=_/M,Z=T/M,Y=1/M,re=C-V*P,Ce=D-Z*P,J=I-V*O,fe=N-Z*O,de=G-V*j,Re=H-Z*j,ue=de*fe-Re*J,Ye=re*Re-Ce*de,Ct=J*Ce-fe*re;if(s){if(ue<0||Ye<0||Ct<0)return null}else if((ue<0||Ye<0||Ct<0)&&(ue>0||Ye>0||Ct>0))return null;let Xe=ue+Ye+Ct;if(Xe===0)return null;let U=Y*(ue*P+Ye*O+Ct*j);return(Xe>0?U<0:U>0)?null:this.at(U/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jd=new it,ps=new Ks,aa=new hi,Kd=new z,ca=new z,la=new z,ha=new z,Qd=new z,ef=new z,tf=new z,ua=new Fe,da=new Fe,fa=new Fe,nh=new dt,pa=new dt,nf=new z,ma=new z,pt=class extends Mn{constructor(e=new Nt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){pa.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(nh.fromBufferAttribute(o[l],t),a?pa.addScaledVector(nh,f):pa.addScaledVector(nh.sub(i),f))}i.add(pa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(aa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(aa,Kd)===null||ps.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),ps.copy(e.ray).applyMatrix4(Jd),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,d=p.length;x<d;x++){let u=p[x],m=o[u.materialIndex],v=Math.max(u.start,g.start),A=Math.min(a.count,Math.min(u.start+u.count,g.start+g.count));for(let S=v,R=A;S<R;S+=3){let b=a.getX(S),_=a.getX(S+1),T=a.getX(S+2);s=ga(this,m,e,i,l,h,f,b,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),d=Math.min(a.count,g.start+g.count);for(let u=x,m=d;u<m;u+=3){let v=a.getX(u),A=a.getX(u+1),S=a.getX(u+2);s=ga(this,o,e,i,l,h,f,v,A,S),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,d=p.length;x<d;x++){let u=p[x],m=o[u.materialIndex],v=Math.max(u.start,g.start),A=Math.min(c.count,Math.min(u.start+u.count,g.start+g.count));for(let S=v,R=A;S<R;S+=3){let b=S,_=S+1,T=S+2;s=ga(this,m,e,i,l,h,f,b,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),d=Math.min(c.count,g.start+g.count);for(let u=x,m=d;u<m;u+=3){let v=u,A=u+1,S=u+2;s=ga(this,o,e,i,l,h,f,v,A,S),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function I0(n,e,t,i,s,r,o,a){let c;if(e.side===Pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ki,a),c===null)return null;ma.copy(a),ma.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:n}}function ga(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,ca),n.getVertexAttribute("position",c,la),n.getVertexAttribute("position",l,ha);let h=I0(n,e,t,i,ca,la,ha,nf);if(h){let f=new z;Br.getBarycoord(nf,ca,la,ha,f),s&&(n.getVertexAttribute("uv",a,ua),n.getVertexAttribute("uv",c,da),n.getVertexAttribute("uv",l,fa),h.uv=new Fe().addScaledVector(ua,f.x).addScaledVector(da,f.y).addScaledVector(fa,f.z)),r&&(n.getVertexAttribute("uv1",a,ua),n.getVertexAttribute("uv1",c,da),n.getVertexAttribute("uv1",l,fa),h.uv1=new Fe().addScaledVector(ua,f.x).addScaledVector(da,f.y).addScaledVector(fa,f.z)),o&&(n.getVertexAttribute("normal",a,Qd),n.getVertexAttribute("normal",c,ef),n.getVertexAttribute("normal",l,tf),h.normal=new z().addScaledVector(Qd,f.x).addScaledVector(ef,f.y).addScaledVector(tf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new z,materialIndex:0};Br.getNormal(ca,la,ha,p.normal),h.face=p,h.barycoord=f}return h}var Ar=new dt,sf=new dt,rf=new dt,of=new dt,Cr=new dt,xa=new z,ih=new hi,af=new it,sh=new Ks,Vr=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,xa),this.boundingSphere.expandByPoint(xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(af.copy(s).invert(),sh.copy(e.ray).applyMatrix4(af),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Cr.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Cr),i.x=Cr.x,i.y=Cr.y,i.z=Cr.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wf?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;sf.fromBufferAttribute(s.attributes.skinIndex,e),rf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ar.copy(t),t.set(0,0,0,0)):(Ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=rf.getComponent(r);if(o!==0){let a=sf.getComponent(r);of.copy(Ar).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(of,o)}}return t.isVector4&&(t.w=Ar.w),t.applyMatrix4(this.bindMatrixInverse)}},Qs=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Dt,h=Dt,f,p){super(null,o,a,c,l,h,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cf=new it,L0=new it,Gr=class n{constructor(e=[],t=[]){this.uuid=cr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new it;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:L0;cf.multiplyMatrices(a,t[r]),cf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new bi(t,e,e,$n,Fn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new Qs),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Wr=class extends dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new it,lf=new it,_a=[],hf=new li,D0=new it,Rr=new pt,Pr=new hi,er=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hs),hf.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hs),Pr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),lf.multiplyMatrices(i,Hs),Rr.matrixWorld=lf,Rr.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=r,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,oc,Fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ms=new hi,N0=new Fe(.5,.5),va=new z,$i=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],p=r[6],g=r[7],x=r[8],d=r[9],u=r[10],m=r[11],v=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-o,g-h,m-x,R-v).normalize(),s[1].setComponents(l+o,g+h,m+x,R+v).normalize(),s[2].setComponents(l+a,g+f,m+d,R+A).normalize(),s[3].setComponents(l-a,g-f,m-d,R-A).normalize(),i)s[4].setComponents(c,p,u,S).normalize(),s[5].setComponents(l-c,g-p,m-u,R-S).normalize();else if(s[4].setComponents(l-c,g-p,m-u,R-S).normalize(),t===Xn)s[5].setComponents(l+c,g+p,m+u,R+S).normalize();else if(t===$s)s[5].setComponents(c,p,u,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=N0.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uf=new it,za=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $i),i[s].setFromProjectionMatrix(uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ha=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new it,uh=new Ks,ya=new hi,Ma=new z,Xr=class extends Mn{constructor(e=new Nt,t=new Ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;df.copy(s).invert(),uh.copy(e.ray).applyMatrix4(df);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=p,d=g;x<d;x++){let u=l.getX(x);Ma.fromBufferAttribute(f,u),ff(Ma,u,c,s,e,t,this)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,d=g;x<d;x++)Ma.fromBufferAttribute(f,x),ff(Ma,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(n,e,t,i,s,r,o){let a=uh.distanceSqToPoint(n);if(a<t){let c=new z;uh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qr=class extends Rn{constructor(e=[],t=zi,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gs=class extends Rn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Rn{constructor(e,t,i=pi,s,r,o,a=Dt,c=Dt,l,h=yi,f=1){if(h!==yi&&h!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Yr=class extends ui{constructor(e,t=pi,i=zi,s,r,o=Dt,a=Dt,c,l=yi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,g=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2));function x(d,u,m,v,A,S,R,b,_,T,M){let C=S/_,D=R/T,P=S/2,I=R/2,N=b/2,O=_+1,G=T+1,H=0,j=0,V=new z;for(let Z=0;Z<G;Z++){let Y=Z*D-I;for(let re=0;re<O;re++){let Ce=re*C-P;V[d]=Ce*v,V[u]=Y*A,V[m]=N,l.push(V.x,V.y,V.z),V[d]=0,V[u]=0,V[m]=b>0?1:-1,h.push(V.x,V.y,V.z),f.push(re/_),f.push(1-Z/T),H+=1}}for(let Z=0;Z<T;Z++)for(let Y=0;Y<_;Y++){let re=p+Y+O*Z,Ce=p+Y+O*(Z+1),J=p+(Y+1)+O*(Z+1),fe=p+(Y+1)+O*Z;c.push(re,Ce,fe),c.push(Ce,J,fe),j+=6}a.addGroup(g,j,M),g+=j,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var jr=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,h=new Fe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let g=i+f/t*s;l.x=e*Math.cos(g),l.y=e*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},kt=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],g=[],x=0,d=[],u=i/2,m=0;v(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new at(f,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(g,2));function v(){let S=new z,R=new z,b=0,_=(t-e)/i;for(let T=0;T<=r;T++){let M=[],C=T/r,D=C*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,N=I*c+a,O=Math.sin(N),G=Math.cos(N);R.x=D*O,R.y=-C*i+u,R.z=D*G,f.push(R.x,R.y,R.z),S.set(O,_,G).normalize(),p.push(S.x,S.y,S.z),g.push(I,1-C),M.push(x++)}d.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let C=d[M][T],D=d[M+1][T],P=d[M+1][T+1],I=d[M][T+1];(e>0||M!==0)&&(h.push(C,D,I),b+=3),(t>0||M!==r-1)&&(h.push(D,P,I),b+=3)}l.addGroup(m,b,0),m+=b}function A(S){let R=x,b=new Fe,_=new z,T=0,M=S===!0?e:t,C=S===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,u*C,0),p.push(0,C,0),g.push(.5,.5),x++;let D=x;for(let P=0;P<=s;P++){let N=P/s*c+a,O=Math.cos(N),G=Math.sin(N);_.x=M*G,_.y=u*C,_.z=M*O,f.push(_.x,_.y,_.z),p.push(0,C,0),b.x=O*.5+.5,b.y=G*.5*C+.5,g.push(b.x,b.y),x++}for(let P=0;P<s;P++){let I=R+P,N=D+P;S===!0?h.push(N,N+1,I):h.push(N+1,N,I),T+=3}l.addGroup(m,T,S===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class n extends kt{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zr=class n extends Nt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new z,p=new Fe,g=new z,x=new z,d=new z,u=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:u=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,g.x=m*1,g.y=-u,g.z=m*0,d.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:d.normalize(),c.push(d.x,d.y,d.z);break;default:u=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,g.x=m*1,g.y=-u,g.z=m*0,x.copy(g),g.x+=d.x,g.y+=d.y,g.z+=d.z,g.normalize(),c.push(g.x,g.y,g.z),d.copy(x)}for(let v=0;v<=t;v++){let A=i+v*h*s,S=Math.sin(A),R=Math.cos(A);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*S,f.y=e[b].y,f.z=e[b].x*R,o.push(f.x,f.y,f.z),p.x=v/t,p.y=b/(e.length-1),a.push(p.x,p.y);let _=c[3*b+0]*S,T=c[3*b+1],M=c[3*b+0]*R;l.push(_,T,M)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let S=A+v*e.length,R=S,b=S+e.length,_=S+e.length+1,T=S+1;r.push(R,b,T),r.push(_,T,b)}this.setIndex(r),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var di=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=e/a,p=t/c,g=[],x=[],d=[],u=[];for(let m=0;m<h;m++){let v=m*p-o;for(let A=0;A<l;A++){let S=A*f-r;x.push(S,-v,0),d.push(0,0,1),u.push(A/a),u.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let A=v+l*m,S=v+l*(m+1),R=v+1+l*(m+1),b=v+1+l*m;g.push(A,S,b),g.push(S,R,b)}this.setIndex(g),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Jr=class n extends Nt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,p=(t-e)/s,g=new z,x=new Fe;for(let d=0;d<=s;d++){for(let u=0;u<=i;u++){let m=r+u/i*o;g.x=f*Math.cos(m),g.y=f*Math.sin(m),c.push(g.x,g.y,g.z),l.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,h.push(x.x,x.y)}f+=p}for(let d=0;d<s;d++){let u=d*(i+1);for(let m=0;m<i;m++){let v=m+u,A=v,S=v+i+1,R=v+i+2,b=v+1;a.push(A,S,b),a.push(S,R,b)}}this.setIndex(a),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var fi=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new z,p=new z,g=[],x=[],d=[],u=[];for(let m=0;m<=i;m++){let v=[],A=m/i,S=o+A*a,R=e*Math.cos(S),b=Math.sqrt(e*e-R*R),_=0;m===0&&o===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let M=T/t,C=s+M*r;f.x=-b*Math.cos(C),f.y=R,f.z=b*Math.sin(C),x.push(f.x,f.y,f.z),p.copy(f).normalize(),d.push(p.x,p.y,p.z),u.push(M+_,1-A),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let A=h[m][v+1],S=h[m][v],R=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&g.push(A,S,b),(m!==i-1||c<Math.PI)&&g.push(S,R,b)}this.setIndex(g),this.setAttribute("position",new at(x,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ti=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],f=[],p=new z,g=new z,x=new z;for(let d=0;d<=i;d++){let u=o+d/i*a;for(let m=0;m<=s;m++){let v=m/s*r;g.x=(e+t*Math.cos(u))*Math.cos(v),g.y=(e+t*Math.cos(u))*Math.sin(v),g.z=t*Math.sin(u),l.push(g.x,g.y,g.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),x.subVectors(g,p).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(d/i)}}for(let d=1;d<=i;d++)for(let u=1;u<=s;u++){let m=(s+1)*d+u-1,v=(s+1)*(d-1)+u-1,A=(s+1)*(d-1)+u,S=(s+1)*d+u;c.push(m,v,S),c.push(v,A,S)}this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ss(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(pf(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(pf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=Ss(n[t]);for(let s in i)e[s]=i[s]}return e}function pf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var mo={clone:Ss,merge:bn},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=U0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new it().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Va=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Kr=class extends Si{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Vs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-i;break;case hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,c=2*i-t;break;case hh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),d=x*x,u=d*x,m=-p*u+2*p*d-p*x,v=(1+p)*u+(-1.5-2*p)*d+(-.5+p)*x+1,A=(-1-g)*u+(1.5+g)*d+.5*x,S=g*u-g*d;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+v*o[l+R]+A*o[c+R]+S*o[f+R];return r}},qa=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),f=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*h;return r}},Ya=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class extends ji{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-t)/(s-t),d=1-x;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*x;return r}let p=a*2,g=e-1;for(let x=0;x!==a;++x){let d=o[l+x],u=o[c+x],m=g*p+x*2,v=f[m],A=f[m+1],S=e*p+x*2,R=h[S],b=h[S+1],_=B0(i,t,v,R,s);r[x]=op(_,d,A,b,u)}return r}};function op(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function k0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function B0(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=op(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=k0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Sa(e.settings)&&(i.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Sa(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Sa(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&h0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*i,p=f-i,g=f+i;for(let x=0;x!==i;++x){let d=t[f+x];if(d!==t[p+x]||d!==t[g+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let g=0;g!==i;++g)t[p+g]=t[f+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function gf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Fa;var Zi=class extends Hn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ir;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};ja.prototype.ValueTypeName="color";var Za=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Za.prototype.ValueTypeName="number";var Ja=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)qn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qr=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Hn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ir;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Ka.prototype.ValueTypeName="vector";var Qa=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let g=l[f],x=l[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Qa,ec=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},eo=class extends nr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rh=new it,xf=new z,_f=new z,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ba=new z,Ta=new qn,xi=new z,no=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,Ta,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ta,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ba,Ta,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Ta,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new z,vf=new Fe,yf=new Fe,un=class extends no{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dh=class extends to{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},io=class extends nr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fh=class extends to{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends nr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ir=class extends no{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gs=-90,Ws=1,sr=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Gs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new un(Gs,Ws,e,t);r.layers=this.layers,this.add(r);let o=new un(Gs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new un(Gs,Ws,e,t);a.layers=this.layers,this.add(a);let c=new un(Gs,Ws,e,t);c.layers=this.layers,this.add(c);let l=new un(Gs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let d=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=d,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,p,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},tc=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",z0=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",H0="[^"+Wh.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Xh),G0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),q0=new RegExp("^"+V0+G0+W0+X0+"$"),Y0=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],ph=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=q0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(i)||Ea.includes(t.objectIndex)||Ea.includes(s)||Ea.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=ph;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YM=new Float32Array(1);var mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function qh(n,e,t,i){let s=$0(i);switch(t){case Uh:return n*e;case oc:return n*e/s.components*s.byteLength;case ac:return n*e/s.components*s.byteLength;case es:return n*e*2/s.components*s.byteLength;case cc:return n*e*2/s.components*s.byteLength;case Fh:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case lc:return n*e*4/s.components*s.byteLength;case ao:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lo:case ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uc:case fc:return Math.max(n,16)*Math.max(e,8)/4;case hc:case dc:return Math.max(n,8)*Math.max(e,8)/2;case pc:case mc:case xc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gc:case uo:case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Oc:case kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fo:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $0(n){switch(n){case Un:case Ih:return{byteLength:1,components:1};case ar:case Lh:case fn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case pi:case ic:case Fn:return{byteLength:4,components:1};case Dh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rp(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Z0(n){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,p=h.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function i(c,l,h){let f=l.array,p=l.updateRanges;if(n.bindBuffer(h,c),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let g=0;for(let x=1;x<p.length;x++){let d=p[g],u=p[x];u.start<=d.start+d.count+1?d.count=Math.max(d.count,u.start+u.count-d.start):(++g,p[g]=u)}p.length=g+1;for(let x=0,d=p.length;x<d;x++){let u=p[x];n.bufferSubData(h,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ANISOTROPY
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,b_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,R_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:J0,alphahash_pars_fragment:K0,alphamap_fragment:Q0,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:ag,beginnormal_vertex:cg,bsdfs:lg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:dg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:vg,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:bg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Eg,colorspace_fragment:wg,colorspace_pars_fragment:Ag,envmap_fragment:Cg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Vg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:kg,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:Hg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:$g,lights_fragment_begin:jg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:cx,morphinstance_vertex:lx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:bx,opaque_fragment:Tx,packing:Ex,premultiplied_alpha_fragment:wx,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:kx,skinnormal_vertex:Bx,specularmap_fragment:zx,specularmap_pars_fragment:Hx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:$x,worldpos_vertex:jx,background_vert:Zx,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:Qx,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:o_,equirect_frag:a_,linedashed_vert:c_,linedashed_frag:l_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:d_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:M_,meshtoon_vert:S_,meshtoon_frag:b_,points_vert:T_,points_frag:E_,shadow_vert:w_,shadow_frag:A_,sprite_vert:C_,sprite_frag:R_},_o=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:_s});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Kt),new sr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Gc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sr(1,10,null),this._boxMesh=new pt(new Qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===zi||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(n,e,t){return new _o(n,{minFilter:Ei,generateMipmaps:e,type:fn,colorSpace:Lr,depthBuffer:t})}function hr(n,e,t){return new qt({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Pn,blending:_s,depthTest:!1,depthWrite:!1})}function cp(n){return hr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(n){return hr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var P_=256,hp=256,I_=512,jh=class{constructor(e){this._cubeMapGenerator=new Gc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(zc(6/r),16),P_),a=Math.min(2*o,hp),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Wc(o,!1,!1),i.texture.minFilter=Kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=L_());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zc(s),hp),I_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function L_(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ci={basic:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:bn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:bn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:bn([Te.points,Te.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:bn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:bn([Te.common,Te.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:bn([Te.sprite,Te.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:bn([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:bn([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ci.physical={uniforms:bn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Hc={r:0,b:0,g:0},D_=new it,Pp=new Je;Pp.set(-1,0,0,0,1,0,0,0,1);function N_(n,e,t,i,s,r){let o=new We(0),a=s===!0?0:1,c,l,h=null,f=0,p=null,g=new WeakMap,x=null;function d(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===zi||_===Qi||_===ro||_===oo)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=u(R):b=e.get(b)}return b}function u(R){let b=R.background,_=g.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let M=b.image;if(!(M&&(b.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;x===null&&(x=new jh(n)),_.renderTarget=x.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(R){let b=!1,_=d(R);_===null?A(o,a):_&&_.isColor&&(A(_,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,b){let _=d(b);_&&_.isCubeTexture?(l===void 0&&(l=new pt(new Qt(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ss(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pp),l.material.toneMapped=ut.getTransfer(_.colorSpace)!==yt,(h!==_||f!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,f=_.version,p=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new pt(new di(2,2),new qt({name:"BackgroundMaterial",uniforms:Ss(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,p=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function A(R,b){R.getRGB(Hc,Gh(n)),t.buffers.color.setClear(Hc.r,Hc.g,Hc.b,b,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(R,b=1){o.set(R),a=b,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,A(o,a)},render:m,addToRenderList:v,dispose:S}}function U_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(D,P,I,N,O){let G=!1,H=f(D,N,I,P);r!==H&&(r=H,l(r.object)),G=g(D,N,I,O),G&&x(D,N,I,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(D,P,I,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,P,I,N){let O=N.wireframe===!0,G=i[P.id];G===void 0&&(G={},i[P.id]=G);let H=D.isInstancedMesh===!0?D.id:0,j=G[H];j===void 0&&(j={},G[H]=j);let V=j[I.id];V===void 0&&(V={},j[I.id]=V);let Z=V[O];return Z===void 0&&(Z=p(c()),V[O]=Z),Z}function p(D){let P=[],I=[],N=[];for(let O=0;O<t;O++)P[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:N,object:D,attributes:{},index:null}}function g(D,P,I,N){let O=r.attributes,G=P.attributes,H=0,j=I.getAttributes();for(let V in j)if(j[V].location>=0){let Y=O[V],re=G[V];if(re===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),Y===void 0||Y.attribute!==re||re&&Y.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function x(D,P,I,N){let O={},G=P.attributes,H=0,j=I.getAttributes();for(let V in j)if(j[V].location>=0){let Y=G[V];Y===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let re={};re.attribute=Y,Y&&Y.data&&(re.data=Y.data),O[V]=re,H++}r.attributes=O,r.attributesNum=H,r.index=N}function d(){let D=r.newAttributes;for(let P=0,I=D.length;P<I;P++)D[P]=0}function u(D){m(D,0)}function m(D,P){let I=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;I[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),O[D]!==P&&(n.vertexAttribDivisor(D,P),O[D]=P)}function v(){let D=r.newAttributes,P=r.enabledAttributes;for(let I=0,N=P.length;I<N;I++)P[I]!==D[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function A(D,P,I,N,O,G,H){H===!0?n.vertexAttribIPointer(D,P,I,O,G):n.vertexAttribPointer(D,P,I,N,O,G)}function S(D,P,I,N){d();let O=N.attributes,G=I.getAttributes(),H=P.defaultAttributeValues;for(let j in G){let V=G[j];if(V.location>=0){let Z=O[j];if(Z===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let Y=Z.normalized,re=Z.itemSize,Ce=e.get(Z);if(Ce===void 0)continue;let J=Ce.buffer,fe=Ce.type,de=Ce.bytesPerElement,Re=fe===n.INT||fe===n.UNSIGNED_INT||Z.gpuType===ic;if(Z.isInterleavedBufferAttribute){let ue=Z.data,Ye=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Ct=Z.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Xe=0;Xe<V.locationSize;Xe++)m(V.location+Xe,ue.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Xe=0;Xe<V.locationSize;Xe++)u(V.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Xe=0;Xe<V.locationSize;Xe++)A(V.location+Xe,re/V.locationSize,fe,Y,Ye*de,(Ct+re/V.locationSize*Xe)*de,Re)}else{if(Z.isInstancedBufferAttribute){for(let ue=0;ue<V.locationSize;ue++)m(V.location+ue,Z.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<V.locationSize;ue++)u(V.location+ue);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ue=0;ue<V.locationSize;ue++)A(V.location+ue,re/V.locationSize,fe,Y,re*de,re/V.locationSize*ue*de,Re)}}else if(H!==void 0){let Y=H[j];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(V.location,Y);break;case 3:n.vertexAttrib3fv(V.location,Y);break;case 4:n.vertexAttrib4fv(V.location,Y);break;default:n.vertexAttrib1fv(V.location,Y)}}}}v()}function R(){M();for(let D in i){let P=i[D];for(let I in P){let N=P[I];for(let O in N){let G=N[O];for(let H in G)h(G[H].object),delete G[H];delete N[O]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let P=i[D.id];for(let I in P){let N=P[I];for(let O in N){let G=N[O];for(let H in G)h(G[H].object),delete G[H];delete N[O]}}delete i[D.id]}function _(D){for(let P in i){let I=i[P];for(let N in I){let O=I[N];if(O[D.id]===void 0)continue;let G=O[D.id];for(let H in G)h(G[H].object),delete G[H];delete O[D.id]}}}function T(D){for(let P in i){let I=i[P],N=D.isInstancedMesh===!0?D.id:0,O=I[N];if(O!==void 0){for(let G in O){let H=O[G];for(let j in H)h(H[j].object),delete H[j];delete O[G]}delete I[N],Object.keys(I).length===0&&delete i[P]}}}function M(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:d,enableAttribute:u,disableUnusedAttributes:v}}function F_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let p=0;for(let g=0;g<h;g++)p+=l[g];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function O_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==$n&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Fn&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(qe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:x,maxTextureSize:d,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:R,samples:b}}function k_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ci,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let g=f.length!==0||p||i!==0||s;return s=p,i=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,g){let x=f.clippingPlanes,d=f.clipIntersection,u=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!u)r?h(null):l();else{let v=r?0:i,A=v*4,S=m.clippingState||null;c.value=S,S=h(x,p,A,g);for(let R=0;R!==A;++R)S[R]=t[R];m.clippingState=S,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,g,x){let d=f!==null?f.length:0,u=null;if(d!==0){if(u=c.value,x!==!0||u===null){let m=g+d*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(u===null||u.length<m)&&(u=new Float32Array(m));for(let A=0,S=g;A!==d;++A,S+=4)o.copy(f[A]).applyMatrix4(v,a),o.normal.toArray(u,S),u[S+3]=o.constant}c.value=u,c.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,u}}var up=256,B_=3,z_=20,Ip=256,Lp=16,H_=3,V_=new z,G_=new We,Xc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=V_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,d=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,d===null&&(e.background=c.getClearColor(G_));let u=new sr(i,s,h);return u.position.copy(a),u.update(c,e),c.autoClear=f,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=x,e.background=d,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,zc(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===Qi?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Wc(e,!1,!1),i=Math.log2(e)-B_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W_(),this._integrationMaterial=X_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-H_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function W_(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function X_(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function q_(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z_}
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
	`)}function Y_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===ro||g===oo)if(e.has(p)){let x=e.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let d=new _o(x.height);return d.fromEquirectangularTexture(n,p),e.set(p,d),p.addEventListener("dispose",l),a(d.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===ro||g===oo,d=g===zi||g===Qi;if(x||d){let u=t.get(p),m=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new Xc(n)),u=x?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{let v=p.image;return x&&v&&v.height>0||d&&v&&c(v)?(i===null&&(i=new Xc(n)),u=x?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function a(p,g){return g===ro?p.mapping=zi:g===oo&&(p.mapping=Qi),p}function c(p){let g=0,x=6;for(let d=0;d<x;d++)p[d]!==void 0&&g++;return g===x}function l(p){let g=p.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(p){let g=p.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function $_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vi("WebGLRenderer: "+i+" extension not supported."),s}}}function j_(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let u in x.attributes)e.remove(x.attributes[u]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let d=r.get(x);d&&(e.remove(d),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,d){return s[d.id]!==void 0||(d.addEventListener("dispose",a),s[d.id]=new WeakRef(d),o.register(d,d.id,d),t.memory.geometries++),d}function h(x){let d=x.attributes;for(let u in d)e.update(d[u],n.ARRAY_BUFFER)}function f(x){let d=x.index,u=x.attributes.position,m=0;if(u===void 0)return;let v=d!==null?d.count:u.count-1,A=u.count>=65535?Hr:zr,S=new A(Math.ceil(v/3)*6,1),R=S.array;if(d!==null){let _=d.array;m=d.version;for(let T=0,M=0;T<v;T+=3){let C=_[T+0],D=_[T+1],P=_[T+2];R[M++]=C,R[M++]=D,R[M++]=D,R[M++]=P,R[M++]=P,R[M++]=C}}else{m=u.version;for(let _=0,T=0;_<v;_+=3){let M=_+0,C=_+1,D=_+2;R[T++]=M,R[T++]=C,R[T++]=C,R[T++]=D,R[T++]=D,R[T++]=M}}S.version=m;let b=r.get(x);b&&e.remove(b),r.set(x,S)}function p(x){let d=r.get(x);if(d){let u=x.index;u!==null&&d.version<u.version&&f(x)}else f(x);return r.get(x)}function g(){for(let x in s){let d=s[x].deref();d!==void 0&&c(d)}}return{get:l,update:h,getWireframeAttribute:p,dispose:g}}function Z_(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let d=0;for(let u=0;u<g;u++)d+=p[u];t.update(d,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function J_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function K_(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let M=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;g===!0&&(A=1),x===!0&&(A=2),d===!0&&(A=3);let S=a.attributes.position.count*A,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*R*4*f),_=new Fr(b,S,R,f);_.type=Fn,_.needsUpdate=!0;let T=A*4;for(let C=0;C<f;C++){let D=u[C],P=m[C],I=v[C],N=S*R*4*C;for(let O=0;O<D.count;O++){let G=O*T;g===!0&&(s.fromBufferAttribute(D,O),b[N+G+0]=s.x,b[N+G+1]=s.y,b[N+G+2]=s.z,b[N+G+3]=0),x===!0&&(s.fromBufferAttribute(P,O),b[N+G+4]=s.x,b[N+G+5]=s.y,b[N+G+6]=s.z,b[N+G+7]=0),d===!0&&(s.fromBufferAttribute(I,O),b[N+G+8]=s.x,b[N+G+9]=s.y,b[N+G+10]=s.z,b[N+G+11]=I.itemSize===4?s.w:1)}}p={count:f,texture:_,size:new Fe(S,R)},i.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let d=0;d<l.length;d++)g+=l[d];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Q_(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,p=e.get(l,f);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return p}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ev={[Sh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Ah]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function tv(n,e,t,i,s,r){let o=new Xt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Nt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let f=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pt(h,f),g=new ir(-1,1,1,-1,0,1),x=null,d=null,u=!1,m,v=null,A=[],S=!1,R=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),c!==null&&c.setSize(b,_);for(let T=0;T<A.length;T++){let M=A[T];M.setSize&&M.setSize(b,_)}},this.setEffects=function(b){A=b,S=A.length>0&&A[0].isRenderPass===!0;let _=o.width,T=o.height;A.length>0&&a===null&&(a=new Xt(_,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(_,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new ui(_,T),r===!0&&(l.format=wi,l.type=Ms)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<A.length;C++){let D=A[C];D.setSize&&D.setSize(_,T),M&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(b,_){if(u||b.toneMapping===Yn&&A.length===0)return!1;if(v=_,_!==null){let T=_.width,M=_.height;(o.width!==T||o.height!==M)&&this.setSize(T,M)}return S===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Yn,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,u=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let M=o,C=a;for(let D=0;D<A.length;D++){let P=A[D];P.enabled!==!1&&(P.render(b,C,M,T),P.needsSwap!==!1&&(M=C,C=C===a?c:a))}if(x!==b.outputColorSpace||d!==b.toneMapping){x=b.outputColorSpace,d=b.toneMapping,f.defines={},ut.getTransfer(x)===yt&&(f.defines.SRGB_TRANSFER="");let D=ev[d];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(v),b.render(p,g),v=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Dp=new Rn,Np=new ui(1,1),Up=new Yr(1),Fp=new Fr,Op=new Ba,kp=new qr,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yc(n,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function nv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;gp.set(i),n.uniformMatrix2fv(this.addr,!1,gp),tn(t,i)}}function av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;mp.set(i),n.uniformMatrix3fv(this.addr,!1,mp),tn(t,i)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;pp.set(i),n.uniformMatrix4fv(this.addr,!1,pp),tn(t,i)}}function lv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function $c(n){return n.version===0&&(n.compareFunction=Bh,n.needsUpdate=!0),n}function xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=$c(Np):r=Dp,t.setTexture2D(e||r,s)}function _v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Op,s)}function vv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=$c(Up):r=kp,t.setTextureCube(e||r,s)}function yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fp,s)}function Mv(n){switch(n){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return ov;case 35675:return av;case 35676:return cv;case 5124:case 35670:return lv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function Sv(n,e){n.uniform1fv(this.addr,e)}function bv(n,e){let t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Tv(n,e){let t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Ev(n,e){let t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function wv(n,e){let t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Av(n,e){let t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cv(n,e){let t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rv(n,e){n.uniform1iv(this.addr,e)}function Pv(n,e){n.uniform2iv(this.addr,e)}function Iv(n,e){n.uniform3iv(this.addr,e)}function Lv(n,e){n.uniform4iv(this.addr,e)}function Dv(n,e){n.uniform1uiv(this.addr,e)}function Nv(n,e){n.uniform2uiv(this.addr,e)}function Uv(n,e){n.uniform3uiv(this.addr,e)}function Fv(n,e){n.uniform4uiv(this.addr,e)}function Ov(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$c(Np):o=Dp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function kv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Op,r[o])}function Bv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=$c(Up):o=kp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function zv(n,e,t){let i=this.cache,s=e.length,r=Yc(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fp,r[o])}function Hv(n){switch(n){case 5126:return Sv;case 35664:return bv;case 35665:return Tv;case 35666:return Ev;case 35674:return wv;case 35675:return Av;case 35676:return Cv;case 5124:case 35670:return Rv;case 35667:case 35671:return Pv;case 35668:case 35672:return Iv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return zv}}var Zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}},Jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hv(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function xp(n,e){n.seq.push(e),n.map[e.id]=e}function Vv(n,e,t){let i=n.name,s=i.length;for(Yh.lastIndex=0;;){let r=Yh.exec(i),o=Yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xp(t,l===void 0?new Zh(a,n,e):new Jh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Kh(a),xp(t,f)),t=f}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Vv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function _p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gv=37297,Wv=0;function Xv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var vp=new Je;function qv(n){ut._getMatrix(vp,ut.workingColorSpace,n);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Xv(n.getShaderSource(e),a)}else return r}function Yv(n,e){let t=qv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $v={[Sh]:"Linear",[bh]:"Reinhard",[Th]:"Cineon",[Eh]:"ACESFilmic",[Ah]:"AgX",[Ch]:"Neutral",[wh]:"Custom"};function jv(n,e){let t=$v[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new z;function Zv(){ut.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function Kv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function xo(n){return n!==""}function Mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(n){return n.replace(ey,ty)}function ty(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(t)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(ny,iy)}function iy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var sy={[xs]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function ry(n){return sy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oy={[Qi]:"ENVMAP_MODE_REFRACTION"};function ay(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":oy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cy={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function ly(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cy[n.combine]||"ENVMAP_BLENDING_NONE"}function hy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ry(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ay(t),f=ly(t),p=Jv(t),g=Kv(r),x=s.createProgram(),d,u,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xo).join(`
`),u.length>0&&(u+=`
`)):(d=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),u=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?et.tonemapping_pars_fragment:"",t.toneMapping!==Yn?jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Yv("linearToOutputTexel",t.outputColorSpace),Zv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Qh(o),o=Mp(o,t),o=Sp(o,t),a=Qh(a),a=Mp(a,t),a=Sp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let v=m+d+o,A=m+u+a,S=_p(s,s.VERTEX_SHADER,v),R=_p(s,s.FRAGMENT_SHADER,A);s.attachShader(x,S),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(R)||"",N=D.trim(),O=P.trim(),G=I.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,R);else{let V=yp(s,S,"vertex"),Z=yp(s,R,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+V+`
`+Z)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(O===""||G==="")&&(j=!1);j&&(C.diagnostics={runnable:H,programLog:N,vertexShader:{log:O,prefix:d},fragmentShader:{log:G,prefix:u}})}s.deleteShader(S),s.deleteShader(R),_=new lr(s,x),T=Qv(s,x)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Gv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=R,this}var uy=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tu(e),t.set(e,i)),i}},tu=class{constructor(e){this.id=uy++,this.code=e,this.usedTimes=0}};function dy(n){return n===es||n===uo||n===fo}function fy(n,e,t,i,s,r){let o=new Or,a=new eu,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,T,M,C,D,P){let I=C.fog,N=D.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||O,G),j=p[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=Z!==void 0?Z.length:0,re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let Ce,J,fe,de;if(j){let be=Ci[j];Ce=be.vertexShader,J=be.fragmentShader}else{Ce=_.vertexShader,J=_.fragmentShader;let be=a.getVertexShaderStage(_),rt=a.getFragmentShaderStage(_);a.update(_,be,rt),fe=be.id,de=rt.id}let Re=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ye=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Xe=!!_.map,U=!!_.matcap,ee=!!H,Q=ee&&H.isPMREMTexture===!0,xe=!!_.aoMap,Ae=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,mt=!!_.displacementMap,St=!!_.emissiveMap,bt=!!_.metalnessMap,Pt=!!_.roughnessMap,zt=_.anisotropy>0,B=_.clearcoat>0,Ht=_.diffuseRoughness>0,Tt=_.dispersion>0,Et=_.retroreflectivity>0,pe=_.iridescence>0,Ft=_.sheen>0,Ve=_.transmission>0,Ke=zt&&!!_.anisotropyMap,L=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,oe=Ht&&!!_.diffuseRoughnessMap,se=pe&&!!_.iridescenceMap,me=pe&&!!_.iridescenceThicknessMap,_e=Ft&&!!_.sheenColorMap,te=Ft&&!!_.sheenRoughnessMap,ne=!!_.specularMap,ge=!!_.specularColorMap,Ie=!!_.specularIntensityMap,F=Ve&&!!_.transmissionMap,K=Ve&&!!_.thicknessMap,ae=!!_.gradientMap,he=!!_.alphaMap,Me=_.alphaTest>0,Se=!!_.alphaHash,$e=!!_.extensions,ce=Yn;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ce=n.toneMapping);let nt=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ze={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Ce,fragmentShader:J,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&D.instanceColor!==null,instancingMorph:Ye&&D.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:U,envMap:ee,envMapMode:ee&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?nt.length-1:null,envMapSize:Q?nt[0].width:null,aoMap:xe,lightMap:Ae,bumpMap:we,normalMap:Pe,displacementMap:mt,emissiveMap:St,normalMapObjectSpace:Pe&&_.normalMapType===Yf,normalMapTangentSpace:Pe&&_.normalMapType===po,packedNormalMap:Pe&&_.normalMapType===po&&dy(_.normalMap.format),metalnessMap:bt,roughnessMap:Pt,anisotropy:zt,anisotropyMap:Ke,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ht,diffuseRoughnessMap:oe,dispersion:Tt,retroreflection:Et,iridescence:pe,iridescenceMap:se,iridescenceThicknessMap:me,sheen:Ft,sheenColorMap:_e,sheenRoughnessMap:te,specularMap:ne,specularColorMap:ge,specularIntensityMap:Ie,transmission:Ve,transmissionMap:F,thicknessMap:K,gradientMap:ae,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:Se,combine:_.combine,mapUv:Xe&&g(_.map.channel),aoMapUv:xe&&g(_.aoMap.channel),lightMapUv:Ae&&g(_.lightMap.channel),bumpMapUv:we&&g(_.bumpMap.channel),normalMapUv:Pe&&g(_.normalMap.channel),displacementMapUv:mt&&g(_.displacementMap.channel),emissiveMapUv:St&&g(_.emissiveMap.channel),metalnessMapUv:bt&&g(_.metalnessMap.channel),roughnessMapUv:Pt&&g(_.roughnessMap.channel),anisotropyMapUv:Ke&&g(_.anisotropyMap.channel),clearcoatMapUv:L&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(_.sheenRoughnessMap.channel),specularMapUv:ne&&g(_.specularMap.channel),specularColorMapUv:ge&&g(_.specularColorMap.channel),specularIntensityMapUv:Ie&&g(_.specularIntensityMap.channel),transmissionMapUv:F&&g(_.transmissionMap.channel),thicknessMapUv:K&&g(_.thicknessMap.channel),alphaMapUv:he&&g(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Pe||zt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Xe||he),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:re,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:St&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function d(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let M in _.defines)T.push(M),T.push(_.defines[M]);return _.isRawShaderMaterial===!1&&(u(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function u(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=p[_.type],M;if(T){let C=Ci[T];M=mo.clone(C.uniforms)}else M=_.uniforms;return M}function A(_,T){let M=h.get(T);return M!==void 0?++M.usedTimes:(M=new hy(n,T,_,s),l.push(M),h.set(T,M)),M}function S(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){a.remove(_)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:l,dispose:b}}function py(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function my(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ep(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,d,u,m){let v=n[e];return v===void 0?(v={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:d,renderOrder:p.renderOrder,z:u,group:m},n[e]=v):(v.id=p.id,v.object=p,v.geometry=g,v.material=x,v.materialVariant=o(p),v.groupOrder=d,v.renderOrder=p.renderOrder,v.z=u,v.group=m),e++,v}function c(p,g,x,d,u,m,v){v.reversedDepth===!0&&(u=-u);let A=a(p,g,x,d,u,m);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function l(p,g,x,d,u,m){let v=a(p,g,x,d,u,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(p,g){t.length>1&&t.sort(p||my),i.length>1&&i.sort(g||Ep),s.length>1&&s.sort(g||Ep)}function f(){for(let p=e,g=n.length;p<g;p++){let x=n[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function gy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new wp,n.set(i,[o])):s>=r.length?(o=new wp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function _y(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vy=0;function yy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function My(n){let e=new xy,t=_y(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new it,o=new it;function a(l){let h=0,f=0,p=0,g=0,x=0,d=0,u=0,m=0,v=0,A=0,S=0,R=0,b=0,_=0,T=0,M=0;l.sort(yy);for(let D=0,P=l.length;D<P;D++){let I=l[D],N=I.color,O=I.intensity,G=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===es?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*O,f+=N.g*O,p+=N.b*O;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[x]=Z,i.sunShadowMap[x]=H;let Y=V.getViewportCount();for(let re=0;re<Y;re++)i.sunShadowMatrix[d+re]=V.getMatrix(re),i.sunShadowCascade[d+re]=V._cascadeData[re];d+=Y,x++}i.sun[g]=j,g++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.directionalShadow[u]=Z,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=I.shadow.matrix,R++}i.directional[u]=j,u++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(N).multiplyScalar(O),j.distance=G,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[v]=j;let V=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,V.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[v]=V.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=H,_++}v++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(N).multiplyScalar(O),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=j,A++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let V=I.shadow,Z=t.get(I);Z.shadowIntensity=V.intensity,Z.shadowBias=V.bias,Z.shadowNormalBias=V.normalBias,Z.shadowRadius=V.radius,Z.shadowMapSize=V.mapSize,Z.shadowCameraNear=V.camera.near,Z.shadowCameraFar=V.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=j,m++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(O),j.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[S]=j,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let C=i.hash;(C.sunLength!==g||C.directionalLength!==u||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==S||C.numSunShadows!==x||C.numDirectionalShadows!==R||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(i.sun.length=g,i.directional.length=u,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=d,i.sunShadowCascade.length=d,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,C.sunLength=g,C.directionalLength=u,C.pointLength=m,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=S,C.numSunShadows=x,C.numDirectionalShadows=R,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=T,i.version=vy++)}function c(l,h){let f=0,p=0,g=0,x=0,d=0,u=0,m=h.matrixWorldInverse;for(let v=0,A=l.length;v<A;v++){let S=l[v];if(S.isSunLight){let R=i.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let R=i.directional[p];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(S.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let R=i.rectArea[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),d++}else if(S.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let R=i.hemi[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),u++}}}return{setup:a,setupView:c,state:i}}function Ap(n){let e=new My(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function c(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Sy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ap(n),e.set(s,[a])):r>=o.length?(a=new Ap(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ty=`uniform sampler2D shadow_pass;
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
}`,Ey=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],wy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Cp=new it,go=new z,$h=new z;function Ay(n,e,t){let i=new $i,s=new Fe,r=new Fe,o=new dt,a=new Ga,c=new Wa,l={},h=t.maxTextureSize,f={[Ki]:Pn,[Pn]:Ki,[Nn]:Nn},p=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:by,fragmentShader:Ty}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new pt(x,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let m=this.type;this.render=function(b,_,T){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===bf&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let M=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(_s),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=b.length;N<O;N++){let G=b[N],H=G.shadow;if(H===void 0){qe("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===rr){if(G.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Xt(s.x,s.y,{format:es,type:fn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new ui(s.x,s.y,Fn),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=yi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt}else G.isPointLight?(H.map=new _o(s.x),H.map.depthTexture=new Yr(s.x,pi)):(H.map=new Xt(s.x,s.y),H.map.depthTexture=new ui(s.x,s.y,pi)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=yi,this.type===xs?(H.map.depthTexture.compareFunction=V?kh:Oh,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,T);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let re=0;re<Z;re++){let Ce=H.getCamera(re);if(G.isPointLight){let J=H.camera,fe=H.matrix,de=G.distance||J.far;de!==J.far&&(J.far=de,J.updateProjectionMatrix()),go.setFromMatrixPosition(G.matrixWorld),J.position.copy(go),$h.copy(J.position),$h.add(Ey[re]),J.up.copy(wy[re]),J.lookAt($h),J.updateMatrixWorld(),fe.makeTranslation(-go.x,-go.y,-go.z),Cp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cp,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,re),n.clear();else{re===0&&(n.setRenderTarget(H.map),n.clear());let J=H.getViewport(re);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}i=H.getFrustum(re),S(_,T,Ce,G,Y,this.type)}H.isPointLightShadow!==!0&&this.type===rr&&v(H,T),H.needsUpdate=!1}m=this.type,u.needsUpdate=!1,n.setRenderTarget(M,C,D)};function v(b,_){let T=e.update(d);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xt(s.x,s.y,{format:es,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,T,p,d,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,T,g,d,null)}function A(b,_,T,M){let C=null,D=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=C.uuid,I=_.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let O=N[I];O===void 0&&(O=C.clone(),N[I]=O,_.addEventListener("dispose",R)),C=O}if(C.visible=_.visible,C.wireframe=_.wireframe,M===rr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=T}return C}function S(b,_,T,M,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===rr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let N=e.update(b),O=b.material;if(Array.isArray(O)){let G=N.groups;for(let H=0,j=G.length;H<j;H++){let V=G[H],Z=O[V.materialIndex];if(Z&&Z.visible){let Y=A(b,Z,M,D);b.onBeforeShadow(n,b,_,T,N,Y,V),n.renderBufferDirect(T,null,N,Y,b,V),b.onAfterShadow(n,b,_,T,N,Y,V)}}}else if(O.visible){let G=A(b,O,M,D);b.onBeforeShadow(n,b,_,T,N,G,null),n.renderBufferDirect(T,null,N,G,b,null),b.onAfterShadow(n,b,_,T,N,G,null)}}let I=b.children;for(let N=0,O=I.length;N<O;N++)S(I[N],_,T,M,C,D)}function R(b){b.target.removeEventListener("dispose",R);for(let T in l){let M=l[T],C=b.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function Cy(n,e){function t(){let F=!1,K=new dt,ae=null,he=new dt(0,0,0,0);return{setMask:function(Me){ae!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Se,$e,ce,nt){nt===!0&&(Me*=ce,Se*=ce,$e*=ce),K.set(Me,Se,$e,ce),he.equals(K)===!1&&(n.clearColor(Me,Se,$e,ce),he.copy(K))},reset:function(){F=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,ae=null,he=null,Me=null;return{setReversed:function(Se){if(K!==Se){let $e=e.get("EXT_clip_control");Se?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),K=Se;let ce=Me;Me=null,this.setClear(ce)}},getReversed:function(){return K},setTest:function(Se){Se?ue(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!F&&(n.depthMask(Se),ae=Se)},setFunc:function(Se){if(K&&(Se=sp[Se]),he!==Se){switch(Se){case Ca:n.depthFunc(n.NEVER);break;case Ra:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Me!==Se&&(Me=Se,K&&(Se=1-Se),n.clearDepth(Se))},reset:function(){F=!1,ae=null,he=null,Me=null,K=!1}}}function s(){let F=!1,K=null,ae=null,he=null,Me=null,Se=null,$e=null,ce=null,nt=null;return{setTest:function(ze){F||(ze?ue(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(ze){K!==ze&&!F&&(n.stencilMask(ze),K=ze)},setFunc:function(ze,be,rt){(ae!==ze||he!==be||Me!==rt)&&(n.stencilFunc(ze,be,rt),ae=ze,he=be,Me=rt)},setOp:function(ze,be,rt){(Se!==ze||$e!==be||ce!==rt)&&(n.stencilOp(ze,be,rt),Se=ze,$e=be,ce=rt)},setLocked:function(ze){F=ze},setClear:function(ze){nt!==ze&&(n.clearStencil(ze),nt=ze)},reset:function(){F=!1,K=null,ae=null,he=null,Me=null,Se=null,$e=null,ce=null,nt=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},f={},p={},g=new WeakMap,x=[],d=null,u=!1,m=null,v=null,A=null,S=null,R=null,b=null,_=null,T=new We(0,0,0),M=0,C=!1,D=null,P=null,I=null,N=null,O=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let Z=null,Y={},re=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),J=new dt().fromArray(re),fe=new dt().fromArray(Ce);function de(F,K,ae,he){let Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(K+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}let Re={};Re[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(qs),Pe(!1),mt(gh),ue(n.CULL_FACE),Ae(_s);function ue(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ye(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Ct(F,K){return F===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===K&&p[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),p[n.DRAW_FRAMEBUFFER]=K,p[n.READ_FRAMEBUFFER]=K,!0):p[F]===K?!1:(n.bindFramebuffer(F,K),p[F]=K,!0)}function Xe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),p[F]||null}function U(F,K){let ae=x,he=!1;if(F){ae=g.get(K),ae===void 0&&(ae=[],g.set(K,ae));let Me=F.textures;if(ae.length!==Me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,$e=Me.length;Se<$e;Se++)ae[Se]=n.COLOR_ATTACHMENT0+Se;ae.length=Me.length,he=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,he=!0);he&&n.drawBuffers(ae)}function ee(F){return d!==F?(n.useProgram(F),d=F,!0):!1}let Q={[ys]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[wf]:n.FUNC_REVERSE_SUBTRACT};Q[Af]=n.MIN,Q[Cf]=n.MAX;let xe={[Rf]:n.ZERO,[Pf]:n.ONE,[If]:n.SRC_COLOR,[vh]:n.SRC_ALPHA,[Of]:n.SRC_ALPHA_SATURATE,[Uf]:n.DST_COLOR,[Df]:n.DST_ALPHA,[Lf]:n.ONE_MINUS_SRC_COLOR,[yh]:n.ONE_MINUS_SRC_ALPHA,[Ff]:n.ONE_MINUS_DST_COLOR,[Nf]:n.ONE_MINUS_DST_ALPHA,[kf]:n.CONSTANT_COLOR,[Bf]:n.ONE_MINUS_CONSTANT_COLOR,[zf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(F,K,ae,he,Me,Se,$e,ce,nt,ze){if(F===_s){u===!0&&(Ye(n.BLEND),u=!1);return}if(u===!1&&(ue(n.BLEND),u=!0),F!==Tf){if(F!==m||ze!==C){if((v!==ys||R!==ys)&&(n.blendEquation(n.FUNC_ADD),v=ys,R=ys),ze)switch(F){case or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFunc(n.ONE,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _h:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",F);break}else switch(F){case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",F);break}A=null,S=null,b=null,_=null,T.set(0,0,0),M=0,m=F,C=ze}return}Me=Me||K,Se=Se||ae,$e=$e||he,(K!==v||Me!==R)&&(n.blendEquationSeparate(Q[K],Q[Me]),v=K,R=Me),(ae!==A||he!==S||Se!==b||$e!==_)&&(n.blendFuncSeparate(xe[ae],xe[he],xe[Se],xe[$e]),A=ae,S=he,b=Se,_=$e),(ce.equals(T)===!1||nt!==M)&&(n.blendColor(ce.r,ce.g,ce.b,nt),T.copy(ce),M=nt),m=F,C=!1}function we(F,K){F.side===Nn?Ye(n.CULL_FACE):ue(n.CULL_FACE);let ae=F.side===Pn;K&&(ae=!ae),Pe(ae),F.blending===or&&F.transparent===!1?Ae(_s):Ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;a.setTest(he),he&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function mt(F){F!==Mf?(ue(n.CULL_FACE),F!==P&&(F===gh?n.cullFace(n.BACK):F===Sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),P=F}function St(F){F!==I&&(H&&n.lineWidth(F),I=F)}function bt(F,K,ae){F?(ue(n.POLYGON_OFFSET_FILL),(N!==K||O!==ae)&&(N=K,O=ae,o.getReversed()&&(K=-K,ae=-ae),n.polygonOffset(K,ae))):Ye(n.POLYGON_OFFSET_FILL)}function Pt(F){F?ue(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function zt(F){F===void 0&&(F=n.TEXTURE0+G-1),Z!==F&&(n.activeTexture(F),Z=F)}function B(F,K,ae){ae===void 0&&(Z===null?ae=n.TEXTURE0+G-1:ae=Z);let he=Y[ae];he===void 0&&(he={type:void 0,texture:void 0},Y[ae]=he),(he.type!==F||he.texture!==K)&&(Z!==ae&&(n.activeTexture(ae),Z=ae),n.bindTexture(F,K||Re[F]),he.type=F,he.texture=K)}function Ht(){let F=Y[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function pe(){try{n.texSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Ft(){try{n.texSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function Ve(){try{n.compressedTexSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){je("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){je("WebGLState:",F)}}function W(){try{n.texImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function oe(){try{n.texImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function se(F){return f[F]!==void 0?f[F]:n.getParameter(F)}function me(F,K){f[F]!==K&&(n.pixelStorei(F,K),f[F]=K)}function _e(F){J.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function te(F){fe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),fe.copy(F))}function ne(F,K){let ae=l.get(K);ae===void 0&&(ae=new WeakMap,l.set(K,ae));let he=ae.get(F);he===void 0&&(he=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,he,he),ae.set(F,he))}function ge(F,K,ae){let Me=l.get(K).get(F);c[Me]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ae),c[Me]=ae)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,Y={},p={},c={},g=new WeakMap,x=[],d=null,u=!1,m=null,v=null,A=null,S=null,R=null,b=null,_=null,T=new We(0,0,0),M=0,C=!1,D=null,P=null,I=null,N=null,O=null,J.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ye,bindFramebuffer:Ct,getBoundFramebuffer:Xe,drawBuffers:U,useProgram:ee,setBlending:Ae,setMaterial:we,setFlipSided:Pe,setCullFace:mt,setLineWidth:St,setPolygonOffset:bt,setScissorTest:Pt,activeTexture:zt,bindTexture:B,unbindTexture:Ht,compressedTexImage2D:Tt,compressedTexImage3D:Et,texImage2D:W,texImage3D:oe,pixelStorei:me,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:ge,texStorage2D:L,texStorage3D:E,texSubImage2D:pe,texSubImage3D:Ft,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Ke,scissor:_e,viewport:te,reset:Ie}}function Ry(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,f=new Set,p,g=new WeakMap,x=new Set,d=new FinalizationRegistry(L=>x.delete(L)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return u?new OffscreenCanvas(L,E):Nr("canvas")}function v(L,E,W){let oe=1,se=Ke(L);if((se.width>W||se.height>W)&&(oe=W/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let me=Math.floor(oe*se.width),_e=Math.floor(oe*se.height);p===void 0&&(p=m(me,_e));let te=E?m(me,_e):p;return te.width=me,te.height=_e,te.getContext("2d").drawImage(L,0,0,me,_e),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+_e+")."),te}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function A(L){return L.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,E,W,oe,se,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8),W===n.UNSIGNED_SHORT&&_e&&(te=_e.R16_EXT),W===n.SHORT&&_e&&(te=_e.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),E===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8),W===n.UNSIGNED_SHORT&&_e&&(te=_e.RG16_EXT),W===n.SHORT&&_e&&(te=_e.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&_e&&(te=_e.RGB16_EXT),W===n.SHORT&&_e&&(te=_e.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){let ne=me?Dr:ut.getTransfer(se);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=ne===yt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&_e&&(te=_e.RGBA16_EXT),W===n.SHORT&&_e&&(te=_e.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(L,E){let W;return L?E===null||E===pi||E===Ms?W=n.DEPTH24_STENCIL8:E===Fn?W=n.DEPTH32F_STENCIL8:E===ar&&(W=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===Ms?W=n.DEPTH_COMPONENT24:E===Fn?W=n.DEPTH_COMPONENT32F:E===ar&&(W=n.DEPTH_COMPONENT16),W}function T(L,E){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dt&&L.minFilter!==Kt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function M(L){let E=new WeakRef(L);i.get(L).__ref=E,x.add(E),d.register(L,E,E)}function C(L){let E=i.get(L).__ref;E!==void 0&&(x.delete(E),d.unregister(E))}function D(L){I(L.target)}function P(L){N(L.target)}function I(L){L.removeEventListener("dispose",D),C(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",P),C(L),j(L)}function O(){for(let L of x){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):I(E))}x.clear(),f.clear()}function G(L){let E=i.get(L);if(E.__webglInit===void 0)return;let W=L.source,oe=g.get(W);if(oe){let se=oe[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(L),Object.keys(oe).length===0&&g.delete(W)}i.remove(L)}function H(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let W=L.source,oe=g.get(W);delete oe[E.__cacheKey],o.memory.textures--}function j(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&I(W),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let me=0;me<E.__webglFramebuffer[se].length;me++)n.deleteFramebuffer(E.__webglFramebuffer[se][me]);else n.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)n.deleteFramebuffer(E.__webglFramebuffer[se]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=L.textures;for(let se=0,me=oe.length;se<me;se++){let _e=i.get(oe[se]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(oe[se])}i.remove(L)}let V=0;function Z(){V=0}function Y(){return V}function re(L){V=L}function Ce(){let L=V;return L>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,L}function J(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function fe(L,E){let W=i.get(L);if(L.isVideoTexture&&Ft(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let oe=L.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(W,L,E);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function de(L,E){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){Ae(W,L,E);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function Re(L,E){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){Ae(W,L,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function ue(L,E){let W=i.get(L);if(L.version>0&&W.__version!==L.version){we(W,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let Ye={[Ys]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},Ct={[Dt]:n.NEAREST,[nc]:n.NEAREST_MIPMAP_NEAREST,[Ph]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[Xf]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Xe={[jf]:n.NEVER,[Bh]:n.ALWAYS,[Zf]:n.LESS,[Oh]:n.LEQUAL,[Jf]:n.EQUAL,[kh]:n.GEQUAL,[Kf]:n.GREATER,[Qf]:n.NOTEQUAL};function U(L,E){let W=E.magFilter,oe=E.minFilter;if(E.type===Fn&&E.format!==yi&&E.format!==wi&&e.has("OES_texture_float_linear")===!1&&((W!==Dt||oe!==Dt&&oe!==nc)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Dt,oe=oe!==Dt&&oe!==Kt&&E.mipmaps.length>0?nc:Dt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ye[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ye[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ye[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ct[W]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ct[oe]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dt||E.minFilter!==Ph&&E.minFilter!==Ei||E.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ee(L,E){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",D),M(E));let oe=E.source,se=g.get(oe);se===void 0&&(se={},g.set(oe,se));let me=J(E);if(me!==L.__cacheKey){se[me]===void 0&&(se[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[me].usedTimes++;let _e=se[L.__cacheKey];_e!==void 0&&(se[L.__cacheKey].usedTimes--,_e.usedTimes===0&&H(E)),L.__cacheKey=me,L.__webglTexture=se[me].texture}return W}function Q(L,E,W){return Math.floor(Math.floor(L/W)/E)}function xe(L,E,W,oe){let me=L.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,oe,E.data);else{me.sort((Ie,F)=>Ie.start-F.start);let _e=0;for(let Ie=1;Ie<me.length;Ie++){let F=me[_e],K=me[Ie],ae=F.start+F.count,he=Q(K.start,E.width,4),Me=Q(F.start,E.width,4);K.start<=ae+1&&he===Me&&Q(K.start+K.count-1,E.width,4)===he?F.count=Math.max(F.count,K.start+K.count-F.start):(++_e,me[_e]=K)}me.length=_e+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ie=0,F=me.length;Ie<F;Ie++){let K=me[Ie],ae=Math.floor(K.start/4),he=Math.ceil(K.count/4),Me=ae%E.width,Se=Math.floor(ae/E.width),$e=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,$e,ce,W,oe,E.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Ae(L,E,W){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);let se=ee(L,E),me=E.source;t.bindTexture(oe,L.__webglTexture,n.TEXTURE0+W);let _e=i.get(me);if(me.version!==_e.__version||se===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ce=ut.getPrimaries(ut.workingColorSpace),nt=E.colorSpace===Hi?null:ut.getPrimaries(E.colorSpace),ze=E.colorSpace===Hi||ce===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=v(E.image,!1,s.maxTextureSize);ne=Ve(E,ne);let ge=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),F=b(E.internalFormat,ge,Ie,E.normalized,E.colorSpace,E.isVideoTexture);U(oe,E);let K,ae=E.mipmaps,he=E.isVideoTexture!==!0,Me=_e.__version===void 0||se===!0,Se=me.dataReady,$e=T(E,ne);if(E.isDepthTexture)F=_(E.format===wi,E.type),Me&&(he?t.texStorage2D(n.TEXTURE_2D,1,F,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,F,ne.width,ne.height,0,ge,Ie,null));else if(E.isDataTexture)if(ae.length>0){he&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ae[0].width,ae[0].height);for(let ce=0,nt=ae.length;ce<nt;ce++)K=ae[ce],he?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,Ie,K.data):t.texImage2D(n.TEXTURE_2D,ce,F,K.width,K.height,0,ge,Ie,K.data);E.generateMipmaps=!1}else he?(Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ne.width,ne.height),Se&&xe(E,ne,ge,Ie)):t.texImage2D(n.TEXTURE_2D,0,F,ne.width,ne.height,0,ge,Ie,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,ae[0].width,ae[0].height,ne.depth);for(let ce=0,nt=ae.length;ce<nt;ce++)if(K=ae[ce],E.format!==$n)if(ge!==null)if(he){if(Se)if(E.layerUpdates.size>0){let ze=qh(K.width,K.height,E.format,E.type);for(let be of E.layerUpdates){let rt=K.data.subarray(be*ze/K.data.BYTES_PER_ELEMENT,(be+1)*ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,be,K.width,K.height,1,ge,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,ne.depth,ge,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,F,K.width,K.height,ne.depth,0,K.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,ne.depth,ge,Ie,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,F,K.width,K.height,ne.depth,0,ge,Ie,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ae[0].width,ae[0].height);for(let ce=0,nt=ae.length;ce<nt;ce++)K=ae[ce],E.format!==$n?ge!==null?he?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,F,K.width,K.height,0,K.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,Ie,K.data):t.texImage2D(n.TEXTURE_2D,ce,F,K.width,K.height,0,ge,Ie,K.data)}else if(E.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,ne.width,ne.height,ne.depth),Se)if(E.layerUpdates.size>0){let ce=qh(ne.width,ne.height,E.format,E.type);for(let nt of E.layerUpdates){let ze=ne.data.subarray(nt*ce/ne.data.BYTES_PER_ELEMENT,(nt+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ne.width,ne.height,1,ge,Ie,ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ie,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,ne.width,ne.height,ne.depth,0,ge,Ie,ne.data);else if(E.isData3DTexture)he?(Me&&t.texStorage3D(n.TEXTURE_3D,$e,F,ne.width,ne.height,ne.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,Ie,ne.data)):t.texImage3D(n.TEXTURE_3D,0,F,ne.width,ne.height,ne.depth,0,ge,Ie,ne.data);else if(E.isFramebufferTexture){if(Me)if(he)t.texStorage2D(n.TEXTURE_2D,$e,F,ne.width,ne.height);else{let ce=ne.width,nt=ne.height;for(let ze=0;ze<$e;ze++)t.texImage2D(n.TEXTURE_2D,ze,F,ce,nt,0,ge,Ie,null),ce>>=1,nt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ce){ce.appendChild(ne),f.add(E),ce.onpaint=rt=>{let Gt=rt.changedElements;for(let ni of f)Gt.includes(ni.image)&&(ni.needsUpdate=!0)},ce.requestPaint();return}let nt;try{nt=ce.getElementImageDefaultSize(ne)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;ce.requestPaint();return}let ze=Math.ceil(nt.width),be=Math.ceil(nt.height);if(ze===0||be===0)return;(Me||L.__width!==ze||L.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,be,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=ze,L.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:ze,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&Me){let ce=Ke(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,F,ce.width,ce.height)}for(let ce=0,nt=ae.length;ce<nt;ce++)K=ae[ce],he?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ge,Ie,K):t.texImage2D(n.TEXTURE_2D,ce,F,ge,Ie,K);E.generateMipmaps=!1}else if(he){if(Me){let ce=Ke(ne);t.texStorage2D(n.TEXTURE_2D,$e,F,ce.width,ce.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ie,ne)}else t.texImage2D(n.TEXTURE_2D,0,F,ge,Ie,ne);A(E)&&E.mipmapsAutoUpdate===!0&&S(oe),_e.__version=me.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function we(L,E,W){if(E.image.length!==6)return;let oe=ee(L,E),se=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);let me=i.get(se);if(se.version!==me.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);let _e=ut.getPrimaries(ut.workingColorSpace),te=E.colorSpace===Hi?null:ut.getPrimaries(E.colorSpace),ne=E.colorSpace===Hi||_e===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,Ie=E.image[0]&&E.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!ge&&!Ie?F[be]=v(E.image[be],!0,s.maxCubemapSize):F[be]=Ie?E.image[be].image:E.image[be],F[be]=Ve(E,F[be]);let K=F[0],ae=r.convert(E.format,E.colorSpace),he=r.convert(E.type),Me=b(E.internalFormat,ae,he,E.normalized,E.colorSpace),Se=E.isVideoTexture!==!0,$e=me.__version===void 0||oe===!0,ce=se.dataReady,nt=T(E,K);U(n.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(Me=_(E.format===wi,E.type),$e)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,K.width,K.height,0,ae,he,null)}else if(ge){Se&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Me,K.width,K.height);for(let be=0;be<6;be++){ze=F[be].mipmaps;for(let rt=0;rt<ze.length;rt++){let Gt=ze[rt];E.format!==$n?ae!==null?Se?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,Gt.width,Gt.height,ae,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,Me,Gt.width,Gt.height,0,Gt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,0,0,Gt.width,Gt.height,ae,he,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt,Me,Gt.width,Gt.height,0,ae,he,Gt.data)}}}else{if(ze=E.mipmaps,Se&&$e){ze.length>0&&nt++;let be=Ke(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Me,be.width,be.height)}for(let be=0;be<6;be++)if(Ie){Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,ae,he,F[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,F[be].width,F[be].height,0,ae,he,F[be].data);for(let rt=0;rt<ze.length;rt++){let ni=ze[rt].image[be].image;Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,ni.width,ni.height,ae,he,ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,Me,ni.width,ni.height,0,ae,he,ni.data)}}else{Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ae,he,F[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,ae,he,F[be]);for(let rt=0;rt<ze.length;rt++){let Gt=ze[rt];Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,0,0,ae,he,Gt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,rt+1,Me,ae,he,Gt.image[be])}}}A(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),me.__version=se.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Pe(L,E,W,oe,se,me){let _e=r.convert(W.format,W.colorSpace),te=r.convert(W.type),ne=b(W.internalFormat,_e,te,W.normalized,W.colorSpace),ge=i.get(E),Ie=i.get(W);if(Ie.__renderTarget=E,!ge.__hasExternalTextures){let F=Math.max(1,E.width>>me),K=Math.max(1,E.height>>me);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,me,ne,F,K,E.depth,0,_e,te,null):t.texImage2D(se,me,ne,F,K,0,_e,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,Ie.__webglTexture,0,Et(E)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,Ie.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(L,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let oe=E.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,me=_(E.stencilBuffer,se),_e=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),me,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,L)}else{let oe=E.textures;for(let se=0;se<oe.length;se++){let me=oe[se],_e=r.convert(me.format,me.colorSpace),te=r.convert(me.type),ne=b(me.internalFormat,_e,te,me.normalized,me.colorSpace);pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),ne,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(L,E,W){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(E.depthTexture);se.__renderTarget=E;let me=oe?E.depthTexture.image[0]:E.depthTexture.image;(!se.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),oe?ue(E.depthTexture,0):fe(E.depthTexture,0);let _e=se.__webglTexture,te=Et(E),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ge=E.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===yi)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ne,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ne,_e,0);else if(E.depthTexture.format===wi)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ne,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ne,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(L){let E=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let oe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=oe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)St(E.__webglFramebuffer[oe],L,oe);else L.texture.mipmaps.length>0?St(E.__webglFramebuffer[0],L,0):St(E.__webglFramebuffer,L,0);else if(W){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=n.createRenderbuffer(),mt(E.__webglDepthbuffer[oe],L,!1);else{let se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),mt(E.__webglDepthbuffer,L,!1);else{let se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(L,E,W){let oe=i.get(L);E!==void 0&&Pe(oe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&bt(L)}function zt(L){let E=L.texture,W=i.get(L),oe=i.get(E);L.addEventListener("dispose",P),M(L);let se=L.textures,me=L.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,o.memory.textures++),me){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let ne=0;ne<E.mipmaps.length;ne++)W.__webglFramebuffer[te][ne]=n.createFramebuffer()}else W.__webglFramebuffer[te]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(_e)for(let te=0,ne=se.length;te<ne;te++){let ge=i.get(se[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&pe(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ne=se[te];W.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let ge=r.convert(ne.format,ne.colorSpace),Ie=r.convert(ne.type),F=b(ne.internalFormat,ge,Ie,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),K=Et(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,W.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),U(n.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Pe(W.__webglFramebuffer[te][ne],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Pe(W.__webglFramebuffer[te],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);A(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let te=0,ne=se.length;te<ne;te++){let ge=se[te],Ie=i.get(ge),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ie.__webglTexture),U(F,ge),Pe(W.__webglFramebuffer,L,ge,n.COLOR_ATTACHMENT0+te,F,0),A(ge)&&S(F)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),U(te,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Pe(W.__webglFramebuffer[ne],L,E,n.COLOR_ATTACHMENT0,te,ne);else Pe(W.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,te,0);A(E)?S(te):E.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&bt(L)}function B(L){let E=L.textures;for(let W=0,oe=E.length;W<oe;W++){let se=E[W];if(A(se)&&se.mipmapsAutoUpdate===!0){let me=R(L),_e=i.get(se).__webglTexture;t.bindTexture(me,_e),S(me),t.unbindTexture()}}}let Ht=[];function Tt(L){if(L.samples>0){if(pe(L)===!1){let E=L.textures,W=L.width,oe=L.height,se=n.COLOR_BUFFER_BIT,me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(L),te=E.length>1;if(te)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ie=i.get(E[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,se,n.NEAREST),c===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ht.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Ie=i.get(E[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Et(L){return Math.min(s.maxSamples,L.samples)}function pe(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ft(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ve(L,E){let W=L.colorSpace,oe=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Lr&&W!==Hi&&(ut.getTransfer(W)===yt?(oe!==$n||se!==Un)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),E}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Ce,this.resetTextureUnits=Z,this.getTextureUnits=Y,this.setTextureUnits=re,this.setTexture2D=fe,this.setTexture2DArray=de,this.setTexture3D=Re,this.setTextureCube=ue,this.rebindTextures=Pt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=pe,this.dispose=O}function Py(n,e){function t(i,s=Hi){let r,o=ut.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===sc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return n.BYTE;if(i===Lh)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===ic)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===$n)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===oc)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===es)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===lc)return n.RGBA_INTEGER;if(i===ao||i===co||i===lo||i===ho)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hc||i===uc||i===dc||i===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===pc||i===mc||i===gc||i===xc||i===_c||i===uo||i===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===pc||i===mc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===xc)return r.COMPRESSED_R11_EAC;if(i===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uo)return r.COMPRESSED_RG11_EAC;if(i===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yc||i===Mc||i===Sc||i===bc||i===Tc||i===Ec||i===wc||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ec)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ic)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nc||i===Uc||i===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Nc)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oc||i===kc||i===fo||i===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ms?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:Iy,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Mi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,g=null,x=null,d=typeof XRWebGLBinding<"u",u=new nu,m={},v=t.getContextAttributes(),A=null,S=null,R=[],b=[],_=new Fe,T=null,M=null,C=new un;C.viewport=new dt;let D=new un;D.viewport=new dt;let P=[C,D],I=new tc,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let fe=R[J];return fe===void 0&&(fe=new Js,R[J]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(J){let fe=R[J];return fe===void 0&&(fe=new Js,R[J]=fe),fe.getGripSpace()},this.getHand=function(J){let fe=R[J];return fe===void 0&&(fe=new Js,R[J]=fe),fe.getHandSpace()};function G(J){let fe=b.indexOf(J.inputSource);if(fe===-1)return;let de=R[fe];de!==void 0&&(de.update(J.inputSource,J.frame,l||o),de.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let J=0;J<R.length;J++){let fe=b[J];fe!==null&&(b[J]=null,R[J].disconnect(fe))}N=null,O=null,u.reset();for(let J in m)delete m[J];if(e.setRenderTarget(A),g=null,p=null,f=null,s=null,S=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),M!==null){let J=M.camera;J.fov=M.fov,J.zoom=M.zoom,J.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return f===null&&d&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),d&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Re=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?wi:yi,Re=v.stencil?Ms:pi);let Ye={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Xt(p.textureWidth,p.textureHeight,{format:$n,type:Un,depthTexture:new ui(p.textureWidth,p.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Xt(g.framebufferWidth,g.framebufferHeight,{format:$n,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function j(J){for(let fe=0;fe<J.removed.length;fe++){let de=J.removed[fe],Re=b.indexOf(de);Re>=0&&(b[Re]=null,R[Re].disconnect(de))}for(let fe=0;fe<J.added.length;fe++){let de=J.added[fe],Re=b.indexOf(de);if(Re===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=b.length){b.push(de),Re=Ye;break}else if(b[Ye]===null){b[Ye]=de,Re=Ye;break}if(Re===-1)break}let ue=R[Re];ue&&ue.connect(de)}}function V(J,fe){fe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(fe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let fe=J.near,de=J.far;u.texture!==null&&(u.depthNear>0&&(fe=u.depthNear),u.depthFar>0&&(de=u.depthFar)),I.near=D.near=C.near=fe,I.far=D.far=C.far=de,(N!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=J.layers.mask|6,C.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Re=J.parent,ue=I.cameras;V(I,Re);for(let Ye=0;Ye<ue.length;Ye++)V(ue[Ye],Re);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&J.isPerspectiveCamera&&(M={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,I,Re)};function Z(J,fe,de){de===null?J.matrix.copy(fe.matrixWorld):(J.matrix.copy(de.matrixWorld),J.matrix.invert(),J.matrix.multiply(fe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(fe.projectionMatrix),J.projectionMatrixInverse.copy(fe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ur*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let Y=null;function re(J,fe){if(h=fe.getViewerPose(l||o),x=fe,h!==null){let de=h.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let Re=!1;de.length!==I.cameras.length&&(I.cameras.length=0,Re=!0);for(let Xe=0;Xe<de.length;Xe++){let U=de[Xe],ee=null;if(g!==null)ee=g.getViewport(U);else{let xe=f.getViewSubImage(p,U);ee=xe.viewport,Xe===0&&(e.setRenderTargetTextures(S,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(S))}let Q=P[Xe];Q===void 0&&(Q=new un,Q.layers.enable(Xe),Q.viewport=new dt,P[Xe]=Q),Q.matrix.fromArray(U.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(U.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ee.x,ee.y,ee.width,ee.height),Xe===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Re===!0&&I.cameras.push(Q)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){f=i.getBinding();let Xe=f.getDepthInformation(de[0]);Xe&&Xe.isValid&&Xe.texture&&u.init(Xe,s.renderState)}if(ue&&ue.includes("camera-access")&&d){e.state.unbindTexture(),f=i.getBinding();for(let Xe=0;Xe<de.length;Xe++){let U=de[Xe].camera;if(U){let ee=m[U];ee||(ee=new $r,m[U]=ee);let Q=f.getCameraImage(U);ee.sourceTexture=Q}}}}for(let de=0;de<R.length;de++){let Re=b[de],ue=R[de];Re!==null&&ue!==void 0&&ue.update(Re,fe,l||o)}Y&&Y(J,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),x=null}let Ce=new Rp;Ce.setAnimationLoop(re),this.setAnimationLoop=function(J){Y=J},this.dispose=function(){}}},Dy=new it,Bp=new Je;Bp.set(-1,0,0,0,1,0,0,0,1);function Ny(n,e){function t(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function i(u,m){m.color.getRGB(u.fogColor.value,Gh(n)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,v,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),f(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),p(u,m),m.isMeshPhysicalMaterial&&g(u,m,S)):m.isMeshMatcapMaterial?(r(u,m),x(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),d(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(o(u,m),m.isLineDashedMaterial&&a(u,m)):m.isPointsMaterial?c(u,m,v,A):m.isSpriteMaterial?l(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,t(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Pn&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,t(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Pn&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,t(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,t(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let v=e.get(m),A=v.envMap,S=v.envMapRotation;A&&(u.envMap.value=A,u.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Bp),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,u.aoMapTransform))}function o(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform))}function a(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function c(u,m,v,A){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*v,u.scale.value=A*.5,m.map&&(u.map.value=m.map,t(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function l(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,t(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,t(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function f(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function p(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function g(u,m,v){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=v.texture,u.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,m){m.matcap&&(u.matcap.value=m.matcap)}function d(u,m){let v=e.get(m).light;u.referencePosition.value.setFromMatrixPosition(v.matrixWorld),u.nearDistance.value=v.shadow.camera.near,u.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,e,t,i){let s={},r={};function o(v,A){let S=A.program;i.uniformBlockBinding(v,S,s[v.id])}function a(v,A){let S=s[v.id];S===void 0&&(x(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",u));let R=A.program;i.updateUBOMapping(v,R);let b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let A=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(v){let A=s[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,_=S.length;b<_;b++){let T=S[b];if(Array.isArray(T))for(let M=0,C=T.length;M<C;M++)h(T[M],b,M,R);else h(T,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,A,S,R){if(p(v,A,S,R)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let M=0;M<_.length;M++){let C=_[M],D=d(C,!0);f(C,v.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function f(v,A,S){typeof v=="number"||typeof v=="boolean"?A[S]=v:v.isMatrix3?(A[S]=v.elements[0],A[S+1]=v.elements[1],A[S+2]=v.elements[2],A[S+3]=0,A[S+4]=v.elements[3],A[S+5]=v.elements[4],A[S+6]=v.elements[5],A[S+7]=0,A[S+8]=v.elements[6],A[S+9]=v.elements[7],A[S+10]=v.elements[8],A[S+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-S),S):v.toArray(A,S)}function p(v,A,S,R){let b=v.value,_=A+"_"+S;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let T=R[_],M=!1;for(let C=0;C<b.length;C++)g(b[C],T,C)===!0&&(M=!0);return M}return g(b,R,_)}function g(v,A,S){if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:ArrayBuffer.isView(v)?A[S]=v.slice():A[S]=v.clone(),!0;{let R=A[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function x(v){let A=v.uniforms,S=0,R=16;for(let _=0,T=A.length;_<T;_++){let M=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,D=M.length;C<D;C++){let P=M[C],I=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(A[_])||Array.isArray(P.value),O=S;for(let H=0,j=I.length;H<j;H++){let V=I[H],Z=d(V,N),Y=S%R,re=Y%Z.boundary,Ce=Y+re;S+=re,Ce!==0&&R-Ce<Z.storage&&(S+=R-Ce),H===0&&(O=S),S+=Z.storage}let G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((S-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let b=S%R;return b>0&&(S+=R-b),v.__size=S,v.__cache={},this}function d(v,A){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function u(v){let A=v.target;A.removeEventListener("dispose",u),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Oy(){return Ai===null&&(Ai=new bi(Fy,16,16,es,fn),Ai.name="DFG_LUT",Ai.minFilter=Kt,Ai.magFilter=Kt,Ai.wrapS=_i,Ai.wrapT=_i,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var qc=class{constructor(e={}){let{canvas:t=tp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:g=Un}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let d=g,u=new Set([lc,cc,ac]),m=new Set([Un,pi,ar,Ms,sc,rc]),v=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],T=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,P=null,I=null,N=null,O=null;this._outputColorSpace=ln;let G=0,H=0,j=null,V=-1,Z=null,Y=new dt,re=new dt,Ce=null,J=new We(0),fe=0,de=t.width,Re=t.height,ue=1,Ye=null,Ct=null,Xe=new dt(0,0,de,Re),U=new dt(0,0,de,Re),ee=!1,Q=new $i,xe=new za,Ae=!1,we=!1,Pe=new it,mt=new z,St=new dt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function zt(){return j===null?ue:1}let B=i;function Ht(w,k){return t.getContext(w,k)}let Tt,Et,pe,Ft,Ve,Ke,L,E,W,oe,se,me,_e,te,ne,ge,Ie,F,K,ae,he,Me,Se;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let k="webgl2";if(B=Ht(k,w),B===null)throw Ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",be,!1),je("WebGLRenderer: "+w.message),w}function $e(){Tt=new $_(B),Tt.init(),he=new Py(B,Tt),Et=new O_(B,Tt,e,he),pe=new Cy(B,Tt),Et.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),I=B.createFramebuffer(),N=B.createFramebuffer(),O=B.createFramebuffer(),Ft=new J_(B),Ve=new py,Ke=new Ry(B,Tt,pe,Ve,Et,he,Ft),L=new Y_(C),E=new Z0(B),Me=new U_(B,E),W=new j_(B,E,Ft,Me),oe=new Q_(B,W,E,Me,Ft),F=new K_(B,Et,Ke),ne=new k_(Ve),se=new fy(C,L,Tt,Et,Me,ne),me=new Ny(C,Ve),_e=new gy,te=new Sy(Tt),Ie=new N_(C,L,pe,oe,x,c),ge=new Ay(C,oe,Et),Se=new Uy(B,Ft,Et,pe),K=new F_(B,Tt,Ft),ae=new Z_(B,Tt,Ft),Ft.programs=se.programs,C.capabilities=Et,C.extensions=Tt,C.properties=Ve,C.renderLists=_e,C.shadowMap=ge,C.state=pe,C.info=Ft}d!==Un&&(M=new tv(d,t.width,t.height,a,s,r));let ce=new iu(C,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w===void 0||w===ue||(ue=w,this.setSize(de,Re,!1))},this.getSize=function(w){return w.set(de,Re)},this.setSize=function(w,k,$=!0){if(ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=w,Re=k,t.width=Math.floor(w*ue),t.height=Math.floor(k*ue),$===!0&&(t.style.width=w+"px",t.style.height=k+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(de*ue,Re*ue).floor()},this.setDrawingBufferSize=function(w,k,$){de=w,Re=k,ue=$,t.width=Math.floor(w*$),t.height=Math.floor(k*$),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(d===Un){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,k,$,X){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,k,$,X),pe.viewport(Y.copy(Xe).multiplyScalar(zt()).round())},this.getScissor=function(w){return w.copy(U)},this.setScissor=function(w,k,$,X){w.isVector4?U.set(w.x,w.y,w.z,w.w):U.set(w,k,$,X),pe.scissor(re.copy(U).multiplyScalar(zt()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){pe.setScissorTest(ee=w)},this.setOpaqueSort=function(w){Ye=w},this.setTransparentSort=function(w){Ct=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,$=!0){let X=0;if(w){let q=!1;if(j!==null){let ve=j.texture.format;q=u.has(ve)}if(q){let ve=j.texture.type,Le=m.has(ve),ye=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Ge=ye.r,Ze=ye.g,ht=ye.b;Le?(v[0]=Ge,v[1]=Ze,v[2]=ht,v[3]=Ee,B.clearBufferuiv(B.COLOR,0,v)):(A[0]=Ge,A[1]=Ze,A[2]=ht,A[3]=Ee,B.clearBufferiv(B.COLOR,0,A))}else X|=B.COLOR_BUFFER_BIT}k&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",be,!1),M!==null&&M.dispose(),Ie.dispose(),_e.dispose(),te.dispose(),Ke.dispose(),Ve.dispose(),L.dispose(),oe.dispose(),W.dispose(),Me.dispose(),Se.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Cd),ce.removeEventListener("sessionend",Rd),cs.stop()};function nt(w){w.preventDefault(),Hh("WebGLRenderer: Context Lost."),D=!0}function ze(){Hh("WebGLRenderer: Context Restored."),D=!1;let w=Ft.autoReset,k=ge.enabled,$=ge.autoUpdate,X=ge.needsUpdate,q=ge.type;$e(),Ft.autoReset=w,ge.enabled=k,ge.autoUpdate=$,ge.needsUpdate=X,ge.type=q}function be(w){je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){let k=w.target;k.removeEventListener("dispose",rt),Gt(k)}function Gt(w){ni(w),Ve.remove(w)}function ni(w){let k=Ve.get(w).programs;k!==void 0&&(k.forEach(function($){se.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,$,X,q,ve){k===null&&(k=bt);let Le=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=Km(w,k,$,X,q);pe.setMaterial(X,Le);let Ee=$.index,Ge=1;if(X.wireframe===!0){if(Ee=W.getWireframeAttribute($),Ee===void 0)return;Ge=2}let Ze=$.drawRange,ht=$.attributes.position,ke=Ze.start*Ge,ot=(Ze.start+Ze.count)*Ge;ve!==null&&(ke=Math.max(ke,ve.start*Ge),ot=Math.min(ot,(ve.start+ve.count)*Ge)),Ee!==null?(ke=Math.max(ke,0),ot=Math.min(ot,Ee.count)):ht!=null&&(ke=Math.max(ke,0),ot=Math.min(ot,ht.count));let Ot=ot-ke;if(Ot<0||Ot===1/0)return;Me.setup(q,X,ye,$,Ee);let Rt,At=K;if(Ee!==null&&(Rt=E.get(Ee),At=ae,At.setIndex(Rt)),q.isMesh)X.wireframe===!0?(pe.setLineWidth(X.wireframeLinewidth*zt()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(q.isLine){let xn=X.linewidth;xn===void 0&&(xn=1),pe.setLineWidth(xn*zt()),q.isLineSegments?At.setMode(B.LINES):q.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else q.isPoints?At.setMode(B.POINTS):q.isSprite&&At.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let xn=q._multiDrawStarts,De=q._multiDrawCounts,Cn=q._multiDrawCount,vt=Ee?E.get(Ee).bytesPerElement:1,ls=Ve.get(X).currentProgram.getUniforms();for(let _n=0;_n<Cn;_n++)ls.setValue(B,"_gl_DrawID",_n),At.render(xn[_n]/vt,De[_n])}else if(q.isInstancedMesh)At.renderInstances(ke,Ot,q.count);else if($.isInstancedBufferGeometry){let xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,De=Math.min($.instanceCount,xn);At.renderInstances(ke,Ot,De)}else At.render(ke,Ot)};function Ad(w,k,$,X){P!==null&&w.isNodeMaterial&&P.setObject(X,w),Ae===!0&&ne.setState(w,$,!1),w.transparent===!0&&w.side===Nn&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,Sr(w,k,X),w.side=Ki,w.needsUpdate=!0,Sr(w,k,X),w.side=Nn):Sr(w,k,X)}this.compile=function(w,k,$=null){$===null&&($=w),P!==null&&P.renderStart(w,k,$),b=te.get($),b.init(k),T.push(b),$.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),w!==$&&w.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),we=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,we),Ae===!0&&ne.setGlobalState(this.clippingPlanes,k),P!==null&&ge.render(b.state.shadowsArray,$,k);let X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){let ye=ve[Le];Ad(ye,$,k,q),X.add(ye)}else Ad(ve,$,k,q),X.add(ve)}),b=T.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(w,k,$=null){let X=this.compile(w,k,$);return new Promise(q=>{function ve(){if(X.forEach(function(Le){let Ee=Ve.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&X.delete(Le)}),X.size===0){q(w);return}setTimeout(ve,10)}Tt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Il=null;function Zm(w){Il&&Il(w)}function Cd(){cs.stop()}function Rd(){cs.start()}let cs=new Rp;cs.setAnimationLoop(Zm),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(w){Il=w,ce.setAnimationLoop(w),w===null?cs.stop():cs.start()},ce.addEventListener("sessionstart",Cd),ce.addEventListener("sessionend",Rd),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(w,k);let $=ce.enabled===!0&&ce.isPresenting===!0,X=M!==null&&(j===null||$)&&M.begin(C,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,k,j),b=te.get(w,T.length),b.init(k),b.state.textureUnits=Ke.getTextureUnits(),T.push(b),Pe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xe.setFromArrayCamera(k):Q.setFromProjectionMatrix(Pe,Xn,k.reversedDepth),we=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,we),R=_e.get(w,_.length),R.init(),_.push(R),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Le=C.xr.getDepthSensingMesh();Le!==null&&Ll(Le,k,-1/0,C.sortObjects)}Ll(w,k,0,C.sortObjects),R.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&R.sort(Ye,Ct),Pt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Pt&&Ie.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ne.beginShadows();let q=b.state.shadowsArray;if(ge.render(q,w,k),Ae===!0&&ne.endShadows(),(X&&M.hasRenderPass())===!1){let Le=R.opaque,ye=R.transmissive;if(b.setupLights(),k.isArrayCamera){let Ee=k.cameras;if(ye.length>0)for(let Ge=0,Ze=Ee.length;Ge<Ze;Ge++){let ht=Ee[Ge];Id(Le,ye,w,ht)}Pt&&Ie.render(w);for(let Ge=0,Ze=Ee.length;Ge<Ze;Ge++){let ht=Ee[Ge];Pd(R,w,ht,ht.viewport)}}else ye.length>0&&Id(Le,ye,w,k),Pt&&Ie.render(w),Pd(R,w,k)}j!==null&&H===0&&(Ke.updateMultisampleRenderTarget(j),Ke.updateRenderTargetMipmap(j)),X&&M.end(C),w.isScene===!0&&w.onAfterRender(C,w,k),Me.resetDefaultState(),V=-1,Z=null,T.pop(),T.length>0?(b=T[T.length-1],Ke.setTextureUnits(b.state.textureUnits),Ae===!0&&ne.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,P!==null&&P.renderEnd()};function Ll(w,k,$,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Le=k.isArrayCamera?xe:Q;if(!w.frustumCulled||w.intersectsFrustum(Le)){X&&St.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);let ye=oe.update(w),Ee=w.material;Ee.visible&&R.push(w,ye,Ee,$,St.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Le=k.isArrayCamera?xe:Q;if(!w.frustumCulled||w.intersectsFrustum(Le)){let ye=oe.update(w),Ee=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),St.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),St.copy(ye.boundingSphere.center)),St.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ee)){let Ge=ye.groups;for(let Ze=0,ht=Ge.length;Ze<ht;Ze++){let ke=Ge[Ze],ot=Ee[ke.materialIndex];ot&&ot.visible&&R.push(w,ye,ot,$,St.z,ke,k)}}else Ee.visible&&R.push(w,ye,Ee,$,St.z,null,k)}}}let ve=w.children;for(let Le=0,ye=ve.length;Le<ye;Le++)Ll(ve[Le],k,$,X)}function Pd(w,k,$,X){let{opaque:q,transmissive:ve,transparent:Le}=w;b.setupLightsView($),Ae===!0&&ne.setGlobalState(C.clippingPlanes,$),X&&pe.viewport(Y.copy(X)),q.length>0&&$o(q,k,$),ve.length>0&&$o(ve,k,$),Le.length>0&&$o(Le,k,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Id(w,k,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let ke=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Xt(1,1,{generateMipmaps:!0,type:ke?fn:Un,minFilter:Ei,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ve=b.state.transmissionRenderTarget[X.id],Le=X.viewport||Y;ve.setSize(Le.z*C.transmissionResolutionScale,Le.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ge=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(J),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),Pt&&Ie.render($);let Ze=C.toneMapping;C.toneMapping=Yn;let ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Ae===!0&&ne.setGlobalState(C.clippingPlanes,X),$o(w,$,X),Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ot=0,Ot=k.length;ot<Ot;ot++){let Rt=k[ot],{object:At,geometry:xn,material:De,group:Cn}=Rt;if(De.side===Nn&&At.layers.test(X.layers)){let vt=De.side;De.side=Pn,De.needsUpdate=!0,Ld(At,$,X,xn,De,Cn),De.side=vt,De.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve))}C.setRenderTarget(ye,Ee,Ge),C.setClearColor(J,fe),ht!==void 0&&(X.viewport=ht),C.toneMapping=Ze}function $o(w,k,$){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ve=w.length;q<ve;q++){let Le=w[q],{object:ye,geometry:Ee,group:Ge}=Le,Ze=Le.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),ye.layers.test($.layers)&&Ld(ye,k,$,Ee,Ze,Ge)}}function Ld(w,k,$,X,q,ve){P!==null&&q.isNodeMaterial&&P.setObject(w,q),w.onBeforeRender(C,k,$,X,q,ve),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(C,k,$,X,w,ve),q.transparent===!0&&q.side===Nn&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,C.renderBufferDirect($,k,X,q,w,ve),q.side=Ki,q.needsUpdate=!0,C.renderBufferDirect($,k,X,q,w,ve),q.side=Nn):C.renderBufferDirect($,k,X,q,w,ve),w.onAfterRender(C,k,$,X,q,ve)}function Dd(w){let k=0;for(let $ of w)$.texture!==null&&k++;return k}function Sr(w,k,$){k.isScene!==!0&&(k=bt);let X=Ve.get(w),q=b.state.lights,ve=b.state.shadowsArray,Le=q.state.version,ye=se.getParameters(w,q.state,ve,k,$,b.state.lightProbeGridArray),Ee=se.getProgramCacheKey(ye),Ge=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=L.get(w.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ge===void 0&&(w.addEventListener("dispose",rt),Ge=new Map,X.programs=Ge,X.programVariants=new Map);let ht=Ge.get(Ee);if(ht!==void 0){if(X.currentProgram===ht&&X.lightsStateVersion===Le)return Ud(w,ye),ht}else ye.uniforms=se.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,$,ye),w.onBeforeCompile(ye,C),ht=se.acquireProgram(ye,Ee),Ge.set(Ee,ht),X.uniforms=ye.uniforms;let ke=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=ne.uniform),Ud(w,ye),X.needsLights=e0(w),X.lightsStateVersion=Le,X.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.sunLights.value=q.state.sun,ke.sunLightShadows.value=q.state.sunShadow,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.sunShadowMatrix.value=q.state.sunShadowMatrix,ke.sunShadowCascade.value=q.state.sunShadowCascade,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Dd(b.state.lightProbeGridArray),X.currentProgram=ht,X.uniformsList=null,ht}function Jm(w,k,$,X,q){let ve=Ve.get(w),Le=ve.currentProgram.id+","+X+","+q,ye=ve.programVariants.get(Le);return ye===void 0?(ye=Sr(w,k,$),ve.programVariants.set(Le,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=X,ve.toneMapping=q),ye}function Nd(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=lr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Ud(w,k){let $=Ve.get(w);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Km(w,k,$,X,q){k.isScene!==!0&&(k=bt),Ke.resetTextureUnits();let ve=k.fog,Le=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,ye=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ut.workingColorSpace,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ge=L.get(X.envMap||Le,Ee),Ze=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!$.morphAttributes.position,ot=!!$.morphAttributes.normal,Ot=!!$.morphAttributes.color,Rt=Yn;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let At=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=At!==void 0?At.length:0,De=Ve.get(X),Cn=b.state.lights;if(Ae===!0&&(we===!0||w!==Z)){let It=w===Z&&X.id===V;ne.setState(X,w,It)}let vt=!1,ls=!1;X.version===De.__version?De.needsLights&&De.lightsStateVersion!==Cn.state.version||q.isBatchedMesh&&De.batching===!1||!q.isBatchedMesh&&De.batching===!0||q.isBatchedMesh&&De.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&De.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&De.instancing===!1||!q.isInstancedMesh&&De.instancing===!0||q.isSkinnedMesh&&De.skinning===!1||!q.isSkinnedMesh&&De.skinning===!0||q.isInstancedMesh&&De.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&De.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&De.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&De.instancingMorph===!1&&q.morphTexture!==null||De.envMap!==Ge||X.fog===!0&&De.fog!==ve||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ne.numPlanes||De.numIntersection!==ne.numIntersection)||De.vertexAlphas!==Ze||De.vertexTangents!==ht||De.morphTargets!==ke||De.morphNormals!==ot||De.morphColors!==Ot||De.morphTargetsCount!==xn||De.numLightProbeGrids!==Dd(b.state.lightProbeGridArray)?vt=!0:(De.outputColorSpace!==ye||De.toneMapping!==Rt)&&(ls=!0):(vt=!0,De.__version=X.version);let _n=De.currentProgram;(vt===!0||ls===!0)&&(_n=ls===!0?Jm(X,k,q,ye,Rt):Sr(X,k,q),P&&X.isNodeMaterial&&P.onUpdateProgram(X,_n,De));let jo=!1,Gi=!1,hs=!1,gt=_n.getUniforms(),cn=De.uniforms;if(pe.useProgram(_n.program)&&(jo=!0,Gi=!0,hs=!0),X.id!==V&&(V=X.id,Gi=!0),jo||Z!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",w.projectionMatrix),gt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Zt=gt.map.cameraPosition;Zt!==void 0&&Zt.setValue(B,mt.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Gi=!0,hs=!0)}if(De.needsLights&&(Cn.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",Cn.state.sunShadowMap,Ke),Cn.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",Cn.state.directionalShadowMap,Ke),Cn.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",Cn.state.spotShadowMap,Ke),Cn.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",Cn.state.pointShadowMap,Ke)),q.isSkinnedMesh){gt.setOptional(B,q,"bindMatrix"),gt.setOptional(B,q,"bindMatrixInverse");let It=q.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),gt.setValue(B,"boneTexture",It.boneTexture,Ke))}q.isBatchedMesh&&(gt.setOptional(B,q,"batchingTexture"),gt.setValue(B,"batchingTexture",q._matricesTexture,Ke),gt.setOptional(B,q,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",q._indirectTexture,Ke),gt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",q._colorsTexture,Ke));let ii=$.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&F.update(q,$,_n),(Gi||De.receiveShadow!==q.receiveShadow)&&(De.receiveShadow=q.receiveShadow,gt.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Oy()),Gi){if(gt.setValue(B,"toneMappingExposure",C.toneMappingExposure),De.needsLights&&Qm(cn,hs),ve&&X.fog===!0&&me.refreshFogUniforms(cn,ve),me.refreshMaterialUniforms(cn,X,ue,Re,b.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){let It=S,Zt=0;for(let mi of b.state.lightProbeGridArray)mi.texture!==null&&(It.textures[Zt]=mi.texture,It.min[Zt]=mi.boundingBox.min,It.max[Zt]=mi.boundingBox.max,It.resolution[Zt]=mi.resolution,It.intensity[Zt]=mi.intensity,Zt++);for(let mi in It)It[mi].length=Zt;cn.probesSH.value=It.textures,cn.probesMin.value=It.min,cn.probesMax.value=It.max,cn.probesResolution.value=It.resolution,cn.probesIntensity.value=It.intensity}lr.upload(B,Nd(De),cn,Ke)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(lr.upload(B,Nd(De),cn,Ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gt.setValue(B,"center",q.center),gt.setValue(B,"modelViewMatrix",q.modelViewMatrix),gt.setValue(B,"normalMatrix",q.normalMatrix),gt.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let It=X.uniformsGroups;for(let Zt=0,mi=It.length;Zt<mi;Zt++){let Od=It[Zt];Se.update(Od,_n),Se.bind(Od,_n)}}return _n}function Qm(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function e0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,k,$){let X=Ve.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ve.get(w.texture).__webglTexture=k,Ve.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let $=Ve.get(w);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,$=0){j=w,G=k,H=$;let X=null,q=!1,ve=!1;if(w){let ye=Ve.get(w);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),Y.copy(w.viewport),re.copy(w.scissor),Ce=w.scissorTest,pe.viewport(Y),pe.scissor(re),pe.setScissorTest(Ce),V=-1;return}else if(ye.__webglFramebuffer===void 0)Ke.setupRenderTarget(w);else if(ye.__hasExternalTextures)Ke.rebindTextures(w,Ve.get(w.texture).__webglTexture,Ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(ye.__boundDepthTexture!==Ze){if(Ze!==null&&Ve.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Ge=Ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?X=Ge[k][$]:X=Ge[k],q=!0):w.samples>0&&Ke.useMultisampledRTT(w)===!1?X=Ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?X=Ge[$]:X=Ge,Y.copy(w.viewport),re.copy(w.scissor),Ce=w.scissorTest}else Y.copy(Xe).multiplyScalar(ue).round(),re.copy(U).multiplyScalar(ue).round(),Ce=ee;if($!==0&&(X=I),pe.bindFramebuffer(B.FRAMEBUFFER,X)&&pe.drawBuffers(w,X),pe.viewport(Y),pe.scissor(re),pe.setScissorTest(Ce),q){let ye=Ve.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,$)}else if(ve){let ye=k;for(let Ee=0;Ee<w.textures.length;Ee++){let Ge=Ve.get(w.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,Ge.__webglTexture,$,ye)}}else if(w!==null&&$!==0){let ye=Ve.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,$)}V=-1};function Fd(w){let k=Ve.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Et.textureFormatReadable(w.format),k.__typeReadable=Et.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,$,X,q,ve,Le,ye=0){if(!(w&&w.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ge=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);try{let Ze=w.textures[ye],ht=Ze.format,ke=Ze.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let ot=Fd(Ze);if(ot.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&$>=0&&$<=w.height-q&&B.readPixels(k,$,X,q,he.convert(ht),he.convert(ke),ve)}finally{pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(w,k,$,X,q,ve,Le,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(k>=0&&k<=w.width-X&&$>=0&&$<=w.height-q){let Ge=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);let Ze=w.textures[ye],ht=Ze.format,ke=Ze.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let ot=Fd(Ze);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(k,$,X,q,he.convert(ht),he.convert(ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ge);let Rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ip(B,Rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ot),B.deleteSync(Rt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,$=0){let X=Math.pow(2,-$),q=Math.floor(w.image.width*X),ve=Math.floor(w.image.height*X),Le=k!==null?k.x:0,ye=k!==null?k.y:0;Ke.setTexture2D(w,0),pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Le,ye,q,ve),pe.unbindTexture()},this.copyTextureToTexture=function(w,k,$=null,X=null,q=0,ve=0){let Le,ye,Ee,Ge,Ze,ht,ke,ot,Ot,Rt=w.isCompressedTexture?w.mipmaps[ve]:w.image;if($!==null)Le=$.max.x-$.min.x,ye=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,Ze=$.min.y,ht=$.isBox3?$.min.z:0;else{let gt=Math.pow(2,-q);Le=Math.floor(w.width*gt),ye=Math.floor(w.height*gt),w.isDataArrayTexture?Ee=Rt.depth:w.isData3DTexture?Ee=Math.floor(Rt.depth*gt):Ee=1,Ge=0,Ze=0,ht=0}X!==null?(ke=X.x,ot=X.y,Ot=X.z):(ke=0,ot=0,Ot=0);let At=he.convert(k.format),xn=he.convert(k.type),De;k.isData3DTexture?(Ke.setTexture3D(k,0),De=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ke.setTexture2DArray(k,0),De=B.TEXTURE_2D_ARRAY):(Ke.setTexture2D(k,0),De=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=pe.getParameter(B.UNPACK_ROW_LENGTH),vt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),ls=pe.getParameter(B.UNPACK_SKIP_PIXELS),_n=pe.getParameter(B.UNPACK_SKIP_ROWS),jo=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let Gi=w.isDataArrayTexture||w.isData3DTexture,hs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let gt=Ve.get(w),cn=Ve.get(k),ii=Ve.get(gt.__renderTarget),It=Ve.get(cn.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,ii.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Zt=0;Zt<Ee;Zt++)Gi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(w).__webglTexture,q,ht+Zt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.get(k).__webglTexture,ve,Ot+Zt)),B.blitFramebuffer(Ge,Ze,Ge+Le,Ze+ye,ke,ot,ke+Le,ot+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ve.has(w)){let gt=Ve.get(w),cn=Ve.get(k);pe.bindFramebuffer(B.READ_FRAMEBUFFER,N),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ii=0;ii<Ee;ii++)Gi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,q,ht+ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,q),hs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,ve,Ot+ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,ve),q!==0?B.blitFramebuffer(Ge,Ze,Ge+Le,Ze+ye,ke,ot,ke+Le,ot+ye,B.COLOR_BUFFER_BIT,B.NEAREST):hs?B.copyTexSubImage3D(De,ve,ke,ot,Ot+ii,Ge,Ze,Le,ye):B.copyTexSubImage2D(De,ve,ke,ot,Ge,Ze,Le,ye);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else hs?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(De,ve,ke,ot,Ot,Le,ye,Ee,At,xn,Rt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(De,ve,ke,ot,Ot,Rt.width,Rt.height,Ee,At,Rt.data):B.texSubImage3D(De,ve,ke,ot,Ot,Le,ye,Ee,At,xn,Rt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,ke,ot,Le,ye,At,xn,Rt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,ke,ot,Rt.width,Rt.height,At,Rt.data):B.texSubImage2D(B.TEXTURE_2D,ve,ke,ot,Le,ye,At,xn,Rt);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Cn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,ls),pe.pixelStorei(B.UNPACK_SKIP_ROWS,_n),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,jo),ve===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(De),pe.unbindTexture()},this.initRenderTarget=function(w){Ve.get(w).__webglFramebuffer===void 0&&Ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ke.setTextureCube(w,0):w.isData3DTexture?Ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ke.setTexture2DArray(w,0):Ke.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){G=0,H=0,j=null,pe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var In=[[1,0],[0,1],[-1,0],[0,-1]];function ru(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var yo=(n,e)=>{let t=Math.imul(n^2654435769,2246822507)^Math.imul(e+1,3266489909);return t=Math.imul(t^t>>>15,668265263),(t^t>>>13)>>>0},su=class{constructor(){this.a=[]}push(e,t){let i=this.a,s=i.length;for(i.push([e,t]);s;){let r=s-1>>1;if(i[r][0]<=i[s][0])break;[i[r],i[s]]=[i[s],i[r]],s=r}}pop(){let e=this.a,t=e[0],i=e.pop();if(e.length){e[0]=i;let s=0;for(;;){let r=2*s+1;if(r>=e.length||(r+1<e.length&&e[r+1][0]<e[r][0]&&r++,e[s][0]<=e[r][0]))break;[e[r],e[s]]=[e[s],e[r]],s=r}}return t}get n(){return this.a.length}};function Vp(n,e,t,i,s=0){let r=new Float32Array(n*n).fill(1e9),o=new Int32Array(n*n).fill(-1),a=new su,c=t%n,l=t/n|0;for(r[e]=0,a.push(0,e);a.n;){let[,h]=a.pop();if(h===t){let x=[h],d=h;for(;d!==e;)x.push(d=o[d]);return x.reverse()}let f=h%n,p=h/n|0,g=o[h]<0?0:h-o[h];for(let[x,d]of In){let u=f+x,m=p+d;if(u<0||m<0||u>=n||m>=n)continue;let v=m*n+u,A=i(v,v===t);if(A<0)continue;let S=r[h]+A+(g&&v-h!==g?s:0);S<r[v]-1e-6&&(r[v]=S,o[v]=h,a.push(S+.5*(Math.abs(u-c)+Math.abs(m-l)),v))}}return null}var ky={bed:{w:.95,d:2},desk:{w:1.5,d:.75,h:.78},cabinet:{w:.95,d:.45},shelf:{w:1.8,d:.5},optable:{w:.8,d:2,h:.95},gurney:{w:.7,d:1.9,h:.8,side:1},sink:{w:.6,d:.5},tub:{w:1.7,d:.8},drawers:{w:2.15,d:.8},boxes:{w:1.1,d:.9},iv:{w:.4,d:.4,thin:1},wheelchair:{w:.7,d:.9,thin:1},generator:{w:2,d:1.1},barrel:{w:.65,d:.65},locker:{w:.8,d:.6},chair:{w:.5,d:.5,thin:1},panel:{w:1.1,d:.25,thin:1}},zp={ward:["bed","bed","bed","iv","cabinet","locker","wheelchair","chair"],office:["desk","desk","cabinet","cabinet","chair","shelf","locker"],storage:["shelf","shelf","boxes","boxes","barrel","locker"],surgery:["cabinet","sink","iv","gurney","desk","locker"],bath:["sink","sink","tub","tub","locker"],morgue:["drawers","drawers","gurney","sink","cabinet","locker"],tech:["barrel","boxes","generator","locker","shelf"]},Hp=["listener","doll","crawler","moth","orderly"];function Gp(n,e,t){for(let i=0;i<40;i++){let s=By(yo(n,i),e,t);if(s)return s}throw new Error("generator")}function By(n,e,t){let i=ru(n),s=(U,ee)=>U+Math.floor(i()*(ee-U+1)),r=U=>U[Math.floor(i()*U.length)],o=U=>{for(let ee=U.length-1;ee>0;ee--){let Q=Math.floor(i()*(ee+1));[U[ee],U[Q]]=[U[Q],U[ee]]}return U},a=27+Math.min(e,6)*3,c=new Uint8Array(a*a),l=new Uint8Array(a*a),h=new Int16Array(a*a).fill(-1),f=(U,ee)=>ee*a+U,p=[],g=7+e*2,x=(U,ee)=>{for(let Q=0;Q<90;Q++){let xe=s(3,a-4-U),Ae=s(3,a-4-ee);if(p.every(we=>xe+U+3<=we.x||we.x+we.w+3<=xe||Ae+ee+3<=we.y||we.y+we.h+3<=Ae))return p.push({x:xe,y:Ae,w:U,h:ee,i:p.length,doors:[]}),1}};x(5,5);for(let U=0;U<g*3&&p.length<g;U++)x(s(3,6),s(3,6));if(p.length<6)return null;let d=p[0];for(let U of p)for(let ee=U.y-1;ee<=U.y+U.h;ee++)for(let Q=U.x-1;Q<=U.x+U.w;Q++){let xe=f(Q,ee);Q<U.x||ee<U.y||Q>=U.x+U.w||ee>=U.y+U.h?l[xe]=1:(c[xe]=1,h[xe]=U.i)}for(let U=0;U<5;U++)if(U!==2){let ee=f(d.x+U,d.y);c[ee]=0,l[ee]=1,h[ee]=-1}else c[f(d.x+U,d.y)]=4;let u={cx:d.x+2,cy:d.y,x:(d.x+2.5)*2.2,z:(d.y+.5)*2.2},m=U=>[U.x+U.w/2,U.y+U.h/2],v=(U,ee)=>{let[Q,xe]=m(U),[Ae,we]=m(ee);return Math.abs(Q-Ae)+Math.abs(xe-we)},A=[],S=[p[0]],R=p.slice(1);for(;R.length;){let U=null;for(let ee of S)for(let Q of R){let xe=v(ee,Q);(!U||xe<U[2])&&(U=[ee,Q,xe])}A.push(U),S.push(U[1]),R.splice(R.indexOf(U[1]),1)}for(let U of p)for(let ee of p)U.i<ee.i&&v(U,ee)<18&&i()<.5&&!A.some(Q=>Q[0]===U&&Q[1]===ee||Q[0]===ee&&Q[1]===U)&&A.push([U,ee]);let b=[],_=new Int16Array(a*a).fill(-1),T=(U,ee)=>{let[Q,xe]=m(U),[Ae,we]=m(ee),Pe=Math.abs(Ae-Q)>Math.abs(we-xe)?Ae>Q?0:2:we>xe?1:3;i()<.25&&(Pe=s(0,3)),U.i===0&&Pe===3&&(Pe=r([0,1,2]));let mt=U.doors.find(Ht=>Ht.d===Pe);if(mt&&(i()<.6||U.w<5&&U.h<5))return mt;let St=U.i===0&&Pe!==1?2:1,bt,Pt;Pe===0||Pe===2?(bt=Pe===0?U.x+U.w:U.x-1,Pt=U.y+s(St,U.h-2)):(Pt=Pe===1?U.y+U.h:U.y-1,bt=U.x+s(1,U.w-2));let zt=U.doors.find(Ht=>Math.abs(Ht.x-bt)+Math.abs(Ht.y-Pt)<2);if(zt)return zt;let B={i:b.length,x:bt,y:Pt,d:Pe,axis:Pe%2,open:i()<.3,ox:bt+In[Pe][0],oy:Pt+In[Pe][1],wx:(bt+.5)*2.2,wz:(Pt+.5)*2.2,metal:i()<.4};return c[f(bt,Pt)]=3,_[f(bt,Pt)]=B.i,b.push(B),U.doors.push(B),B};for(let[U,ee]of A){let Q=T(U,ee),xe=T(ee,U),Ae=Vp(a,f(Q.ox,Q.oy),f(xe.ox,xe.oy),we=>{let Pe=we%a,mt=we/a|0;return Pe<1||mt<1||Pe>a-2||mt>a-2||l[we]||c[we]===1||c[we]===4?-1:c[we]===2?.55:1},.8);if(!Ae)return null;for(let we of Ae)c[we]=2}let M={N:a,g:c,rooms:p,doors:b,doorAt:_,roomAt:h,elev:u,seed:n,floor:e,night:t,props:[],cols:[],colAt:new Map,blocked:new Uint8Array(a*a),items:[],nodes:[],lamps:[],lockers:[],decals:[]},C=(U,ee)=>U>=0&&ee>=0&&U<a&&ee<a&&c[f(U,ee)]!==0;M.obj=r(["fuse","valve","candle"]),M.mod=e===1?"none":r(["none","blackout","fog","flood","red","none"]);let D=p.slice(1).sort((U,ee)=>v(ee,d)-v(U,d));d.kind="lobby";let P=o(["ward","office","storage","surgery","bath","morgue"]);p.slice(1).forEach((U,ee)=>U.kind=ee<6?P[ee]:r(P)),D[0].kind="tech";let I=(U,ee,Q,xe)=>{let Ae={x0:U,z0:ee,x1:Q,z1:xe};M.cols.push(Ae);for(let we=Math.floor(ee/2.2);we<=Math.floor(xe/2.2);we++)for(let Pe=Math.floor(U/2.2);Pe<=Math.floor(Q/2.2);Pe++){let mt=f(Pe,we);M.colAt.has(mt)?M.colAt.get(mt).push(Ae):M.colAt.set(mt,[Ae])}};for(let U of b)U.axis===0?(I(U.wx-.14,U.wz-1.1,U.wx+.14,U.wz-.55),I(U.wx-.14,U.wz+.55,U.wx+.14,U.wz+1.1)):(I(U.wx-1.1,U.wz-.14,U.wx-.55,U.wz+.14),I(U.wx+.55,U.wz-.14,U.wx+1.1,U.wz+.14));let N=new Set(b.map(U=>f(U.x-In[U.d][0],U.y-In[U.d][1]))),O=new Set(N);O.add(f(u.cx,u.cy+1));let G=U=>{let ee=[];for(let Ae=U.y;Ae<U.y+U.h;Ae++)for(let we=U.x;we<U.x+U.w;we++){let Pe=f(we,Ae);c[Pe]!==0&&!M.blocked[Pe]&&ee.push(Pe)}let Q=new Set([ee[0]]),xe=[ee[0]];for(;xe.length;){let Ae=xe.pop();for(let we of[1,-1,a,-a])h[Ae+we]===U.i&&!M.blocked[Ae+we]&&c[Ae+we]!==0&&!Q.has(Ae+we)&&(Q.add(Ae+we),xe.push(Ae+we))}return Q.size===ee.length},H=(U,ee,Q,xe,Ae,we)=>{let Pe=ky[U],mt=f(ee,Q);if(O.has(mt))return null;if(!Pe.thin&&Ae&&(M.blocked[mt]=1,!G(Ae)))return M.blocked[mt]=0,null;let St=Pe.w,bt=Pe.d,Pt,[zt,B]=In[xe];Pt=Math.atan2(-zt,-B);let Ht=we?0:2.2/2-bt/2-.04;Pe.side&&!we&&(Ht=2.2/2-St/2-.05,Pt+=Math.PI/2,[St,bt]=[bt,St]);let Tt=(ee+.5)*2.2+zt*Ht,Et=(Q+.5)*2.2+B*Ht,pe=(zt?bt:St)/2,Ft=(zt?St:bt)/2,Ve={type:U,x:Tt,z:Et,ry:Pt,fx:-zt,fz:-B,h:Pe.h,s:s(0,1e6),r:Ae};return O.add(mt),M.props.push(Ve),I(Tt-pe,Et-Ft,Tt+pe,Et+Ft),U==="locker"&&(Ve.li=M.lockers.length,M.lockers.push(Ve)),Ve},j=U=>{let ee=[];for(let Q=U.y;Q<U.y+U.h;Q++)for(let xe=U.x;xe<U.x+U.w;xe++)c[f(xe,Q)]===1&&In.forEach(([Ae,we],Pe)=>{c[f(xe+Ae,Q+we)]===0&&ee.push([xe,Q,Pe])});return o(ee)},V=Math.min(2+Math.ceil(e/2)+(t>2?1:0),p.length-2),Z=o(p.slice(2).filter(U=>U!==D[0])).slice(0,V-(M.obj==="fuse"?0:1));M.obj!=="fuse"&&Z.push(D[0]);let Y=M.obj==="fuse"?[D[0]]:Z;for(let U of Y){let ee=0;for(let[Q,xe,Ae]of j(U)){if(O.has(f(Q,xe)))continue;let[we,Pe]=In[Ae],mt=M.obj==="candle"?.35:.97;O.add(f(Q,xe)),M.nodes.push({i:M.nodes.length,type:M.obj==="fuse"?"panel":M.obj,x:(Q+.5)*2.2+we*mt,z:(xe+.5)*2.2+Pe*mt,y:M.obj==="candle"?.3:1.25,ry:Math.atan2(-we,-Pe),done:!1}),ee=1;break}if(!ee)return null}M.need=M.obj==="fuse"?Z.length:M.nodes.length;for(let U of p){if(U.kind==="lobby"){for(let[we,Pe,mt]of j(U).slice(0,5))H(r(["chair","chair","wheelchair","cabinet","locker"]),we,Pe,mt,U);continue}(U.kind==="surgery"||U.kind==="morgue")&&U.w>3&&U.h>3&&H("optable",U.x+(U.w>>1),U.y+(U.h>>1),1,U,!0);let ee=j(U),Q=Math.min(3+(U.w*U.h>>2),11),xe=0,Ae=0;for(let[we,Pe,mt]of ee){if(xe>=Q)break;let St=r(zp[U.kind]);St==="locker"&&Ae++&&(St=zp[U.kind][0]),H(St,we,Pe,mt,U)&&xe++}}let re=[];for(let U=1;U<a-1;U++)for(let ee=1;ee<a-1;ee++)c[f(ee,U)]===2&&re.push([ee,U]);let Ce=(U,ee)=>In.some(([Q,xe])=>c[f(U+Q,ee+xe)]===3);for(let[U,ee]of re)if(i()<.13&&!Ce(U,ee)){let Q=[0,1,2,3].filter(xe=>!C(U+In[xe][0],ee+In[xe][1]));Q.length&&H(r(["locker","locker","gurney","chair","wheelchair","barrel","iv"]),U,ee,r(Q),null)}let J=M.mod==="blackout"?0:Math.max(.2,.55-e*.05),fe=(U,ee,Q)=>{let xe=M.mod==="red"||i()<.1;M.lamps.push({x:U,z:ee,y:2.9-.1,on:i()<J,flick:i()<.5?i()*.9+.1:0,ph:i()*100,col:xe?[1,.12,.06]:Q&&i()<.5?[1,.72,.42]:[.72,.9,1],ax:i()<.5})};for(let U of p)U.i&&fe((U.x+U.w/2)*2.2,(U.y+U.h/2)*2.2,1);M.lamps.push({x:u.x,z:u.z,y:2.9-.1,on:!0,flick:.3,ph:3,col:[.75,1,.85],elev:!0}),fe((d.x+2.5)*2.2,(d.y+3)*2.2,1),M.lamps.at(-1).on=!0;let de=[];for(let[U,ee]of o(re.slice()))de.every(Q=>Math.abs(Q[0]-U)+Math.abs(Q[1]-ee)>4)&&(de.push([U,ee]),fe((U+.5)*2.2,(ee+.5)*2.2,0));let Re=U=>{let ee=M.props.filter(Q=>Q.r===U&&Q.h&&!Q.item&&!M.blocked[jn(M,Q.x+Q.fx*1.6,Q.z+Q.fz*1.6)]&&!zy(M,Q.x+Q.fx*1.6,Q.z+Q.fz*1.6)).map(Q=>({x:Q.x,z:Q.z,y:Q.h,p:Q}));for(let Q=U.y;Q<U.y+U.h;Q++)for(let xe=U.x;xe<U.x+U.w;xe++){let Ae=f(xe,Q);c[Ae]===1&&!M.blocked[Ae]&&!O.has(Ae)&&ee.push({x:(xe+.25+i()*.5)*2.2,z:(Q+.25+i()*.5)*2.2,y:0,c:Ae})}return o(ee)},ue=(U,ee)=>{let Q=Re(ee);if(!Q.length)return!1;let xe=i()<.6&&Q.find(Ae=>Ae.p)||Q[0];return xe.p?xe.p.item=1:O.add(xe.c),M.items.push({i:M.items.length,type:U,x:xe.x,y:xe.y,z:xe.z,ry:i()*6,taken:!1}),!0};if(M.obj==="fuse"){for(let U of Z)if(!ue("fuse",U))return null}let Ye=()=>r(p.slice(1));for(let[U,ee]of[["battery",4+e],["medkit",1+(i()<.5)],["flare",2+(e>2)],["bottle",3],["file",2]])for(let Q=0;Q<ee;Q++)ue(U,Ye());for(let U=0;U<14+e*7;U++){let[ee,Q]=i()<.5?r(re):(we=>[s(we.x,we.x+we.w-1),s(we.y+(we.i?0:1),we.y+we.h-1)])(r(p)),xe=[0,1,2,3].filter(we=>!C(ee+In[we][0],Q+In[we][1])),Ae=xe.length&&i()<.45?r(xe):-1;M.decals.push({x:(ee+.5)*2.2,z:(Q+.5)*2.2,w:Ae,a:i()*6.28,s:.6+i()*1.3,k:s(0,3),oy:.8+i()*.9})}let Ct=Math.min(1+e+(t>1?1:0),7),Xe=o(Hp.slice());M.spawns=[];for(let U=0;U<Ct;U++){let ee=D[U%Math.max(3,D.length>>1)]||D[0];M.spawns.push({type:U<5?Xe[U]:r(Hp),x:(ee.x+(ee.w>>1)+.5)*2.2,z:(ee.y+(ee.h>>1)+.5)*2.2})}return M}var jn=(n,e,t)=>Math.floor(t/2.2)*n.N+Math.floor(e/2.2),zy=(n,e,t)=>{let i=Math.floor(e/2.2),s=Math.floor(t/2.2);return i<0||s<0||i>=n.N||s>=n.N||n.g[s*n.N+i]===0};function bs(n,e,t,i,s,r){let o=Math.floor(e/2.2),a=Math.floor(t/2.2),c=i>0?1:-1,l=s>0?1:-1,h=Math.abs(2.2/(i||1e-9)),f=Math.abs(2.2/(s||1e-9)),p=(i>0?(o+1)*2.2-e:e-o*2.2)/Math.abs(i||1e-9),g=(s>0?(a+1)*2.2-t:t-a*2.2)/Math.abs(s||1e-9),x=0;for(let d=0;d<90;d++){if(o<0||a<0||o>=n.N||a>=n.N||n.g[a*n.N+o]===0)return Math.min(x,r);let u=n.doorAt[a*n.N+o];if(u>=0){let m=n.doors[u],v=m.axis===0?(m.wx-e)/(i||1e-9):(m.wz-t)/(s||1e-9),A=Math.min(p,g);if(v>=x&&v<=A){let S=m.axis===0?t+s*v-m.wz:e+i*v-m.wx;if(!m.open||Math.abs(S)>.55)return Math.min(v,r)}}if(p<g?(x=p,p+=h,o+=c):(x=g,g+=f,a+=l),x>r)return r}return r}function nn(n,e,t,i,s){let r=i-e,o=s-t,a=Math.hypot(r,o);return a<.01||bs(n,e,t,r/a,o/a,a)>=a-.02}function Wp(n,e,t){for(let i=0;i<2;i++){let s=Math.floor(e.x/2.2),r=Math.floor(e.z/2.2),o=(a,c,l,h)=>{let f=Math.max(a,Math.min(l,e.x)),p=Math.max(c,Math.min(h,e.z)),g=e.x-f,x=e.z-p,d=Math.hypot(g,x);if(!(d>=t))if(d>1e-5)e.x=f+g/d*t,e.z=p+x/d*t;else{let u=[e.x-a,l-e.x,e.z-c,h-e.z],m=u.indexOf(Math.min(...u));m===0?e.x=a-t:m===1?e.x=l+t:m===2?e.z=c-t:e.z=h+t}};for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=s+c,h=r+a,f=h*n.N+l;if(l<0||h<0||l>=n.N||h>=n.N||n.g[f]===0){o(l*2.2,h*2.2,l*2.2+2.2,h*2.2+2.2);continue}for(let g of n.colAt.get(f)||[])o(g.x0,g.z0,g.x1,g.z1);let p=n.doorAt[f];if(p>=0&&!n.doors[p].open){let g=n.doors[p];g.axis===0?o(g.wx-.06,g.wz-.55,g.wx+.06,g.wz+.55):o(g.wx-.55,g.wz-.06,g.wx+.55,g.wz+.06)}}}}function Xp(n,e,t,i,s){let r=jn(n,e,t),o=jn(n,i,s);return n.g[o]===0||n.g[r]===0?null:Vp(n.N,r,o,(a,c)=>n.g[a]===0||n.blocked[a]&&!c?-1:n.g[a]===3?1.6:1)}var Vn=1024,qp=Vn-1,ou=(n,e,t)=>{let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function jc(n,e,t,i){let s=new Float32Array(Vn*Vn),r=1,o=0;for(let a=0;a<e;a++,r*=.5){let c=n<<a;o+=r;let l=new Float32Array(c*c);for(let g=0;g<c*c;g++)l[g]=ou(g%c,g/c|0,t+a);let h=new Int32Array(Vn),f=new Int32Array(Vn),p=new Float32Array(Vn);for(let g=0;g<Vn;g++){let x=g/Vn*c,d=x|0,u=x-d;h[g]=d,f[g]=(d+1)%c,p[g]=u*u*(3-2*u)}for(let g=0;g<Vn;g++){let x=h[g]*c,d=f[g]*c,u=p[g];for(let m=0;m<Vn;m++){let v=l[x+h[m]],A=l[x+f[m]],S=l[d+h[m]],R=l[d+f[m]],b=p[m],_=v+(A-v)*b,T=S+(R-S)*b,M=_+(T-_)*u;i&&(M=1-Math.abs(M*2-1)),s[g*Vn+m]+=M*r}}}for(let a=0;a<s.length;a++)s[a]/=o;return s}var xt=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Vt=(n,e,t)=>n+(e-n)*t;async function Yp(n,e){let t=async p=>{n(p),await new Promise(g=>setTimeout(g))};await t(.02);let i=jc(4,7,1),s=jc(8,6,40),r=jc(64,3,80);await t(.15);let o=jc(3,6,120,!0),a=(p,g,x)=>p[(x&qp)*Vn+(g&qp)],c={},l=(p,g,x,d,u,m)=>{let v=g*g,A=new Uint8Array(v*4),S=new Uint8Array(v*4),R=new Uint8Array(v*4),b=new Float32Array(v),_={r:0,g:0,b:0,h:0,rough:.8,metal:0},T=Vn/g;for(let P=0;P<g;P++)for(let I=0;I<g;I++){let N=P*g+I;_.metal=0,m(I/g,P/g,I*T,P*T,_),b[N]=_.h,A[N*4]=Math.max(0,Math.min(255,_.r)),A[N*4+1]=Math.max(0,Math.min(255,_.g)),A[N*4+2]=Math.max(0,Math.min(255,_.b)),A[N*4+3]=255,R[N*4+1]=Math.max(0,Math.min(1,_.rough))*255,R[N*4+2]=_.metal*255,R[N*4+3]=255}let M=g-1;for(let P=0;P<g;P++)for(let I=0;I<g;I++){let N=P*g+I,O=(b[P*g+(I+1&M)]-b[P*g+(I-1&M)])*u*g/512,G=(b[(P+1&M)*g+I]-b[(P-1&M)*g+I])*u*g/512,H=1/Math.hypot(O,G,1);S[N*4]=(-O*H*.5+.5)*255,S[N*4+1]=(-G*H*.5+.5)*255,S[N*4+2]=(H*.5+.5)*255,S[N*4+3]=255}let C=(P,I)=>{let N=new bi(P,g,g);return N.wrapS=N.wrapT=Ys,N.magFilter=Kt,N.minFilter=Ei,N.generateMipmaps=!0,N.anisotropy=e,I&&(N.colorSpace=ln),N.repeat.set(1/x,1/d),N.needsUpdate=!0,N},D=C(R);c[p]={map:C(A,!0),normalMap:C(S),roughnessMap:D,metalnessMap:D}},h=(p,g,x,d,u)=>{p.r=g*u,p.g=x*u,p.b=d*u},f=(p,g,x=38,d=30,u=20)=>{p.r=Vt(p.r,x,g),p.g=Vt(p.g,d,g),p.b=Vt(p.b,u,g)};await t(.25),l("paint",1024,4.4,2.9,3,(p,g,x,d,u)=>{let m=a(i,x,d),v=a(s,x,d),A=a(r,x,d),S=g<.43,R=Math.abs(g-.435)<.007,b=m*.62+v*.38+(g<.12?.06:0)+(g>.9?.05:0),_=xt(.565,.58,b),T=xt(.54,.565,b)*(1-_),M=xt(.68,.7,b);if(R?h(u,40,44,38,.9+A*.3):S?h(u,74,96,82,.8+v*.4):h(u,164,158,136,.75+v*.4),_){let P=118+50*A;u.r=Vt(u.r,P,_),u.g=Vt(u.g,P*.94,_),u.b=Vt(u.b,P*.84,_)}if(M){let P=.7+A*.6;u.r=Vt(u.r,98*P,M),u.g=Vt(u.g,58*P,M),u.b=Vt(u.b,44*P,M)}u.h=A*.12+v*.1+(1-_)*.35+T*.3-M*.2,u.rough=Vt(S?.42:.66,.95,_)+(A-.5)*.2;let C=xt(.52,.75,a(s,x*3,d>>4))*xt(.2,1,g+(m-.5)),D=a(o,x,d)>.925?1:0;f(u,C*.55,58,40,22),f(u,xt(.14,0,g+(v-.5)*.12)*.8+xt(.9,1.02,g)*.5),D&&(f(u,.75,20,17,14),u.h-=.5),u.rough-=C*.15}),await t(.38),l("tile",1024,2.2,2.9,7,(p,g,x,d,u)=>{let A=p*14,S=g*19,R=A|0,b=S|0,_=A-R,T=S-b,M=Math.min(_,1-_,T,1-T),C=ou(R,b,7),D=C>.955,P=a(s,x,d),I=a(r,x,d),N=a(i,x,d),O=xt(.03,.055,M);D||O<.5?(h(u,92,88,78,.55+I*.6),u.h=I*.15-(D?.3:0),u.rough=.95):(h(u,176,182,170,.82+C*.16+(P-.5)*.25),u.h=.6*xt(.03,.1,M)+(C-.5)*.12*_,u.rough=.14+P*.25,C>.8&&Math.abs(_-T+(I-.5)*.5)<.018&&(f(u,.8),u.h-=.3));let G=xt(.5,.75,a(s,x*2,d>>3))*xt(.45,.65,N);f(u,G*.75,66,44,20),f(u,xt(.2,0,g+(P-.5)*.2)*.65),u.rough+=G*.4}),await t(.5),l("concrete",1024,3,3,5,(p,g,x,d,u)=>{let m=a(i,x,d),v=a(s,x,d),A=a(r,x,d),S=xt(.52,.66,m),R=a(o,x,d)>.93;h(u,112,108,100,.55+v*.5+A*.25),u.h=A*.3+v*.5,u.rough=.92-S*.55,f(u,S*.55,24,24,22),R&&(f(u,.8,14,13,12),u.h-=.6),A>.74&&(u.h-=.3)}),await t(.6),l("floor",1024,2.2,2.2,5,(p,g,x,d,u)=>{let v=p*6,A=g*6,S=v|0,R=A|0,b=v-S,_=A-R,T=Math.min(b,1-b,_,1-_),M=ou(S,R,3),C=a(i,x,d),D=a(s,x,d),P=a(r,x,d),I=S+R&1,N=xt(.5,.6,C);M>.94?(h(u,70,62,52,.6+P*.7),u.rough=.95,u.h=P*.3-.4):(I?h(u,70,78,74,.7+D*.5):h(u,142,136,118,.7+D*.45),u.rough=.38+D*.35,u.h=.3*xt(0,.025,T)+P*.06,T<.012&&f(u,.8,16,14,12)),f(u,xt(.48,.75,D)*.7,30,25,18),f(u,N*.35,12,12,11),u.rough=Vt(u.rough,.13+P*.08,N),u.h*=1-N*.85}),await t(.7),l("ceil",512,2.2,2.2,5,(p,g,x,d,u)=>{let m=p*4%1,v=g*4%1,A=Math.min(m,1-m,v,1-v),S=a(i,x,d),R=a(s,x,d),b=a(r,x,d),_=xt(.5,.6,S)*(1-xt(.62,.75,S)*.5);h(u,128,124,110,.7+b*.4),u.h=(b>.62?-.4:0)+xt(.02,.05,A)*.5,u.rough=.95,f(u,_*.7,62,42,20),A<.03&&(h(u,70,70,66,.8),u.rough=.5),R>.68&&(f(u,.85,10,9,8),u.h-=.4)}),l("metal",512,1.2,1.2,5,(p,g,x,d,u)=>{let m=a(i,x,d),v=a(s,x,d),A=a(r,x,d),S=xt(.53,.57,m*.55+v*.45);if(h(u,122,134,128,.75+v*.3),u.rough=.36+A*.2,u.metal=.25,u.h=.4+A*.05,S){let R=.55+A*.9;u.r=Vt(u.r,104*R,S),u.g=Vt(u.g,54*R,S),u.b=Vt(u.b,26*R,S),u.h=Vt(u.h,A*.5,S),u.rough=Vt(u.rough,.95,S),u.metal*=1-S}}),await t(.8),l("steel",512,.9,.9,1,(p,g,x,d,u)=>{let m=a(r,x>>4,d*3),v=a(s,x,d);h(u,150,154,156,.7+m*.3),u.metal=.85,u.rough=.24+m*.2+xt(.5,.7,v)*.35,u.h=m*.25,f(u,xt(.55,.75,v)*.6,60,40,26)}),l("wood",512,1.1,2.1,5,(p,g,x,d,u)=>{let m=a(r,x*2,d>>3),v=a(i,x,d),A=a(s,x,d),S=Math.sin((p*9+v*5)*6.28)*.5+.5;h(u,96,70,46,.5+m*.5+S*.18),u.rough=.55+m*.3,u.h=m*.5;let R=xt(.55,.58,A);if(R<1){let b=.8+v*.3;u.r=Vt(118*b,u.r,R),u.g=Vt(126*b,u.g,R),u.b=Vt(112*b,u.b,R),u.h=Vt(.7,u.h,R),u.rough=Vt(.5,.85,R)}f(u,xt(.25,0,g)*.5)}),l("cloth",512,.9,.9,4,(p,g,x,d,u)=>{let m=a(i,x,d),v=a(s,x,d),A=a(r,x,d),S=(Math.sin(p*900)+Math.sin(g*900))*.06;h(u,156,148,126,.7+v*.35+S),u.h=v*1.2+S,u.rough=.97,f(u,xt(.5,.66,m)*.75,74,48,26),f(u,xt(.62,.7,v)*.7,52,14,9)}),await t(.9),c.blood=[0,1,2,3].map(p=>{let x=new Uint8Array(262144);for(let u=0;u<256;u++)for(let m=0;m<256;m++){let v=m/256*2-1,A=u/256*2-1,S=(u*256+m)*4,R=a(i,m*2+p*260,u*2+p*97),b=a(s,m*3+p*200,u*3),_=Math.hypot(v,A),T=xt(.48,.56,R*.7+b*.45-_*.55+(p===3?0:.1));p>1&&(T=Math.max(T,xt(.56,.62,a(s,m*3+p*70,u>>2))*xt(.95,.3,Math.abs(v)+(A>0?A:-A*.6))*(A<.1?1:0))),T*=xt(1,.8,_);let M=.6+b*.6;x[S]=72*M,x[S+1]=7*M,x[S+2]=5*M,x[S+3]=T*235}let d=new bi(x,256,256);return d.colorSpace=ln,d.magFilter=Kt,d.minFilter=Ei,d.generateMipmaps=!0,d.needsUpdate=!0,d});{let g=new Uint8Array(262144);for(let d=0;d<256;d++)for(let u=0;u<256;u++){let m=Math.hypot(u/256*2-1,d/256*2-1),v=a(s,u*2,d*2),A=(Math.exp(-m*m*9)*.75+.3*xt(1,.55,m)+.13*Math.exp(-((m-.62)**2)*220)+.07*Math.exp(-((m-.4)**2)*300))*(.82+v*.3)*xt(1,.86,m),S=(d*256+u)*4;g[S]=Math.min(255,A*255),g[S+1]=Math.min(255,A*247),g[S+2]=Math.min(255,A*228),g[S+3]=255}let x=new bi(g,256,256);x.magFilter=x.minFilter=Kt,x.needsUpdate=!0,c.cookie=x}return await t(1),c}var Mo=new z;function Zn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Mo.copy(e),Mo[i]=0,Mo.normalize();let l=.5*o/(o+a),h=1-Mo.angleTo(n)/c;return Math.sign(Mo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var So=class n extends Qt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,p=this.attributes.normal.array,g=this.attributes.uv.array,x=f.length/6,d=new z,u=.5/o;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*u,l.y-=Math.sign(l.y)*u,l.z-=Math.sign(l.z)*u,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/x)){case 0:d.set(1,0,0),g[v+0]=Zn(d,l,"z","y",r,i),g[v+1]=1-Zn(d,l,"y","z",r,t);break;case 1:d.set(-1,0,0),g[v+0]=1-Zn(d,l,"z","y",r,i),g[v+1]=1-Zn(d,l,"y","z",r,t);break;case 2:d.set(0,1,0),g[v+0]=1-Zn(d,l,"x","z",r,e),g[v+1]=Zn(d,l,"z","x",r,i);break;case 3:d.set(0,-1,0),g[v+0]=1-Zn(d,l,"x","z",r,e),g[v+1]=1-Zn(d,l,"z","x",r,i);break;case 4:d.set(0,0,1),g[v+0]=1-Zn(d,l,"x","y",r,e),g[v+1]=1-Zn(d,l,"y","x",r,t);break;case 5:d.set(0,0,-1),g[v+0]=Zn(d,l,"x","y",r,e),g[v+1]=1-Zn(d,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ts=new z,pn=(n=0,e=0,t=0,i=0,s=0,r=0)=>new it().compose(new z(n,e,t),new qn().setFromEuler(new zn(i,s,r,"YXZ")),new z(1,1,1));function $p(n){let e={};for(let t of["paint","tile","concrete","floor","ceil","metal","steel","wood","cloth"])e[t]=new Yt({...n[t],roughness:1,metalness:1,vertexColors:!0});return e.cloth.side=Nn,e.dark=new Yt({color:1381391,roughness:.7,vertexColors:!0}),e.plain=new Yt({roughness:.55,vertexColors:!0}),e.blood=n.blood.map(t=>new Yt({map:t,transparent:!0,roughness:.13,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),e}var Zc=class{constructor(){this.b=new Map}buf(e,t,i){let s=e+"|"+Math.floor(t/15.4)+"|"+Math.floor(i/15.4),r=this.b.get(s);return r||this.b.set(s,r={mat:e,p:[],n:[],u:[],c:[]}),r}geo(e,t,i,s=[1,1,1],r){let o=t.index?t.toNonIndexed():t,a=o.attributes.position,c=o.attributes.normal,l=o.attributes.uv,h=new Je().getNormalMatrix(i),f=i.elements,p=this.buf(e,r?r.x:f[12],r?r.z:f[14]);for(let g=0;g<a.count;g++)ts.fromBufferAttribute(a,g).applyMatrix4(i),p.p.push(ts.x,ts.y,ts.z),ts.fromBufferAttribute(c,g).applyMatrix3(h).normalize(),p.n.push(ts.x,ts.y,ts.z),p.u.push(l.getX(g),l.getY(g)),p.c.push(...s)}quad(e,t,i,s,r,o,a,c=[1,1,1]){let l=this.buf(e,t[0],t[2]);for(let[h,f]of[[t,0],[i,1],[s,2],[t,0],[s,2],[r,3]])l.p.push(...h),l.n.push(...o),l.u.push(...a[f]),l.c.push(...c)}build(e,t){for(let i of this.b.values()){let s=new Nt,r=(a,c)=>new at(a,c);s.setAttribute("position",r(i.p,3)),s.setAttribute("normal",r(i.n,3)),s.setAttribute("uv",r(i.u,2)),s.setAttribute("color",r(i.c,3));let o=new pt(s,t[i.mat]);o.castShadow=i.mat!=="floor",o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o)}}};function Tn(n,e,t){let i=new Qt(n,e,t),s=i.attributes.uv,r=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let o=0;o<24;o++){let[a,c]=r[o>>2];s.setXY(o,s.getX(o)*a+.13,s.getY(o)*c+.21)}return i}function Hy(n,e,t,i){let s=new So(n,e,t,3,i),r=s.attributes.uv,o=s.attributes.position;for(let a=0;a<r.count;a++)r.setXY(a,o.getX(a)+o.getY(a)*.5,o.getZ(a)+o.getY(a)*.5);return s}function dr(n,e,t,i=12,s=!1){let r=new kt(n,e,t,i,1,s),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*n*6.28,o.getY(a)*t);return r}var Vy={bed(n,e){let{b:t,c:i}=n;for(let s of[-.42,.42]){for(let r of[-.93,.93])i("metal",.022,.022,r<0?1.05:.8,s,r<0?.52:.4,r);t("metal",.04,.05,1.86,s,.42,0)}for(let[s,r]of[[-.93,1.02],[.93,.78]]){i("metal",.02,.02,.84,0,r,s,0,Math.PI/2),i("metal",.014,.014,.84,0,r-.3,s,0,Math.PI/2);for(let o=-2;o<3;o++)i("metal",.01,.01,r-.42,o*.14,.42+(r-.42)/2,s)}n.r("cloth",.84,.17,1.8,.05,0,.54,0,0,0,(e()-.5)*.03),e()<.75&&n.r("cloth",.5,.12,.33,.055,(e()-.5)*.15,.68,-.7,0,(e()-.5)*.8),e()<.6&&(n.r("cloth",.9,.06,.8,.03,.03,.64,.35,0,.1,.04,[.55,.6,.58]),t("cloth",.02,.35,.7,.45,.47,.38,0,0,.1,[.55,.6,.58]))},desk(n,e){let{b:t}=n;t("wood",1.5,.05,.75,0,.755,0),t("wood",.42,.7,.68,-.5,.37,0),t("wood",.05,.73,.7,.7,.365,0),t("wood",1.2,.4,.03,.1,.5,-.32);for(let i=0;i<3;i++)t("wood",.38,.2,.02,-.5,.16+i*.225,.35,0,0,0,[.8,.8,.8]),t("steel",.12,.015,.03,-.5,.18+i*.225,.37);for(let i=0;i<6;i++)t("plain",.2,.003,.28,-.5+e()*1.1,.783+i*.002,(e()-.5)*.4,0,e()*3,0,[.5,.47,.38]);e()<.6&&(t("dark",.4,.32,.36,.35,.95,-.1,0,-.3),t("steel",.33,.25,.01,.29,.96,.078,0,-.3,0,[.1,.12,.12]))},chair(n){let{b:e,c:t}=n;for(let i of[-.19,.19])for(let s of[-.19,.19])t("steel",.014,.014,s<0?.88:.45,i,s<0?.44:.22,s);n.r("wood",.44,.035,.42,.015,0,.46,0),e("wood",.42,.2,.02,0,.76,-.2,-.08)},cabinet(n,e){let{b:t}=n;t("metal",.95,1.9,.43,0,.97,0);for(let i of[-.235,.235]){let s=e()<.25?.5:0;t("metal",.455,1.8,.02,i,.97,.225,0,0,0,s?[.7,.7,.7]:[.92,.95,.92]),t("steel",.02,.14,.03,i*.2,1,.245)}for(let i=0;i<4;i++)t("dark",.3,.008,.01,-.235,1.55+i*.04,.236);e()<.6&&t("wood",.4,.28,.32,(e()-.5)*.3,2.06,0,0,e()*.5)},shelf(n,e){let{b:t}=n;for(let i of[-.88,.88])for(let s of[-.22,.22])t("metal",.04,2,.04,i,1,s);for(let i=0;i<4;i++){let s=.2+i*.55;t("metal",1.76,.025,.46,0,s,0);let r=-.8;for(;r<.6;){let o=.12+e()*.35,a=.1+e()*.33;e()<.72&&(e()<.4?n.c("plain",o*.3,o*.3,a,r+o/2,s+a/2+.013,(e()-.5)*.15,0,0,e()<.5?[.16,.09,.03]:[.2,.28,.24]):t("wood",o,a,.3,r+o/2,s+a/2+.013,0,0,(e()-.5)*.3,0,[.9,.8,.6])),r+=o+.06}}},optable(n){let{b:e,c:t}=n;t("steel",.3,.34,.06,0,.03,0),t("steel",.09,.12,.8,0,.45,0),n.r("steel",.62,.06,1.95,.02,0,.87,0),n.r("cloth",.58,.08,1.9,.035,0,.92,0,0,0,0,[.35,.42,.38]);for(let i of[-.36,.36])e("cloth",.06,.015,.5,i,.86,-.2,.3);t("steel",.025,.025,.7,0,2.9-.35,0),t("steel",.42,.3,.12,0,2.15,0,.25);for(let i=0;i<6;i++)t("plain",.08,.08,.02,Math.cos(i*1.047)*.24,2.09-Math.sin(i*1.047)*.06,Math.sin(i*1.047)*.24,.25,0,[.6,.62,.55])},gurney(n,e){let{b:t,c:i}=n;for(let s of[-.3,.3])for(let r of[-.8,.8])i("steel",.016,.016,.68,s,.42,r),i("dark",.06,.06,.03,s,.06,r,0,Math.PI/2);t("steel",.64,.03,1.86,0,.72,0),n.r("cloth",.6,.08,1.8,.035,0,.77,0,0,0,0,[.5,.52,.5]),e()<.45&&(n.r("cloth",.44,.24,1,.11,0,.9,-.1),n.r("cloth",.2,.22,.26,.1,0,.9,-.72),n.r("cloth",.36,.17,.7,.08,0,.87,.6))},sink(n){let{b:e,c:t}=n;n.r("plain",.56,.2,.44,.06,0,.84,0,0,0,0,[.42,.42,.38]),e("dark",.42,.02,.3,0,.942,.02),t("steel",.012,.012,.24,0,1.05,-.16),t("steel",.012,.012,.16,0,1.16,-.09,Math.PI/2),t("steel",.025,.025,.74,0,.37,-.05),e("steel",.5,.6,.015,0,1.6,-.235,0,0,0,[.6,.65,.62])},tub(n,e){let{b:t}=n,i=[.4,.4,.36];n.r("plain",1.65,.1,.78,.04,0,.12,0,0,0,0,i);for(let s of[-.35,.35])n.r("plain",1.65,.52,.08,.035,0,.35,s,0,0,0,i);for(let s of[-.79,.79])n.r("plain",.08,.52,.76,.035,s,.35,0,0,0,0,i);t("dark",1.5,.01,.64,0,.42+e()*.1,0,0,0,0,e()<.5?[2.5,.25,.15]:[.8,.9,.7]),n.c("steel",.015,.015,.3,-.7,.75,0)},drawers(n,e){let{b:t}=n;t("steel",2.15,2.1,.74,0,1.05,-.02,0,0,0,[.5,.52,.52]);for(let i=0;i<3;i++)for(let s=0;s<3;s++){let r=-.7+i*.7,o=.4+s*.66;e()<.14?(t("dark",.6,.56,.02,r,o,.352),t("steel",.52,.03,.5,r,o-.15,.55)):(t("steel",.63,.59,.04,r,o,.365),t("steel",.2,.03,.05,r,o+.1,.41),t("plain",.12,.07,.01,r,o-.12,.39,0,0,0,[.5,.47,.35]))}},boxes(n,e){for(let t=0;t<5;t++){let i=.35+e()*.25,s=.28+e()*.2;n.b("wood",i,s,i*.9,t<3?-.32+t*.32:(e()-.5)*.5,t<3?s/2:.4+s/2,(e()-.5)*.3,0,e()-.5,0,[1,.85,.6])}},iv(n){let{c:e}=n;for(let t=0;t<5;t++){let i=t*1.257;n.b("steel",.26,.02,.025,Math.cos(i)*.13,.05,Math.sin(i)*.13,0,-i)}e("steel",.012,.012,1.85,0,.95,0),e("steel",.008,.008,.34,0,1.86,0,0,Math.PI/2),n.r("plain",.13,.2,.04,.018,.13,1.7,0,0,0,0,[.35,.2,.14]),e("dark",.004,.004,1,.13,1.1,.02,.1)},wheelchair(n){let{b:e,c:t}=n;for(let i of[-.29,.29]){n.g("dark",new Ti(.29,.018,8,28),i,.3,-.08,0,Math.PI/2),n.g("steel",new Ti(.25,.008,6,24),i*1.1,.3,-.08,0,Math.PI/2);for(let s=0;s<6;s++)t("steel",.003,.003,.56,i,.3,-.08,s*Math.PI/6);t("dark",.08,.08,.03,i*.9,.08,.36,0,Math.PI/2),t("steel",.013,.013,.92,i*.85,.55,-.28),e("dark",.05,.03,.34,i*.9,.72,-.05),t("steel",.012,.012,.5,i*.85,.3,.3,-.3)}e("cloth",.48,.02,.44,0,.48,0,0,0,0,[.2,.2,.22]),e("cloth",.48,.42,.02,0,.76,-.27,-.05,0,0,[.2,.2,.22]);for(let i of[-.13,.13])e("steel",.14,.015,.2,i,.12,.44,.3)},generator(n){let{b:e,c:t}=n;e("metal",2,.14,1.05,0,.07,0),n.r("metal",1.2,.8,.8,.05,-.3,.6,0,0,0,0,[.55,.7,.5]),t("steel",.36,.36,.6,.6,.58,0,0,Math.PI/2);for(let i=0;i<7;i++)e("dark",.02,.5,.82,-.75+i*.14,.62,0);t("metal",.06,.06,1.7,-.6,1.75,-.2),t("steel",.12,.12,.5,-.6,1.3,-.2),e("metal",.4,.4,.3,.55,1.16,-.1)},barrel(n,e){let t=e()<.5?[.9,.5,.3]:[.5,.65,.75];n.c("metal",.29,.29,.88,0,.44,0,0,0,t,20);for(let i of[.02,.3,.6,.87])n.g("metal",new Ti(.292,.012,6,24),0,i,0,Math.PI/2)},locker(n){let{b:e}=n,t=[.7,.82,.85];e("metal",.03,2,.58,-.385,1,0,0,0,0,t),e("metal",.03,2,.58,.385,1,0,0,0,0,t),e("metal",.8,.03,.58,0,1.99,0,0,0,0,t),e("metal",.8,2,.02,0,1,-.28,0,0,0,t),e("metal",.76,1.92,.02,0,1,.28,0,0,0,t);for(let i=0;i<6;i++)e("dark",.42,.014,.012,0,1.52+i*.045,.288);e("steel",.03,.16,.04,.3,1.02,.3),e("plain",.14,.07,.005,0,1.4,.292,0,0,0,[.5,.45,.3])}};function jp(n,e){let t=new Jt,i=new Zc,{N:s,g:r}=n,o=(d,u)=>d<0||u<0||d>=s||u>=s?0:r[u*s+d],a={group:t,doors:[],items:[],nodes:[],L:n},c=d=>{let u=n.roomAt[d];if(u<0)return"paint";let m=n.rooms[u].kind;return{bath:"tile",surgery:"tile",morgue:"tile",tech:"concrete",storage:"concrete"}[m]||"paint"},l=d=>{let u=n.roomAt[d];return u>=0&&["tech","storage","morgue"].includes(n.rooms[u].kind)?"concrete":"floor"},h=n.mod==="red"?[1,.92,.88]:[1,1,1];for(let d=0;d<s;d++)for(let u=0;u<s;u++){let m=d*s+u,v=r[m];if(v===0)continue;let A=u*2.2,S=d*2.2,R=A+2.2,b=S+2.2,_=v===4,T=(I,N)=>[I,N];i.quad(_?"steel":l(m),[A,0,b],[R,0,b],[R,0,S],[A,0,S],[0,1,0],[T(A,-b),T(R,-b),T(R,-S),T(A,-S)],_?[.35,.35,.35]:h),i.quad(_?"steel":v===2||n.roomAt[m]>=0&&c(m)!=="concrete"?"ceil":"concrete",[A,2.9,S],[R,2.9,S],[R,2.9,b],[A,2.9,b],[0,-1,0],[T(A,S),T(R,S),T(R,b),T(A,b)],h);let M=_?"steel":v===3?"paint":c(m),C=[o(u+1,d),o(u,d+1),o(u-1,d),o(u,d-1)],D=[[[R,S],[R,b],[-1,0,0]],[[R,b],[A,b],[0,0,-1]],[[A,b],[A,S],[1,0,0]],[[A,S],[R,S],[0,0,1]]],P=M==="paint"?"wood":M==="concrete"?null:"metal";C.forEach((I,N)=>{if(I!==0)return;let[O,G,H]=D[N],j=N%2?O[0]:O[1],V=N%2?G[0]:G[1];i.quad(M,[O[0],0,O[1]],[G[0],0,G[1]],[G[0],2.9,G[1]],[O[0],2.9,O[1]],H,[T(j,0),T(V,0),T(V,2.9),T(j,2.9)],_?[.5,.5,.5]:h);let Z=(O[0]+G[0])/2+H[0]*.012,Y=(O[1]+G[1])/2+H[2]*.012,re=N%2?0:Math.PI/2;P&&!_&&i.geo(P,Tn(2.2,.11,.024),pn(Z,.055,Y,0,re),[.45,.42,.4]),v===2&&N<2&&(i.geo("metal",dr(.045,.045,2.2,10,!0),pn(Z+H[0]*.1,2.9-.16,Y+H[2]*.1,N%2?0:Math.PI/2,0,N%2?Math.PI/2:0),[.9,.8,.7]),i.geo("steel",dr(.022,.022,2.2,8,!0),pn(Z+H[0]*.06,2.9-.29,Y+H[2]*.06,N%2?0:Math.PI/2,0,N%2?Math.PI/2:0),[.5,.4,.35]),(u+d)%2&&i.geo("steel",Tn(.03,.26,.16),pn(Z+H[0]*.06,2.9-.2,Y+H[2]*.06,0,re+Math.PI/2))),v===2&&(u*7+d*3)%5===0&&i.geo("wood",Tn(2.2,.14,.035),pn(Z+H[0]*.02,.95,Y+H[2]*.02,0,re),[.8,.8,.8])})}for(let d of n.doors){let u=pn(d.wx,0,d.wz,0,d.axis===0?Math.PI/2:0),m=(M,C,D,P,I,N,O,G)=>i.geo(M,Tn(C,D,P),u.clone().multiply(pn(I,N,O)),G),v=2.2/2-.55,A="paint";for(let M of[-1,1])m(A,v,2.9,.28,M*(.55+v/2),2.9/2,0),m("metal",.07,2.15,.34,M*.55,1.075,0,[.5,.55,.5]);m(A,1.1,2.9-2.15,.28,0,2.15+(2.9-2.15)/2,0),m("metal",1.17,.07,.34,0,2.15,0,[.5,.55,.5]);let S=new Jt;S.position.set(d.axis===0?d.wx:d.wx-.51,0,d.axis===0?d.wz+.51:d.wz);let R=d.axis===0?Math.PI/2:0,b=new Zc,_=(M,C,D,P,I,N=0,O=0,G)=>b.geo(M,C,pn(D,P,I,N,0,O),G,{x:0,z:0}),T=d.metal?"metal":"wood";if(d.metal){_(T,Tn(1.02,2.1,.05),.51,1.06,0);for(let M of[-.03,.03])_("steel",Tn(.9,.3,.008),.51,.2,M),_("dark",Tn(.3,.4,.006),.51,1.6,M)}else{_(T,Tn(1.02,1.35,.045),.51,.69,0),_(T,Tn(1.02,.18,.045),.51,2.02,0);for(let M of[.14,.88])_(T,Tn(.28,.57,.045),M,1.645,0);for(let M of[-.026,.026])_("wood",Tn(.7,.5,.01),.51,.42,M,0,0,[.8,.8,.8]);for(let M=0;M<3;M++)_("steel",dr(.006,.006,.57,6),.37+M*.14,1.645,0)}for(let M of[-.06,.06])_("steel",dr(.012,.012,.07,8),.93,1.02,M*.8,Math.PI/2),_("steel",Tn(.13,.02,.02),.88,1.02,M*1.3);b.build(S,e),S.rotation.y=R,t.add(S),a.doors.push({piv:S,b0:R,a:d.open?1:0,D:d}),S.rotation.y=R+(d.open?1.75:0)}for(let d of n.props){let u=pn(d.x,0,d.z,0,d.ry),m=ru(d.s);d.type==="chair"&&m()<.3&&u.multiply(pn(0,.2,0,-Math.PI/2,m()*3));let A=(S,R,b,_,T,M=0,C=0,D=0,P)=>i.geo(S,R,u.clone().multiply(pn(b,_,T,M,C,D)),P,d);Vy[d.type]({b:(S,R,b,_,T,M,C,D,P,I,N)=>A(S,Tn(R,b,_),T,M,C,D,P,I,N),r:(S,R,b,_,T,M,C,D,P,I,N,O)=>A(S,Hy(R,b,_,T),M,C,D,P,I,N,O),c:(S,R,b,_,T,M,C,D,P,I,N)=>A(S,dr(R,b,_,N),T,M,C,D,0,P,I),g:(S,R,b,_,T,M,C)=>A(S,R,b,_,T,M,C)},m)}{let d=n.elev,u=d.z+2.2/2;for(let m of[-1,1])i.geo("steel",Tn(.4,2.9,.3),pn(d.x+m*.9,2.9/2,u+.02),[.6,.6,.6]),i.geo("steel",Tn(.36,2.3,.06),pn(d.x+m*.85,1.15,u-.16)),i.geo("steel",dr(.02,.02,2.2-.3,8),pn(d.x+m*1.02,1,d.z,Math.PI/2));i.geo("steel",Tn(2.2,2.9-2.3,.3),pn(d.x,2.3+(2.9-2.3)/2,u+.02),[.6,.6,.6]),a.sign=cu("V\xDDTAH","#7dffb0"),a.sign.position.set(d.x,2.55,u+.185),t.add(a.sign)}i.build(t,e);let f=n.lamps.length,p=new er(new Qt(1.15,.035,.07),new Sn,f),g=new er(new Qt(1.25,.05,.2),e.steel.clone(),f);g.material.vertexColors=!1,n.lamps.forEach((d,u)=>{let m=d.ax?0:Math.PI/2;p.setMatrixAt(u,pn(d.x,2.9-.085,d.z,0,m)),g.setMatrixAt(u,pn(d.x,2.9-.035,d.z,0,m)),p.setColorAt(u,new We(0,0,0))}),p.frustumCulled=g.frustumCulled=!1,t.add(p,g),a.tube=p;let x=new di(1,1);for(let d of n.decals){let u=new pt(x,e.blood[d.w>=0?2+(d.k&1):d.k&1]);if(d.w<0)u.rotation.set(-Math.PI/2,0,d.a),u.position.set(d.x,.006,d.z);else{let[m,v]=In[d.w];u.position.set(d.x+m*(2.2/2-.012),d.oy,d.z+v*(2.2/2-.012)),u.rotation.y=Math.atan2(-m,-v)}u.scale.setScalar(d.s),u.receiveShadow=!0,u.renderOrder=1,t.add(u)}if(n.mod==="flood"){let d=new pt(new di(s*2.2,s*2.2),new Yt({color:725520,roughness:.05,metalness:.2,transparent:!0,opacity:.72,normalMap:e.concrete.normalMap.clone(),normalScale:new Fe(.35,.35)}));d.material.normalMap.repeat.set(s,s),d.material.normalMap.needsUpdate=!0,d.rotation.x=-Math.PI/2,d.position.set(s*2.2/2,.07,s*2.2/2),d.receiveShadow=!0,t.add(d),a.water=d}for(let d of n.items){let u=lu(d.type,e);u.position.set(d.x,d.y,d.z),u.rotation.y=d.ry,t.add(u),a.items.push(u)}for(let d of n.nodes){let u=Gy(d.type,e,n);u.position.set(d.x,0,d.z),u.rotation.y=d.ry,t.add(u),a.nodes.push(u)}return t.traverse(d=>{d.isMesh&&!d.matrixAutoUpdate&&d.updateMatrix()}),a.dispose=()=>{t.traverse(d=>{d.geometry&&d.geometry!==x&&d.geometry.dispose()}),t.removeFromParent()},a}function cu(n,e,t=.7){let i=document.createElement("canvas");i.width=256,i.height=64;let s=i.getContext("2d");s.font="600 44px Bahnschrift, Arial Narrow, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(n,128,34);let r=new gs(i);return r.colorSpace=ln,new pt(new di(t,t/4),new Sn({map:r,transparent:!0,depthWrite:!1}))}var sn=(n,e,t=0,i=0,s=0,r=0,o=0,a=0)=>{let c=new pt(n,e);return c.position.set(t,i,s),c.rotation.set(r,o,a),c.castShadow=c.receiveShadow=!0,c},En=(n,e=.5,t=0,i=0,s=1)=>new Yt({color:n,roughness:e,metalness:t,emissive:i,emissiveIntensity:s});function lu(n){let e=new Jt,t=(s,r,o,a=0,c=14)=>{let l=sn(new kt(s,s,r,c),o,0,a,0);return e.add(l),l},i=s=>e.children.forEach(r=>{let o=r.position.y;r.position.set(o,s,0),r.rotation.z=Math.PI/2});if(n==="fuse"&&(t(.045,.16,En(14208432,.3,0,16752688,.12)),t(.05,.04,En(11563066,.25,.9),.09),t(.05,.04,En(11563066,.25,.9),-.09),i(.05)),n==="battery")for(let s of[-.03,.03]){let r=sn(new kt(.022,.022,.09,12),En(1845792,.4,.3,2162528,.04),0,.024,s,0,0,Math.PI/2),o=sn(new kt(.0225,.0225,.03,12),En(12615728,.3,.8),.035,.024,s,0,0,Math.PI/2);e.add(r,o)}if(n==="medkit"&&e.add(sn(new So(.3,.11,.2,3,.02),En(12170404,.5),0,.055,0),sn(new Qt(.11,.004,.035),En(10490896,.5,0,16719888,.15),0,.112,0),sn(new Qt(.035,.004,.11),En(10490896,.5,0,16719888,.15),0,.112,0)),n==="flare"&&(t(.018,.2,En(10230290,.55,0,16719888,.1)),t(.02,.03,En(2236962,.6),.11),i(.02)),n==="bottle"){let s=new Yt({color:2047270,roughness:.08,transparent:!0,opacity:.75});e.add(sn(new Zr([[0,0],[.036,0],[.038,.02],[.038,.15],[.014,.2],[.014,.26],[.017,.265]].map(r=>new Fe(...r)),16),s))}return n==="file"&&e.add(sn(new Qt(.23,.015,.31),En(9072450,.8,0,16760928,.035),0,.008,0),sn(new Qt(.21,.012,.29),En(12103834,.9),.01,.02,.005,0,.06)),e}function Gy(n,e,t){let i=new Jt,s=r=>{let o=e[r].clone();return o.vertexColors=!1,o};if(n==="panel"){i.add(sn(new Qt(.9,1.2,.16),s("metal"),0,1.4,0)),i.add(sn(new Qt(.74,1,.02),En(1315855,.7),0,1.4,.075)),i.slots=[];for(let r=0;r<t.need;r++){let o=-.24+r%3*.24,a=1.62-(r/3|0)*.36;i.add(sn(new Qt(.13,.24,.03),s("steel"),o,a,.09));let c=sn(new kt(.035,.035,.18,12),En(14208432,.3,0,16752688,1.6),o,a,.13);c.visible=!1,i.add(c),i.slots.push(c)}}if(n==="valve"){i.add(sn(new kt(.09,.09,2.9,14),s("metal"),0,2.9/2,0)),i.add(sn(new kt(.12,.12,.12,14),s("steel"),0,1.25,0)),i.add(sn(new kt(.03,.03,.22,10),s("steel"),0,1.25,.12,Math.PI/2));let r=new Jt,o=En(9182226,.45,.4,16719888,.06);r.add(sn(new Ti(.17,.018,10,28),o));for(let a=0;a<3;a++)r.add(sn(new kt(.011,.011,.33,8),o,0,0,0,0,0,a*Math.PI/3));r.position.set(0,1.25,.22),i.add(r),i.wheel=r}if(n==="candle"){let r=En(12101768,.6,0,16744496,.05);i.fl=[];for(let a=0;a<7;a++){let c=a*2.4,l=a?.1+a*.028:0,h=.12+a*37%11*.017,f=Math.cos(c)*l,p=Math.sin(c)*l;i.add(sn(new kt(.026,.031,h,10),r,f,h/2,p));let g=new pt(new fi(.013,8,8),new Sn({color:new We(9,4.2,1.2)}));g.scale.y=2.3,g.position.set(f,h+.035,p),g.visible=!1,i.add(g),i.fl.push(g)}let o=new pt(new Jr(.5,.53,40),new Yt({color:4851974,roughness:.3,side:2}));o.rotation.x=-Math.PI/2,o.position.y=.008,i.add(o)}return i}function Wy(n,e,t,i,s){let r=Math.ceil((i[0]-t[0])/s)+1,o=Math.ceil((i[1]-t[1])/s)+1,a=Math.ceil((i[2]-t[2])/s)+1,c=new Float32Array(r*o*a).fill(9),l=(d,u,m)=>{let v=Math.max(m-Math.abs(d-u),0)/m;return Math.min(d,u)-v*v*m*.25};for(let d of n){let[u,m,v]=d.a,[A,S,R]=d.b,b=Math.max(d.ra,d.rb)*(d.sz>1?d.sz:1)+.1,_=A-u,T=S-m,M=R-v,C=_*_+T*T+M*M||1e-9,D=[Math.min(u,A)-b,Math.min(m,S)-b,Math.min(v,R)-b],P=[Math.max(u,A)+b,Math.max(m,S)+b,Math.max(v,R)+b],I=(N,O,G)=>Math.max(0,Math.min(G-1,Math.round((N-t[O])/s)));for(let N=I(D[2],2,a);N<=I(P[2],2,a);N++)for(let O=I(D[1],1,o);O<=I(P[1],1,o);O++)for(let G=I(D[0],0,r);G<=I(P[0],0,r);G++){let H=t[0]+G*s-u,j=t[1]+O*s-m,V=t[2]+N*s-v,Z=Math.max(0,Math.min(1,(H*_+j*T+V*M)/C)),Y=H-_*Z,re=j-T*Z,Ce=(V-M*Z)/(d.sz||1),J=(Math.sqrt(Y*Y+re*re+Ce*Ce)-(d.ra+(d.rb-d.ra)*Z))*(d.sz<1?d.sz:1),fe=(N*o+O)*r+G;c[fe]=l(c[fe],J,d.k||.05)}}for(let d of e){let u=d.r*1.6+.05;for(let m=0;m<a;m++){let v=t[2]+m*s-d.p[2];if(!(Math.abs(v)>u))for(let A=0;A<o;A++){let S=t[1]+A*s-d.p[1];if(!(Math.abs(S)>u*1.6))for(let R=0;R<r;R++){let b=t[0]+R*s-d.p[0];if(Math.abs(b)>u*1.6)continue;let _=(m*o+A)*r+R,T=Math.hypot(b/(d.sx||1),S/(d.sy||1),v)-d.r;c[_]=-l(-c[_],T,.02)}}}}let h=[],f=new Int32Array(r*o*a).fill(-1),p=[],g=(d,u,m)=>(m*o+u)*r+d;for(let d=0;d<a-1;d++)for(let u=0;u<o-1;u++)for(let m=0;m<r-1;m++){let v=0;for(let _=0;_<8;_++)c[g(m+(_&1),u+(_>>1&1),d+(_>>2))]<0&&(v|=1<<_);if(!v||v===255)continue;let A=0,S=0,R=0,b=0;for(let _=0;_<8;_++)for(let T of[1,2,4]){if(_&T)continue;let M=_|T;if((v>>_&1)===(v>>M&1))continue;let C=c[g(m+(_&1),u+(_>>1&1),d+(_>>2))],D=c[g(m+(M&1),u+(M>>1&1),d+(M>>2))],P=C/(C-D);A+=(_&1)+(T===1?P:0),S+=(_>>1&1)+(T===2?P:0),R+=(_>>2)+(T===4?P:0),b++}f[g(m,u,d)]=h.length/3,h.push(t[0]+(m+A/b)*s,t[1]+(u+S/b)*s,t[2]+(d+R/b)*s)}let x=(d,u,m,v,A)=>{d<0||u<0||m<0||v<0||(A?p.push(d,u,m,d,m,v):p.push(d,m,u,d,v,m))};for(let d=1;d<a-1;d++)for(let u=1;u<o-1;u++)for(let m=1;m<r-1;m++){let v=c[g(m,u,d)]<0;v!==c[g(m+1,u,d)]<0&&x(f[g(m,u-1,d-1)],f[g(m,u,d-1)],f[g(m,u,d)],f[g(m,u-1,d)],v),v!==c[g(m,u+1,d)]<0&&x(f[g(m-1,u,d-1)],f[g(m-1,u,d)],f[g(m,u,d)],f[g(m,u,d-1)],v),v!==c[g(m,u,d+1)]<0&&x(f[g(m-1,u-1,d)],f[g(m,u-1,d)],f[g(m,u,d)],f[g(m-1,u,d)],v)}return{P:h,I:p}}var Xy={listener:{h:2.12,sh:.2,arm:1.02,leg:1.02,th:.78,head:.105,chest:.135,belly:.085,hand:.2,neck:.16,ribs:1,col:[.5,.41,.35],rough:.42,bump:1},doll:{h:1.72,sh:.165,arm:.68,leg:.8,th:.85,head:.105,chest:.105,belly:.08,hand:.12,neck:.1,skirt:1,col:[.68,.64,.58],rough:.2,bump:.12,por:1},crawler:{h:1.7,sh:.19,arm:.92,leg:.9,th:.68,head:.1,chest:.125,belly:.07,hand:.19,neck:.14,ribs:1,col:[.3,.29,.29],rough:.3,bump:1.2},moth:{h:2,sh:.18,arm:1.05,leg:.85,th:.6,head:.095,chest:.12,belly:.07,hand:.24,neck:.13,ribs:1,col:[.15,.145,.16],rough:.6,bump:1.4},orderly:{h:2.18,sh:.3,arm:.92,leg:.98,th:1.6,head:.15,chest:.23,belly:.24,hand:.14,neck:.1,sack:1,col:[.42,.34,.28],rough:.6,bump:.7},human:{h:1.78,sh:.19,arm:.7,leg:.86,th:1.2,head:.108,chest:.15,belly:.13,hand:.11,neck:.09,cloth:1,col:[.4,.3,.24],rough:.75,bump:.5}},Zp={};function qy(n){let e=Xy[n],t=[],i=[],s=[],r=(P,I,N,O,G)=>(t.push({n:P,p:I,x:N,y:O,z:G}),P),o=(P,I,N,O,G=O,H,j)=>i.push({bone:P,a:I,b:N,ra:O,rb:G,k:H,sz:j}),a=P=>{P(1,"L"),P(-1,"R")},c=e.leg+.06,l=e.h-c-e.neck-e.head*2.4,h=c+l*.62,f=c+l*.95,p=c+l+0,g=p+e.neck,x=e.th,d=e.head;if(r("hips",null,0,c,0),r("spine","hips",0,c+l*.3,0),r("chest","spine",0,h,-.01),r("neck","chest",0,p,-.01),r("head","neck",0,g,.02),o("hips",[-.07*Math.sqrt(x),c,0],[.07*Math.sqrt(x),c,0],e.belly*1.05),o("spine",[0,c+.04,0],[0,h-.06,0],e.belly,e.belly*.95,.08),o("chest",[0,h,0],[0,f-.05,-.01],e.chest,e.chest*.9,.09,.8),a(P=>o("chest",[P*e.chest*.45,h+.02,0],[P*e.sh*.7,f-.04,-.01],e.chest*.72,e.chest*.55,.06,.85)),e.ribs)for(let P=0;P<5;P++)a(I=>{let N=h-.09+P*.052,O=e.chest*(1.12-P*.03);o("chest",[I*O*1.02,N+.02,-.02],[I*O*.55,N-.012,e.chest*.86],.0095,.0095,.022)});if(e.ribs)for(let P=0;P<9;P++)o(P<4?"spine":"chest",[0,c+.06+P*l*.1,-e.belly*(P<4?1:1.25)],[0,c+.075+P*l*.1,-e.belly*(P<4?1.15:1.45)],.013,.01,.025);a(P=>o("chest",[P*.03,f+.01,.05],[P*e.sh,f+.015,0],.017*Math.sqrt(x),.02*Math.sqrt(x),.04)),o("neck",[0,f-.02,-.02],[0,g+.02,.01],.044*Math.sqrt(x)+(e.sack?.06:0),.038*Math.sqrt(x)+(e.sack?.05:0),.05);let u=g+d*1.05,m=.035;if(o("head",[0,u+d*.15,m-d*.12],[0,u+d*.1,m+d*.06],d*.95,d*.86,.04),o("head",[0,u-d*.5,m+d*.2],[0,u-d*.85,m+d*.42],d*.6,d*.42,.05),e.sack||(a(P=>o("head",[P*d*.55,u-d*.12,m+d*.62],[P*d*.75,u-d*.02,m+d*.2],d*.16,d*.14,.035)),o("head",[0,u+d*.12,m+d*.84],[0,u-d*.22,m+d*1.02],d*.09,d*.15,.03),a(P=>o("head",[P*d*.12,u+d*.22,m+d*.82],[P*d*.62,u+d*.2,m+d*.66],d*.12,d*.1,.03))),n==="listener"?(s.push({p:[0,u-d*.62,m+d*1],r:d*.42,sx:.85,sy:1.75}),a(P=>s.push({p:[P*d*.36,u+d*.04,m+d*1.06],r:d*.16,sx:1.2})),a(P=>o("head",[P*d*.92,u+d*.25,m-d*.1],[P*d*1.35,u+d*.75,m-d*.5],d*.2,d*.1,.03,.5))):!e.sack&&n!=="human"?(a(P=>s.push({p:[P*d*.37,u+d*.02,m+d*.95],r:d*(n==="doll"?.2:.25),sx:1.1})),s.push({p:[0,u-d*.68,m+d*1],r:d*(n==="doll"?.12:.27),sx:n==="doll"?2.1:1.35,sy:n==="doll"?.6:1.2})):n==="human"&&o("head",[0,u+d*.3,m-d*.15],[0,u+d*.32,m],d*1.08,d*.98,.015),e.sack&&(o("head",[0,u+d*.5,m-.02],[0,u-d*.8,m+.02],d*.85,d*1.12,.05),o("head",[-.05,g-.02,.02],[.05,g-.02,.02],d*.85,d*.85,.03),a(P=>s.push({p:[P*d*.4,u+d*.15,m+d*1.08],r:d*.15,sy:1.2})),s.push({p:[0,u-d*.55,m+d*1.22],r:d*.13,sx:3})),a((P,I)=>{let O=P*e.sh,G=e.arm*.48,H=e.arm-G,j=Math.sin(.5)*P,V=-Math.cos(.5),Z=[O+j*G,f+V*G,0],Y=[Z[0]+j*H,Z[1]+V*H,0],re=.036*x;r("ua"+I,"chest",O,f,0),r("la"+I,"ua"+I,...Z),r("ha"+I,"la"+I,...Y),o("ua"+I,[O,f,0],[O+j*.1,f+V*.1,0],re*1.45,re*1.2,.06),o("ua"+I,[O,f,0],Z,re*1.1,re*.85,.04),o("la"+I,Z,[Z[0]+j*H*.35,Z[1]+V*H*.35,0],re*.95,re*1,.03),o("la"+I,Z,Y,re*.95,re*.62,.03);let Ce=e.hand,J=-V*P,fe=j*P;o("ha"+I,Y,[Y[0]+j*Ce*.4,Y[1]+V*Ce*.4,0],.024*Math.sqrt(x),.03*Math.sqrt(x),.02,1.3);for(let Ye=0;Ye<4;Ye++){let Ct=(Ye-1.5)*.021*Math.sqrt(x),Xe=[Y[0]+j*Ce*.42,Y[1]+V*Ce*.42,Ct],U=[Y[0]+j*Ce*.78+(n==="human"?0:J*.012*P),Y[1]+V*Ce*.78,Ct*1.3+.004],ee=[U[0]+j*Ce*.42-J*P*.015,U[1]+V*Ce*.42,Ct*1.45+.012];o("ha"+I,Xe,U,.0105,.0095,.01),o("ha"+I,U,ee,.0095,.0062,.008)}o("ha"+I,[Y[0]+j*Ce*.1,Y[1]+V*Ce*.1,.02],[Y[0]+j*Ce*.5,Y[1]+V*Ce*.5,.062],.012,.008,.012);let de=P*.085*Math.max(1,Math.sqrt(x)*.95),Re=.06+e.leg*.5,ue=.052*x;r("ul"+I,"hips",de,c-.01,0),r("ll"+I,"ul"+I,de,Re,.01),r("fo"+I,"ll"+I,de,.07,0),o("ul"+I,[de,c-.03,0],[de,Re,.01],ue*1.25,ue*.8,.05),o("ll"+I,[de,Re+.01,.018],[de,Re-.02,.016],ue*.85,ue*.8,.03),o("ll"+I,[de,Re,.01],[de,Re-.14,-.012],ue*.75,ue*.85,.03),o("ll"+I,[de,Re-.1,-.008],[de,.08,0],ue*.8,ue*.5,.03),o("fo"+I,[de,.05,-.03],[de,.035,.13],.034,.026,.03),n==="human"&&o("fo"+I,[de,.05,-.03],[de,.045,.15],.05,.045,.03)}),e.skirt)for(let P=0;P<26;P++){let I=P/26*6.283,N=Math.cos(I),O=Math.sin(I),G=P%2?1:.88;o("hips",[N*.07,c+.1,O*.06],[N*.235*G,.3+Math.sin(P*5)*.03,O*.22*G],.034,.03,.035)}e.cloth&&(o("chest",[0,c+.05,0],[0,f-.06,-.01],.15,.16,.05,.82),a((P,I)=>{}),o("chest",[0,h-.1,-.17],[0,f-.06,-.17],.085,.085,.025));let v=n==="orderly"?.018:.0135,A=e.sh+e.arm*.55+e.hand+.08,{P:S,I:R}=Wy(i,s,[-A,-.02,-.34],[A,e.h+.22,.36],v),b=S.length/3,_=new Uint16Array(b*4),T=new Float32Array(b*4),M=new Float32Array(b*3),C=Object.fromEntries(t.map((P,I)=>[P.n,I]));for(let P=0;P<b;P++){let I=S[P*3],N=S[P*3+1],O=S[P*3+2],G=new Map;for(let Y of i){let re=[Y.b[0]-Y.a[0],Y.b[1]-Y.a[1],Y.b[2]-Y.a[2]],Ce=re[0]**2+re[1]**2+re[2]**2||1e-9,J=Math.max(0,Math.min(1,((I-Y.a[0])*re[0]+(N-Y.a[1])*re[1]+(O-Y.a[2])*re[2])/Ce)),fe=Math.max(0,Math.hypot(I-Y.a[0]-re[0]*J,N-Y.a[1]-re[1]*J,O-Y.a[2]-re[2]*J)-(Y.ra+(Y.rb-Y.ra)*J)),de=1/(fe+.012)**4,Re=C[Y.bone];G.get(Re)>de||G.set(Re,de)}let H=[...G].sort((Y,re)=>re[1]-Y[1]).slice(0,4),j=H.reduce((Y,re)=>Y+re[1],0);H.forEach(([Y,re],Ce)=>{_[P*4+Ce]=Y,T[P*4+Ce]=re/j});let V=[...e.col],Z=1;for(let Y of s){let re=Math.hypot((I-Y.p[0])/(Y.sx||1),(N-Y.p[1])/(Y.sy||1),O-Y.p[2])/Y.r;if(re<1.75){let Ce=Math.max(0,Math.min(1,(re-.95)/.7));Z*=.03+.97*Ce,n!=="doll"&&n!=="orderly"&&(V[1]*=.6+.4*Ce,V[2]*=.55+.45*Ce)}}if(e.skirt&&N<f+0&&N>.28&&Math.abs(I)<.3+0&&[...G.keys()].length&&!/^[lhu][ae]/.test(t[H[0][0]].n)&&!/a[LR]/.test(t[H[0][0]].n)&&(V=[.36,.34,.29],Math.sin(I*19+N*7)*Math.sin(N*13-I*5)>.45&&(V=[.2,.05,.035])),e.sack){let Y=t[H[0][0]].n;Y==="head"||Y==="neck"?V=[.3,.25,.17]:O>.02&&N>.5&&N<f&&Math.abs(I)<.33&&!/a[LR]|h[a]/.test(Y)?(V=[.36,.35,.31],Math.sin(I*11+1)*Math.sin(N*7)+Math.sin(I*23+N*17)*.3>.3&&(V=[.2,.03,.02])):/^ul|^ll|^fo|hips/.test(Y)?V=[.1,.1,.11]:/^ua|chest|spine/.test(Y)&&(V=[.24,.27,.26])}if(e.cloth){let Y=t[H[0][0]].n;Y==="head"?(N>u+d*.12||O<m)&&(V=[.05,.05,.055]):/^h/.test(Y)&&Y!=="hips"?V=[.06,.055,.05]:/^fo/.test(Y)?V=[.04,.035,.03]:/^ul|^ll|hips/.test(Y)?V=[.09,.1,.12]:V=[-1,-1,-1]}if(n==="listener"||n==="crawler"){let Y=t[H[0][0]].n;/^ha/.test(Y)&&(V[0]*=.5,V[1]*=.35,V[2]*=.32),Y==="head"&&N<u-d*.5&&(V[0]*=.8,V[1]*=.5,V[2]*=.45)}M.set(V[0]<0?V:V.map(Y=>Math.max(.006,Y*Y*1.05)*Z),P*3)}let D=new Nt;return D.setAttribute("position",new at(S,3)),D.setAttribute("rest",new at(S.slice(),3)),D.setAttribute("color",new dn(M,3)),D.setAttribute("skinIndex",new dn(_,4)),D.setAttribute("skinWeight",new dn(T,4)),D.setIndex(R),D.computeVertexNormals(),{g:D,B:t,s:e,hy:u,hr:d,hz:m,hip:c}}function Yy(n,e={}){let t=new Yt({vertexColors:!0,roughness:n.rough,metalness:0,...e});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rest; varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=rest;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; float hB; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float nA=n3(vRest*11.),nB=n3(vRest*38.),nC=n3(vRest*130.); float vein=1.-smoothstep(.0,.06,abs(n3(vRest*vec3(15.,9.,15.)+nA*1.5)-.5));
${n.por?"float cr=1.-smoothstep(.0,.014,abs(n3(vRest*8.+nB*.25)-.5)); diffuseColor.rgb*=(.85+.2*nA)*(1.-cr*.85); hB=-cr*.004; float dA=smoothstep(.55,.8,nA); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.45,.36,.25),dA*.7);":`diffuseColor.rgb*=.5+.55*nA+.45*nB; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.35,.4),vein*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.012,.008),smoothstep(.72,.8,nA*.75+nB*.25)*.8); hB=(nB*.006+nC*.0016+vein*.002)*${n.bump.toFixed(2)};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(nB-.5)*.35,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1)*faceDirection;vec3 gr=sign(dt)*(dFdx(hB)*R1+dFdy(hB)*R2);normal=normalize(abs(dt)*normal-gr);}`)},t.customProgramCacheKey=()=>"skin"+(n.por?"p":n.bump),t}var Eo={};function hu(n){Zp[n]||=qy(n)}function wo(n,e){hu(n);let t=Zp[n],i=new Jt,s={},r=t.B.map(x=>{let d=new Qs;d.name=x.n,s[x.n]=d;let u=x.p&&t.B.find(m=>m.n===x.p);return d.position.set(x.x-(u?u.x:0),x.y-(u?u.y:0),x.z-(u?u.z:0)),u&&s[x.p].add(d),d}),o=t.g;if(e){o=t.g.clone();let x=o.attributes.color,d=new We(e);for(let u=0;u<x.count;u++)x.getX(u)<0&&x.setXYZ(u,d.r,d.g,d.b)}let a=new Vr(o,Eo[n]||=Yy(t.s,n==="moth"?{side:Nn}:{}));a.add(s.hips),a.updateMatrixWorld(!0),a.bind(new Gr(r)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a);let c=s.head,l=t.B.find(x=>x.n==="head"),h=(x,d,u,m,v,A=0,S=0)=>{let R=new pt(x,d);return R.position.set(u,m-l.y,v-l.z),R.rotation.set(A,0,S),c.add(R),R},{hy:f,hr:p,hz:g}=t;if(n==="listener"||n==="crawler"){let x=Eo.teeth||=new Yt({color:9273696,roughness:.25}),d=new tr(p*.05,p*.3,5),u=n==="listener",m=p*(u?.32:.3),v=p*(u?.62:.28);for(let A=0;A<18;A++){let S=A/18*6.283;Math.abs(Math.sin(S))<.3||h(d,x,Math.cos(S)*m,f-p*.64+Math.sin(S)*v,g+p*(u?.84:.92)-Math.abs(Math.sin(S))*p*.1,0,S+Math.PI/2)}}if(n==="crawler"||n==="moth"||n==="orderly"){let x={crawler:[2.2,2.1,1.5],moth:[3.5,3.8,4.5],orderly:[2.2,.5,.1]}[n];i.eyes=[-1,1].map(d=>h(new fi(p*(n==="crawler"?.1:.055),10,10),new Sn({color:new We(...x)}),d*p*(n==="orderly"?.4:.37),f+p*(n==="orderly"?.15:.02),g+p*(n==="orderly"?1:.78)))}if(n==="doll"){let x=Eo.hair||=new Yt({color:723208,roughness:.5,side:2});for(let u=0;u<46;u++){let m=-2.5+u/45*5,v=p*(1+u%3*.05),A=.3+u*7%5*.04,S=new kt(.012,.003,A,5);S.translate(0,-A/2,0);let R=h(S,x,Math.sin(m)*v*.9,f+p*.55,g-p*.1-Math.cos(m)*v*.85);R.rotation.set(-Math.cos(m)*.12,0,Math.sin(m)*.1),R.castShadow=!0}let d=h(new fi(p*1.06,20,12,0,6.3,0,1.35),x,0,f+p*.15,g-p*.1,-.35);d.castShadow=!0}if(n==="moth"){let x=Eo.shroud||=(()=>{let d=new Yt({color:789518,roughness:.9,side:2});return d.userData.t={value:0},d.onBeforeCompile=u=>{u.uniforms.uT=d.userData.t,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv; float k=1.-uv.y; transformed.z+=sin(uT*2.3+k*5.+position.x*9.)*.13*k; transformed.x+=sin(uT*1.7+k*4.+position.z*7.)*.09*k;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU; float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(nn(vU*vec2(9.,5.))*.6+nn(vU*vec2(34.,14.))*.4+vU.y*.62<.5+pow(abs(vU.x-.5)*2.,2.)*.62+smoothstep(.82,1.,vU.y)*.4) discard;`)},d})();for(let d=0;d<9;d++){let u=d/9*6.283,m=new di(.42,1.5,6,18);m.translate(0,-.75,.1);let v=new pt(m,x);v.position.y=.12,v.rotation.y=u,v.rotation.x=.1,v.castShadow=!0,s[d%2?"chest":"spine"].add(v)}["ulL","ulR"].forEach(d=>s[d].scale.setScalar(.01))}if(n==="orderly"){let x=new Jt,d=new Yt({color:2762016,roughness:.5,metalness:.8}),u=(A,S)=>{let R=new pt(A,d);R.position.y=S,x.add(R)};u(new kt(.07,.08,.04,12),-.34),u(new tr(.08,.07,12),-.1),u(new Ti(.05,.006,6,16),-.03);for(let A=0;A<4;A++){let S=new pt(new kt(.005,.005,.2,5),d);S.position.set(Math.cos(A*1.57)*.062,-.22,Math.sin(A*1.57)*.062),x.add(S)}let m=new pt(new fi(.028,10,10),new Sn({color:new We(12,3.2,.7)}));m.scale.y=1.5,m.position.y=-.24,x.add(m);let v=new Jt;v.position.set(-.07,-.12,0),v.add(x),s.haR.add(v),i.lantern=m,i.lanG=x}return i.b=s,i.type=n,i.hipY=t.hip,i.ph=Math.random()*9,i.dist=0,i.pose=0,i.crouch=0,i}var pr=.42;function Ao(n,e,t,i,s){let r=n.b,o=(x,d,u=0,m=0)=>r[x].rotation.set(d,u,m),a=Math.sin,c=n.type;n.dist+=i*e,n.sp=(n.sp||0)+(i-(n.sp||0))*Math.min(1,e*8);let l=Math.min(1,n.sp/3.8),h=Math.min(1,n.sp/.8),f=n.dist*(c==="orderly"?3.3:3.6-l*.9)+n.ph,p=a(t*1.6+n.ph),g=(x,d)=>{for(let[u,m]of[["L",0],["R",Math.PI]]){let v=a(f+m);o("ul"+u,-v*x-d*.15-.05*h),o("ll"+u,.06+Math.max(0,a(f+m-1.9+Math.PI))*d+.1*h),o("fo"+u,v*.2*h)}};if(c==="human"){let x=n.crouch+=((n.cr?1:0)-n.crouch)*Math.min(1,e*9),d=n.down=(n.down||0)+((n.dn?1:0)-(n.down||0))*Math.min(1,e*5);if(g((.45+.35*l)*h,(.6+.7*l)*h),x>.01)for(let u of"LR")r["ul"+u].rotation.x-=1.15*x,r["ll"+u].rotation.x+=1.9*x,r["fo"+u].rotation.x-=.75*x;n.children[0].position.y=-.36*x+Math.abs(a(f))*.03*h,o("spine",.1*l+.35*x,0,a(f)*.03*h),o("chest",.05*p*.3,a(f)*.1*h),o("neck",-.1*x),o("head",(n.pitch||0)*-.6-.2*x),o("uaL",-a(f+Math.PI)*.5*h,0,-pr),o("laL",-.3-.7*l),o("uaR",-1-(n.pitch||0)*.9,.25,pr*.7),o("laR",-.75),o("haR",.1),n.children[0].rotation.x=-d*1.5,n.children[0].position.y+=d*.16;return}if(c==="listener"){let x=s===2?1:0;n.hunt=(n.hunt||0)+(x-(n.hunt||0))*Math.min(1,e*5);let d=n.hunt,u=a(t*23)*a(t*1.7+n.ph)>.75?a(t*61)*.22:0;g((.42+.35*l)*h,(.65+.6*l)*h),n.children[0].position.y=-.07-.06*d+Math.abs(a(f))*.04*h,o("hips",.06),o("spine",.22+.28*d+p*.02,a(f)*.06),o("chest",.2+.14*d,-a(f)*.1*h,u*.3),o("neck",.1-.1*d,a(t*.7+n.ph)*.4*(1-d),a(t*.9)*.25),o("head",-.32-.3*d+u,a(t*1.1+n.ph)*.5*(1-d),a(t*.53)*.45+u);for(let[m,v]of[["L",1],["R",-1]])o("ua"+m,-.15-1.1*d+a(f*v)*.25*h,0,v*(-pr+.12+.1*d)),o("la"+m,-.35-.5*d+a(t*2.1+v)*.06),o("ha"+m,.25+a(t*3+v)*.1,0,v*u);return}if(c==="doll"){let x=Math.floor(n.dist/.85)+(n.seed||0),d=m=>{let v=Math.sin(x*127.1+m*311.7)*43758.5;return(v-Math.floor(v))*2-1};if(n.pose===x&&!n.scare)return;n.pose=x;let u=n.near?1:0;for(let[m,v,A]of[["L",1,1],["R",-1,2]]){let S=d(A*7);o("ul"+m,-.35*S*v*(x%2?1:-1)),o("ll"+m,.15+Math.abs(d(A*9))*.35),o("ua"+m,u?-1.45+d(A)*.2:-.5-d(A)*.9,0,v*(-pr+Math.abs(d(A+3))*.5)),o("la"+m,-.25-Math.abs(d(A+5))*1.2),o("ha"+m,.3*d(A+8),0,d(A+4)*.4)}o("spine",.12+d(11)*.14,d(12)*.2,d(13)*.12),o("chest",.05,d(14)*.2),o("neck",.05,d(15)*.2,d(16)*.3),o("head",-.1+d(17)*.15,d(18)*.3,d(19)*.55);return}if(c==="crawler"){let x=1-(n.stand||0);n.children[0].position.set(0,.5-n.hipY+Math.abs(a(f*1.6))*.04*h,-.35);let d=f*1.7;o("hips",1.38,a(d)*.08,a(d)*.05),o("spine",.12+p*.02,0,a(d)*.12*h),o("chest",.1,0,-a(d)*.15*h),o("neck",-.55),o("head",-.75,a(t*3.1+n.ph)*.25,a(t*7)*a(t*.9)>.6?a(t*47)*.3:a(t*.8)*.3);for(let[u,m,v]of[["L",1,0],["R",-1,Math.PI]]){let A=a(d+v)*h,S=Math.max(0,Math.cos(d+v))*h;o("ua"+u,-1.35-A*.5-S*.25,0,m*(.5+S*.15)),o("la"+u,-.25-S*.3,0,m*-.95),o("ha"+u,-.7,0,0);let R=-A,b=Math.max(0,Math.cos(d+v+Math.PI))*h;o("ul"+u,-1.75-R*.4-b*.3,0,m*.75),o("ll"+u,1.5+b*.5,0,0),o("fo"+u,.5)}return}if(c==="moth"){Eo.shroud.userData.t.value=t,n.children[0].position.y=.12+a(t*1.3+n.ph)*.09;let x=s===2?1:0;n.hunt=(n.hunt||0)+(x-(n.hunt||0))*Math.min(1,e*3);let d=n.hunt;o("hips",.15+.15*d),o("spine",.12,a(t*.6)*.1),o("chest",.14),o("neck",.12),o("head",-.15-.3*d+(a(t*31)*a(t*1.3)>.8?.25:0),a(t*.8)*.2,a(t*.47+n.ph)*.5);for(let[u,m]of[["L",1],["R",-1]])o("ua"+u,-.35-.95*d+a(t*1.1+m)*.12,0,m*(.05+a(t*.9+m)*.1)),o("la"+u,-.7+a(t*1.4+m)*.15),o("ha"+u,.5+a(t*2+m)*.2);return}if(c==="orderly"){let x=n.hunt=(n.hunt||0)+((s===2?1:0)-(n.hunt||0))*Math.min(1,e*4);g((.34+.25*l)*h,(.5+.5*l)*h),n.children[0].position.y=-.03+Math.abs(a(f))*.045*h,n.children[0].rotation.z=a(f)*.035*h,o("spine",.1+.14*x+p*.015,a(f)*.08*h),o("chest",.06,-a(f)*.1*h),o("neck",.1),o("head",.02-.1*x,s===2?0:a(t*.8+n.ph)*.5,a(t*.4)*.12),o("uaL",a(f)*.4*h-1.1*x,0,-pr+.22),o("laL",-.3-.4*x),o("uaR",-.55-.25*x,0,pr-.2),o("laR",-.75);let d=n.lanG;d&&(d.parent.rotation.set(1.3+.25*x,0,0),d.rotation.x=a(f*1)*.16*h,d.rotation.z=a(t*1.9)*.06)}}var Jc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$y=new ir(-1,1,1,-1,0,1),uu=class extends Nt{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},jy=new uu,Ts=class{constructor(e){this._mesh=new pt(jy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$y)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Jp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var mr=class n extends Jc{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(r,o,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Xt(r,o,{type:fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Xt(r,o,{type:fn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Jp;this.highPassUniforms=mo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=mo.clone(Kc.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:Kc.vertexShader,fragmentShader:Kc.fragmentShader,premultipliedAlpha:!0,blending:vs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Sn,this._fsQuad=new Ts(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};mr.BlurDirectionX=new Fe(1,0);mr.BlurDirectionY=new Fe(0,1);var Ri=4,ns=8,Kp="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Qc=class{constructor(e){let t=this.r=new qc({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=xs,t.toneMapping=Yn,t.info.autoReset=!1,this.scale=1,this.q=1;let i={type:fn};this.a=new Xt(4,4,{...i,samples:2,depthTexture:new ui(4,4)}),this.b=new Xt(4,4,{...i,depthBuffer:!1}),this.bloom=new mr(new Fe(4,4),.55,.75,.9),this.fog=new Ts(new qt({vertexShader:Kp,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},tD:{value:null},iP:{value:new it},cW:{value:new it},cam:{value:new z},res:{value:new Fe},t:{value:0},dens:{value:.02},pr:{value:1},ao:{value:1},sP:{value:Array.from({length:Ri},()=>new dt)},sD:{value:Array.from({length:Ri},()=>new dt)},sC:{value:Array.from({length:Ri},()=>new z)},pP:{value:Array.from({length:ns},()=>new dt)},pC:{value:Array.from({length:ns},()=>new z)}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tD; uniform mat4 iP,cW; uniform vec3 cam; uniform vec2 res; uniform float t,dens,pr,ao;
uniform vec4 sP[${Ri}],sD[${Ri}]; uniform vec3 sC[${Ri}]; uniform vec4 pP[${ns}]; uniform vec3 pC[${ns}];
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 vp(vec2 u){vec4 p=iP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return p.xyz/p.w;}
void main(){ vec3 c=texture2D(tC,vUv).rgb, P=vp(vUv); float d=length(P), j=hash(gl_FragCoord.xy+fract(t)*61.);
 if(ao>.5&&d<22.){ vec2 e=1./res; vec3 r=vp(vUv+vec2(e.x,0.))-P,l=P-vp(vUv-vec2(e.x,0.)),u=vp(vUv+vec2(0.,e.y))-P,b=P-vp(vUv-vec2(0.,e.y)); vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b)); float s=0.,R=.55/max(-P.z,.4); 
  for(int i=0;i<10;i++){float a=(float(i)+j)/10.,g=float(i)*2.4+j*6.283; vec2 o=vec2(cos(g),sin(g)*res.x/res.y)*a*R*.6; vec3 v=vp(vUv+o)-P; float q=dot(v,v); s+=max(0.,dot(N,v)-.02-.004*d)*max(0.,1.-q*1.8)/(q+.02);} c*=mix(1.,clamp(1.-s*.17,0.,1.),.95);}
 vec3 rd=normalize((cW*vec4(P,0.)).xyz); float D=min(d,26.); vec3 f=vec3(0.);
 for(int i=0;i<${Ri};i++){ if(sP[i].w<=0.)continue; float len=min(sP[i].w,16.); vec3 o=cam-sP[i].xyz; float mx=min(D,length(o)+len),st=mx/12.; float acc=0.; for(int k=0;k<12;k++){ vec3 p=o+rd*st*(float(k)+j); float l=length(p); if(l>len)continue; float ct=dot(p,sD[i].xyz)/max(l,.001); float cone=smoothstep(sD[i].w,mix(sD[i].w,1.,.75),ct); if(cone>0.){acc+=cone*cone/(1.+l*l*.35)*(.35+1.3*n3((p+sP[i].xyz)*2.2+vec3(t*.12,-t*.07,t*.05)));} } f+=sC[i]*acc*st; }
 for(int i=0;i<${ns};i++){ if(pP[i].w<=0.)continue; vec3 o=pP[i].xyz-cam; float b=dot(o,rd),h=sqrt(max(dot(o,o)-b*b,.0))+.12; f+=pC[i]*pP[i].w*(atan((D-b)/h)-atan(-b/h))/h; }
 c=c*exp(-d*dens*1.6)+f*dens; gl_FragColor=vec4(max(c,0.),1.); }`})),this.fin=new Ts(new qt({vertexShader:Kp,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},t:{value:0},exp:{value:1},hurt:{value:0},fear:{value:0},fade:{value:0},lock:{value:0},asp:{value:1},gray:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform float t,exp,hurt,fear,fade,lock,asp,gray;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){ vec2 u=vUv-.5; float r2=dot(u,u); u*=1.+r2*(-.05-.04*fear); vec2 w=u+.5; w.x+=sin(w.y*24.+t*9.)*.0012*fear*fear+(h(vec2(floor(w.y*90.),floor(t*24.)))-.5)*.05*step(.93,h(vec2(floor(w.y*14.),floor(t*18.))))*hurt; vec2 o=u*(.0022+.006*fear+.012*hurt)*(r2*3.+.15);
 vec3 c=vec3(texture2D(tC,w+o).r,texture2D(tC,w).g,texture2D(tC,w-o).b)*exp; c=aces(c*1.1);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.86-gray*.8); c=mix(c*vec3(.93,1.,1.05),c*vec3(1.04,1.,.94),smoothstep(0.,.55,l));
 c*=1.-smoothstep(.12,.62,r2*(1.+.7*fear))*.85; c=mix(c,vec3(.32,.0,.0)*(l+.12),hurt*smoothstep(.02,.4,r2)); 
 c=pow(max(c,0.),vec3(1./2.2)); float g=h(gl_FragCoord.xy+fract(t*7.)*431.)-.5; c+=g*mix(.062,.02,smoothstep(0.,.6,l));
 if(lock>0.){vec2 q=(vUv-.5)*vec2(asp,1.); float s=0.; for(int i=0;i<6;i++){float y=.2-float(i)*.075; s=max(s,(1.-smoothstep(.012,.021,abs(q.y-y)))*(1.-smoothstep(.55,.585,abs(q.x))));} c*=mix(1.,s,lock);}
 gl_FragColor=vec4(c*(1.-fade),1.); }`})),this.resize()}resize(){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,1.5)*this.scale;this.r.setPixelRatio(1);let s=Math.max(4,e*i|0),r=Math.max(4,t*i|0);this.r.setSize(s,r,!1),this.a.setSize(s,r),this.b.setSize(s,r),this.bloom.setSize(s,r),this.fog.material.uniforms.res.value.set(s,r),this.fin.material.uniforms.asp.value=e/t}render(e,t,i,s){let r=this.r,o=this.fog.material.uniforms,a=this.fin.material.uniforms;r.info.reset(),r.setRenderTarget(this.a),r.clear(),r.render(e,t),o.tC.value=this.a.texture,o.tD.value=this.a.depthTexture,o.iP.value.copy(t.projectionMatrixInverse),o.cW.value.copy(t.matrixWorld),o.cam.value.setFromMatrixPosition(t.matrixWorld),o.t.value=i%100,o.ao.value=this.q,r.setRenderTarget(this.b),this.fog.render(r),this.bloom.render(r,null,this.b,s,!1),a.tC.value=this.b.texture,a.t.value=i%100,r.setRenderTarget(null),this.fin.render(r)}};var Qe,Jn,gr,tl,Pi={},em=.8,st=(n,e)=>n+Math.random()*(e-n),Oe={occl:()=>0};Oe.init=()=>{if(Qe){Qe.resume();return}Qe=new AudioContext,Jn=Qe.createGain(),Jn.gain.value=em;let n=Qe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,Jn.connect(n).connect(Qe.destination),tl=Qe.createBuffer(1,Qe.sampleRate*3,Qe.sampleRate);let e=tl.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;let t=Qe.createBuffer(2,Qe.sampleRate*2.6,Qe.sampleRate);for(let l=0;l<2;l++){let h=t.getChannelData(l),f=0;for(let p=0;p<h.length;p++){let g=p/h.length;f+=(Math.random()*2-1-f)*(1-g*.8),h[p]=f*Math.pow(1-g,3.2)}}gr=Qe.createConvolver(),gr.buffer=t;let i=Qe.createGain();i.gain.value=.5,gr.connect(i).connect(Jn);let s=Qe.createGain();s.gain.value=.05;for(let l of[36.7,37.1,55.3,73.9]){let h=Qe.createOscillator();h.type=l<50?"sawtooth":"sine",h.frequency.value=l;let f=Qe.createBiquadFilter();f.frequency.value=130,h.connect(f).connect(s),h.start()}s.connect(Jn);let r=Qp("bandpass",210,.8,.028);Pi={drone:s,w:r,fear:Qp("bandpass",900,6,0),t:4};let o=Qe.createOscillator(),a=Qe.createGain();o.type="sawtooth",o.frequency.value=58,a.gain.value=0;let c=Qe.createBiquadFilter();c.frequency.value=340,o.connect(c).connect(a).connect(Jn),o.start(),Pi.chase=a,Pi.co=o};function Qp(n,e,t,i){let s=Qe.createBufferSource();s.buffer=tl,s.loop=!0;let r=Qe.createBiquadFilter();r.type=n,r.frequency.value=e,r.Q.value=t;let o=Qe.createGain();return o.gain.value=i,s.connect(r).connect(o).connect(Jn),s.start(0,Math.random()*2),o}Oe.ctx=()=>Qe;Oe.out=()=>Jn;Oe.rev=()=>gr;Oe.voiceOut=n=>tm(n,.5);Oe.volume=n=>{em=n,Jn&&(Jn.gain.value=n)};Oe.listener=(n,e,t,i,s,r)=>{if(!Qe)return;let o=Qe.listener;o.positionX?(o.positionX.value=n,o.positionY.value=e,o.positionZ.value=t,o.forwardX.value=i,o.forwardY.value=s,o.forwardZ.value=r,o.upY.value=1):(o.setPosition(n,e,t),o.setOrientation(i,s,r,0,1,0))};var el=0,Zy={mimstep:6,power:9,lift:7,win:8,dollhum:5,sting:4,bang:4,groan:4.5};function tm(n,e=.4){let t=Qe.createGain();if(!n){if(t.connect(Jn),e){let a=Qe.createGain();a.gain.value=e,t.connect(a).connect(gr)}return t}let i=Qe.createPanner();i.panningModel=el<14?"HRTF":"equalpower",i.distanceModel="inverse",i.refDistance=1.6,i.rolloffFactor=1.25,i.positionX.value=n.x,i.positionY.value=n.y??1.2,i.positionZ.value=n.z;let s=Oe.occl(n.x,n.z),r=Qe.createBiquadFilter();r.frequency.value=s?650:14e3;let o=Qe.createGain();return o.gain.value=e*.5,t.connect(r).connect(i).connect(Jn),r.connect(o),i.connect(o).connect(gr),o.gain.value=e*.4,t.kill=()=>{r.disconnect(),i.disconnect(),o.disconnect()},t}function lt(n,e,t,i,s,r,o,a=0,c=.005){let l=Qe.currentTime+a,h=Qe.createBufferSource();h.buffer=tl,h.loop=!0;let f=Qe.createBiquadFilter();f.type=t,f.frequency.setValueAtTime(i,l),f.frequency.exponentialRampToValueAtTime(Math.max(20,s),l+e),f.Q.value=r;let p=Qe.createGain();p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(o,l+c),p.gain.exponentialRampToValueAtTime(1e-4,l+e),h.connect(f).connect(p).connect(n),h.start(l,Math.random()*2),h.stop(l+e+.05)}function _t(n,e,t,i,s,r,o=0,a=.005,c=0){let l=Qe.currentTime+o,h=Qe.createOscillator();if(h.type=t,h.frequency.setValueAtTime(i,l),h.frequency.exponentialRampToValueAtTime(Math.max(10,s),l+e),c){let p=Qe.createOscillator(),g=Qe.createGain();p.frequency.value=st(18,34),g.gain.value=c,p.connect(g).connect(h.frequency),p.start(l),p.stop(l+e)}let f=Qe.createGain();f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(r,l+a),f.gain.exponentialRampToValueAtTime(1e-4,l+e),h.connect(f).connect(n),h.start(l),h.stop(l+e+.05)}var Jy={step(n,e,t){lt(n,.09,"lowpass",st(380,560),120,.7,.5*e),lt(n,.05,"bandpass",st(1700,2600),900,1,.1*e,.012),t&&lt(n,.22,"bandpass",st(900,1500),400,1.5,.3*e,.02)},door(n){let e=0;for(let t=0;t<9;t++)_t(n,st(.07,.16),"sawtooth",st(260,420),st(180,520),.05,e,.02,60),e+=st(.05,.1);lt(n,.25,"lowpass",300,80,1,.5,e)},slam(n){lt(n,.5,"lowpass",500,50,1,1.4),_t(n,.4,"sine",90,35,.8)},pick(n){lt(n,.07,"bandpass",2400,1200,2,.25),_t(n,.12,"triangle",640,880,.07,.04)},click(n){lt(n,.025,"highpass",2800,2e3,1,.3)},insert(n){lt(n,.1,"bandpass",900,500,3,.6),_t(n,.7,"sawtooth",50,100,.22,.05),lt(n,.3,"highpass",4e3,2e3,1,.14,.08)},valve(n){for(let e=0;e<3;e++)_t(n,.28,"sawtooth",st(480,640),st(300,400),.045,e*.16,.05,90)},steam(n){lt(n,2.2,"highpass",3500,1200,.7,.3,0,.1)},candle(n){lt(n,.5,"bandpass",2600,700,1,.3)},power(n){_t(n,3,"sawtooth",28,62,.3,0,1);for(let e=0;e<5;e++)_t(n,.9,"square",330,300,.05,1+e*1.2,.05),_t(n,.5,"square",247,240,.05,1.6+e*1.2,.05)},flare(n){lt(n,1.4,"highpass",5200,1800,.8,.35,0,.03)},glass(n){for(let e=0;e<12;e++)_t(n,st(.08,.3),"sine",st(2300,6800),st(2e3,6e3),.08,st(0,.13));lt(n,.25,"highpass",4500,2500,1,.6)},locker(n){lt(n,.3,"bandpass",420,160,4,.9),_t(n,.5,"triangle",210,140,.16)},heal(n){lt(n,.9,"bandpass",700,1500,1,.16,0,.3)},heart(n,e){_t(n,.13,"sine",62,38,.55*e),_t(n,.16,"sine",54,32,.4*e,.2)},breath(n,e){lt(n,.5,"bandpass",700,1300,1.4,.1*e,0,.25),lt(n,.65,"bandpass",1100,500,1.4,.08*e,.65,.2)},zap(n){lt(n,.05,"highpass",5e3,3e3,1,.14),_t(n,.05,"square",120,100,.04)},bang(n){lt(n,1.8,"lowpass",st(180,400),40,2,.7),_t(n,1.4,"triangle",st(70,130),48,.2)},drip(n){_t(n,.09,"sine",st(900,1500),st(1700,2200),.09)},groan(n){_t(n,3,"sawtooth",st(55,80),st(38,60),.05,0,1,4)},whisper(n){for(let e=0;e<6;e++)lt(n,st(.08,.25),"bandpass",st(1800,3800),st(1500,3500),5,.11,e*st(.12,.2),.04)},listener(n,e){if(e===2)_t(n,1.1,"sawtooth",210,560,.2,0,.08,130),lt(n,1.1,"bandpass",1400,2600,2,.5,0,.1);else for(let t=0,i=0;t<6+Math.random()*7;t++)lt(n,.022,"bandpass",st(1500,2300),1100,7,1.1,i),i+=st(.035,.13)},doll(n,e){lt(n,.35,"bandpass",st(240,420),st(160,300),7,1.1,0,.06),_t(n,.1,"triangle",st(900,1500),700,.05,.25)},dollhum(n){[659,523,587,440,494].forEach((e,t)=>_t(n,.9,"sine",e,e*.985,.05,t*.55,.15))},crawler(n,e){if(e===2)lt(n,.9,"bandpass",2300,900,3,.9,0,.03),_t(n,.8,"sawtooth",480,190,.16,0,.03,170);else{for(let t=0;t<7;t++)lt(n,.03,"highpass",st(2200,4200),1800,2,.3,t*st(.05,.085));Math.random()<.4&&lt(n,1.1,"bandpass",st(320,520),260,5,.55,.2,.4)}},moth(n,e){_t(n,1.8,"sine",e===2?233:116,e===2?247:110,.15,0,.6,9),_t(n,1.8,"sine",e===2?247:123,e===2?233:117,.13,0,.6,7),lt(n,1.6,"bandpass",2600,3400,9,.4,0,.5)},orderly(n,e){e===2?(_t(n,1,"sawtooth",88,60,.5,0,.06,25),lt(n,1,"bandpass",380,210,2,.9,0,.06)):(lt(n,.9,"bandpass",300,520,2,.42,0,.4),lt(n,1.1,"bandpass",460,210,2,.36,1,.3))},ostep(n){lt(n,.28,"lowpass",220,50,1,1.6),_t(n,.22,"sine",68,34,.7);for(let e=0;e<4;e++)_t(n,.1,"triangle",st(2400,4200),2100,.025,.05+e*st(.03,.06))},mimstep(n){for(let e=0,t=0;e<5+Math.random()*5;e++)lt(n,.09,"lowpass",st(380,560),120,.7,.6,t),lt(n,.05,"bandpass",st(1700,2600),900,1,.12,t+.012),t+=st(.38,.5)},mimclick(n){for(let e=0;e<3;e++)lt(n,.025,"highpass",2800,2e3,1,.5,e*st(.3,.6))},burn(n){lt(n,.3,"highpass",3e3,4500,1,.22,0,.05)},scare(n){for(let e of[311,331,466,497,933,1010])_t(n,1.5,"sawtooth",e*.8,e*1.25,.12,0,.01,45);lt(n,1.3,"bandpass",900,2600,.8,1.1),_t(n,.9,"sine",105,28,1.1)},sting(n){for(let e of[82,87,164,175])_t(n,2.4,"sawtooth",e,e*.97,.07,0,.5)},lift(n){_t(n,5,"sawtooth",34,46,.28,0,1.2),lt(n,5,"lowpass",240,320,2,.5,0,1)},ding(n){_t(n,1.8,"sine",988,985,.16),_t(n,1.8,"sine",1319,1315,.08)},win(n){[262,330,392,523].forEach((e,t)=>_t(n,5,"sine",e,e,.08,t*.5,1))}};Oe.play=(n,e,t=1,i)=>{if(!Qe||Qe.state!=="running"||el>30)return;el++;let s=tm(e,e?.5:.3);s.gain.value=t,Jy[n](s,i??1,Oe.wet),setTimeout(()=>{s.disconnect(),s.kill?.(),el--},(Zy[n]||2.6)*1e3)};Oe.update=(n,e,t,i)=>{if(!Qe)return;let s=Qe.currentTime;if(Pi.fear.gain.setTargetAtTime(e*.05,s,.5),Pi.drone.gain.setTargetAtTime(.05+e*.07,s,.6),Pi.chase.gain.setTargetAtTime(t*.16*(.55+.45*Math.sin(s*15)),s,.05),Pi.co.frequency.value=55+Math.sin(s*3)*3,Pi.t-=n,Pi.t<0){Pi.t=st(5,15);let r=st(0,6.28),o=st(9,18),a=Math.random();Oe.play(a<.3?"bang":a<.65?"drip":a<.85?"groan":"whisper",{x:i.x+Math.cos(r)*o,y:2,z:i.z+Math.sin(r)*o},.9)}};var rn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),du=n=>n[Math.random()*n.length|0],pu={listener:{n:"Nasloucha\u010D",s:"Slep\xFD. Sly\u0161\xED kroky, dve\u0159e i sklo.",d:"Nevid\xED t\u011B ani ve sv\u011Btle, ale sly\u0161\xED ka\u017Ed\xFD krok i tv\u016Fj hlas. Pl\xED\u017E se (C) a odl\xE1kej ho hozenou lahv\xED (Q)."},doll:{n:"Sestra Porcel\xE1n",s:"H\xFDbe se, jen kdy\u017E se nikdo ned\xEDv\xE1.",d:"Osv\u011Btlen\xE1 a pozorovan\xE1 je jen socha. Ve tm\u011B nebo za z\xE1dy se p\u0159ibli\u017Euje. Ve dvou ji m\u016F\u017Ee jeden hl\xEDdat."},crawler:{n:"Plazivec",s:"Lov\xED ve tm\u011B ze stropu. Sv\u011Btlo ho p\xE1l\xED.",d:"Dr\u017E\xED se na strop\u011B a \u010Dek\xE1, a\u017E zhasne\u0161 nebo odvr\xE1t\xED\u0161 baterku. Zaost\u0159en\xFD ku\u017Eel (prav\xE9 tla\u010D\xEDtko) ho za\u017Eene."},moth:{n:"M\u016Fra",s:"P\u0159itahuje ji sv\u011Btlo. Projde zd\xED.",d:"Let\xED za rozsv\xEDcenou baterkou a zhas\xEDn\xE1 lampy. Zhasni (F) a po\u010Dkej, nebo ji odl\xE1kej sv\u011Btlic\xED (G)."},orderly:{n:"Sanit\xE1\u0159",s:"Hl\xEDdkuje s lucernou. Vid\xED t\u011B.",d:"Obch\xE1z\xED odd\u011Blen\xED s lucernou. Se zapnutou baterkou t\u011B vid\xED zdaleka. Schovej se do sk\u0159\xEDn\u011B, ale ne p\u0159ed jeho o\u010Dima."}},fu=class{constructor(e,t){Object.assign(this,{id:e,type:t.type,x:t.x,z:t.z,yaw:0,st:0,up:0,t:0,cool:0,burn:0,path:null,pk:-1,rp:0,wait:Math.random()*3,goal:null,seen:0,last:null,agg:0,home:{x:t.x,z:t.z}})}},nl=class{constructor(e,t,i){this.L=e,this.api=t,this.k=i,this.noises=[],this.time=0,this.ms=e.spawns.map((s,r)=>new fu(r,s)),this.open=[];for(let s=0;s<e.g.length;s++)(e.g[s]===1||e.g[s]===2)&&!e.blocked[s]&&this.open.push({x:(s%e.N+.5)*2.2,z:((s/e.N|0)+.5)*2.2});this.alarm=!1}noise(e,t,i){this.noises.push({x:e,z:t,r:i*(this.L.mod==="flood"?1.35:1)})}roam(e,t){let i=t?this.open.filter(r=>rn(r,t)<14&&rn(r,t)>5):this.open;return du(i.length?i:this.open)}farFrom(e,t){let i=this.open.filter(s=>rn(s,e)>t);return du(i.length?i:this.open)}face(e,t,i,s,r=7){let o=Math.atan2(t-e.x,i-e.z)-e.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),e.yaw+=o*Math.min(1,s*r)}go(e,t,i,s){let r=this.L;if(!t)return!0;e.rp-=s;let o=jn(r,t.x,t.z);if(!e.path||o!==e.pk&&e.rp<0||e.rp<-3){let c=Xp(r,e.x,e.z,t.x,t.z);if(e.path=c,e.pi=1,e.pk=o,e.rp=.35,!c)return!0}let a=i*this.k*s;for(;a>0;){let c,l;if(e.pi>=e.path.length){if(r.blocked[o]||o!==e.pk)return!0;c=t.x,l=t.z}else{let x=e.path[e.pi];c=(x%r.N+.5)*2.2,l=((x/r.N|0)+.5)*2.2;let d=r.doorAt[x];if(d>=0&&!r.doors[d].open){if(e.type==="crawler"&&e.st<2)return e.path=null,!0;if(e.dw=(e.dw||0)+s,Math.hypot(c-e.x,l-e.z)<1.5){if(e.dw<(e.st===2?.25:.7))return!1;this.api.door(d,1,e.st===2),e.dw=0}}}let h=c-e.x,f=l-e.z,p=Math.hypot(h,f);if(p<.05){if(e.pi>=e.path.length)return!0;e.pi++;continue}let g=Math.min(a,p);e.x+=h/p*g,e.z+=f/p*g,a-=g,this.face(e,c+h,l+f,s,9)}return!1}hit(e,t){this.api.hit(t,e),e.cool=7,e.st=3,e.agg=0,e.last=null,e.path=null,e.goal=this.farFrom(t,16)}retreat(e,t,i){(this.go(e,e.goal,t,i)||e.cool<=0)&&(e.st=0,e.goal=null,e.wait=2)}sees(e,t){let i=rn(e,t);if(i>26)return!1;let s=-Math.sin(e.yaw),r=-Math.cos(e.yaw),o=((t.x-e.x)*s+(t.z-e.z)*r)/(i||1);return o<.58&&i>.5||!nn(this.L,e.x,e.z,t.x,t.z)?!1:i<2||e.fl&&o>.8&&i<17||this.api.lit(t.x,t.z)}update(e,t,i){this.time+=e;let s=this.L,r=t.filter(c=>c.st==="ok"),o=r.filter(c=>c.hid<0);for(let c of o)c.n>.5&&this.noise(c.x,c.z,c.n);for(let c of r)c.hid>=0&&c.n>.5&&this.noise(c.x,c.z,c.n);let a=this.time<14&&!this.alarm;for(let c of this.ms){if(c.cool-=e,c.t+=e,c.stun>0){c.stun-=e;continue}if(!a){if(c.st===3){this.retreat(c,c.type==="moth"?3:4.6,e);continue}this.alarm&&!c.al&&(c.al=1,c.goal={x:s.elev.x+(Math.random()-.5)*2,z:s.elev.z+2.2*2},c.path=null),this[c.type](c,e,o,i,r)}}this.noises.length=0}wander(e,t,i,s,r=3){if(e.wait>0){e.wait-=i;return}e.goal||(e.goal=this.roam(e,s)),this.go(e,e.goal,t,i)&&(e.goal=null,e.path=null,e.wait=Math.random()*r)}mimic(e){let t=e.filter(s=>s.st==="ok"),i=[];for(let s of this.ms)if(!(s.st===2||s.st===3))for(let r of t){let o=rn(s,r);if(!(o<4.5||o>15))for(let a of e)a!==r&&rn(r,a)>7&&i.push([s.id,a.id])}return i.length?du(i):null}near(e,t){let i=null,s=1e9;for(let r of t){let o=rn(r,e);o<s&&(s=o,i=r)}return[i,s]}listener(e,t,i){let s=null,r=0;for(let c of this.noises){let l=rn(c,e),h=nn(Co(this),e.x,e.z,c.x,c.z)?1:.72,f=c.r*h-l;f>r&&(r=f,s=c)}s&&(e.last={x:s.x,z:s.z},rn(s,e)<6.5||e.st===2?(e.st!==2&&(e.t=0),e.st=2,e.heard=2.6):e.st<1&&(e.st=1),e.goal=null,e.wait=0),e.st===2?(e.heard-=t,e.t>.45&&this.go(e,e.last,4.3,t)&&e.heard<0&&(e.st=1,e.wait=3,e.last=null)):e.st===1?e.last?this.go(e,e.last,2.2,t)&&(e.last=null,e.wait=3.5):(e.wait-=t)<0&&(e.st=0):this.wander(e,1.15,t,null,5);let[o,a]=this.near(e,i);o&&e.cool<0&&a<(e.st===2?1.25:.85)&&nn(Co(this),e.x,e.z,o.x,o.z)&&this.hit(e,o)}doll(e,t,i,s,r){let o=r.some(l=>this.sees(l,e)),[a,c]=this.near(e,i);if(!e.wake){o&&c<15?(e.wake=1,e.agg=0,this.api.ev("doll",e)):o||this.wander(e,.9,t,a&&Math.random()<.5?a:null,8);return}if(o){e.st=4,e.held=(e.held||0)+t;return}if(!a){e.st=0;return}if(e.st=2,e.agg+=t,e.agg>38){e.wake=0,e.st=3,e.cool=14,e.goal=this.farFrom(a,18),e.path=null;return}if(c<1.15&&e.cool<0&&nn(Co(this),e.x,e.z,a.x,a.z)){this.hit(e,a),e.wake=0;return}c>.95&&this.go(e,a,c>9?3.1:3.7,t),this.face(e,a.x,a.z,t,20)}crawler(e,t,i,s){let r=Co(this),[o,a]=this.near(e,i),c=0;for(let p of i){if(!p.fl)continue;let g=rn(p,e);if(g>(p.foc?15:10))continue;((e.x-p.x)*-Math.sin(p.yaw)+(e.z-p.z)*-Math.cos(p.yaw))/(g||1)>(p.foc?.95:.9)&&nn(r,p.x,p.z,e.x,e.z)&&(c+=(p.foc?2.8:.8)*(p.bp||1))}for(let p of s)rn(p,e)<4.5&&nn(r,p.x,p.z,e.x,e.z)&&(c+=2);if(e.burn=Math.max(0,e.burn+(c?c*t:-t*.4)),e.hot=c>0,e.burn>1.15){e.burn=0,e.st=3,e.cool=13,e.up=1,e.goal=this.farFrom(o||e,14),e.path=null,this.api.ev("flee",e);return}if(!o){e.up=1,e.st=0,this.wander(e,1.6,t);return}let l=!o.fl&&!this.api.lit(o.x,o.z),h=o.fl&&((e.x-o.x)*-Math.sin(o.yaw)+(e.z-o.z)*-Math.cos(o.yaw))/(a||1)>.75,f=nn(r,e.x,e.z,o.x,o.z);if(e.st===2){e.up=0,e.t>.5&&this.go(e,o,4.75,t),this.face(e,o.x,o.z,t),a<1.2&&e.cool<0&&f?this.hit(e,o):e.t>9&&(e.st=3,e.cool=8,e.goal=this.farFrom(o,12),e.path=null);return}if(e.up=1,e.st=a<13?1:0,a<12&&(e.agg+=t*(l?1.6:h?-.7:.32)*(this.api.lit(o.x,o.z)?.3:1)),e.agg=Math.max(0,e.agg),e.agg>6&&a<9&&f&&e.cool<0&&!h){e.st=2,e.t=0,e.agg=0,e.path=null,this.api.ev("lunge",e);return}a>7?this.go(e,o,2.5,t)&&(e.path=null,this.wander(e,1.8,t,o,1)):a<4||h?((!e.goal||rn(e.goal,o)<5)&&(e.goal=this.roam(e,o),e.path=null),this.go(e,e.goal,2.7,t)&&(e.goal=null)):this.face(e,o.x,o.z,t)}moth(e,t,i,s){let r=null,o=0;for(let c of s){let l=34-rn(c,e);l>o&&(o=l,r=c)}for(let c of i)if(c.fl){let l=19+(c.foc?6:0)-rn(c,e);l>o&&(o=l,r=c)}if(r?(e.memo=1.6,e.tg={x:r.x,z:r.z,id:r.id,p:r.st?r:null},e.st=2):e.memo>0?e.memo-=t:(e.st=0,e.tg=null),e.tg){let c=rn(e.tg,e);this.face(e,e.tg.x,e.tg.z,t,3);let l=(c>8?2.3:1.75)*this.k*t;c>.9&&(e.x+=(e.tg.x-e.x)/c*l,e.z+=(e.tg.z-e.z)/c*l),r&&e.tg.p&&c<1.35&&e.cool<0&&this.hit(e,e.tg.p);return}(!e.goal||rn(e,e.goal)<.6)&&(e.goal=this.roam(e)),this.face(e,e.goal.x,e.goal.z,t,1.5);let a=rn(e,e.goal)||1;e.x+=(e.goal.x-e.x)/a*.85*t,e.z+=(e.goal.z-e.z)/a*.85*t}orderly(e,t,i,s,r){let o=Co(this),a=null,c=1e9;for(let l of r){let h=rn(l,e),f=((l.x-e.x)*Math.sin(e.yaw)+(l.z-e.z)*Math.cos(e.yaw))/(h||1);if(l.hid>=0)continue;let p=l.fl||this.api.lit(l.x,l.z),g=(p?17:l.cr?3:6)*(e.st===2?1.35:1);h>g||f<.45&&h>1.6||h<c&&nn(o,e.x,e.z,l.x,l.z)&&(a=l,c=h)}if(a)if(e.seen=Math.min(1,e.seen+t*(e.st===2?9:c<5?3:1.3)),e.last={x:a.x,z:a.z,id:a.id},e.tgId=a.id,e.seen>=1)e.st!==2&&(e.t=0,this.api.ev("spot",e)),e.st=2,e.lost=0;else{e.st<1&&(e.st=1),this.face(e,a.x,a.z,t,4);return}else e.seen=Math.max(0,e.seen-t*.4);if(e.st===2){e.lost+=t;let l=r.find(h=>h.id===e.tgId);if(l&&l.hid>=0&&e.lost<1.3&&!e.catch&&(e.catch=l.id),e.catch){let h=r.find(f=>f.id===e.catch);if(!h||h.hid<0)e.catch=0;else{let f=o.lockers[h.hid],p={x:f.x+f.fx*.9,z:f.z+f.fz*.9};(this.go(e,p,3.6,t)||rn(e,p)<.9)&&(e.catch=0,this.hit(e,h));return}}e.t>.5&&(this.go(e,e.last,3.95,t)||e.lost>6)&&e.lost>1.2&&(e.st=1,e.wait=5,e.goal=null),a&&c<1.4&&e.cool<0&&this.hit(e,a);return}if(e.st===1){e.wait-=t,e.yaw+=Math.sin(e.t*1.4)*t*1.5,e.wait<0&&(e.st=0,e.goal=e.last?this.roam(e,e.last):null,e.last=null,e.path=null);return}this.wander(e,1.55,t,null,2)}pack(){return this.ms.map(e=>[e.id,+e.x.toFixed(2),+e.z.toFixed(2),+e.yaw.toFixed(2),e.st,e.up,e.hot?1:0])}unpack(e){for(let[t,i,s,r,o,a]of e){let c=this.ms[t];c&&Object.assign(c,{x:i,z:s,yaw:r,st:o===4?2:o,up:a,path:null,wake:o===4||o===2?1:0,goal:null}),c&&c.st===3&&(c.goal=this.farFrom(c,10),c.cool=6),c&&c.st===2&&(c.last={x:i,z:s})}}},Co=n=>n.L;var mu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Qy(e).buffer}};function Qy(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function _u(n){return new gu(n).unpack()}function vu(n){let e=new xu,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var gu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},xu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new mu,this._textEncoder=new TextEncoder}};var im=!0,sm=!0;function xr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ii(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ro("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let f=t(h);f&&(c.handleEvent?c.handleEvent(f):c(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function rm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(im=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function om(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(sm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Ro(){if(typeof window=="object"){if(im)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function _r(n,e){sm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function am(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(xr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(xr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(xr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=xr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function nm(n){return Object.prototype.toString.call(n)==="[object Object]"}function Mu(n){return nm(n)?Object.keys(n).reduce(function(e,t){let i=nm(n[t]),s=i?Mu(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function yu(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?yu(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{yu(n,n.get(s),t)})}))}function Su(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&yu(n,a,s)})}),s}var rl={};Zo(rl,{fixNegotiationNeeded:()=>Cu,shimAddTrackRemoveTrack:()=>Au,shimAddTrackRemoveTrackWithNative:()=>lm,shimGetSendersWithDtmf:()=>Eu,shimGetUserMedia:()=>il,shimMediaStream:()=>bu,shimOnTrack:()=>Tu,shimPeerConnection:()=>sl,shimSenderReceiverGetStats:()=>wu});var cm=Ro;function il(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let f=function(p,g){return p?p+g.charAt(0).toUpperCase()+g.slice(1):g==="deviceId"?"sourceId":g};if(h.ideal!==void 0){c.optional=c.optional||[];let p={};typeof h.ideal=="number"?(p[f("min",l)]=h.ideal,c.optional.push(p),p={},p[f("max",l)]=h.ideal,c.optional.push(p)):(p[f("",l)]=h.ideal,c.optional.push(p))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[f("",l)]=h.exact):["min","max"].forEach(p=>{h[p]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[f(p,l)]=h[p])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,f,p){f in h&&!(p in h)&&(h[p]=h[f],delete h[f])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(p=>{p=p.filter(x=>x.kind==="videoinput");let g=p.find(x=>f.some(d=>x.label.toLowerCase().includes(d)));return!g&&p.length&&f.includes("back")&&(g=p[p.length-1]),g&&(a.video.deviceId=l.exact?{exact:g.deviceId}:{ideal:g.deviceId}),a.video=i(a.video),cm("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return cm("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,f=>{l&&l(r(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function bu(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Tu(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ii(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Eu(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function wu(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Su(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ii(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Su(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function lm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Au(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return lm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(f=>this._reverseStreams[f.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(f=>{if(this.getSenders().find(g=>g.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let f=new n.MediaStream(h.getTracks());this._streams[h.id]=f,this._reverseStreams[f.id]=h,h=f}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let p=[].slice.call(arguments,1);if(p.length!==1||!p[0].getTracks().find(d=>d===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(d=>d.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[f.id];if(x)x.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let d=new n.MediaStream([h]);this._streams[f.id]=d,this._reverseStreams[d.id]=f,this.addStream(d)}return this.getSenders().find(d=>d.track===h)};function r(l,h){let f=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(p=>{let g=l._reverseStreams[p],x=l._streams[g.id];f=f.replace(new RegExp(x.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:f})}function o(l,h){let f=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(p=>{let g=l._reverseStreams[p],x=l._streams[g.id];f=f.replace(new RegExp(g.id,"g"),x.id)}),new RTCSessionDescription({type:h.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],f={[l](){let p=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[x=>{let d=r(this,x);p[0].apply(null,[d])},x=>{p[1]&&p[1].apply(null,x)},arguments[2]]):h.apply(this,arguments).then(x=>r(this,x))}};n.RTCPeerConnection.prototype[l]=f[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let p;Object.keys(this._streams).forEach(g=>{this._streams[g].getTracks().find(d=>h.track===d)&&(p=this._streams[g])}),p&&(p.getTracks().length===1?this.removeStream(this._reverseStreams[p.id]):p.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function sl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Cu(n,e){e.version>102||Ii(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var cl={};Zo(cl,{shimAddTransceiver:()=>Uu,shimCreateAnswer:()=>ku,shimCreateOffer:()=>Ou,shimGetDisplayMedia:()=>hm,shimGetParameters:()=>Fu,shimGetStats:()=>Pu,shimGetUserMedia:()=>ol,shimOnTrack:()=>Ru,shimPeerConnection:()=>al,shimRTCDataChannel:()=>Nu,shimReceiverGetStats:()=>Lu,shimRemoveStream:()=>Du,shimSenderGetStats:()=>Iu});function ol(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){_r("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function hm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Ru(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function al(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Pu(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,f)=>{c.set(f,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Iu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Lu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ii(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Du(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){_r("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Nu(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Uu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Fu(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ou(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function ku(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var ll={};Zo(ll,{shimAudioContext:()=>qu,shimCallbacksAPI:()=>Hu,shimConstraints:()=>um,shimCreateOfferLegacy:()=>Xu,shimGetUserMedia:()=>Vu,shimLocalStreamsAPI:()=>Bu,shimRTCIceServerUrls:()=>Gu,shimRemoteStreamsAPI:()=>zu,shimTrackEventTransceiver:()=>Wu});function Bu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function zu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Hu(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let f=arguments.length>=2?arguments[2]:arguments[0],p=t.apply(this,[f]);return h?(p.then(l,h),Promise.resolve()):p},e.createAnswer=function(l,h){let f=arguments.length>=2?arguments[2]:arguments[0],p=i.apply(this,[f]);return h?(p.then(l,h),Promise.resolve()):p};let a=function(c,l,h){let f=s.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f};e.setLocalDescription=a,a=function(c,l,h){let f=r.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f},e.setRemoteDescription=a,a=function(c,l,h){let f=o.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f},e.addIceCandidate=a}function Vu(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(um(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function um(n){return n&&n.video!==void 0?Object.assign({},n,{video:Mu(n.video)}):n}function Gu(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(_r("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Wu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Xu(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function qu(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var ju={};Zo(ju,{removeExtmapAllowMixed:()=>dl,shimAddIceCandidateNullOrEmpty:()=>Do,shimConnectionState:()=>ul,shimMaxMessageSize:()=>Io,shimParameterlessSetLocalDescription:()=>No,shimRTCIceCandidate:()=>Po,shimRTCIceCandidateRelayProtocol:()=>hl,shimSendThrowTypeError:()=>Lo});var vr=kd($u());function Po(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=vr.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ii(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function hl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ii(n,"icecandidate",e=>{if(e.candidate){let t=vr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Io(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=vr.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=vr.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=vr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),f;l===0&&h===0?f=Number.POSITIVE_INFINITY:l===0||h===0?f=Math.max(l,h):f=Math.min(l,h);let p={};Object.defineProperty(p,"maxMessageSize",{get(){return f}}),this._sctp=p}return o.apply(this,arguments)}}function Lo(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ii(n,"datachannel",s=>(t(s.channel,s.target),s))}function ul(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function dl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Do(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function No(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var eM=kd($u());function dm({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Ro,i=am(n),s={browserDetails:i,commonShim:ju,extractVersion:xr,disableLog:rm,disableWarnings:om,sdp:eM};switch(i.browser){case"chrome":if(!rl||!sl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=rl,Do(n,i),No(n,i),il(n,i),bu(n,i),sl(n,i),Tu(n,i),Au(n,i),Eu(n,i),wu(n,i),Cu(n,i),Po(n,i),hl(n,i),ul(n,i),Io(n,i),Lo(n,i),dl(n,i);break;case"firefox":if(!cl||!al||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=cl,Do(n,i),No(n,i),ol(n,i),al(n,i),Pu(n,i),Ru(n,i),Du(n,i),Iu(n,i),Lu(n,i),Nu(n,i),Uu(n,i),Fu(n,i),Ou(n,i),ku(n,i),Po(n,i),ul(n,i),Io(n,i),Lo(n,i);break;case"safari":if(!ll||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=ll,Do(n,i),No(n,i),Gu(n,i),Xu(n,i),Hu(n,i),Bu(n,i),zu(n,i),Wu(n,i),Vu(n,i),qu(n,i),Po(n,i),hl(n,i),Io(n,i),Lo(n,i),dl(n,i);break;default:t("Unsupported browser!");break}return s}var tM=dm({window:typeof window>"u"?void 0:window}),Zu=tM;function ws(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var pl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function nM(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Ju=Zu.default||Zu,Uo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Ju.browserDetails.browser}getVersion(){return Ju.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Ju.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},iM=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),pm=()=>Math.random().toString(36).slice(2),fm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Ku=class extends pl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=fm,this.browser=Uo.getBrowser(),this.browserVersion=Uo.getVersion(),this.pack=vu,this.unpack=_u,this.supports=(function(){let t={browser:Uo.isBrowserSupported(),webRTC:Uo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(fm),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Uo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=iM,this.randomToken=pm}},On=new Ku,sM="PeerJS: ";var Qu=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[sM,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ne=new Qu,od={},rM=Object.prototype.hasOwnProperty,Ln="~";function Oo(){}Object.create&&(Oo.prototype=Object.create(null),new Oo().__proto__||(Ln=!1));function oM(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function mm(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new oM(t,i||n,s),o=Ln?Ln+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function fl(n,e){--n._eventsCount===0?n._events=new Oo:delete n._events[e]}function An(){this._events=new Oo,this._eventsCount=0}An.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)rM.call(t,i)&&e.push(Ln?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};An.prototype.listeners=function(e){var t=Ln?Ln+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};An.prototype.listenerCount=function(e){var t=Ln?Ln+e:e,i=this._events[t];return i?i.fn?1:i.length:0};An.prototype.emit=function(e,t,i,s,r,o){var a=Ln?Ln+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,f;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c.fn.apply(c.context,h)}else{var p=c.length,g;for(f=0;f<p;f++)switch(c[f].once&&this.removeListener(e,c[f].fn,void 0,!0),l){case 1:c[f].fn.call(c[f].context);break;case 2:c[f].fn.call(c[f].context,t);break;case 3:c[f].fn.call(c[f].context,t,i);break;case 4:c[f].fn.call(c[f].context,t,i,s);break;default:if(!h)for(g=1,h=new Array(l-1);g<l;g++)h[g-1]=arguments[g];c[f].fn.apply(c[f].context,h)}}return!0};An.prototype.on=function(e,t,i){return mm(this,e,t,i,!1)};An.prototype.once=function(e,t,i){return mm(this,e,t,i,!0)};An.prototype.removeListener=function(e,t,i,s){var r=Ln?Ln+e:e;if(!this._events[r])return this;if(!t)return fl(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&fl(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:fl(this,r)}return this};An.prototype.removeAllListeners=function(e){var t;return e?(t=Ln?Ln+e:e,this._events[t]&&fl(this,t)):(this._events=new Oo,this._eventsCount=0),this};An.prototype.off=An.prototype.removeListener;An.prototype.addListener=An.prototype.on;An.prefixed=Ln;An.EventEmitter=An;od=An;var As={};ws(As,"ConnectionType",()=>ss);ws(As,"PeerErrorType",()=>$t);ws(As,"BaseConnectionErrorType",()=>ed);ws(As,"DataConnectionErrorType",()=>ad);ws(As,"SerializationType",()=>yl);ws(As,"SocketEventType",()=>is);ws(As,"ServerMessageType",()=>wn);var ss=(function(n){return n.Data="data",n.Media="media",n})({}),$t=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),ed=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),ad=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),yl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),is=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),wn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),gm="1.5.5",td=class extends od.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+gm),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ne.log("Server message received:",r)}catch{Ne.log("Invalid server message",s.data);return}this.emit(is.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ne.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(is.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ne.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ne.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:wn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(is.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},ml=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ss.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ne.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ne.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ne.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:wn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ne.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(ed.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ne.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(ed.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ne.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ne.log("Listening for data channel"),e.ondatachannel=o=>{Ne.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Ne.log("Listening for remote stream"),e.ontrack=o=>{Ne.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===ss.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ne.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ne.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ne.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ss.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:wn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError($t.WebRTC,s),Ne.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError($t.WebRTC,i),Ne.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ne.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ne.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:wn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError($t.WebRTC,s),Ne.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError($t.WebRTC,i),Ne.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Ne.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Ne.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError($t.WebRTC,o),Ne.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ne.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ne.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError($t.WebRTC,t),Ne.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ne.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ne.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ne.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},gl=class extends od.EventEmitter{emitError(e,t){Ne.error("Error:",t),this.emit("error",new nd(`${e}`,t))}},nd=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},xl=class extends gl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},_l=class n extends xl{static#e=this.ID_PREFIX="mc_";get type(){return ss.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+On.randomToken(),this._negotiator=new ml(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ne.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ne.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ne.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case wn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case wn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ne.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ne.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},id=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",gm),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ne.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==On.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===On.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ne.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},vl=class n extends xl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ss.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+pm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new ml(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ne.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ne.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ne.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(ad.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case wn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case wn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ne.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},ko=class extends vl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>vl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ne.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Fo=class extends ko{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new pl,this.serialization=yl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=_u(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=nM(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=vu(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ne.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},sd=class extends ko{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=yl.None}},rd=class extends ko{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=On.chunkedMTU){this.emitError(ad.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=yl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Bo=class n extends gl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:sd,json:rd,binary:Fo,"binary-utf8":Fo,default:Fo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:On.CLOUD_HOST,port:On.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:On.randomToken(),config:On.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==On.CLOUD_HOST?this._options.secure=On.isSecure():this._options.host==On.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ne.setLogFunction(this._options.logFunction),Ne.logLevel=this._options.debug||0,this._api=new id(t),this._socket=this._createServerConnection(),!On.supports.audioVideo&&!On.supports.data){this._delayedAbort($t.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!On.validateId(i)){this._delayedAbort($t.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort($t.ServerError,s))}_createServerConnection(){let e=new td(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(is.Message,t=>{this._handleMessage(t)}),e.on(is.Error,t=>{this._abort($t.SocketError,t)}),e.on(is.Disconnected,()=>{this.disconnected||(this.emitError($t.Network,"Lost connection to server."),this.disconnect())}),e.on(is.Close,()=>{this.disconnected||this._abort($t.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case wn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case wn.Error:this._abort($t.ServerError,i.msg);break;case wn.IdTaken:this._abort($t.UnavailableID,`ID "${this.id}" is taken`);break;case wn.InvalidKey:this._abort($t.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case wn.Leave:Ne.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case wn.Expire:this.emitError($t.PeerUnavailable,`Could not connect to peer ${s}`);break;case wn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Ne.warn(`Offer received for existing Connection ID:${r}`)),i.type===ss.Media){let c=new _l(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===ss.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ne.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){Ne.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ne.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ne.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError($t.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ne.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError($t.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ne.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new _l(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ne.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ne.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ne.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ne.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ne.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ne.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort($t.ServerError,t))}};var hd="oddeleni0-",xm=4,_m="ABCDEFGHJKLMNPRSTUVXYZ",yr=n=>String(n??"").slice(0,14)||"Hr\xE1\u010D",aM=()=>Array.from(crypto.getRandomValues(new Uint32Array(5)),n=>_m[n%_m.length]).join(""),ie={peer:null,door:null,id:null,host:null,code:"",name:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map,on:{},stream:()=>null},cd={"peer-unavailable":"M\xEDstnost s t\xEDmhle k\xF3dem neexistuje.",network:"Nejde se spojit se seznamovac\xEDm serverem. Zkontroluj internet.","browser-incompatible":"Prohl\xED\u017Ee\u010D neum\xED WebRTC.","server-error":"Seznamovac\xED server neodpov\xEDd\xE1, zkus to za chv\xEDli."},ud=n=>new Promise((e,t)=>{let i=n?new Bo(n):new Bo,s=setTimeout(()=>{i.destroy(),t({type:"network"})},12e3);i.once("open",()=>{clearTimeout(s),e(i)}),i.once("error",r=>{clearTimeout(s),i.destroy(),t(r)})}),zo=(n,e)=>{let t=ie.conns.get(n);if(t?.open)try{return t.send(e),!0}catch{}return!1};ie.send=n=>{for(let e of n.to?[n.to]:ie.order)e!==ie.id&&!zo(e,n)&&e!==ie.host&&ie.id!==ie.host&&zo(ie.host,{s:"via",to:e,m:n})};var Ho=()=>ie.host===ie.id;function Ml(n,e){ie.conns.set(e,n),ie.last.set(e,performance.now()),n.on("data",t=>{!t||typeof t!="object"||(ie.last.set(e,performance.now()),cM(e,t))}),n.on("close",()=>dd(e,n)),n.on("error",()=>{})}function cM(n,e){if(e.s!=="ping"){if(e.s==="bye"){let t=ie.conns.get(n);dd(n,t),t?.close();return}if(e.s==="via"){Ho()&&ie.order.includes(n)&&ie.order.includes(e.to)&&e.m&&typeof e.m=="object"&&zo(e.to,{s:"rel",f:n,m:e.m});return}if(e.s==="rel"){n===ie.host&&ie.order.includes(e.f)&&e.m&&!e.m.s&&ie.on.msg({...e.m,f:e.f});return}if(e.s==="peer"){if(n===ie.host&&!ie.order.includes(e.id)){ie.order.push(e.id),ie.names[e.id]=yr(e.name),ie.on.peer(e.id,ie.names[e.id]);let t=ie.wait.get(e.id);t&&(ie.wait.delete(e.id),ym(t))}return}if(e.s==="left"){n===ie.host&&ld(e.id);return}!e.s&&ie.order.includes(n)&&ie.on.msg({...e,f:n})}}function dd(n,e){e&&ie.conns.get(n)!==e||(ie.conns.delete(n),ie.order.includes(n)&&(Ho()?(ld(n),ie.send({s:"left",id:n})):n===ie.host&&ld(n)))}function ld(n){if(!ie.order.includes(n)||n===ie.id)return;ie.order=ie.order.filter(i=>i!==n);let e=ie.conns.get(n);ie.conns.delete(n),e?.close(),ie.calls.get(n)?.close(),ie.calls.delete(n),n===ie.host&&(ie.host=ie.order[0],Ho()&&lM(ie.code)),ie.on.left(n,ie.host)}async function lM(n){for(let e=0;e<8&&ie.peer&&ie.code===n&&Ho();e++){await new Promise(t=>setTimeout(t,2500+e*1500));try{let t=await ud(hd+n);if(ie.code!==n||!ie.peer){t.destroy();return}ie.door=t,vm(t);return}catch{}}}function vm(n){n.on("connection",e=>e.on("open",()=>{let t=e.metadata||{};if(t.join){if(!Ho()||ie.order.length>=xm){e.send({s:"err",msg:ie.order.length>=xm?"M\xEDstnost je pln\xE1.":"M\xEDstnost u\u017E neexistuje."}),setTimeout(()=>e.close(),600);return}let i=e.peer;if(ie.order.includes(i))return e.close();let s=yr(t.name);Ml(e,i),e.send({s:"joined",host:ie.id,peers:ie.order.map(r=>({id:r,name:ie.names[r]}))}),ie.send({s:"peer",id:i,name:s}),ie.order.push(i),ie.names[i]=s,ie.on.peer(i,s)}else ie.conns.has(e.peer)||Ml(e,e.peer)})),n.on("call",e=>ie.order.includes(e.peer)?ym(e):ie.wait.set(e.peer,e))}function ym(n){ie.calls.set(n.peer,n),n.on("stream",e=>ie.on.voice(n.peer,e)),n.localStream||n.answer(ie.stream())}function Mm(n){ie.peer=n,ie.id=n.id,vm(n),n.on("disconnected",()=>setTimeout(()=>{ie.peer===n&&!n.destroyed&&n.reconnect()},3e3)),n.on("error",e=>console.warn("peer",e.type))}ie.create=async n=>{ie.close();for(let e=0;;e++){let t=aM();try{let i=await ud(hd+t);Mm(i),Object.assign(ie,{code:t,host:i.id,order:[i.id],names:{[i.id]:yr(n)}});return}catch(i){if(i.type!=="unavailable-id"||e>4)throw cd[i.type]||"M\xEDstnost se nepoda\u0159ilo zalo\u017Eit."}}};ie.join=async(n,e)=>{ie.close();let t;try{t=await ud()}catch(i){throw cd[i.type]||"Spojen\xED selhalo."}Mm(t);try{await new Promise((i,s)=>{let r=t.connect(hd+n,{reliable:!0,serialization:"json",metadata:{join:1,name:yr(e)}}),o=setTimeout(()=>s("Nepoda\u0159ilo se spojit nap\u0159\xEDmo. N\u011Bkter\xFD z router\u016F to nejsp\xED\u0161 blokuje, zkuste jinou s\xED\u0165."),15e3);t.on("error",a=>{a.type==="peer-unavailable"&&s(cd[a.type])}),r.once("data",a=>{if(clearTimeout(o),a.s!=="joined")return s(a.msg?String(a.msg):"Spojen\xED selhalo.");Object.assign(ie,{code:n,host:a.host,order:[...a.peers.map(c=>c.id),t.id],names:{[t.id]:yr(e)}}),a.peers.forEach(c=>ie.names[c.id]=yr(c.name)),Ml(r,a.host);for(let c of a.peers)if(c.id!==a.host){let l=t.connect(c.id,{reliable:!0,serialization:"json",metadata:{}});l.on("open",()=>Ml(l,c.id))}i()})})}catch(i){throw ie.close(),i}};ie.callAll=()=>{for(let n of ie.order)if(n!==ie.id&&!ie.calls.has(n)){let e=ie.peer.call(n,ie.stream());e&&(ie.calls.set(n,e),e.on("stream",t=>ie.on.voice(n,t)))}};ie.bye=()=>{for(let n of ie.conns.keys())zo(n,{s:"bye"})};ie.close=()=>{ie.bye();let n=ie.peer,e=ie.door;Object.assign(ie,{peer:null,door:null,id:null,host:null,code:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map}),n?.destroy(),e?.destroy()};ie.tick=()=>{if(!ie.peer)return;let n=performance.now();for(let[e]of ie.conns)if(zo(e,{s:"ping"}),n-(ie.last.get(e)||n)>9e3){let t=ie.conns.get(e);dd(e,t),t?.close()}};var pd=16,Sm=1.8,bm=10,jt,fd,bl,Vo,Mr,Sl,Tm,Kn=new Map,Be={state:"none",level:0,on:!0,vol:1,record:!1},hM="registerProcessor('cap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})";Be.setup=()=>{jt||(Oe.init(),jt=Oe.ctx(),fd=jt.createMediaStreamDestination(),Vo=jt.createGain(),Vo.connect(fd),Tm=jt.audioWorklet?.addModule(URL.createObjectURL(new Blob([hM],{type:"text/javascript"}))).then(()=>!0,()=>!1)||Promise.resolve(!1))};Be.stream=()=>(Be.setup(),fd.stream);Be.enable=async()=>{if(Be.setup(),bl)return!0;try{let n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});bl=n;let e=jt.createMediaStreamSource(n);return Mr=jt.createAnalyser(),Mr.fftSize=1024,Sl=new Float32Array(1024),e.connect(Vo),e.connect(Mr),Be.state="ok",!0}catch{return Be.state=navigator.mediaDevices?"denied":"insecure",!1}};Be.stopMic=()=>{bl?.getTracks().forEach(n=>n.stop()),bl=null,Mr=null,Be.state="none",Be.level=0};Be.attach=async(n,e)=>{Be.setup(),Be.detach(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=jt.createMediaStreamSource(e),s=jt.createGain(),r=jt.createBiquadFilter(),o=jt.createPanner(),a=jt.createGain();o.panningModel="HRTF",o.rolloffFactor=0,s.gain.value=0,a.gain.value=.22,r.frequency.value=15e3,i.connect(r).connect(s).connect(o).connect(Oe.out()),o.connect(a).connect(Oe.rev());let c={el:t,s:i,g:s,l:r,p:o,w:a,rms:0,clips:[],cur:null,pre:[],quiet:0,ok:!0};if(Kn.set(n,c),await Tm&&Kn.get(n)===c){let l=new AudioWorkletNode(jt,"cap",{numberOfOutputs:0});l.port.onmessage=h=>uM(c,h.data),i.connect(l),c.n=l}};Be.detach=n=>{let e=Kn.get(n);if(e){Kn.delete(n),e.el.srcObject=null;for(let t of["s","g","l","p","w","n"])e[t]?.disconnect()}};Be.clear=()=>{for(let n of[...Kn.keys()])Be.detach(n)};function uM(n,e){let t=0;for(let r of e)t+=r*r;n.rms=Math.sqrt(t/e.length);let i=e.length/jt.sampleRate,s=n.rms>.012;if(!Be.record||!n.ok){n.cur=null,n.pre=[],n.ok||(n.clips=[]);return}if(!n.cur){n.pre.push(e),n.pre.length>3&&n.pre.shift(),s&&(n.cur=n.pre,n.pre=[],n.loud=i,n.quiet=0);return}if(n.cur.push(e),s?(n.loud+=i,n.quiet=0):n.quiet+=i,n.quiet>.4||n.cur.length*i>3.2){if(n.loud>.35){let r=n.cur.length*e.length,o=jt.createBuffer(1,r,jt.sampleRate),a=o.getChannelData(0),c=.01;n.cur.forEach((f,p)=>a.set(f,p*e.length));for(let f of a)c=Math.max(c,Math.abs(f));let l=Math.min(6,.6/c),h=jt.sampleRate*.03|0;for(let f=0;f<r;f++)a[f]*=l*Math.min(1,f/h,(r-f)/h);n.clips.length<bm?n.clips.push(o):n.clips[Math.random()*bm|0]=o}n.cur=null}}var dM=n=>Math.pow(Math.max(0,Math.min(1,1-(n-Sm)/(pd-Sm))),1.7);Be.place=(n,e,t,i,s)=>{let r=Kn.get(n);if(!r)return;let o=jt.currentTime,a=e?Math.hypot(e.x-t.x,e.z-t.z):0,c=s?0:e?dM(a)*(i?.5:1):.85;r.gain=c*Be.vol,r.g.gain.setTargetAtTime(r.gain,o,.07),r.l.frequency.setTargetAtTime(i&&e?850:15e3,o,.09);let l=e&&a>.4?e:{x:t.x+t.fx,y:t.y,z:t.z+t.fz};r.p.positionX.value=l.x,r.p.positionY.value=l.y??1.5,r.p.positionZ.value=l.z};Be.allow=(n,e)=>{let t=Kn.get(n);t&&(t.ok=e)};Be.talking=n=>{let e=Kn.get(n);return!!e&&e.rms>.012&&e.gain>.02};Be.gain=n=>Kn.get(n)?.gain;Be.node=n=>Kn.get(n)?.g.gain.value;Be.clips=n=>Kn.get(n)?.clips.length||0;Be.mimic=(n,e)=>{let t=Kn.get(n)?.clips;if(!t?.length)return!1;let i=t[Math.random()*t.length|0],s=jt.createBufferSource(),r=Oe.voiceOut(e);return s.buffer=i,s.playbackRate.value=.9+Math.random()*.1,r.gain.value=1.5*Be.vol,s.connect(r),s.start(),s.onended=()=>setTimeout(()=>r.kill(),1500),!0};Be.tick=n=>{if(Vo&&Vo.gain.setTargetAtTime(n?1:0,jt.currentTime,.02),!Mr||!n){Be.level=0;return}Mr.getFloatTimeDomainData(Sl);let e=0;for(let i of Sl)e+=i*i;let t=Math.sqrt(e/Sl.length);Be.level=Math.max(t,Be.level*.9)};var ft=n=>document.querySelector(n),Al=location.search.includes("debug"),Im=5,Dn=(n,e,t)=>Math.max(e,Math.min(t,n)),Ut=(n,e,t)=>n+(e-n)*t,mE=Math.PI*2,qo=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),Wo=["Den 1. Pacienti z nult\xE9ho odd\u011Blen\xED nesp\xED. Pr\xFD \u010Dekaj\xED, a\u017E zhasneme.","Prim\xE1\u0159 nechal zazd\xEDt okna. \u201ENa sv\u011Btlo si zvykli moc rychle.\u201C","Nasloucha\u010Dovi jsme vzali o\u010Di. Od t\xE9 doby sly\u0161\xED i to, co si jen mysl\xEDm.","Sestra Al\u017Eb\u011Bta st\xE1la r\xE1no u m\xE9 postele. Porcel\xE1n na jej\xEDch rukou byl tepl\xFD.","Ve strop\u011B n\u011Bco \u0161kr\xE1be. \xDAdr\u017Eb\xE1\u0159 tam vlezl v \xFAter\xFD. \u0160kr\xE1be to d\xE1l.","Nesvi\u0165te na m\u016Fry. Nesvi\u0165te na m\u016Fry. NESVI\u0164TE.","Sanit\xE1\u0159 Hrub\xFD nem\xE1 v dokumentaci datum n\xE1stupu. Ani datum \xFAmrt\xED.","V\xFDtah jezd\xED jen dol\u016F. Nahoru jede teprve z p\xE1t\xE9ho patra. Kdo to navrhl?","Po\u010D\xEDtal jsem dve\u0159e. Dvakr\xE1t. Dnes je jich o t\u0159i v\xEDc ne\u017E v\u010Dera.","Chodby se p\u0159es noc p\u0159eskl\xE1d\xE1vaj\xED. Mapu kreslete v\u017Edycky znovu.","Sv\xED\u010Dky nejsou pro bohy. Sv\xED\u010Dky jsou, aby se vid\u011Blo, kdo stoj\xED za v\xE1mi.","Pokud tohle \u010Dtete, jste nov\xFD pacient. V\xEDtejte na odd\u011Blen\xED 0."],fM=[["bat","Lep\u0161\xED \u010Dl\xE1nky","Baterka vydr\u017E\xED o 40 % d\xE9le."],["sta","Druh\xFD dech","O 40 % v\xEDc v\xFDdr\u017Ee p\u0159i b\u011Bhu."],["quiet","M\u011Bkk\xE9 podr\xE1\u017Eky","Kroky jsou o 35 % ti\u0161\u0161\xED."],["hp","Morfium","O jeden \u017Eivot v\xEDc a pln\xE9 uzdraven\xED."],["burn","Halogen","Sv\u011Btlo p\xE1l\xED Plazivce dvakr\xE1t tolik."],["flare","Krabice sv\u011Btlic","T\u0159i sv\u011Btlice nav\xEDc."],["bottle","Pr\xE1zdn\xE9 lahve","\u010Cty\u0159i lahve nav\xEDc."],["fast","Adrenalin","Pohyb o 7 % rychlej\u0161\xED."],["hands","Zru\u010Dnost","V\u0161echny \u010Dinnosti trvaj\xED polovi\u010Dn\xED dobu."],["eyes","Ko\u010Di\u010D\xED o\u010Di","Ve tm\u011B vid\xED\u0161 o n\u011Bco v\xEDc."]],pM={none:"",blackout:"V\xFDpadek: nesv\xEDt\xED jedin\xE1 lampa.",fog:"Mlha: sv\u011Btlo dos\xE1hne sotva p\xE1r metr\u016F.",flood:"Zatopeno: kroky ve vod\u011B je sly\u0161et d\xE1l.",red:"Nouzov\xE9 osv\u011Btlen\xED: v\u0161echno je rud\xE9."},mM={fuse:["Najdi pojistky a zapoj je do rozvad\u011B\u010De","pojistky"],valve:["Otev\u0159i parn\xED ventily","ventily"],candle:["Zapal ritu\xE1ln\xED sv\xEDce","sv\xEDce"]},gM={fuse:"pojistku",battery:"baterie",medkit:"l\xE9k\xE1rni\u010Dku",flare:"sv\u011Btlici",bottle:"lahev",file:"spis pacienta"},xM=["#5a2a1e","#1f3d4f","#3f4a22","#4a3a55"],Ue=Object.assign({best:0,night:1,wins:0,runs:0,notes:0,name:"",sens:1,bright:1,vol:.8,q:"auto",maxF:0,mic:"open",vv:1,mim:!0},(()=>{try{return JSON.parse(localStorage.oddeleni0||"{}")}catch{return{}}})()),Rs=()=>{try{localStorage.oddeleni0=JSON.stringify(Ue)}catch{}};{let n="lights_fragment_begin",e=et[n],t=e.indexOf("RE_Direct("),i=e.indexOf(";",t)+1;et[n]=e.slice(0,t)+"{ vec3 sp0 = reflectedLight.directSpecular; "+e.slice(t,i)+" if ( UNROLLED_LOOP_INDEX < 2 ) reflectedLight.directSpecular = sp0; }"+e.slice(i)}var mn=new Qc(ft("#c")),hn=new kr,He=new un(72,innerWidth/innerHeight,.04,60);He.rotation.order="YXZ";hn.add(He);hn.background=new We(0);var y=window.__g={mode:"load",players:new Map,me:null,host:!0,L:null,W:null,dir:null,mon:[],flares:[],t:0,night:1,floor:1,score:0,bank:0,done:0,alarm:!1,ready:new Set,perks:{},solo:!0,keys:{},fear:0,chase:0,scene:hn,cam:He,pipe:mn},Lm,md,Dm=new eo(5926016,1709584,.1);hn.add(Dm);var _d=(n,e)=>{let t=new io(16777215,0,26,.5,.6,2);return t.castShadow=n,t.shadow.mapSize.set(e,e),t.shadow.bias=-.0012,t.shadow.normalBias=.018,t.shadow.camera.near=.12,t.shadow.radius=2.2,hn.add(t,t.target),t},Bt=_d(!0,1024),Cl=Array.from({length:4},()=>{let n=_d(!0,512);return n.angle=1.2,n.distance=9,n.penumbra=.8,n.lamp=null,n.k=0,n}),Xo=[],_M=Array.from({length:5},()=>{let n=new so(16777215,0,8,2);return hn.add(n),n}),[Qn,Go,rs,vM,yM]=_M,ei=new Jt;{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,40,64);t.addColorStop(0,"#3a3d42"),t.addColorStop(.3,"#8a8f96"),t.addColorStop(.42,"#2a2c30"),t.addColorStop(1,"#08090a"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=ei.mat=new Kr({matcap:new gs(n)}),s=(o,a,c,l)=>{let h=new pt(new kt(o,a,c,20),i);h.rotation.x=Math.PI/2,h.position.z=l,ei.add(h)};s(.017,.017,.16,0),s(.027,.019,.045,-.1),s(.028,.028,.02,-.13);for(let o=0;o<5;o++)s(.0185,.0185,.006,-.03+o*.02);let r=new pt(new jr(.024,20),new Sn({color:0,side:2}));r.position.z=-.141,ei.add(r),ei.lens=r,He.add(ei)}var MM=(()=>{let e=new Float32Array(2100);for(let r=0;r<700*3;r++)e[r]=Math.random()*9;let t=new Nt;t.setAttribute("position",new dn(e,3));let i=new qt({transparent:!0,depthWrite:!1,blending:vs,uniforms:{t:{value:0},c:{value:new z},o:{value:new z},d:{value:new z},I:{value:0},co:{value:.9}},vertexShader:"uniform float t,I,co; uniform vec3 c,o,d; varying float a; void main(){vec3 p=position+vec3(sin(t*.21+position.y*3.)*.4+t*.03,sin(t*.17+position.x*5.)*.3-t*.02,cos(t*.19+position.z*4.)*.4); p=mod(p-c,9.)-4.5+c; vec3 q=p-o; float l=length(q); a=I*smoothstep(co,mix(co,1.,.6),dot(q/l,d))/(1.+l*l*.7)*smoothstep(.35,.9,l); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(5.5/-v.z,1.,4.5);}",fragmentShader:"varying float a; void main(){float r=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.94,.82)*a*smoothstep(.5,.1,r),1.);}"}),s=new Xr(t,i);return s.frustumCulled=!1,hn.add(s),s})(),tt={id:1,code:"",send(n){y.solo||ie.send(n)},all(n){tt.send(n),Hm(n,tt.id)},act(n){n.t="act",y.host?km(n,tt.id):tt.send({...n,to:ie.host})}};async function SM(n){Be.setup(),ie.stream=Be.stream,Ue.mic!=="off"&&await Be.enable();let e=Ue.name||"Hr\xE1\u010D";n?await ie.join(n,e):await ie.create(e),tt.id=ie.id,tt.code=ie.code,y.solo=!1,y.host=ie.host===ie.id,[...y.players.values()].forEach(yd),y.players.clear();for(let t of ie.order)vd(t,ie.names[t],t===ie.id);ie.callAll()}ie.on.voice=(n,e)=>Be.attach(n,e);ie.on.peer=(n,e)=>{vd(n,e),y.host&&(tt.send({t:"lobby",night:y.night,to:n}),(y.mode==="play"||y.mode==="between")&&tt.send({...bM(),to:n})),Ps(e+" se p\u0159ipojil"),y.mode==="lobby"&&Pl()};ie.on.msg=n=>{y.solo||(n.t==="act"?y.host&&km(n,n.f):(n.t==="p"||n.t==="rev"||n.f===ie.host)&&Hm(n,n.f))};ie.on.left=(n,e)=>{let t=y.players.get(n);t&&(Ps(t.name+" ode\u0161el"),yd(t)),Be.detach(n),y.ready.delete(n),e===tt.id&&!y.host&&(y.host=!0,y.mode==="play"&&(Um(),y.dir.unpack(y.mon.map(i=>[i.id,i.tx,i.tz,i.yaw,i.st,i.up])),y.dir.time=99,Ps("Te\u010F hostuje\u0161 hru ty"))),y.mode==="lobby"&&Pl(),y.host&&Bm(),y.mode==="over"&&wd()};var bM=()=>({t:"snap",st:y.startEv,door:y.L.doors.map(n=>+n.open),item:y.L.items.filter(n=>n.taken).map(n=>n.i),node:y.L.nodes.filter(n=>n.done).map(n=>n.i),done:y.done,bank:y.bank,alarm:y.alarm,score:y.score});function vd(n,e,t){let i={id:n,name:e,me:t,x:0,z:0,yaw:0,pitch:0,fl:!1,foc:!1,cr:!1,mv:0,n:0,hp:3,st:"ok",hid:-1,bp:1,inv:0,idx:0,tx:0,tz:0,tyaw:0,sd:0,sp:0},s=[...y.players.values()].map(r=>r.idx);for(;s.includes(i.idx);)i.idx++;if(y.players.set(n,i),t)y.me=Object.assign(i,{bat:100,sta:100,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,vy:0,h:1.62,bob:0,bleed:0});else{i.m=wo("human",xM[i.idx%4]),hn.add(i.m);let r=new pt(new kt(.02,.016,.16,12),new Yt({color:1513498,roughness:.4})),o=new pt(new fi(.018,10,8),new Sn);if(r.position.set(-.06,-.1,.03),r.rotation.x=-1.4,o.position.y=-.08,r.add(o),i.len=o,i.m.b.haR.add(r),i.torch=r,i.tag=cu(e,"#c9c6b8",.5),i.tag.position.y=2.05,i.m.add(i.tag),!Xo.find(a=>!a.owner)){let a=_d(!0,512);a.angle=.5,a.color.set(16773336),Xo.push(a)}i.l=Xo.find(a=>!a.owner),i.l.owner=i,i.l.visible=!0}return Nm(),i}function yd(n){n.m&&hn.remove(n.m),n.l&&(n.l.owner=null,n.l.visible=!1),y.players.delete(n.id),Nm()}var Nm=()=>{let n=Xo.filter(e=>e.owner).length>=2?3:4;Cl.forEach((e,t)=>e.visible=t<n)};function Um(){y.dir=new nl(y.L,{door:(n,e,t)=>tt.all({t:"door",i:n,o:e,bang:t}),hit:EM,lit:wM,ev:(n,e)=>tt.all({t:"mev",k:n,i:e.id})},1+.035*(y.floor-1)+.06*(y.night-1)),y.dir.alarm=y.alarm}function TM(){y.W?.dispose(),y.mon.forEach(n=>{hn.remove(n.m),n.m.children[0].skeleton.dispose()}),y.flares.forEach(n=>hn.remove(n.o)),y.mon=[],y.flares=[],y.shards=[],y.dir=null,Cl.forEach(n=>{n.lamp=null,n.k=0,n.intensity=0})}function Fm(n,e,t){TM();let i=y.L=Gp(n,e,t);y.W=jp(i,Lm),hn.add(y.W.group),y.seen=new Uint8Array(i.N*i.N),y.mon=i.spawns.map((s,r)=>{let o=wo(s.type);return o.seed=r*7,o.position.set(s.x,0,s.z),hn.add(o),{id:r,type:s.type,m:o,x:s.x,z:s.z,tx:s.x,tz:s.z,yaw:0,ty:0,st:0,up:0,y:0,snd:Math.random()*6,stp:0}})}function Em(n,e){n={...n,seed:n.seed|0,run:n.run|0,floor:Dn(n.floor|0,1,Im),night:Dn(n.night|0,1,5)},y.startEv=n,y.floor=n.floor,y.night=n.night,n.reset&&(y.score=0,y.perks={},Object.assign(y.me,{hp:3,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,bat:100}),Ue.runs++,Rs()),y.done=0,y.bank=0,y.alarm=!1,y.lift=0,y.ready.clear(),y.time=0,y.over=!1,y.stats={files:0},Fm(n.seed,n.floor,n.night);let t=y.me,i=y.L.elev;[...y.players.values()].forEach(r=>{r.st="ok",r.hid=-1,r.inv=0}),t.hp<=0&&(t.hp=1);let s=t.idx;Object.assign(t,{x:i.x+(s%2?.5:-.5)*(y.players.size>1),z:i.z+(s>1?.5:-.3),yaw:Math.PI,pitch:0,fl:!0,sta:100,hid:-1,bat:Math.max(t.bat,55)}),t.tx=t.x,y.host&&Um(),Yo("play"),Oe.wet=y.L.mod==="flood",e||(Oe.play("ding"),Oe.play("bang",null,.5)),HM(),Td()}var Md=n=>{let e=new Date,t=n?yo(e.getFullYear()*400+e.getMonth()*31+e.getDate(),77):Math.random()*2**31|0;y.run=t,tt.all({t:"start",seed:yo(t,1),run:t,floor:1,night:y.night,reset:1})},Om=()=>tt.all({t:"start",seed:yo(y.startEv.run,y.floor+1),run:y.startEv.run,floor:y.floor+1,night:y.night});function km(n,e){let t=y.players.get(e),i=y.L;if(t){if(n.a==="ready")return y.ready.add(e),Bm();if(y.mode==="play"){if(n.a==="door"){let s=i.doors[n.i];if(!s)return;tt.all({t:"door",i:n.i,o:s.open?0:1}),y.dir.noise(s.wx,s.wz,t.cr?4:8.5)}if(n.a==="item"&&i.items[n.i]&&!i.items[n.i].taken&&tt.all({t:"item",i:n.i,by:e}),n.a==="node"){let s=i.nodes[n.i];if(!s||s.done||y.alarm)return;if(s.type==="panel"){if(!y.bank)return;tt.all({t:"node",i:n.i,k:y.bank,by:e})}else tt.all({t:"node",i:n.i,k:1,by:e});y.dir.noise(s.x,s.z,s.type==="candle"?5:15),y.done>=i.need&&(tt.all({t:"power"}),y.dir.alarm=!0)}n.a==="throw"&&tt.all({t:"throw",k:n.k,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz}),n.a==="noise"&&y.dir.noise(n.x,n.z,Math.min(n.r,16)),n.a==="rev"&&tt.all({t:"rev",id:n.id,by:e})}}}function Bm(){y.mode==="between"&&y.host&&[...y.players.keys()].every(n=>y.ready.has(n))&&Om()}function EM(n,e){n.inv>y.t||(n.inv=y.t+3.5,tt.all({t:"hit",id:n.id,k:e.type}))}var zm=n=>{if(n.dead>y.t)return .02;if(y.alarm&&!n.elev)return .35+.65*Math.pow(Math.sin(y.t*2.6+n.x*.1)*.5+.5,2);if(!n.on)return n.flick>.8&&Math.sin(y.t*.7+n.ph)>.86&&Math.sin(y.t*47+n.ph)>.3?.5:0;if(!n.flick)return 1;let e=Math.sin(Math.floor(y.t*21+n.ph)*91.7)*4371.3,t=e-Math.floor(e);return Math.sin(y.t*.9+n.ph)*Math.sin(y.t*2.3+n.ph*2)>.75-n.flick*.7&&t<.6?.12:1};function wM(n,e){for(let t of y.L.lamps)if(Math.hypot(t.x-n,t.z-e)<4.2&&(y.alarm||t.on)&&!(t.dead>y.t)&&nn(y.L,n,e,t.x,t.z))return!0;for(let t of y.L.nodes)if(t.done&&t.type==="candle"&&Math.hypot(t.x-n,t.z-e)<3.5)return!0;for(let t of y.flares)if(Math.hypot(t.x-n,t.z-e)<4.5)return!0;return!1}function Hm(n,e){let t=y.L,i=y.me,s=y.players.get(e);switch(n.t){case"p":s&&!s.me&&(Object.assign(s,{tx:+n.x||0,tz:+n.z||0,tyaw:+n.y||0,tp:+n.p||0,fl:!!(n.fg&1),foc:!!(n.fg&2),cr:!!(n.fg&4),mv:+n.mv||0,n:+n.n||0,hp:+n.hp||0,st:["ok","down","dead"].includes(n.st)?n.st:"ok",hid:Number.isInteger(n.hid)&&y.L?.lockers[n.hid]?n.hid:-1,bp:+n.bp||1}),Be.allow(e,!(n.fg&8)),Math.hypot(s.x-n.x,s.z-n.z)>4&&(s.x=n.x,s.z=n.z));break;case"lobby":y.night=Dn(n.night|0,1,5),y.mode==="lobby"&&Pl();break;case"start":Em(n);break;case"snap":Em({...n.st,reset:1},!0),n.door.forEach((r,o)=>y.L.doors[o].open=!!r),n.item.forEach(r=>{y.L.items[r].taken=!0,y.W.items[r].visible=!1}),n.node.forEach(r=>{y.L.nodes[r].done=!0}),y.done=n.done,y.bank=n.bank,y.alarm=n.alarm,y.score=+n.score||0,wm();break;case"m":if(!y.host)for(let[r,o,a,c,l,h,f]of n.a){let p=y.mon[r];p&&(p.tx=o,p.tz=a,p.ty=c,p.st=l,p.up=h,p.hot=f)}break;case"door":{let r=t.doors[n.i];r.open=!!n.o,Oe.play(n.bang?"slam":"door",{x:r.wx,z:r.wz},n.bang?1.2:1);break}case"item":{let r=t.items[n.i];r.taken=!0,y.W.items[n.i].visible=!1,Oe.play("pick",r,.8),r.type==="fuse"&&(y.bank++,Ps(`Pojistka (${y.done+y.bank}/${t.need})`)),r.type==="file"&&(y.score+=40,y.stats.files++),n.by===tt.id&&AM(r.type);break}case"node":{let r=t.nodes[n.i];y.done+=n.k,y.score+=25*n.k*y.floor,r.type==="panel"?(y.bank=0,r.done=y.done>=t.need):r.done=!0,Oe.play({panel:"insert",valve:"steam",candle:"candle"}[r.type],r,1.2),wm(),y.done<t.need&&Ps(`${y.done} z ${t.need}`);break}case"power":y.alarm=!0,clearTimeout(y.bt),Oe.play("power"),Oe.play("sting"),Di("V\xFDtah m\xE1 proud. Sly\u0161ely to i ony. B\u011B\u017E k v\xFDtahu!",6);break;case"throw":{let r=lu(n.k);hn.add(r),y.flares&&(n.k==="flare"?y.flares:y.shards||=[]).push({o:r,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,t:0,id:"f"+Math.random()}),n.k==="flare"&&Oe.play("flare",n);break}case"mev":{let r=y.mon[n.i];if(!r)break;Oe.play(n.k==="doll"?"dollhum":r.type,r,1.6,2),n.k==="spot"&&i.st==="ok"&&Math.hypot(r.x-i.x,r.z-i.z)<12&&Oe.play("sting",null,.8);break}case"mim":{let r=y.mon[n.i];if(!r||n.who===tt.id)break;let o={x:r.x,y:r.y>.5?2.5:1.5,z:r.z};r.spoke=y.t,n.v&&Be.mimic(n.who,o)||Oe.play(n.v2<.75?"mimstep":"mimclick",{...o,y:.2},.9);break}case"hit":n.id===tt.id?CM(n.k):Oe.play("scare",y.players.get(n.id),.5);break;case"rev":n.id===tt.id&&i.st==="down"&&(i.st="ok",i.hp=1,Oe.play("heal"),Di("Jsi zp\xE1tky na nohou.",2)),n.by===tt.id&&(y.score+=30);break;case"end":y.score=+n.score||0,IM();break;case"over":LM(+n.score||0);break}}function wm(){y.L.nodes.forEach((n,e)=>{let t=y.W.nodes[e];t.slots?.forEach((i,s)=>i.visible=s<y.done),t.fl?.forEach(i=>i.visible=n.done)})}function AM(n){let e=y.me;if(n==="battery"&&(e.spare++,e.bat<40&&Sd()),n==="medkit"&&(e.hp<e.maxHp?Vm():e.med++),n==="flare"&&e.flare++,n==="bottle"&&e.bottle++,n==="file"){let t=Wo[Ue.notes%Wo.length];Ue.notes<Wo.length&&(Ue.notes++,Rs()),Di("\u201E"+t.replace(/[„“]/g,"")+"\u201C",7)}}var Sd=()=>{let n=y.me;n.spare>0&&n.bat<95&&(n.spare--,n.bat=Math.min(100,n.bat+55),Oe.play("click"))},Vm=()=>{y.me.hp=Math.min(y.me.maxHp,y.me.hp+1),Oe.play("heal")};function CM(n){let e=y.me;e.st==="ok"&&(e.hid=-1,e.hp--,y.hurt=1,e.boost=4,Oe.play("scare"),PM(n),e.hp<=0&&(y.players.size===1&&e.adren>0?(e.adren--,e.hp=1,e.black=3.2,e.safe=!0,Di("Posledn\xED d\xE1vka adrenalinu. P\u0159\xED\u0161t\u011B u\u017E se neprobere\u0161.",5)):(e.st="down",e.bleed=50,e.fl=!1,y.players.size>1&&Di("Jsi na zemi. Spoluhr\xE1\u010D t\u011B m\u016F\u017Ee zvednout.",5))))}var RM={};function PM(n){let e=RM[n]||=wo(n);e.scare=!0,e.visible=!0,e.stand=0,hn.add(e),y.scare={s:e,t:0,k:n}}function IM(){let n=y.floor>=Im;if(Ue.best=Math.max(Ue.best,y.score),Ue.maxF=Math.max(Ue.maxF,y.floor),Oe.play("lift"),n){Ue.wins++,Ue.night=Math.max(Ue.night,Math.min(5,y.night+1)),Rs(),Oe.play("win"),Yo("over"),y.won=!0,wd();return}Rs(),Yo("between"),XM()}function LM(n){y.score=n,y.won=!1,Ue.best=Math.max(Ue.best,n),Ue.maxF=Math.max(Ue.maxF,y.floor-1),Rs(),setTimeout(()=>{y.mode==="play"&&y.over&&(Yo("over"),wd())},2600),y.over=!0}var an=y.keys,bd=()=>y.mode==="play"&&!y.paused;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||(y.mode==="play"&&(["Tab","Space","AltLeft"].includes(n.code)||n.ctrlKey&&!n.shiftKey&&n.code!=="KeyR")&&n.preventDefault(),n.repeat)||(an[n.code]=!0,!bd()))return;let e=y.me;if((n.code==="Tab"||n.code==="KeyM")&&(y.map=!y.map,ft("#map").classList.toggle("hide",!y.map)),e.st==="ok"&&(n.code==="KeyF"&&e.hid<0&&(e.bat>0&&(e.fl=!e.fl),Oe.play("click")),n.code==="KeyR"&&Sd(),n.code==="KeyV"&&!y.solo&&Ue.mic==="open"&&(Be.on=!Be.on,Ps(Be.on?"Mikrofon zapnut\xFD":"Mikrofon ztlumen\xFD")),n.code==="KeyH"&&e.med&&e.hp<e.maxHp&&(e.med--,Vm()),n.code==="KeyC"&&(e.ct=!e.ct),n.code==="KeyG"&&e.flare>0&&Am("flare"),n.code==="KeyQ"&&e.bottle>0&&Am("bottle"),n.code==="KeyE"&&e.hid>=0)){let t=y.L.lockers[e.hid];e.hid=-1,e.x=t.x+t.fx*.75,e.z=t.z+t.fz*.75,e.eh=-1,Oe.play("locker",e),y.swal=!0}});addEventListener("keyup",n=>{an[n.code]=!1,n.code==="KeyE"&&(y.swal=!1)});addEventListener("blur",()=>{for(let n in an)an[n]=!1});function Am(n){let e=y.me;e[n]--;let t=new z(0,0,-1).applyEuler(He.rotation),i=n==="flare"?6:10;tt.act({a:"throw",k:n,x:He.position.x+t.x*.3,y:He.position.y-.1,z:He.position.z+t.z*.3,vx:t.x*i,vy:t.y*i+1.8,vz:t.z*i})}addEventListener("mousemove",n=>{if(!bd()||!(document.pointerLockElement||y.noLock&&n.buttons&1))return;let e=y.me,t=.0021*Ue.sens*(e.foc?.6:1),i=Dn(n.movementX,-250,250),s=Dn(n.movementY,-250,250);e.yaw-=i*t,e.pitch=Dn(e.pitch-s*t,-1.45,1.45)});addEventListener("mousedown",n=>{n.button===2&&(y.rmb=!0),n.target.id==="c"&&bd()&&!document.pointerLockElement&&Td()});addEventListener("mouseup",n=>{n.button===2&&(y.rmb=!1)});addEventListener("contextmenu",n=>n.preventDefault());function Td(){if(Oe.init(),Al){y.noLock=!0;return}try{ft("#c").requestPointerLock()?.catch(()=>{})}catch{}}document.addEventListener("pointerlockerror",()=>{y.noLock=!0});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?(y.noLock=!1,y.menuOpen&&(y.menuOpen=!1,y.paused=!1,ti(""))):y.mode==="play"&&jm()});addEventListener("pagehide",()=>ie.bye());addEventListener("beforeunload",n=>{y.mode==="play"&&!Al&&n.preventDefault()});var Li=new z,Gn=new z;function DM(){let n=y.me,e=y.L;if(n.st!=="ok"||n.hid>=0)return null;let t=null,i=.72,s=as("hands")?.5:1,r=(o,a,c,l,h,f,p,g)=>{Li.set(o,a,c).sub(He.position);let x=Li.length();if(x>l)return;let d=Li.normalize().dot(Gn)+(x<.8?.15:0)-x*.02;d>i&&nn(e,n.x,n.z,o-(o-n.x)*.22,c-(c-n.z)*.22)&&(i=d,t={txt:h,hold:f*s,fn:p,key:g})};for(let o of e.doors){let a=o.open,c=a?o.wx+(o.axis===0?.3:-.45):o.wx,l=a?o.wz+(o.axis===0?.4:.3):o.wz;if(Li.set(c,1.2,l).sub(He.position),Li.length()>2.1)continue;let f=Li.normalize().dot(Gn)-.05;f>i&&(i=f,t={txt:a?"Zav\u0159\xEDt":"Otev\u0159\xEDt",hold:0,fn:()=>tt.act({a:"door",i:o.i}),key:"d"+o.i})}for(let o of e.items)o.taken||r(o.x,o.y+.05,o.z,2.3,"Vz\xEDt "+gM[o.type],0,()=>tt.act({a:"item",i:o.i}),"i"+o.i);for(let o of e.nodes)o.done||(o.type==="panel"?r(o.x,1.4,o.z,2.2,y.bank?"Zapojit pojistky":"Chyb\xED pojistky",y.bank?2:-1,()=>tt.act({a:"node",i:o.i}),"n"+o.i):r(o.x,o.y,o.z,2.3,o.type==="valve"?"Oto\u010Dit ventilem (hlu\u010Dn\xE9)":"Zap\xE1lit sv\xEDce",o.type==="valve"?3.5:2,()=>tt.act({a:"node",i:o.i}),"n"+o.i));e.lockers.forEach((o,a)=>{[...y.players.values()].some(c=>c.hid===a)||r(o.x+o.fx*.25,1.2,o.z+o.fz*.25,1.9,"Schovat se",0,()=>{n.hid=a,n.fl=!1,n.x=o.x,n.z=o.z,n.yaw=Math.atan2(-o.fx,-o.fz),n.pitch=0,y.swal=!0,Oe.play("locker",o)},"l"+a)});for(let o of y.players.values())!o.me&&o.st==="down"&&r(o.x,.4,o.z,2.5,"Zvednout: "+o.name,4,()=>tt.act({a:"rev",id:o.id}),"p"+o.id);return t}var as=n=>y.perks[n]||0;function NM(n){let e=y.me,t=y.L;if(y.hurt=Math.max(0,(y.hurt||0)-n*.45),e.boost>0&&(e.boost-=n),e.black>0){e.black-=n,e.mv=0,e.n=0;return}if(e.st==="down"){e.n=0,e.mv=0,e.h=Ut(e.h,.35,n*4),y.players.size>1&&(e.bleed-=n)<0&&(e.st="dead",Di("Zem\u0159el jsi. Pokud ostatn\xED dojedou v\xFDtahem, v dal\u0161\xEDm pat\u0159e se vr\xE1t\xED\u0161.",6));return}if(e.st==="dead"){e.n=0,e.mv=0;return}if(e.hid>=0){e.n=0,e.mv=0,e.h=1.55,e.sta=Math.min(100,e.sta+n*14);let A=t.lockers[e.hid],S=Math.atan2(-A.fx,-A.fz);e.yaw=S+Dn(qo(S,e.yaw),-.6,.6),e.pitch=Dn(e.pitch,-.4,.4);return}let i=(an.KeyD||an.ArrowRight?1:0)-(an.KeyA||an.ArrowLeft?1:0),s=(an.KeyS||an.ArrowDown?1:0)-(an.KeyW||an.ArrowUp?1:0),r=Math.hypot(i,s);r&&(i/=r,s/=r),e.cr=!!(an.Space||e.ct);let o=(an.ShiftLeft||an.ShiftRight)&&r&&!e.cr&&s<=.1;e.sta<=0&&(e.tired=!0),e.sta>25&&(e.tired=!1);let a=o&&!e.tired;e.sta=Dn(e.sta+n*(a?-(e.boost>0?4:15)/(1+.4*as("sta")):r?9:15),0,100);let c=(e.cr?1.3:a?4.5:2.4)*(1+.07*as("fast"))*(e.boost>0?1.18:1)*(y.useP>0?.3:1),l=Math.sin(e.yaw),h=Math.cos(e.yaw),f=(i*h+s*l)*c,p=(-i*l+s*h)*c,g=Math.min(1,n*11);e.vx=Ut(e.vx||0,r?f:0,g),e.vz=Ut(e.vz||0,r?p:0,g);let x=e.x,d=e.z;e.x+=e.vx*n,e.z+=e.vz*n,Wp(t,e,.29);let u=Math.hypot(e.x-x,e.z-d);e.spd=u/n,e.mv=e.spd<.3?0:a?2:1,e.n=e.mv===0?0:(e.cr?.9:a?11.5:4.4)*Math.pow(.65,as("quiet")),e.h=Ut(e.h,e.cr?.95:1.62,Math.min(1,n*9)),e.sd+=u;let m=e.cr?.95:a?1.45:1.05;e.sd>m&&(e.sd=0,Oe.play("step",null,1,e.cr?.12:a?.75:.38)),e.bob+=u*Math.PI/m,e.foc=!!y.rmb&&e.fl,e.fl&&(e.bat-=n*(e.foc?1.25:.42)/(1+.4*as("bat")),e.bat<=0&&(e.bat=0,e.spare?Sd():(e.fl=!1,Oe.play("click"),Ps("Baterka je vybit\xE1")))),e.bp=1+as("burn");let v=y.use=DM();if(an.KeyE&&v&&!y.swal&&v.hold>=0)if(v.hold===0)v.fn(),y.swal=!0;else{if(y.useK!==v.key&&(y.useK=v.key,y.useP=0),y.useP+=n,v.key[0]==="n"&&t.nodes[+v.key.slice(1)].type==="valve"){let A=t.nodes[+v.key.slice(1)];y.W.nodes[A.i].wheel.rotation.z-=n*3,(y.vt=(y.vt||0)-n)<0&&(y.vt=.7,Oe.play("valve",A),tt.act({a:"noise",x:A.x,z:A.z,r:9}))}y.useP>=v.hold&&(v.fn(),y.useP=0,y.swal=!0)}else y.useP=0,y.useK=""}function UM(n){let e=y.L,t=y.me;y.time+=n;for(let r of y.players.values())if(!r.me){let o=Math.min(1,n*11),a=r.x,c=r.z;r.x=Ut(r.x,r.tx,o),r.z=Ut(r.z,r.tz,o),r.yaw+=qo(r.yaw,r.tyaw||0)*o,r.pitch=Ut(r.pitch,r.tp||0,o),r.sp=Math.hypot(r.x-a,r.z-c)/n,r.sd+=r.sp*n,r.sd>(r.mv===2?1.45:1.05)&&(r.sd=0,Oe.play("step",{x:r.x,y:.1,z:r.z},1,r.cr?.12:r.mv===2?1:.5))}for(let r of y.W.doors){let o=r.D.open?1:0;r.a!==o&&(r.a=o>r.a?Math.min(1,r.a+n*2.2):Math.max(0,r.a-n*2.8),r.piv.rotation.y=r.b0+1.75*(r.a*r.a*(3-2*r.a)))}let i=(r,o)=>{if(r.rest)return!1;r.vy-=9.8*n;let a=Math.hypot(r.vx,r.vz),c=!1;return a>.05&&(bs(e,r.x,r.z,r.vx/a,r.vz/a,a*n+.06)<a*n+.05?(s(r.x+Math.sign(r.vx)*.12,r.z)?r.vx*=-o:r.vz*=-o,c=!0):(r.x+=r.vx*n,r.z+=r.vz*n)),r.y+=r.vy*n,r.y>2.9-.05&&(r.vy=-Math.abs(r.vy)*.3),r.y<.025&&(r.y=.025,c=!0,r.vy=-r.vy*.3,r.vx*=.6,r.vz*=.6,Math.abs(r.vy)<.4&&Math.hypot(r.vx,r.vz)<.4&&(r.rest=!0)),r.o.position.set(r.x,r.y,r.z),r.rest||(r.o.rotation.x+=n*9),c},s=(r,o)=>e.g[jn(e,r,o)]===0;if(y.flares=y.flares.filter(r=>(i(r,.4),r.t+=n,r.t>28?(hn.remove(r.o),!1):!0)),y.shards=(y.shards||[]).filter(r=>(r.t+=n,i(r,.3)||r.t>6?(Oe.play("glass",r,1.4),hn.remove(r.o),y.host&&y.dir.noise(r.x,r.z,17),!1):!0)),y.host&&!y.over){let r=[...y.players.values()];if(r.forEach(c=>{c.me&&c.black>0}),t.safe){t.safe=!1;for(let c of y.dir.ms)if(Math.hypot(c.x-t.x,c.z-t.z)<12){let l=y.dir.farFrom(t,14);c.x=l.x,c.z=l.z,c.path=null,c.st=0}}y.dir.update(n,r,y.flares);for(let c of y.dir.ms){let l=y.mon[c.id];l.tx=c.x,l.tz=c.z,l.ty=c.yaw,l.st=c.st,l.up=c.up,l.hot=c.hot}if((y.nt=(y.nt||0)-n)<0&&(y.nt=1/13,y.solo||tt.send({t:"m",a:y.dir.pack()})),!y.solo&&y.time>25&&(y.mt=(y.mt??12)-n)<0){let c=y.dir.mimic(r);y.mt=c?18+Math.random()*32:3,c&&tt.all({t:"mim",i:c[0],who:c[1],v:Math.random()<.75?1:0,v2:Math.random()})}let o=r.filter(c=>c.st==="ok"),a=()=>Math.round(y.score);!o.length&&!(t.black>0)&&(y.over=!0,tt.all({t:"over",score:a()})),y.alarm&&o.length&&o.every(c=>e.g[jn(e,c.x,c.z)]===4)?(y.lift+=n,y.lift>2&&(y.over=!0,tt.all({t:"end",score:Math.round(y.score+(100*y.floor+Math.max(0,420-y.time)/3)*(1+.25*(y.night-1)))}))):y.lift=0}!y.solo&&(y.pt=(y.pt||0)-n)<0&&(y.pt=1/16,tt.send({t:"p",x:+t.x.toFixed(2),z:+t.z.toFixed(2),y:+t.yaw.toFixed(3),p:+t.pitch.toFixed(2),fg:(t.fl?1:0)|(t.foc?2:0)|(t.cr?4:0)|(Ue.mim?0:8),mv:t.mv,n:+t.n.toFixed(1),hp:t.hp,st:t.st,hid:t.hid,bp:t.bp}))}var Gm=()=>{let n=y.me;return n.st!=="dead"?n:[...y.players.values()].find(e=>e.st==="ok")||n};function FM(n){let e=y.L,t=Gm(),i=0,s=0;y.moths=[];for(let r of y.mon){let o=r.x,a=r.z,c=Math.min(1,n*(y.host?30:12));Math.hypot(r.tx-r.x,r.tz-r.z)>5?(r.x=r.tx,r.z=r.tz):(r.x=Ut(r.x,r.tx,c),r.z=Ut(r.z,r.tz,c)),r.yaw+=qo(r.yaw,r.ty)*c;let l=n?Math.min(7,Math.hypot(r.x-o,r.z-a)/n):0,h=Math.hypot(r.x-t.x,r.z-t.z),f=h<24;r.y=Ut(r.y,r.up?1:0,Math.min(1,n*5));let p=r.m;p.near=h<3.5,f&&Ao(p,n,y.t,l,r.st),p.visible=f&&h<28,p.position.set(r.x,r.y*(2.9-.02),r.z),p.rotation.set(0,r.yaw,0),r.y>.01&&(p.rotation.z=r.y*Math.PI),r.type==="moth"&&y.moths.push(r);let g=r.st===2||r.type==="doll"&&r.st===4?1:.55;i=Math.max(i,g*Dn(1-h/13,0,1)),r.st===2&&r.type!=="doll"&&h<16&&(s=Math.max(s,1-h/18)),h<26&&(r.stp+=l*n,r.type==="orderly"&&r.stp>.95?(r.stp=0,Oe.play("ostep",{x:r.x,y:.1,z:r.z})):r.type==="listener"&&r.stp>1.1?(r.stp=0,Oe.play("step",{x:r.x,y:.1,z:r.z},.9,.7)):r.type==="doll"&&r.stp>.85&&(r.stp=0,Oe.play("doll",r,.8)),(r.snd-=n)<0&&r.type!=="doll"&&(r.snd=r.st===2?1.6+Math.random():r.type==="moth"?1.7:2.5+Math.random()*5,Oe.play(r.type,{x:r.x,y:r.y>.5?2.6:1.5,z:r.z},.75,r.st)),r.hot&&(r.bt=(r.bt||0)-n)<0&&(r.bt=.22,Oe.play("burn",r)))}for(let r of e.lamps)for(let o of y.moths)!r.elev&&Math.hypot(r.x-o.x,r.z-o.z)<5.5&&(!(r.dead>y.t)&&zm(r)>.3&&Oe.play("zap",r,.8),r.dead=y.t+2.5);if(y.fear=Ut(y.fear,y.mode==="play"?i:0,n*2),y.chase=Ut(y.chase,s,n*2.5),(y.hb=(y.hb||0)-n)<0){let r=Math.max(y.fear,y.me?.hp===1&&y.mode==="play"?.45:0);y.hb=1.15-r*.65,r>.18&&Oe.play("heart",null,r)}y.me&&y.mode==="play"&&y.me.sta<45&&(y.br=(y.br||0)-n)<0&&(y.br=1.35,Oe.play("breath",null,1-y.me.sta/60))}var os={y:0,p:0},on=new z,gd=new z;function OM(n){let e=y.t,t=y.L,i=mn.fog.material.uniforms,s=mn.fin.material.uniforms,r=y.me,o=y.mode==="play"||y.mode==="between",a=o?Gm():null;s.hurt.value=(y.hurt||0)*.9,s.fear.value=y.fear,s.gray.value=r&&o?r.st!=="ok"?.8:r.hp===1?.35:0:0,s.exp.value=1.15*Ue.bright,s.lock.value=Ut(s.lock.value,r?.hid>=0&&o?1:0,Math.min(1,n*14));let c=y.mode==="between"?1:r?.black>0&&o?Dn(r.black,0,1):y.over&&r?.st!=="ok"?1:0;if(s.fade.value=Ut(s.fade.value,c,Math.min(1,n*(c?2:1.2))),a)if(a.me&&a.st!=="dead"){let M=Math.sin(a.bob)*.032*(a.cr?.6:1),C=Math.cos(a.bob*.5)*.02,D=a.hid>=0?t.lockers[a.hid]:null;He.position.set((D?D.x+D.fx*.2:a.x)+Math.cos(a.yaw)*C,a.h+M,(D?D.z+D.fz*.2:a.z)-Math.sin(a.yaw)*C),He.rotation.set(a.pitch+Math.sin(e*.9)*.003,a.yaw,C*.18+(a.st==="down"?.7:0)+Math.sin(e*37)*.012*(y.hurt||0))}else He.position.set(a.x,1.62,a.z),He.rotation.set(a.pitch,a.yaw,0);else if(y.menuCam){let M=y.menuCam;He.position.set(M.x+Math.sin(e*.23)*.12,1.5+Math.sin(e*.31)*.04,M.z+Math.cos(e*.19)*.1),He.rotation.set(0,M.yaw+Math.sin(e*.17)*.05,0)}let l=72+(r?.mv===2&&o?5:0)-(r?.foc&&o?9:0)-y.fear*3;He.fov=Ut(He.fov,l,Math.min(1,n*6)),He.updateProjectionMatrix(),He.updateMatrixWorld(),Gn.set(0,0,-1).applyQuaternion(He.quaternion),gd.set(1,0,0).applyQuaternion(He.quaternion),os.y+=qo(os.y,He.rotation.y)*Math.min(1,n*11),os.p=Ut(os.p,He.rotation.x,Math.min(1,n*11));let h=r?Math.cos((r.bob||0)*.5)*.02:0;on.set(0,0,-1).applyEuler(new zn(os.p+Math.sin(e*1.3)*.008-.02,os.y+h+Math.sin(e*.8)*.008,0,"YXZ"));let f=a&&a.fl&&a.st==="ok"||!a&&y.menuCam?.fl,p=1;for(let M of y.moths||[])a&&(p=Math.min(p,Math.hypot(M.x-a.x,M.z-a.z)/7));let g=f?1:0;if(f&&(p<1||r&&a?.me&&r.bat<14)){let M=Math.sin(Math.floor(e*24)*78.2)*4375;M-Math.floor(M)<.35&&(g=.18)}let x=a?.foc?1:0;y.fz=Ut(y.fz||0,x,Math.min(1,n*8));let d=g*Ut(150,430,y.fz)*Dn(Math.pow((y.bd||3)/5,1.85),.004,1)*(a?.me&&r.bat<30?.5+r.bat/60:1);Bt.angle=Ut(.62,.24,y.fz),Bt.intensity=d,Bt.distance=32,Bt.color.setRGB(1,.93,.8),Bt.position.copy(He.position).addScaledVector(gd,.2),Bt.position.y-=.16,Bt.target.position.copy(Bt.position).add(on),Bt.target.updateMatrixWorld(),ei.visible=!!a?.me&&a.st==="ok"&&a.hid<0,ei.scale.setScalar(.72),ei.position.set(.19,-.2+h*.3,-.42),ei.rotation.set(os.p-He.rotation.x+.03,qo(He.rotation.y,os.y)+.05,0),ei.lens.material.color.setScalar(g*9),ei.mat.color.setScalar(.04+g*.1);{let M=Math.hypot(on.x,on.z)||1e-4,C=bs(t,Bt.position.x,Bt.position.z,on.x/M,on.z/M,14)/M;on.y<0?C=Math.min(C,Bt.position.y/-on.y):on.y>0&&(C=Math.min(C,(2.9-Bt.position.y)/on.y));for(let P of[-.4,.4]){let I=Math.cos(P),N=Math.sin(P),O=on.x*I-on.z*N,G=on.x*N+on.z*I;C=Math.min(C,bs(t,Bt.position.x,Bt.position.z,O/M,G/M,14)*1.7+.15)}for(let P of[...y.mon,...y.players.values()])if(!P.me){let I=P.x-He.position.x,N=P.z-He.position.z,O=Math.hypot(I,N);O<C&&(I*on.x+N*on.z)/(O*M+1e-4)>.93&&(C=Math.max(.4,O-.3))}y.bd=Ut(y.bd||2,C,Math.min(1,n*14));let D=Math.max(.2,y.bd*.62);Qn.position.copy(Bt.position).addScaledVector(on,D),Qn.position.y=Dn(Qn.position.y,.3,2.9-.3),Qn.color.setRGB(1,.86,.68),Qn.decay=1,Qn.intensity=g*.62*Dn(y.bd/1.6,.12,1),Qn.distance=8}let u=0,m=0,v=(M,C,D,P,I,N)=>{u>=Ri||(i.sP.value[u].set(M.x,M.y,M.z,N),i.sD.value[u].set(C.x,C.y,C.z,Math.cos(D)),i.sC.value[u++].set(P[0]*I,P[1]*I,P[2]*I))},A=(M,C,D,P,I)=>{m>=ns||I<=0||(i.pP.value[m].set(M,C,D,1),i.pC.value[m++].set(P[0]*I,P[1]*I,P[2]*I))};g>0&&v(Bt.position,on,Bt.angle,[1,.92,.78],g*Ut(1,3.2,y.fz),14);for(let M of Xo){let C=M.owner;if(!C)continue;let D=C.m;D.visible=C.hid<0&&C.st!=="dead"&&C!==a&&o,D.position.set(C.x,0,C.z),D.rotation.y=C.yaw+Math.PI,D.cr=C.cr,D.dn=C.st==="down",D.pitch=C.pitch,D.visible&&(Ao(D,n,e,C.sp,0),C.tag.quaternion.copy(D.quaternion).invert().multiply(He.quaternion),C.tag.position.y=C.st==="down"?.8:2.02-(C.cr?.4:0));let P=C.fl&&C.st==="ok"&&C.hid<0&&C!==a&&o;if(C.len.material.color.setScalar(P?14:.05),M.intensity=P?C.foc?260:85:0,M.angle=C.foc?.24:.55,P){let I=kM.set(-Math.sin(C.yaw)*Math.cos(C.pitch),Math.sin(C.pitch),-Math.cos(C.yaw)*Math.cos(C.pitch));C.torch.getWorldPosition(M.position),M.position.addScaledVector(I,.14),M.target.position.copy(M.position).add(I),M.target.updateMatrixWorld();let N=Math.hypot(I.x,I.z)||1e-4;v(M.position,I,M.angle,[1,.92,.78],C.foc?8:4.5,Math.min(12,bs(t,M.position.x,M.position.z,I.x/N,I.z/N,12)/N))}}for(;u<Ri;u++)i.sP.value[u].w=0;let S=[];t.lamps.forEach((M,C)=>{let D=M.b=zm(M),P=y.alarm&&!M.elev?[1,.1,.05]:M.col,I=D*6;Cm.setRGB(P[0]*I+.02,P[1]*I+.02,P[2]*I+.02),y.W.tube.setColorAt(C,Cm);let N=M.x-He.position.x,O=M.z-He.position.z,G=Math.hypot(N,O);if((M.on||y.alarm||D>.1)&&G<24){let H=nn(t,He.position.x,He.position.z,M.x,M.z);M.v=Ut(M.v||0,H?1:0,Math.min(1,n*6)),S.push([G-(H?9:0)-(N*Gn.x+O*Gn.z>0?3:0),M,P])}else M.v=0}),y.W.tube.instanceColor.needsUpdate=!0,S.sort((M,C)=>M[0]-C[0]);let R=Cl.filter(M=>M.visible),b=S.slice(0,R.length).map(M=>M[1]);for(let M of R)M.lamp&&!b.includes(M.lamp)&&(M.k-=n*5,M.k<=0&&(M.lamp=null,M.k=0));for(let M of b)if(!R.some(C=>C.lamp===M)){let C=R.find(D=>!D.lamp);C&&(C.lamp=M,C.position.set(M.x,M.y-.06,M.z),C.target.position.set(M.x,0,M.z),C.target.updateMatrixWorld())}for(let M of R){let C=M.lamp;if(!C){M.intensity=0;continue}b.includes(C)&&(M.k=Math.min(1,M.k+n*5));let D=y.alarm&&!C.elev?[1,.1,.05]:C.col;M.color.setRGB(...D),M.intensity=C.b*M.k*(D[1]<.3?19:15)}for(let[,M,C]of S.slice(0,5))A(M.x,M.y-.12,M.z,C,M.b*M.v*.55);{let M=S[0]?.[1];M&&M.v>.01?(Go.position.set(M.x,2.9-.5,M.z),Go.color.setRGB(...S[0][2]),Go.intensity=M.b*M.v*1.1,Go.distance=5):Go.intensity=0}rs.intensity=0;for(let M of y.mon)if(M.type==="orderly"&&M.m.visible){M.m.lantern.getWorldPosition(rs.position);let C=nn(t,He.position.x,He.position.z,M.x,M.z),D=.85+Math.sin(e*11)*.08+Math.sin(e*17.3)*.07;rs.color.setRGB(1,.42,.13),rs.intensity=5.5*D,rs.distance=9,M.lv=Ut(M.lv||0,C?1:0,n*6),A(rs.position.x,rs.position.y,rs.position.z,[1,.36,.09],.8*D*M.lv)}let _=[...y.flares.map(M=>[M,[1,.16,.07],11*(M.t>25?(28-M.t)/3:1),.06]),...t.nodes.filter(M=>M.done&&M.type==="candle").map(M=>[{x:M.x,y:.5,z:M.z},[1,.52,.16],3.6,.1])].map(M=>[Math.hypot(M[0].x-He.position.x,M[0].z-He.position.z),...M]).sort((M,C)=>M[0]-C[0]);for([vM,yM].forEach((M,C)=>{let D=_[C];if(!D||D[0]>22){M.intensity=0;return}let P=D[3]*(.82+Math.random()*.22+Math.sin(e*13+C)*.06);M.position.set(D[1].x,D[1].y+.14,D[1].z),M.color.setRGB(...D[2]),M.intensity=P,M.distance=10,nn(t,He.position.x,He.position.z,D[1].x,D[1].z)&&A(D[1].x,D[1].y+.1,D[1].z,D[2],P*D[4]*1.6)});m<ns;m++)i.pP.value[m].w=0;if(y.scare){let M=y.scare,C=M.s;if(M.t+=n,M.t>.95)C.visible=!1,y.scare=null;else{Ao(C,n,e*3,0,2),C.position.set(0,0,0),C.rotation.set(0,He.rotation.y+Math.sin(e*60)*.05,0),C.updateMatrixWorld(!0),C.b.head.localToWorld(Li.set(0,.1,.05));let D=.95-.47*Math.min(1,M.t*5),P=.02;C.position.set(He.position.x+Gn.x*D-Li.x+(Math.random()-.5)*P,He.position.y+Gn.y*D-Li.y+(Math.random()-.5)*P,He.position.z+Gn.z*D-Li.z),Qn.position.copy(He.position).addScaledVector(gd,.25),Qn.position.y+=.1,Qn.intensity=.55*(.4+Math.random()),Qn.distance=4,Qn.color.setRGB(1,.7,.55),Bt.intensity*=.06,ei.visible=!1}}Dm.intensity=(.14+.16*as("eyes"))*(y.mode==="menu"?1.2:1),i.dens.value=t.mod==="fog"?.085:.026;let T=MM.material.uniforms;T.t.value=e,T.c.value.copy(He.position),T.o.value.copy(Bt.position),T.d.value.copy(on),T.I.value=g*.55*(1+y.fz*2),T.co.value=Math.cos(Bt.angle),y.W.water&&y.W.water.material.normalMap.offset.set(e*.012,Math.sin(e*.3)*.02+e*.008),Oe.listener(He.position.x,He.position.y,He.position.z,Gn.x,Gn.y,Gn.z),Oe.update(n,y.fear,y.chase,He.position),mn.render(hn,He,e,n)}var kM=new z,Cm=new We;Oe.occl=(n,e)=>y.L?!nn(y.L,He.position.x,He.position.z,n,e):0;var wl=performance.now(),Tl=0,xd=0,Rm=0,El={x:0,y:0,z:0,fx:0,fz:0},Wm=()=>{if(y.solo)return;let n=Ue.mic==="ptt"?!!an.KeyV:Ue.mic==="open"&&Be.on;Be.tick(n),Be.vol=Ue.vv;let e=y.mode==="play"&&y.L,t=y.me?.st!=="dead";Be.record=!!e,Object.assign(El,{x:He.position.x,y:He.position.y,z:He.position.z,fx:Gn.x,fz:Gn.z});for(let i of y.players.values())i.me||Be.place(i.id,e&&!(i.st==="dead"&&!t)?{x:i.x,y:i.st==="down"?.4:1.6,z:i.z}:null,El,e&&!nn(y.L,El.x,El.z,i.x,i.z),e&&i.st==="dead"&&t)},Xm=n=>{if(y.t+=n,Wm(),y.mode==="play"&&!(y.paused&&y.solo))NM(n),!y.solo&&Be.level>.018&&y.me.st==="ok"&&(y.me.n=Math.max(y.me.n,Dn(3+Be.level*55,0,13))),UM(n),y.mode==="play"&&FM(n);else if(y.mode==="menu"&&y.L)for(let e of y.mon)e.m.near=!1,Ao(e.m,n,y.t,0,e.st)};function qm(n){requestAnimationFrame(qm);let e=(n-wl)/1e3;if(wl=n,!y.L||e<=0)return;let t=Math.min(e,.05),i=Math.min(e,.25);for(;i>1e-4;){let s=Math.min(i,.05);Xm(s),i-=s}if(y.mode!=="load"&&OM(t),Ue.q==="auto"&&(e<.3&&(Tl+=e,xd++),Tl>1.5)){let s=Tl/xd;s>1/38&&mn.scale>.5?(mn.scale=Math.max(.5,mn.scale-.12),mn.resize()):s<1/58&&mn.scale<1&&(y.up=(y.up||0)+1)>4&&(y.up=0,mn.scale=Math.min(1,mn.scale+.06),mn.resize()),y.fps=1/s,Tl=xd=0}(Rm-=t)<0&&(Rm=.1,BM())}{let n=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),50)"]))),e=0;n.onmessage=()=>{if(++e%40===0&&ie.tick(),document.hidden&&!y.solo&&y.mode!=="play"&&Wm(),document.hidden&&y.mode==="play"&&!y.solo){let t=performance.now(),i=Math.min(1,(t-wl)/1e3);for(wl=t;i>.001;)Xm(Math.min(i,.05)),i-=.05}}}addEventListener("resize",()=>{He.aspect=innerWidth/innerHeight,mn.resize()});var Ym=()=>{mn.q=Ue.q==="low"?0:1,mn.scale={low:.6,med:.8,high:1,auto:1}[Ue.q],Cl.forEach(n=>n.castShadow=Ue.q!=="low"),mn.resize()},Pm;function Di(n,e=3){let t=ft("#msg");t.textContent=n,t.style.opacity=1,clearTimeout(Pm),Pm=setTimeout(()=>t.style.opacity=0,e*1e3)}var Ps=n=>Di(n,2.2),Vi=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Cs=(n,e)=>{n._h!==e&&(n._h=e,n.innerHTML=e)};function BM(){if(y.mode!=="play")return;let n=y.me,e=y.L,t=mM[e.obj],i=jn(e,n.x,n.z),s=i%e.N,r=i/e.N|0;for(let l=-3;l<=3;l++)for(let h=-3;h<=3;h++){let f=s+h,p=r+l;f>=0&&p>=0&&f<e.N&&p<e.N&&e.g[p*e.N+f]&&(Math.abs(h)+Math.abs(l)<2||nn(e,n.x,n.z,(f+.5)*2.2,(p+.5)*2.2))&&(y.seen[p*e.N+f]=1)}let o=e.g[i]===4,a=y.alarm&&o&&[...y.players.values()].some(l=>l.st==="ok"&&e.g[jn(e,l.x,l.z)]!==4);Cs(ft("#obj"),y.alarm?`<b>${a?"\u010Cekej na ostatn\xED":o?"V\xFDtah se rozj\xED\u017Ed\xED\u2026":"Vra\u0165 se k v\xFDtahu"}</b><span class="small">Patro \u2212${y.floor}</span>`:`<b>${t[0]}</b><span class="small">${y.done} z ${e.need}${y.bank?` \xB7 nese\u0161 ${y.bank}`:""} \xB7 patro \u2212${y.floor} \xB7 ${Math.round(y.score)} b.</span>`),Cs(ft("#hp"),Array.from({length:n.maxHp},(l,h)=>`<i class="${h<n.hp?"":"o"}"></i>`).join("")),ft("#bat").style.width=n.bat+"%",ft("#bat").style.background=n.bat<20?"var(--red)":"",ft("#sta").style.width=n.sta+"%",Cs(ft("#inv"),[["R","baterie",n.spare],["G","sv\u011Btlice",n.flare],["Q","lahve",n.bottle],["H","l\xE9k\xE1rni\u010Dka",n.med]].filter(l=>l[2]).map(l=>`<div>${l[1]} <b>${l[2]}</b> <kbd>${l[0]}</kbd></div>`).join(""));let c=y.use;if(Cs(ft("#use"),y.scare?"":!document.pointerLockElement&&!Al&&!y.menuOpen?"Klikni do okna pro ovl\xE1d\xE1n\xED my\u0161\xED":n.hid>=0?'<kbd class="k">E</kbd> Vyl\xE9zt':c&&n.st==="ok"?`${c.hold>=0?'<kbd class="k">E</kbd> ':""}${c.hold>0?"Dr\u017E: ":""}${Vi(c.txt)}${y.useP>0?`<div class="bar"><i style="width:${y.useP/c.hold*100}%"></i></div>`:""}`:n.st==="down"?`Vykrv\xE1c\xED\u0161 za ${Math.ceil(n.bleed)} s`:""),Cs(ft("#mates"),[...y.players.values()].filter(l=>!l.me).map(l=>`<div>${Be.talking(l.id)?'<span style="color:var(--acc)">\u25CF</span> ':""}${Vi(l.name)} <span class="small">${l.st==="ok"?l.hp+" \u2665":l.st==="down"?'<span style="color:#ff7a60">na zemi!</span>':"mrtev"}</span></div>`).join("")),y.map&&zM(),y.solo)Cs(ft("#mic"),"");else{let l=Be.level>.018;ft("#mic").classList.toggle("t",l),Cs(ft("#mic"),Be.state!=="ok"?"Bez mikrofonu":Ue.mic==="ptt"?l?"Mluv\xED\u0161":"V: mluvit":Be.on?l?"Mluv\xED\u0161":"Mikrofon (V)":"Ztlumeno (V)")}}function zM(){let n=ft("#map"),e=n.getContext("2d"),t=y.L,i=680/t.N,s=r=>20+r/2.2*i;e.fillStyle="#b9ad8c",e.fillRect(0,0,720,720),e.fillStyle="rgba(90,60,30,.12)";for(let r=0;r<9;r++)e.beginPath(),e.arc(r*263%720,r*181%720,60+r*9,0,7),e.fill();for(let r=0;r<t.N;r++)for(let o=0;o<t.N;o++){let a=r*t.N+o;if(!y.seen[a])continue;let c=t.g[a];e.fillStyle=c===3?"#7a4a2a":c===4?"#2f6b46":c===2?"#d8cda9":"#e6dcbb",e.fillRect(20+o*i,20+r*i,i+.5,i+.5),e.strokeStyle="#2c2417",e.lineWidth=2,e.beginPath(),[[1,0,1,0,1,1],[0,1,0,1,1,1],[-1,0,0,0,0,1],[0,-1,0,0,1,0]].forEach(([l,h,f,p,g,x])=>{t.g[(r+h)*t.N+o+l]||(e.moveTo(20+(o+f)*i,20+(r+p)*i),e.lineTo(20+(o+g)*i,20+(r+x)*i))}),e.stroke()}e.font="600 15px Bahnschrift,sans-serif",e.textAlign="center";for(let r of t.nodes)y.seen[jn(t,r.x,r.z)]&&(e.fillStyle=r.done?"#6d6246":"#a01c10",e.beginPath(),e.arc(s(r.x),s(r.z),7,0,7),e.fill());e.fillStyle="#1d4a30",e.fillText("v\xFDtah",s(t.elev.x),s(t.elev.z)-i*.7);for(let r of y.players.values())r.st!=="dead"&&(e.save(),e.translate(s(r.x),s(r.z)),e.rotate(-r.yaw),e.fillStyle=r.me?"#111":r.st==="down"?"#c01":"#2a4f7a",e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.fill(),e.restore())}function Yo(n){y.mode=n,y.paused=!1,y.menuOpen=!1,y.map=!1,ft("#map").classList.add("hide"),ft("#hud").classList.toggle("hide",n!=="play"),n==="play"?ti(""):document.pointerLockElement&&document.exitPointerLock()}var ti=n=>{ft("#ui").innerHTML=n},gn=(n,e)=>{let t=ft("#"+n);t&&(t.onclick=()=>{Oe.init(),e()})};function HM(){let n=y.L,e=[...new Set(n.spawns.map(t=>t.type))];Di(`Patro \u2212${y.floor}. ${pM[n.mod]}`,5),clearTimeout(y.bt),y.bt=setTimeout(()=>y.mode==="play"&&Di("N\u011Bco tu je: "+e.map(t=>pu[t].n).join(", "),5),5200),setTimeout(()=>{y.mode==="play"&&y.floor===1&&Ue.runs<4&&Di("WASD pohyb \xB7 Shift b\u011Bh \xB7 C/mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 Tab mapa",6)},11e3)}function VM(){y.menuCam=null;for(let n=0;n<6;n++){Fm(Math.random()*1e9|0,2,1);let e=y.L,t=null;for(let r of e.lamps){let o=jn(e,r.x,r.z);if(e.g[o]===2)for(let[a,c]of[[1,0],[0,1],[-1,0],[0,-1]]){let l=bs(e,r.x,r.z,a,c,16);(!t||l>t.d)&&(t={d:l,l:r,dx:a,dz:c})}}if(!t||t.d<9&&n<5)continue;e.lamps.forEach(r=>{r!==t.l&&(r.on=r.on&&Math.random()<.6)}),Object.assign(t.l,{on:!0,flick:.45,col:[.8,.92,1]});let i=Math.min(6.5,t.d-.7);y.menuCam={x:t.l.x+t.dx*i,z:t.l.z+t.dz*i,yaw:Math.atan2(t.dx,t.dz)+.28};let s=Math.random()*y.mon.length|0;y.mon.forEach((r,o)=>{r.m.visible=o===s,o===s&&(r.x=t.l.x-t.dx*.3,r.z=t.l.z-t.dz*.3,r.up=0,r.m.position.set(r.x,0,r.z),r.m.rotation.y=Math.atan2(t.dx,t.dz))});return}}function Rl(n=""){ie.close(),Be.clear(),Be.stopMic(),[...y.players.values()].forEach(yd),y.me=null,y.solo=!0,y.host=!0,tt.id=1,y.night=Math.min(y.night,Ue.night),Yo("menu"),y.alarm=!1,VM(),Ed(n)}function Ed(n=""){let e=new URLSearchParams(location.search).get("r")||"",t=Array.from({length:Ue.night},(o,a)=>`<option value="${a+1}" ${y.night===a+1?"selected":""}>Noc ${a+1}</option>`).join("");ti(`<div class="scr"><h1>Odd\u011Blen\xED <b>0</b></h1><p class="lead">P\u011Bt pater pod zem\xED. V ka\u017Ed\xE9m obnov v\xFDtah a doje\u010F n\xED\u017E. Z p\xE1t\xE9ho jede kone\u010Dn\u011B nahoru. Chodby jsou poka\u017Ed\xE9 jin\xE9 a ony \u010Dekaj\xED ve tm\u011B.</p><div class="menu"><input id="nm" maxlength="14" placeholder="Tvoje jm\xE9no" value="${Vi(Ue.name)}"><button class="pri" id="solo">Hr\xE1t s\xE1m</button><button id="mk">Zalo\u017Eit co-op (2\u20134 hr\xE1\u010Di)</button><div class="row"><input id="code" maxlength="5" placeholder="K\xF3d m\xEDstnosti" value="${Vi(e)}" style="text-transform:uppercase"><button id="jn">P\u0159ipojit</button></div><div class="row"><button id="day" style="flex:1">Denn\xED v\xFDzva</button><select id="ni" title="Obt\xED\u017Enost">${t}</select></div><div class="row"><button id="how">Jak hr\xE1t a p\u0159\xED\u0161ery</button><button id="set">Nastaven\xED</button></div><div class="err">${Vi(n)}</div><div class="small">Rekord ${Ue.best} b. \xB7 nejhloub\u011Bji patro \u2212${Ue.maxF} \xB7 \xFAt\u011Bky ${Ue.wins} \xB7 spisy ${Ue.notes}/${Wo.length}</div></div></div>`);let i=()=>{Ue.name=ft("#nm").value.trim(),Rs()};ft("#ni").onchange=o=>{y.night=+o.target.value};let s=o=>{i(),y.players.clear(),tt.id=1,vd(1,Ue.name||"Hr\xE1\u010D",!0),y.solo=!0,y.host=!0,Md(o)};gn("solo",()=>s()),gn("day",()=>s(!0)),gn("how",WM),gn("set",()=>$m(Ed));let r=o=>{i(),!y.busy&&(y.busy=!0,ft(".err").textContent="P\u0159ipojuji\u2026 Prohl\xED\u017Ee\u010D se m\u016F\u017Ee zeptat na mikrofon.",SM(o).then(()=>{y.busy=!1,y.mode==="menu"&&(y.mode="lobby",Pl())},a=>{y.busy=!1,Be.stopMic();let c=ft(".err");c&&(c.textContent=typeof a=="string"?a:"Spojen\xED selhalo.")}))};gn("mk",()=>r()),gn("jn",()=>{let o=ft("#code").value.trim().toUpperCase();o.length===5?r(o):ft(".err").textContent="K\xF3d m\xE1 p\u011Bt p\xEDsmen."})}var GM=()=>Ue.mic==="off"?"Mikrofon je vypnut\xFD v nastaven\xED.":Be.state==="ok"?"Mikrofon funguje. Ostatn\xED t\u011B usly\u0161\xED jen zbl\xEDzka, p\u0159\xED\u0161ery taky.":Be.state==="insecure"?"Mikrofon funguje jen na adrese s https.":"Mikrofon nen\xED povolen\xFD. Hr\xE1t m\u016F\u017Ee\u0161, ale ostatn\xED t\u011B neusly\u0161\xED.";function Pl(){let n=location.protocol!=="file:",e=n?location.origin+location.pathname+"?r="+tt.code:"";ti(`<div class="scr"><h2>M\xEDstnost ${Vi(tt.code)}</h2><p class="lead">${n?`Po\u0161li spoluhr\xE1\u010D\u016Fm odkaz:<br><span style="color:#fff;user-select:text">${Vi(e)}</span>`:"Po\u0161li spoluhr\xE1\u010D\u016Fm tenhle k\xF3d. Zadaj\xED ho v menu hry."}</p><div class="menu">${n?'<button id="cp">Zkop\xEDrovat odkaz</button>':""}${[...y.players.values()].map(t=>`<div>${Vi(t.name)}${t.me?' <span class="small">(ty)</span>':""}</div>`).join("")}<div class="small">Noc ${y.night} \xB7 ${y.players.size}/4 hr\xE1\u010D\u016F</div><div class="small">${GM()}</div>${y.host?'<button class="pri" id="go">Sjet dol\u016F</button>':'<div class="small">\u010Cek\xE1 se, a\u017E hostitel spust\xED hru.</div>'}<button id="bk">Odej\xEDt</button></div></div>`),gn("cp",()=>navigator.clipboard?.writeText(e).then(()=>{ft("#cp").textContent="Zkop\xEDrov\xE1no"},()=>{})),gn("go",()=>Md()),gn("bk",()=>Rl())}function WM(){ti(`<div class="scr full" style="justify-content:flex-start"><h2>Jak p\u0159e\u017E\xEDt</h2><p style="max-width:75ch">Spl\u0148 \xFAkol patra (pojistky, ventily nebo sv\xEDce). V\xFDtah dostane proud, spust\xED se poplach a v\u0161echno se rozb\u011Bhne za tebou. Vra\u0165 se do v\xFDtahu, vyber si vylep\u0161en\xED a je\u010F n\xED\u017E. Po p\xE1t\xE9m pat\u0159e vyv\xE1zne\u0161 a odemkne se t\u011B\u017E\u0161\xED noc. Spisy p\u0159id\xE1vaj\xED body.</p><p class="small" style="margin-top:12px">WASD pohyb \xB7 Shift b\u011Bh \xB7 C nebo mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 prav\xE9 tla\u010D\xEDtko zaost\u0159it \xB7 E pou\u017E\xEDt \xB7 R baterie \xB7 G sv\u011Btlice \xB7 Q lahev \xB7 H l\xE9k\xE1rni\u010Dka \xB7 V mikrofon \xB7 Tab mapa</p><p style="max-width:75ch;margin-top:12px">V co-opu se sly\u0161\xEDte jen zhruba na ${pd} metr\u016F a p\u0159es ze\u010F tlumen\u011B. Mluven\xED l\xE1k\xE1 Nasloucha\u010De. P\u0159\xED\u0161ery si pamatuj\xED va\u0161e hlasy a kroky a ob\u010Das jimi zavolaj\xED na n\u011Bkoho jin\xE9ho, tak\u017Ee ne ka\u017Ed\xFD hlas za rohem pat\u0159\xED \u010Dlov\u011Bku.</p><div class="grid">${Object.values(pu).map(n=>`<div class="card"><b>${n.n}</b><div>${n.s}</div><div class="small" style="margin-top:6px">${n.d}</div></div>`).join("")}</div>${Ue.notes?`<h2>Nalezen\xE9 spisy</h2><div style="max-width:75ch">${Wo.slice(0,Ue.notes).map(n=>`<p class="small">${n}</p>`).join("")}</div>`:""}<div style="margin-top:14px"><button id="bk">Zp\u011Bt</button></div></div>`),gn("bk",()=>Ed())}function $m(n){ti(`<div class="scr full"><h2>Nastaven\xED</h2><div class="menu"><label>Citlivost my\u0161i<input id="s1" type="range" min=".2" max="3" step=".05" value="${Ue.sens}" style="width:100%"></label><label>Jas<input id="s2" type="range" min=".6" max="2.2" step=".05" value="${Ue.bright}" style="width:100%"></label><label>Hlasitost<input id="s3" type="range" min="0" max="1" step=".02" value="${Ue.vol}" style="width:100%"></label><label>Hlasitost spoluhr\xE1\u010D\u016F<input id="s5" type="range" min="0" max="2" step=".05" value="${Ue.vv}" style="width:100%"></label><label>Mikrofon v co-opu <select id="s6">${[["open","St\xE1le zapnut\xFD (V ztlum\xED)"],["ptt","Mluvit p\u0159i dr\u017Een\xED V"],["off","Vypnut\xFD"]].map(e=>`<option value="${e[0]}" ${Ue.mic===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><label><input id="s7" type="checkbox" ${Ue.mim?"checked":""}> P\u0159\xED\u0161ery sm\xED napodobovat m\u016Fj hlas</label><label>Kvalita obrazu <select id="s4">${[["auto","Automatick\xE1"],["low","N\xEDzk\xE1"],["med","St\u0159edn\xED"],["high","Vysok\xE1"]].map(e=>`<option value="${e[0]}" ${Ue.q===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><button id="bk">Zp\u011Bt</button></div></div>`),ft("#s1").oninput=e=>Ue.sens=+e.target.value,ft("#s2").oninput=e=>Ue.bright=+e.target.value,ft("#s3").oninput=e=>{Ue.vol=+e.target.value,Oe.volume(Ue.vol)},ft("#s5").oninput=e=>Ue.vv=+e.target.value,ft("#s7").onchange=e=>Ue.mim=e.target.checked,ft("#s6").onchange=e=>{Ue.mic=e.target.value,Ue.mic==="off"?Be.stopMic():y.solo||Be.enable()},ft("#s4").onchange=e=>{Ue.q=e.target.value,Ym()},gn("bk",()=>{Rs(),n()})}function jm(){y.menuOpen=!0,y.paused=y.solo;for(let n in an)an[n]=!1;ti(`<div class="scr"><h2>${y.solo?"Pauza":"Hra b\u011B\u017E\xED d\xE1l"}</h2><div class="menu"><button class="pri" id="re">Pokra\u010Dovat</button><button id="set">Nastaven\xED</button><button id="bk">Opustit hru</button></div></div>`),gn("re",()=>{y.menuOpen=!1,y.paused=!1,ti(""),Td()}),gn("set",()=>$m(jm)),gn("bk",()=>Rl())}function XM(){let n=fM.slice(),e=[];for(;e.length<3;)e.push(...n.splice(Math.random()*n.length|0,1));let t=Math.floor(y.time);ti(`<div class="scr full"><h2>Patro \u2212${y.floor} m\xE1\u0161 za sebou</h2><p class="small">\u010Cas ${t/60|0}:${String(t%60).padStart(2,"0")} \xB7 spisy ${y.stats.files}/2 \xB7 celkem ${y.score} b.</p><p style="margin-top:14px">Vyber si jedno vylep\u0161en\xED na cestu dol\u016F:</p><div class="grid">${e.map((i,s)=>`<button class="card" id="p${s}"><b>${i[1]}</b>${i[2]}</button>`).join("")}</div><div class="small" id="wt"></div></div>`),e.forEach((i,s)=>gn("p"+s,()=>{document.querySelectorAll("button.card").forEach(a=>a.disabled=!0),ft("#p"+s).classList.add("sel");let r=i[0],o=y.me;y.perks[r]=as(r)+1,r==="hp"&&(o.maxHp++,o.hp=o.maxHp),r==="flare"&&(o.flare+=3),r==="bottle"&&(o.bottle+=4),y.players.size>1&&(ft("#wt").textContent="\u010Cek\xE1 se na ostatn\xED\u2026"),tt.act({a:"ready"})}))}function wd(){ti(`<div class="scr full"><h2 style="font-size:52px;color:${y.won?"var(--ink)":"var(--red)"}">${y.won?"Vyjeli jste nahoru":"Z\u016Fst\xE1v\xE1\u0161 na odd\u011Blen\xED"}</h2><p class="lead">${y.won?y.night<5?`Venku sv\xEDt\xE1. Odemkla se Noc ${y.night+1}. Je hor\u0161\xED.`:"Venku sv\xEDt\xE1. P\u0159e\u017Eil jsi i nejt\u011B\u017E\u0161\xED noc.":"Dve\u0159e v\xFDtahu se zav\u0159ely bez tebe."}</p><table><tr><td>Sk\xF3re</td><td>${y.score}</td></tr><tr><td>Rekord</td><td>${Ue.best}</td></tr><tr><td>Patro</td><td>\u2212${y.floor}</td></tr><tr><td>Noc</td><td>${y.night}</td></tr></table><div class="menu" style="margin-top:22px">${y.host?'<button class="pri" id="ag">Zkusit znovu</button>':'<div class="small">\u010Cek\xE1 se na hostitele.</div>'}<button id="bk">Hlavn\xED menu</button></div></div>`),gn("ag",()=>Md()),gn("bk",()=>Rl())}(async()=>{let n=e=>ti(`<div class="scr full"><h1>Odd\u011Blen\xED <b>0</b></h1><div class="bar" style="width:min(340px,80vw);margin-top:26px"><i style="width:${e*100}%"></i></div><p class="small" style="margin-top:8px">P\u0159ipravuji odd\u011Blen\xED\u2026</p></div>`);try{md=await Yp(t=>n(t*.6),Math.min(8,mn.r.capabilities.getMaxAnisotropy())),Lm=$p(md),Bt.map=md.cookie;let e=["listener","doll","crawler","moth","orderly","human"];for(let t=0;t<e.length;t++)n(.6+t*.065),await new Promise(i=>setTimeout(i)),hu(e[t]);Oe.volume(Ue.vol),Ym(),Rl(),requestAnimationFrame(qm)}catch(e){console.error(e),ti(`<div class="scr full"><h2>Hru se nepoda\u0159ilo spustit</h2><p class="lead">${Vi(e.message)}. Hra pot\u0159ebuje prohl\xED\u017Ee\u010D s WebGL 2 (Chrome, Edge, Firefox) a zapnutou hardwarovou akceleraci.</p></div>`)}})();Al&&Object.assign(window,{__next:Om,__rtc:ie,__voice:Be,__los:nn,__make:wo,__save:Ue});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
