(()=>{var v0=Object.create;var kl=Object.defineProperty;var y0=Object.getOwnPropertyDescriptor;var M0=Object.getOwnPropertyNames;var S0=Object.getPrototypeOf,b0=Object.prototype.hasOwnProperty;var T0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},ea=(n,e)=>{for(var t in e)kl(n,t,{get:e[t],enumerable:!0})},E0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of M0(e))!b0.call(n,s)&&s!==t&&kl(n,s,{get:()=>e[s],enumerable:!(i=y0(e,s))||i.enumerable});return n};var Yf=(n,e,t)=>(t=n!=null?v0(S0(n)):{},E0(e||!n||!n.__esModule?kl(t,"default",{value:n,enumerable:!0}):t,n));var nf=T0((IT,tf)=>{"use strict";var le={};le.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};le.localCName=le.generateIdentifier();le.splitLines=function(n){return n.trim().split(`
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
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=le.writeExtmap(s)}),t};le.parseRtpEncodingParameters=function(n){let e=[],t=le.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=le.matchPrefix(n,"a=ssrc:").map(u=>le.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=le.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(p=>parseInt(p,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let d={ssrc:o,codecPayloadType:parseInt(u.parameters.apt,10)};o&&a&&(d.rtx={ssrc:a}),e.push(d),i&&(d=JSON.parse(JSON.stringify(d)),d.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(d))}}),e.length===0&&o&&e.push({ssrc:o});let l=le.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};le.parseRtcpParameters=function(n){let e={},t=le.matchPrefix(n,"a=ssrc:").map(r=>le.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=le.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=le.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};le.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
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
`};le.getDirection=function(n,e){let t=le.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?le.getDirection(e):"sendrecv"};le.getKind=function(n){return le.splitLines(n)[0].split(" ")[0].substring(2)};le.isRejected=function(n){return n.split(" ",2)[1]==="0"};le.parseMLine=function(n){let t=le.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};le.parseOLine=function(n){let t=le.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};le.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=le.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof tf=="object"&&(tf.exports=le)});var Rd=0,Mh=1,Pd=2;var _s=1,Id=2,ar=3,Qi=0,Pn=1,Dn=2,vs=0,cr=1,ys=2,Sh=3,bh=4,Ld=5;var Ms=100,Dd=101,Nd=102,Ud=103,Fd=104,Od=200,kd=201,Bd=202,zd=203,Th=204,Eh=205,Hd=206,Gd=207,Vd=208,Wd=209,Xd=210,qd=211,Yd=212,$d=213,jd=214,La=0,Da=1,Na=2,$s=3,Ua=4,Fa=5,Oa=6,ka=7,wh=0,Zd=1,Jd=2,$n=0,Ah=1,Ch=2,Rh=3,Ph=4,Ih=5,Lh=6,Dh=7,uh="attached",Kd="detached",Nh=300,zi=301,es=302,lo=303,ho=304,js=1e3,vi=1001,Ba=1002,Dt=1003,oc=1004;var Uh=1005;var Jt=1006,Qd=1007;var wi=1008;var Nn=1009,Fh=1010,Oh=1011,lr=1012,ac=1013,pi=1014,Un=1015,fn=1016,cc=1017,lc=1018,Ss=1020,kh=35902,Bh=35899,zh=1021,Hh=1022,jn=1023,Mi=1026,Ai=1027,hc=1028,uc=1029,ts=1030,fc=1031;var dc=1033,uo=33776,fo=33777,po=33778,mo=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,vc=37492,yc=37496,Mc=37488,Sc=37489,go=37490,bc=37491,Tc=37808,Ec=37809,wc=37810,Ac=37811,Cc=37812,Rc=37813,Pc=37814,Ic=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,kc=36492,Bc=36494,zc=36495,Hc=36283,Gc=36284,xo=36285,Vc=36286;var Ur=2300,za=2301,Pa=2302,fh=2303,dh=2400,ph=2401,mh=2402;var ep=3200;var _o=0,tp=1,Hi="",an="srgb",Fr="srgb-linear",Or="linear",_t="srgb";var Ia=7680;var np=519,ip=512,sp=513,rp=514,Gh=515,op=516,ap=517,Vh=518,Wh=519,cp=35044;var Xh="300 es",qn=2e3,Zs=2001;function w0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var A0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(A0.Float16Array=Float16Array);function C0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lp(){let n=kr("canvas");return n.style.display="block",n}var $f={},Js=null;function qh(...n){let e="THREE."+n.shift();Js?Js("log",e,...n):console.log(e,...n)}function hp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=hp(n);let e="THREE."+n.shift();if(Js)Js("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=hp(n);let e="THREE."+n.shift();if(Js)Js("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yi(...n){let e=n.join(" ");e in $f||($f[e]=!0,qe(...n))}function up(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var fp={[La]:La,[Na]:Oa,[Ua]:Ua,[$s]:Fa,[Da]:Da,[Oa]:Na,[ka]:ka,[Fa]:$s},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bl=Math.PI/180,Br=180/Math.PI;function hr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function R0(n,e){return(n%e+e)%e}function zl(n,e,t){return(1-t)*n+t*e}function Wc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Yh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function P0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function I0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],p=r[o+0],g=r[o+1],x=r[o+2],f=r[o+3];if(d!==f||c!==p||l!==g||u!==x){let h=c*p+l*g+u*x+d*f;h<0&&(p=-p,g=-g,x=-x,f=-f,h=-h);let m=1-a;if(h<.9995){let v=Math.acos(h),A=Math.sin(v);m=Math.sin(m*v)/A,a=Math.sin(a*v)/A,c=c*m+p*a,l=l*m+g*a,u=u*m+x*a,d=d*m+f*a}else{c=c*m+p*a,l=l*m+g*a,u=u*m+x*a,d=d*m+f*a;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],p=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*g-l*p,e[t+1]=c*x+u*p+l*d-a*g,e[t+2]=l*x+u*g+a*p-c*d,e[t+3]=u*x-a*d-c*p-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),p=c(i/2),g=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*u*d+l*g*x,this._y=l*g*d-p*u*x,this._z=l*u*x+p*g*d,this._w=l*u*d-p*g*x;break;case"YXZ":this._x=p*u*d+l*g*x,this._y=l*g*d-p*u*x,this._z=l*u*x-p*g*d,this._w=l*u*d+p*g*x;break;case"ZXY":this._x=p*u*d-l*g*x,this._y=l*g*d+p*u*x,this._z=l*u*x+p*g*d,this._w=l*u*d-p*g*x;break;case"ZYX":this._x=p*u*d-l*g*x,this._y=l*g*d+p*u*x,this._z=l*u*x-p*g*d,this._w=l*u*d+p*g*x;break;case"YZX":this._x=p*u*d+l*g*x,this._y=l*g*d+p*u*x,this._z=l*u*x-p*g*d,this._w=l*u*d-p*g*x;break;case"XZY":this._x=p*u*d-l*g*x,this._y=l*g*d-p*u*x,this._z=l*u*x+p*g*d,this._w=l*u*d+p*g*x;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],p=i+a+d;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(i>a&&i>d){let g=2*Math.sqrt(1+i-a-d);this._w=(u-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>d){let g=2*Math.sqrt(1+a-i-d);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+d-i-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new z,jf=new Yn,Je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],p=i[2],g=i[5],x=i[8],f=s[0],h=s[3],m=s[6],v=s[1],A=s[4],S=s[7],R=s[2],b=s[5],_=s[8];return r[0]=o*f+a*v+c*R,r[3]=o*h+a*A+c*b,r[6]=o*m+a*S+c*_,r[1]=l*f+u*v+d*R,r[4]=l*h+u*A+d*b,r[7]=l*m+u*S+d*_,r[2]=p*f+g*v+x*R,r[5]=p*h+g*A+x*b,r[8]=p*m+g*S+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,p=a*c-u*r,g=l*r-o*c,x=t*d+i*p+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/x;return e[0]=d*f,e[1]=(s*l-u*i)*f,e[2]=(a*i-s*o)*f,e[3]=p*f,e[4]=(u*t-s*c)*f,e[5]=(s*r-a*t)*f,e[6]=g*f,e[7]=(i*c-l*t)*f,e[8]=(o*t-i*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new Je,Zf=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L0(){let n={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fr]:{primaries:e,whitePoint:i,transfer:Or,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var ut=L0();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,Ha=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ds===void 0&&(Ds=kr("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vl(s[o].image)):r.push(Vl(s[o]))}else r=Vl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var N0=0,Wl=new z,Rn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vi,s=vi,r=Jt,o=wi,a=jn,c=Nn,l=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=hr(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case js:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case js:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Nh;Rn.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],p=c[1],g=c[5],x=c[9],f=c[2],h=c[6],m=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-f)<.01&&Math.abs(x-h)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+f)<.1&&Math.abs(x+h)<.1&&Math.abs(l+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(g+1)/2,R=(m+1)/2,b=(u+p)/4,_=(d+f)/4,T=(x+h)/4;return A>S&&A>R?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=b/i,r=_/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=b/s,r=T/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=_/r,s=T/r),this.set(i,s,r,t),this}let v=Math.sqrt((h-x)*(h-x)+(d-f)*(d-f)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(h-x)/v,this.y=(d-f)/v,this.z=(p-u)/v,this.w=Math.acos((l+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends Si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends Ga{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zr=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,c,l,u,d,p,g,x,f,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,p,g,x,f,h)}set(e,t,i,s,r,o,a,c,l,u,d,p,g,x,f,h){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=p,m[3]=g,m[7]=x,m[11]=f,m[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*u,g=o*d,x=a*u,f=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=g+x*l,t[5]=p-f*l,t[9]=-a*c,t[2]=f-p*l,t[6]=x+g*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,g=c*d,x=l*u,f=l*d;t[0]=p+f*a,t[4]=x*a-g,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=g*a-x,t[6]=f+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,g=c*d,x=l*u,f=l*d;t[0]=p-f*a,t[4]=-o*d,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*u,t[9]=f-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,g=o*d,x=a*u,f=a*d;t[0]=c*u,t[4]=x*l-g,t[8]=p*l+f,t[1]=c*d,t[5]=f*l+p,t[9]=g*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,g=o*l,x=a*c,f=a*l;t[0]=c*u,t[4]=f-p*d,t[8]=x*d+g,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=g*d+x,t[10]=p-f*d}else if(e.order==="XZY"){let p=o*c,g=o*l,x=a*c,f=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=p*d+f,t[5]=o*u,t[9]=g*d-x,t[2]=x*d-g,t[6]=a*u,t[10]=f*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U0,e,F0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Xi.crossVectors(i,Bn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Xi.crossVectors(i,Bn)),Xi.normalize(),ta.crossVectors(Bn,Xi),s[0]=Xi.x,s[4]=ta.x,s[8]=Bn.x,s[1]=Xi.y,s[5]=ta.y,s[9]=Bn.y,s[2]=Xi.z,s[6]=ta.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],p=i[9],g=i[13],x=i[2],f=i[6],h=i[10],m=i[14],v=i[3],A=i[7],S=i[11],R=i[15],b=s[0],_=s[4],T=s[8],M=s[12],C=s[1],D=s[5],P=s[9],I=s[13],N=s[2],O=s[6],V=s[10],H=s[14],j=s[3],G=s[7],Z=s[11],Y=s[15];return r[0]=o*b+a*C+c*N+l*j,r[4]=o*_+a*D+c*O+l*G,r[8]=o*T+a*P+c*V+l*Z,r[12]=o*M+a*I+c*H+l*Y,r[1]=u*b+d*C+p*N+g*j,r[5]=u*_+d*D+p*O+g*G,r[9]=u*T+d*P+p*V+g*Z,r[13]=u*M+d*I+p*H+g*Y,r[2]=x*b+f*C+h*N+m*j,r[6]=x*_+f*D+h*O+m*G,r[10]=x*T+f*P+h*V+m*Z,r[14]=x*M+f*I+h*H+m*Y,r[3]=v*b+A*C+S*N+R*j,r[7]=v*_+A*D+S*O+R*G,r[11]=v*T+A*P+S*V+R*Z,r[15]=v*M+A*I+S*H+R*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],p=e[10],g=e[14],x=e[3],f=e[7],h=e[11],m=e[15],v=c*g-l*p,A=a*g-l*d,S=a*p-c*d,R=o*g-l*u,b=o*p-c*u,_=o*d-a*u;return t*(f*v-h*A+m*S)-i*(x*v-h*R+m*b)+s*(x*A-f*R+m*_)-r*(x*S-f*b+h*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],p=e[10],g=e[11],x=e[12],f=e[13],h=e[14],m=e[15],v=t*a-i*o,A=t*c-s*o,S=t*l-r*o,R=i*c-s*a,b=i*l-r*a,_=s*l-r*c,T=u*f-d*x,M=u*h-p*x,C=u*m-g*x,D=d*h-p*f,P=d*m-g*f,I=p*m-g*h,N=v*I-A*P+S*D+R*C-b*M+_*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return e[0]=(a*I-c*P+l*D)*O,e[1]=(s*P-i*I-r*D)*O,e[2]=(f*_-h*b+m*R)*O,e[3]=(p*b-d*_-g*R)*O,e[4]=(c*C-o*I-l*M)*O,e[5]=(t*I-s*C+r*M)*O,e[6]=(h*S-x*_-m*A)*O,e[7]=(u*_-p*S+g*A)*O,e[8]=(o*P-a*C+l*T)*O,e[9]=(i*C-t*P-r*T)*O,e[10]=(x*b-f*S+m*v)*O,e[11]=(d*S-u*b-g*v)*O,e[12]=(a*M-o*D-c*T)*O,e[13]=(t*D-i*M+s*T)*O,e[14]=(f*A-x*R-h*v)*O,e[15]=(u*R-d*A+p*v)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,p=r*l,g=r*u,x=r*d,f=o*u,h=o*d,m=a*d,v=c*l,A=c*u,S=c*d,R=i.x,b=i.y,_=i.z;return s[0]=(1-(f+m))*R,s[1]=(g+S)*R,s[2]=(x-A)*R,s[3]=0,s[4]=(g-S)*b,s[5]=(1-(p+m))*b,s[6]=(h+v)*b,s[7]=0,s[8]=(x+A)*_,s[9]=(h-v)*_,s[10]=(1-(p+f))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),c=Ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let l=1/o,u=1/a,d=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),p=(t+e)/(t-e),g=(i+s)/(i-s),x,f;if(c)x=r/(o-r),f=o*r/(o-r);else if(a===qn)x=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Zs)x=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=qn,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),p=-(t+e)/(t-e),g=-(i+s)/(i-s),x,f;if(c)x=1/(o-r),f=o/(o-r);else if(a===qn)x=-2/(o-r),f=-(o+r)/(o-r);else if(a===Zs)x=-1/(o-r),f=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ns=new z,si=new it,U0=new z(0,0,0),F0=new z(1,1,1),Xi=new z,ta=new z,Bn=new z,Kf=new it,Qf=new Yn,Hn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],p=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,ed=new z,Us=new Yn,Ni=new it,na=new z,Ar=new z,k0=new z,B0=new Yn,td=new z(1,0,0),nd=new z(0,1,0),id=new z(0,0,1),sd={type:"added"},z0={type:"removed"},Fs={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,Yl=!0,Mn=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Hn,i=new Yn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new Je}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?na.copy(e):na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Ar,na,this.up):Ni.lookAt(na,Ar,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Ni),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sd),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z0),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sd),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,B0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=e}};Mn.DEFAULT_UP=new z(0,1,0);var Zt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let f of e.hand.values()){let h=t.getJointPose(f,i),m=this._getHandJoint(l,f);h!==null&&(m.matrix.fromArray(h.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=h.radius),m.visible=h!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=u.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&p>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},fs={h:0,s:0,l:0};function $l(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=R0(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=$l(o,r,e+1/3),this.g=$l(o,r,e),this.b=$l(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=dp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return ut.workingToColorSpace(yn.copy(this),e),Math.round(ct(yn.r*255,0,255))*65536+Math.round(ct(yn.g*255,0,255))*256+Math.round(ct(yn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=an){ut.workingToColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(fs),ri.s===0&&(ri.h=fs.h),fs.s===0&&(fs.h=ri.h);let i=zl(ri.h,fs.h,t),s=zl(ri.s,fs.s,t),r=zl(ri.l,fs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new We;We.NAMES=dp;var Gr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new z,Ui=new z,jl=new z,Fi=new z,Os=new z,ks=new z,rd=new z,Zl=new z,Jl=new z,Kl=new z,Ql=new ft,eh=new ft,th=new ft,Vr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Ui.subVectors(i,t),jl.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Ui),c=oi.dot(jl),l=Ui.dot(Ui),u=Ui.dot(jl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,g=(l*c-a*u)*p,x=(o*u-a*c)*p;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ql.setScalar(0),eh.setScalar(0),th.setScalar(0),Ql.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ql,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Ui.subVectors(e,t),oi.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),oi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,i),ks.subVectors(r,i),Zl.subVectors(e,i);let c=Os.dot(Zl),l=ks.dot(Zl);if(c<=0&&l<=0)return t.copy(i);Jl.subVectors(e,s);let u=Os.dot(Jl),d=ks.dot(Jl);if(u>=0&&d<=u)return t.copy(s);let p=c*d-u*l;if(p<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Os,o);Kl.subVectors(e,r);let g=Os.dot(Kl),x=ks.dot(Kl);if(x>=0&&g<=x)return t.copy(r);let f=g*l-c*x;if(f<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(i).addScaledVector(ks,a);let h=u*x-g*d;if(h<=0&&d-u>=0&&g-x>=0)return rd.subVectors(r,s),a=(d-u)/(d-u+(g-x)),t.copy(s).addScaledVector(rd,a);let m=1/(h+f+p);return o=f*m,a=p*m,t.copy(i).addScaledVector(Os,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ia.copy(i.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cr),sa.subVectors(this.max,Cr),Bs.subVectors(e.a,Cr),zs.subVectors(e.b,Cr),Hs.subVectors(e.c,Cr),!nh(G0,Bs,zs,Hs,sa)))return!1;qi.subVectors(zs,Bs),Yi.subVectors(Hs,zs),ds.subVectors(Bs,Hs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return nh(t,Bs,zs,Hs,sa)?(ra.crossVectors(qi,Yi),t=[ra.x,ra.y,ra.z],nh(t,Bs,zs,Hs,sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new z,new z,new z,new z,new z,new z,new z,new z],ai=new z,ia=new li,Bs=new z,zs=new z,Hs=new z,qi=new z,Yi=new z,ds=new z,Cr=new z,sa=new z,ra=new z,ps=new z,G0=[1,0,0,0,1,0,0,0,1];function nh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ps.fromArray(n,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Vt=new z,oa=new Oe,V0=0,un=class extends Si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cp,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):P0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):I0(e,this.array)}};var Wr=class extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xr=class extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}},W0=new li,Rr=new z,ih=new z,hi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):W0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(ih)),this.expandByPoint(Rr.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X0=0,Xn=new it,sh=new Mn,Gs=new z,zn=new li,Pr=new li,xi=new z,aa=new z,ca=new z,Nt=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(w0(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,zn.min),ca.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(aa.addVectors(zn.min,Pr.min),ca.addVectors(zn.max,Pr.max),zn.expandByPoint(aa),zn.expandByPoint(ca)):(zn.expandByPoint(Pr.min),zn.expandByPoint(Pr.max))}zn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)xi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)xi.fromBufferAttribute(a,l),c&&(Gs.fromBufferAttribute(e,l),xi.add(Gs)),s=Math.max(s,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new un(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let M=0;M<i.count;M++)a[M]=new z,c[M]=new z;let u=new z,d=new z,p=new z,g=new Oe,x=new Oe,f=new Oe,h=new z,m=new z;function v(M,C,D){l[M]=l[C]=l[D]=1,u.fromBufferAttribute(i,M),d.fromBufferAttribute(i,C),p.fromBufferAttribute(i,D),g.fromBufferAttribute(r,M),x.fromBufferAttribute(r,C),f.fromBufferAttribute(r,D),d.sub(u),p.sub(u),x.sub(g),f.sub(g);let P=1/(x.x*f.y-f.x*x.y);isFinite(P)&&(h.copy(d).multiplyScalar(f.y).addScaledVector(p,-x.y).multiplyScalar(P),m.copy(p).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(P),a[M].add(h),a[C].add(h),a[D].add(h),c[M].add(m),c[C].add(m),c[D].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let M=0,C=A.length;M<C;++M){let D=A[M],P=D.start,I=D.count;for(let N=P,O=Math.min(e.count,P+I);N<O;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let S=new z,R=new z,b=new z,_=new z;function T(M){b.fromBufferAttribute(s,M),_.copy(b);let C=a[M];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),R.crossVectors(_,C);let P=R.dot(c[M])<0?-1:1;o.setXYZW(M,S.x,S.y,S.z,P)}for(let M=0,C=i.count;M<C;++M)l[M]&&T(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,d=new z;if(e)for(let p=0,g=e.count;p<g;p+=3){let x=e.getX(p+0),f=e.getX(p+1),h=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),o.fromBufferAttribute(t,h),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),l.fromBufferAttribute(i,h),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(f,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,g=t.count;p<g;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,p=new l.constructor(c.length*u),g=0,x=0;for(let f=0,h=c.length;f<h;f++){a.isInterleavedBufferAttribute?g=c[f]*a.data.stride+a.offset:g=c[f]*u;for(let m=0;m<u;m++)p[x++]=l[g++]}return new un(p,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let p=l[u],g=e(p,i);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,p=l.length;d<p;d++){let g=l[d];u.push(g.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let p=0,g=d.length;p<g;p++)u.push(d[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rh=new z,q0=new z,Y0=new Je,ci=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=rh.subVectors(i,t).cross(q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Y0.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$0=0,bi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=cr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=Eh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new z,oh=new z,la=new z,ha=new z,er=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){oh.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=ha.dot(this.direction),c=-ha.dot(la),l=ha.lengthSq(),u=Math.abs(1-o*o),d,p,g,x;if(u>0)if(d=o*c-a,p=o*a-c,x=r*u,d>=0)if(p>=-x)if(p<=x){let f=1/u;d*=f,p*=f,g=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),g=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-r,-c),r),g=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),g=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(oh).addScaledVector(la,p),g}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,p=e.y-o.y,g=e.z-o.z,x=t.x-o.x,f=t.y-o.y,h=t.z-o.z,m=i.x-o.x,v=i.y-o.y,A=i.z-o.z,S=Math.abs(c),R=Math.abs(l),b=Math.abs(u),_,T,M,C,D,P,I,N,O,V,H,j;if(S>=R&&S>=b?(M=c,P=d,O=x,j=m,c>=0?(_=l,T=u,C=p,D=g,I=f,N=h,V=v,H=A):(_=u,T=l,C=g,D=p,I=h,N=f,V=A,H=v)):R>=b?(M=l,P=p,O=f,j=v,l>=0?(_=u,T=c,C=g,D=d,I=h,N=x,V=A,H=m):(_=c,T=u,C=d,D=g,I=x,N=h,V=m,H=A)):(M=u,P=g,O=h,j=A,u>=0?(_=c,T=l,C=d,D=p,I=x,N=f,V=m,H=v):(_=l,T=c,C=p,D=d,I=f,N=x,V=v,H=m)),M===0)return null;let G=_/M,Z=T/M,Y=1/M,re=C-G*P,Pe=D-Z*P,J=I-G*O,de=N-Z*O,fe=V-G*j,Ie=H-Z*j,ue=fe*de-Ie*J,Ye=re*Ie-Pe*fe,Ct=J*Pe-de*re;if(s){if(ue<0||Ye<0||Ct<0)return null}else if((ue<0||Ye<0||Ct<0)&&(ue>0||Ye>0||Ct>0))return null;let Xe=ue+Ye+Ct;if(Xe===0)return null;let U=Y*(ue*P+Ye*O+Ct*j);return(Xe>0?U<0:U>0)?null:this.at(U/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},od=new it,ms=new er,ua=new hi,ad=new z,fa=new z,da=new z,pa=new z,cd=new z,ld=new z,hd=new z,ma=new Oe,ga=new Oe,xa=new Oe,ah=new ft,_a=new ft,ud=new z,va=new z,dt=class extends Mn{constructor(e=new Nt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){_a.setScalar(0);for(let l=0,u=o.length;l<u;l++){let d=c[l];d!==0&&(ah.fromBufferAttribute(o[l],t),a?_a.addScaledVector(ah,d):_a.addScaledVector(ah.sub(i),d))}i.add(_a)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(ua.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ua,ad)===null||ms.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(od.copy(r).invert(),ms.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,f=p.length;x<f;x++){let h=p[x],m=o[h.materialIndex],v=Math.max(h.start,g.start),A=Math.min(a.count,Math.min(h.start+h.count,g.start+g.count));for(let S=v,R=A;S<R;S+=3){let b=a.getX(S),_=a.getX(S+1),T=a.getX(S+2);s=ya(this,m,e,i,l,u,d,b,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),f=Math.min(a.count,g.start+g.count);for(let h=x,m=f;h<m;h+=3){let v=a.getX(h),A=a.getX(h+1),S=a.getX(h+2);s=ya(this,o,e,i,l,u,d,v,A,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,f=p.length;x<f;x++){let h=p[x],m=o[h.materialIndex],v=Math.max(h.start,g.start),A=Math.min(c.count,Math.min(h.start+h.count,g.start+g.count));for(let S=v,R=A;S<R;S+=3){let b=S,_=S+1,T=S+2;s=ya(this,m,e,i,l,u,d,b,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=h.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),f=Math.min(c.count,g.start+g.count);for(let h=x,m=f;h<m;h+=3){let v=h,A=h+1,S=h+2;s=ya(this,o,e,i,l,u,d,v,A,S),s&&(s.faceIndex=Math.floor(h/3),t.push(s))}}}};function j0(n,e,t,i,s,r,o,a){let c;if(e.side===Pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Qi,a),c===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:n}}function ya(n,e,t,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,fa),n.getVertexAttribute("position",c,da),n.getVertexAttribute("position",l,pa);let u=j0(n,e,t,i,fa,da,pa,ud);if(u){let d=new z;Vr.getBarycoord(ud,fa,da,pa,d),s&&(n.getVertexAttribute("uv",a,ma),n.getVertexAttribute("uv",c,ga),n.getVertexAttribute("uv",l,xa),u.uv=new Oe().addScaledVector(ma,d.x).addScaledVector(ga,d.y).addScaledVector(xa,d.z)),r&&(n.getVertexAttribute("uv1",a,ma),n.getVertexAttribute("uv1",c,ga),n.getVertexAttribute("uv1",l,xa),u.uv1=new Oe().addScaledVector(ma,d.x).addScaledVector(ga,d.y).addScaledVector(xa,d.z)),o&&(n.getVertexAttribute("normal",a,cd),n.getVertexAttribute("normal",c,ld),n.getVertexAttribute("normal",l,hd),u.normal=new z().addScaledVector(cd,d.x).addScaledVector(ld,d.y).addScaledVector(hd,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new z,materialIndex:0};Vr.getNormal(fa,da,pa,p.normal),u.face=p,u.barycoord=d}return u}var Ir=new ft,fd=new ft,dd=new ft,pd=new ft,Lr=new ft,Ma=new z,ch=new hi,md=new it,lh=new er,qr=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ch.copy(this.boundingSphere),ch.applyMatrix4(s),e.ray.intersectsSphere(ch)!==!1&&(md.copy(s).invert(),lh.copy(e.ray).applyMatrix4(md),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,lh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Lr.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Lr),i.x=Lr.x,i.y=Lr.y,i.z=Lr.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;fd.fromBufferAttribute(s.attributes.skinIndex,e),dd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ir.copy(t),t.set(0,0,0,0)):(Ir.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ir.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=dd.getComponent(r);if(o!==0){let a=fd.getComponent(r);pd.copy(Ir).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(pd,o)}}return t.isVector4&&(t.w=Ir.w),t.applyMatrix4(this.bindMatrixInverse)}},tr=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ti=class extends Rn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Dt,u=Dt,d,p){super(null,o,a,c,l,u,s,r,d,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new it,Z0=new it,Yr=class n{constructor(e=[],t=[]){this.uuid=hr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new it;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Z0;gd.multiplyMatrices(a,t[r]),gd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ti(t,e,e,jn,Un);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new tr),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},$r=class extends un{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new it,xd=new it,Sa=[],_d=new li,J0=new it,Dr=new dt,Nr=new hi,nr=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),_d.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Nr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),xd.multiplyMatrices(i,Vs),Dr.matrixWorld=xd,Dr.raycast(e,Sa);for(let o=0,a=Sa.length;o<a;o++){let c=Sa[o];c.instanceId=r,c.object=this,t.push(c)}Sa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,hc,Un));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new hi,K0=new Oe(.5,.5),ba=new z,ji=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],p=r[6],g=r[7],x=r[8],f=r[9],h=r[10],m=r[11],v=r[12],A=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-o,g-u,m-x,R-v).normalize(),s[1].setComponents(l+o,g+u,m+x,R+v).normalize(),s[2].setComponents(l+a,g+d,m+f,R+A).normalize(),s[3].setComponents(l-a,g-d,m-f,R-A).normalize(),i)s[4].setComponents(c,p,h,S).normalize(),s[5].setComponents(l-c,g-p,m-h,R-S).normalize();else if(s[4].setComponents(l-c,g-p,m-h,R-S).normalize(),t===qn)s[5].setComponents(l+c,g+p,m+h,R+S).normalize();else if(t===Zs)s[5].setComponents(c,p,h,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=K0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new it,Wa=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ji),i[s].setFromProjectionMatrix(vd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ji),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xa=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd=new it,gh=new er,Ta=new hi,Ea=new z,jr=class extends Mn{constructor(e=new Nt,t=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,e.ray.intersectsSphere(Ta)===!1)return;yd.copy(s).invert(),gh.copy(e.ray).applyMatrix4(yd);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=p,f=g;x<f;x++){let h=l.getX(x);Ea.fromBufferAttribute(d,h),Md(Ea,h,c,s,e,t,this)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,f=g;x<f;x++)Ea.fromBufferAttribute(d,x),Md(Ea,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Md(n,e,t,i,s,r,o){let a=gh.distanceSqToPoint(n);if(a<t){let c=new z;gh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zr=class extends Rn{constructor(e=[],t=zi,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Rn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends Rn{constructor(e,t,i=pi,s,r,o,a=Dt,c=Dt,l,u=Mi,d=1){if(u!==Mi&&u!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends ui{constructor(e,t=pi,i=zi,s,r,o=Dt,a=Dt,c,l=Mi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kr=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],p=0,g=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function x(f,h,m,v,A,S,R,b,_,T,M){let C=S/_,D=R/T,P=S/2,I=R/2,N=b/2,O=_+1,V=T+1,H=0,j=0,G=new z;for(let Z=0;Z<V;Z++){let Y=Z*D-I;for(let re=0;re<O;re++){let Pe=re*C-P;G[f]=Pe*v,G[h]=Y*A,G[m]=N,l.push(G.x,G.y,G.z),G[f]=0,G[h]=0,G[m]=b>0?1:-1,u.push(G.x,G.y,G.z),d.push(re/_),d.push(1-Z/T),H+=1}}for(let Z=0;Z<T;Z++)for(let Y=0;Y<_;Y++){let re=p+Y+O*Z,Pe=p+Y+O*(Z+1),J=p+(Y+1)+O*(Z+1),de=p+(Y+1)+O*Z;c.push(re,Pe,de),c.push(Pe,J,de),j+=6}a.addGroup(g,j,M),g+=j,p+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Qr=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new z,u=new Oe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let g=i+d/t*s;l.x=e*Math.cos(g),l.y=e*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],g=[],x=0,f=[],h=i/2,m=0;v(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(p,3)),this.setAttribute("uv",new ot(g,2));function v(){let S=new z,R=new z,b=0,_=(t-e)/i;for(let T=0;T<=r;T++){let M=[],C=T/r,D=C*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,N=I*c+a,O=Math.sin(N),V=Math.cos(N);R.x=D*O,R.y=-C*i+h,R.z=D*V,d.push(R.x,R.y,R.z),S.set(O,_,V).normalize(),p.push(S.x,S.y,S.z),g.push(I,1-C),M.push(x++)}f.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let C=f[M][T],D=f[M+1][T],P=f[M+1][T+1],I=f[M][T+1];(e>0||M!==0)&&(u.push(C,D,I),b+=3),(t>0||M!==r-1)&&(u.push(D,P,I),b+=3)}l.addGroup(m,b,0),m+=b}function A(S){let R=x,b=new Oe,_=new z,T=0,M=S===!0?e:t,C=S===!0?1:-1;for(let P=1;P<=s;P++)d.push(0,h*C,0),p.push(0,C,0),g.push(.5,.5),x++;let D=x;for(let P=0;P<=s;P++){let N=P/s*c+a,O=Math.cos(N),V=Math.sin(N);_.x=M*V,_.y=h*C,_.z=M*O,d.push(_.x,_.y,_.z),p.push(0,C,0),b.x=O*.5+.5,b.y=V*.5*C+.5,g.push(b.x,b.y),x++}for(let P=0;P<s;P++){let I=R+P,N=D+P;S===!0?u.push(N,N+1,I):u.push(N+1,N,I),T+=3}l.addGroup(m,T,S===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class n extends Ot{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var eo=class n extends Nt{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new z,p=new Oe,g=new z,x=new z,f=new z,h=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:h=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,g.x=m*1,g.y=-h,g.z=m*0,f.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case e.length-1:f.normalize(),c.push(f.x,f.y,f.z);break;default:h=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,g.x=m*1,g.y=-h,g.z=m*0,x.copy(g),g.x+=f.x,g.y+=f.y,g.z+=f.z,g.normalize(),c.push(g.x,g.y,g.z),f.copy(x)}for(let v=0;v<=t;v++){let A=i+v*u*s,S=Math.sin(A),R=Math.cos(A);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*S,d.y=e[b].y,d.z=e[b].x*R,o.push(d.x,d.y,d.z),p.x=v/t,p.y=b/(e.length-1),a.push(p.x,p.y);let _=c[3*b+0]*S,T=c[3*b+1],M=c[3*b+0]*R;l.push(_,T,M)}}for(let v=0;v<t;v++)for(let A=0;A<e.length-1;A++){let S=A+v*e.length,R=S,b=S+e.length,_=S+e.length+1,T=S+1;r.push(R,b,T),r.push(_,T,b)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var fi=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,p=t/c,g=[],x=[],f=[],h=[];for(let m=0;m<u;m++){let v=m*p-o;for(let A=0;A<l;A++){let S=A*d-r;x.push(S,-v,0),f.push(0,0,1),h.push(A/a),h.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let A=v+l*m,S=v+l*(m+1),R=v+1+l*(m+1),b=v+1+l*m;g.push(A,S,b),g.push(S,R,b)}this.setIndex(g),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},to=class n extends Nt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,p=(t-e)/s,g=new z,x=new Oe;for(let f=0;f<=s;f++){for(let h=0;h<=i;h++){let m=r+h/i*o;g.x=d*Math.cos(m),g.y=d*Math.sin(m),c.push(g.x,g.y,g.z),l.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,u.push(x.x,x.y)}d+=p}for(let f=0;f<s;f++){let h=f*(i+1);for(let m=0;m<i;m++){let v=m+h,A=v,S=v+i+1,R=v+i+2,b=v+1;a.push(A,S,b),a.push(S,R,b)}}this.setIndex(a),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var di=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new z,p=new z,g=[],x=[],f=[],h=[];for(let m=0;m<=i;m++){let v=[],A=m/i,S=o+A*a,R=e*Math.cos(S),b=Math.sqrt(e*e-R*R),_=0;m===0&&o===0?_=.5/t:m===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let M=T/t,C=s+M*r;d.x=-b*Math.cos(C),d.y=R,d.z=b*Math.sin(C),x.push(d.x,d.y,d.z),p.copy(d).normalize(),f.push(p.x,p.y,p.z),h.push(M+_,1-A),v.push(l++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let A=u[m][v+1],S=u[m][v],R=u[m+1][v],b=u[m+1][v+1];(m!==0||o>0)&&g.push(A,S,b),(m!==i-1||c<Math.PI)&&g.push(S,R,b)}this.setIndex(g),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ei=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],p=new z,g=new z,x=new z;for(let f=0;f<=i;f++){let h=o+f/i*a;for(let m=0;m<=s;m++){let v=m/s*r;g.x=(e+t*Math.cos(h))*Math.cos(v),g.y=(e+t*Math.cos(h))*Math.sin(v),g.z=t*Math.sin(h),l.push(g.x,g.y,g.z),p.x=e*Math.cos(v),p.y=e*Math.sin(v),x.subVectors(g,p).normalize(),u.push(x.x,x.y,x.z),d.push(m/s),d.push(f/i)}}for(let f=1;f<=i;f++)for(let h=1;h<=s;h++){let m=(s+1)*f+h-1,v=(s+1)*(f-1)+h-1,A=(s+1)*(f-1)+h,S=(s+1)*f+h;c.push(m,v,S),c.push(v,A,S)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Sd(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let s in i)e[s]=i[s]}return e}function Sd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Q0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var vo={clone:bs,merge:bn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new it().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ya=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$a=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},no=class extends bi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ws(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends Zi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ph:r=e,a=2*t-i;break;case mh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ph:o=e,c=2*i-t;break;case mh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),f=x*x,h=f*x,m=-p*h+2*p*f-p*x,v=(1+p)*h+(-1.5-2*p)*f+(-.5+p)*x+1,A=(-1-g)*h+(1.5+g)*f+.5*x,S=g*h-g*f;for(let R=0;R!==a;++R)r[R]=m*o[u+R]+v*o[l+R]+A*o[c+R]+S*o[d+R];return r}},Za=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*u;return r}},Ja=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ka=class extends Zi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-t)/(s-t),f=1-x;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*x;return r}let p=a*2,g=e-1;for(let x=0;x!==a;++x){let f=o[l+x],h=o[c+x],m=g*p+x*2,v=d[m],A=d[m+1],S=e*p+x*2,R=u[S],b=u[S+1],_=ig(i,t,v,R,s);r[x]=pp(_,f,A,b,h)}return r}};function pp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function ng(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function ig(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=pp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=ng(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),wa(e.settings)&&(i.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break;case fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;wa(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;wa(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&C0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,p=d-i,g=d+i;for(let x=0;x!==i;++x){let f=t[d+x];if(f!==t[p+x]||f!==t[g+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,p=o*i;for(let g=0;g!==i;++g)t[p+g]=t[d+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Td(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=za;var Ji=class extends Gn{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ur;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Qa.prototype.ValueTypeName="color";var ec=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};ec.prototype.ValueTypeName="number";var tc=class extends Zi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Yn.slerpFlat(r,0,o,l-a,o,l,c);return r}},io=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Gn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ur;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=l.length;d<p;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mp=new ic,sc=class{constructor(e){this.manager=e!==void 0?e:mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends Mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},so=class extends sr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hh=new it,Ed=new z,wd=new z,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new z,Ca=new Yn,_i=new z,oo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ca,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Aa,Ca,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ca,_i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new z,Ad=new Oe,Cd=new Oe,hn=class extends oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Ad,Cd),t.subVectors(Cd,Ad)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xh=class extends ro{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Br*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ao=class extends sr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_h=class extends ro{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},co=class extends sr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rr=class extends oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xs=-90,qs=1,or=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Xs,qs,e,t);s.layers=this.layers,this.add(s);let r=new hn(Xs,qs,e,t);r.layers=this.layers,this.add(r);let o=new hn(Xs,qs,e,t);o.layers=this.layers,this.add(o);let a=new hn(Xs,qs,e,t);a.layers=this.layers,this.add(a);let c=new hn(Xs,qs,e,t);c.layers=this.layers,this.add(c);let l=new hn(Xs,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let f=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let h=!1;e.isWebGLRenderer===!0?h=e.state.buffers.depth.getReversed():h=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=f,e.setRenderTarget(i,5,s),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,p,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},rc=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jh="\\[\\]\\.:\\/",sg=new RegExp("["+jh+"]","g"),Zh="[^"+jh+"]",rg="[^"+jh.replace("\\.","")+"]",og=/((?:WC+[\/:])*)/.source.replace("WC",Zh),ag=/(WCOD+)?/.source.replace("WCOD",rg),cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),hg=new RegExp("^"+og+ag+cg+lg+"$"),ug=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],vh=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(e){let t=hg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ug.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(i)||Ra.includes(t.objectIndex)||Ra.includes(s)||Ra.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=vh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var yh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Jh(n,e,t,i){let s=fg(i);switch(t){case zh:return n*e;case hc:return n*e/s.components*s.byteLength;case uc:return n*e/s.components*s.byteLength;case ts:return n*e*2/s.components*s.byteLength;case fc:return n*e*2/s.components*s.byteLength;case Hh:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case dc:return n*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(n,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(n,8)*Math.max(e,8)/2;case _c:case vc:case Mc:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yc:case go:case bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kc:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xo:case Vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fg(n){switch(n){case Nn:case Fh:return{byteLength:1,components:1};case lr:case Oh:case fn:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case pi:case ac:case Un:return{byteLength:4,components:1};case kh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Op(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function pg(n){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,p=u.byteLength,g=n.createBuffer();n.bindBuffer(l,g),n.bufferData(l,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function i(c,l,u){let d=l.array,p=l.updateRanges;if(n.bindBuffer(u,c),p.length===0)n.bufferSubData(u,0,d);else{p.sort(s);let g=0;for(let x=1;x<p.length;x++){let f=p[g],h=p[x];h.start<=f.start+f.count+1?f.count=Math.max(f.count,h.start+h.count-f.start):(++g,p[g]=h)}p.length=g+1;for(let x=0,f=p.length;x<f;x++){let h=p[x];n.bufferSubData(u,h.start*d.BYTES_PER_ELEMENT,d,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var mg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cg=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tx=`#ifdef USE_GRADIENTMAP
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
}`,nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ox=`#ifdef USE_ANISOTROPY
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
#endif`,ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ux=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
}`,dx=`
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
#endif`,px=`#if defined( RE_IndirectDiffuse )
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
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ox=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qx=`float getShadowMask() {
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
}`,e_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m_=`uniform sampler2D t2D;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform float backgroundBlurriness;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,M_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,A_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,L_=`#define MATCAP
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
}`,D_=`#define MATCAP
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
}`,N_=`#define NORMAL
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
}`,U_=`#define NORMAL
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
}`,F_=`#define PHONG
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
}`,O_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,B_=`#define STANDARD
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
}`,z_=`#define TOON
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
}`,H_=`#define TOON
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
}`,G_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 color;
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
}`,q_=`uniform float rotation;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:xg,alphamap_pars_fragment:_g,alphatest_fragment:vg,alphatest_pars_fragment:yg,aomap_fragment:Mg,aomap_pars_fragment:Sg,batching_pars_vertex:bg,batching_vertex:Tg,begin_vertex:Eg,beginnormal_vertex:wg,bsdfs:Ag,iridescence_fragment:Cg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Ig,clipping_planes_pars_vertex:Lg,clipping_planes_vertex:Dg,color_fragment:Ng,color_pars_fragment:Ug,color_pars_vertex:Fg,color_vertex:Og,common:kg,defaultnormal_vertex:Bg,displacementmap_pars_vertex:zg,displacementmap_vertex:Hg,emissivemap_fragment:Gg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:Xg,envmap_fragment:qg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:$g,envmap_pars_vertex:jg,envmap_physical_pars_fragment:ox,envmap_vertex:Zg,fog_vertex:Jg,fog_pars_vertex:Kg,fog_fragment:Qg,fog_pars_fragment:ex,gradientmap_pars_fragment:tx,lightmap_pars_fragment:nx,lights_lambert_fragment:ix,lights_lambert_pars_fragment:sx,lights_pars_begin:rx,lights_toon_fragment:ax,lights_toon_pars_fragment:cx,lights_phong_fragment:lx,lights_phong_pars_fragment:hx,lights_physical_fragment:ux,lights_physical_pars_fragment:fx,lights_fragment_begin:dx,lights_fragment_maps:px,lights_fragment_end:mx,lightprobes_pars_fragment:gx,logdepthbuf_fragment:xx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:yx,map_fragment:Mx,map_pars_fragment:Sx,map_particle_fragment:bx,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:wx,morphinstance_vertex:Ax,morphcolor_vertex:Cx,morphnormal_vertex:Rx,morphtarget_pars_vertex:Px,morphtarget_vertex:Ix,normal_fragment_begin:Lx,normal_fragment_maps:Dx,normal_pars_fragment:Nx,normal_pars_vertex:Ux,normal_vertex:Fx,normalmap_pars_fragment:Ox,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Bx,clearcoat_pars_fragment:zx,iridescence_pars_fragment:Hx,opaque_fragment:Gx,packing:Vx,premultiplied_alpha_fragment:Wx,project_vertex:Xx,dithering_fragment:qx,dithering_pars_fragment:Yx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:Zx,shadowmap_pars_vertex:Jx,shadowmap_vertex:Kx,shadowmask_pars_fragment:Qx,skinbase_vertex:e_,skinning_pars_vertex:t_,skinning_vertex:n_,skinnormal_vertex:i_,specularmap_fragment:s_,specularmap_pars_fragment:r_,tonemapping_fragment:o_,tonemapping_pars_fragment:a_,transmission_fragment:c_,transmission_pars_fragment:l_,uv_pars_fragment:h_,uv_pars_vertex:u_,uv_vertex:f_,worldpos_vertex:d_,background_vert:p_,background_frag:m_,backgroundCube_vert:g_,backgroundCube_frag:x_,cube_vert:__,cube_frag:v_,depth_vert:y_,depth_frag:M_,distance_vert:S_,distance_frag:b_,equirect_vert:T_,equirect_frag:E_,linedashed_vert:w_,linedashed_frag:A_,meshbasic_vert:C_,meshbasic_frag:R_,meshlambert_vert:P_,meshlambert_frag:I_,meshmatcap_vert:L_,meshmatcap_frag:D_,meshnormal_vert:N_,meshnormal_frag:U_,meshphong_vert:F_,meshphong_frag:O_,meshphysical_vert:k_,meshphysical_frag:B_,meshtoon_vert:z_,meshtoon_frag:H_,points_vert:G_,points_frag:V_,shadow_vert:W_,shadow_frag:X_,sprite_vert:q_,sprite_frag:Y_},So=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:vs});r.uniforms.tEquirect.value=t;let o=new dt(s,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=Jt),new or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Yc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new dt(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===zi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $c(n,e,t){return new So(n,{minFilter:wi,generateMipmaps:e,type:fn,colorSpace:Fr,depthBuffer:t})}function fr(n,e,t){return new Xt({name:n,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Pn,blending:vs,depthTest:!1,depthWrite:!1})}function gp(n){return fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(n){return fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $_=256,_p=256,j_=512,eu=class{constructor(e){this._cubeMapGenerator=new Yc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wc(6/r),16),$_),a=Math.min(2*o,_p),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=$c(o,!1,!1),i.texture.minFilter=Jt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Z_());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wc(s),_p),j_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$c(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Z_(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ri={basic:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:bn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:bn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new We(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:bn([Te.points,Te.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:bn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:bn([Te.common,Te.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:bn([Te.sprite,Te.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:bn([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:bn([Te.lights,Te.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Ri.physical={uniforms:bn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Xc={r:0,b:0,g:0},J_=new it,kp=new Je;kp.set(-1,0,0,0,1,0,0,0,1);function K_(n,e,t,i,s,r){let o=new We(0),a=s===!0?0:1,c,l,u=null,d=0,p=null,g=new WeakMap,x=null;function f(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===zi||_===es||_===lo||_===ho)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=h(R):b=e.get(b)}return b}function h(R){let b=R.background,_=g.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(R,_));let T=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==T){let M=b.image;if(!(M&&(b.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;x===null&&(x=new eu(n)),_.renderTarget=x.fromTexture(b,T,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function m(R){let b=!1,_=f(R);_===null?A(o,a):_&&_.isColor&&(A(_,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(R,b){let _=f(b);_&&_.isCubeTexture?(l===void 0&&(l=new dt(new Kt(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:bs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kp),l.material.toneMapped=ut.getTransfer(_.colorSpace)!==_t,(u!==_||d!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new dt(new fi(2,2),new Xt({name:"BackgroundMaterial",uniforms:bs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ut.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function A(R,b){R.getRGB(Xc,$h(n)),t.buffers.color.setClear(Xc.r,Xc.g,Xc.b,b,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(R,b=1){o.set(R),a=b,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,A(o,a)},render:m,addToRenderList:v,dispose:S}}function Q_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(D,P,I,N,O){let V=!1,H=d(D,N,I,P);r!==H&&(r=H,l(r.object)),V=g(D,N,I,O),V&&x(D,N,I,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(D,P,I,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function d(D,P,I,N){let O=N.wireframe===!0,V=i[P.id];V===void 0&&(V={},i[P.id]=V);let H=D.isInstancedMesh===!0?D.id:0,j=V[H];j===void 0&&(j={},V[H]=j);let G=j[I.id];G===void 0&&(G={},j[I.id]=G);let Z=G[O];return Z===void 0&&(Z=p(c()),G[O]=Z),Z}function p(D){let P=[],I=[],N=[];for(let O=0;O<t;O++)P[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:N,object:D,attributes:{},index:null}}function g(D,P,I,N){let O=r.attributes,V=P.attributes,H=0,j=I.getAttributes();for(let G in j)if(j[G].location>=0){let Y=O[G],re=V[G];if(re===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),Y===void 0||Y.attribute!==re||re&&Y.data!==re.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function x(D,P,I,N){let O={},V=P.attributes,H=0,j=I.getAttributes();for(let G in j)if(j[G].location>=0){let Y=V[G];Y===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let re={};re.attribute=Y,Y&&Y.data&&(re.data=Y.data),O[G]=re,H++}r.attributes=O,r.attributesNum=H,r.index=N}function f(){let D=r.newAttributes;for(let P=0,I=D.length;P<I;P++)D[P]=0}function h(D){m(D,0)}function m(D,P){let I=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;I[D]=1,N[D]===0&&(n.enableVertexAttribArray(D),N[D]=1),O[D]!==P&&(n.vertexAttribDivisor(D,P),O[D]=P)}function v(){let D=r.newAttributes,P=r.enabledAttributes;for(let I=0,N=P.length;I<N;I++)P[I]!==D[I]&&(n.disableVertexAttribArray(I),P[I]=0)}function A(D,P,I,N,O,V,H){H===!0?n.vertexAttribIPointer(D,P,I,O,V):n.vertexAttribPointer(D,P,I,N,O,V)}function S(D,P,I,N){f();let O=N.attributes,V=I.getAttributes(),H=P.defaultAttributeValues;for(let j in V){let G=V[j];if(G.location>=0){let Z=O[j];if(Z===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let Y=Z.normalized,re=Z.itemSize,Pe=e.get(Z);if(Pe===void 0)continue;let J=Pe.buffer,de=Pe.type,fe=Pe.bytesPerElement,Ie=de===n.INT||de===n.UNSIGNED_INT||Z.gpuType===ac;if(Z.isInterleavedBufferAttribute){let ue=Z.data,Ye=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Ct=Z.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Xe=0;Xe<G.locationSize;Xe++)m(G.location+Xe,ue.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Xe=0;Xe<G.locationSize;Xe++)h(G.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Xe=0;Xe<G.locationSize;Xe++)A(G.location+Xe,re/G.locationSize,de,Y,Ye*fe,(Ct+re/G.locationSize*Xe)*fe,Ie)}else{if(Z.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue,Z.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ue=0;ue<G.locationSize;ue++)h(G.location+ue);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ue=0;ue<G.locationSize;ue++)A(G.location+ue,re/G.locationSize,de,Y,re*fe,re/G.locationSize*ue*fe,Ie)}}else if(H!==void 0){let Y=H[j];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(G.location,Y);break;case 3:n.vertexAttrib3fv(G.location,Y);break;case 4:n.vertexAttrib4fv(G.location,Y);break;default:n.vertexAttrib1fv(G.location,Y)}}}}v()}function R(){M();for(let D in i){let P=i[D];for(let I in P){let N=P[I];for(let O in N){let V=N[O];for(let H in V)u(V[H].object),delete V[H];delete N[O]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let P=i[D.id];for(let I in P){let N=P[I];for(let O in N){let V=N[O];for(let H in V)u(V[H].object),delete V[H];delete N[O]}}delete i[D.id]}function _(D){for(let P in i){let I=i[P];for(let N in I){let O=I[N];if(O[D.id]===void 0)continue;let V=O[D.id];for(let H in V)u(V[H].object),delete V[H];delete O[D.id]}}}function T(D){for(let P in i){let I=i[P],N=D.isInstancedMesh===!0?D.id:0,O=I[N];if(O!==void 0){for(let V in O){let H=O[V];for(let j in H)u(H[j].object),delete H[j];delete O[V]}delete I[N],Object.keys(I).length===0&&delete i[P]}}}function M(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:M,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:f,enableAttribute:h,disableUnusedAttributes:v}}function ev(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=l[g];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function tv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==jn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Nn&&_!==Un&&!T&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:h,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:R,samples:b}}function nv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ci,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let g=d.length!==0||p||i!==0||s;return s=p,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,g){let x=d.clippingPlanes,f=d.clipIntersection,h=d.clipShadows,m=n.get(d);if(!s||x===null||x.length===0||r&&!h)r?u(null):l();else{let v=r?0:i,A=v*4,S=m.clippingState||null;c.value=S,S=u(x,p,A,g);for(let R=0;R!==A;++R)S[R]=t[R];m.clippingState=S,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,p,g,x){let f=d!==null?d.length:0,h=null;if(f!==0){if(h=c.value,x!==!0||h===null){let m=g+f*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<m)&&(h=new Float32Array(m));for(let A=0,S=g;A!==f;++A,S+=4)o.copy(d[A]).applyMatrix4(v,a),o.normal.toArray(h,S),h[S+3]=o.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,h}}var vp=256,iv=3,sv=20,Bp=256,zp=16,rv=3,ov=new z,av=new We,jc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ov}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,f=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,f===null&&(e.background=c.getClearColor(av));let h=new or(i,s,u);return h.position.copy(a),h.update(c,e),c.autoClear=d,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=x,e.background=f,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vp,Wc(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===es?this._setSize(e.image.length===0?vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=$c(e,!1,!1),i=Math.log2(e)-iv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$c(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=lv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-rv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Bp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function cv(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bp}u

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
	`)}function lv(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zp}},`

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
	`)}function hv(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sv}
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
	`)}function uv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,g=!1){return p==null?null:g?o(p):r(p)}function r(p){if(p&&p.isTexture){let g=p.mapping;if(g===lo||g===ho)if(e.has(p)){let x=e.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let f=new So(x.height);return f.fromEquirectangularTexture(n,p),e.set(p,f),p.addEventListener("dispose",l),a(f.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===lo||g===ho,f=g===zi||g===es;if(x||f){let h=t.get(p),m=h!==void 0?h.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new jc(n)),h=x?i.fromEquirectangular(p,h):i.fromCubemap(p,h),h.texture.pmremVersion=p.pmremVersion,t.set(p,h),h.texture;if(h!==void 0)return h.texture;{let v=p.image;return x&&v&&v.height>0||f&&v&&c(v)?(i===null&&(i=new jc(n)),h=x?i.fromEquirectangular(p):i.fromCubemap(p),h.texture.pmremVersion=p.pmremVersion,t.set(p,h),p.addEventListener("dispose",u),h.texture):null}}}return p}function a(p,g){return g===lo?p.mapping=zi:g===ho&&(p.mapping=es),p}function c(p){let g=0,x=6;for(let f=0;f<x;f++)p[f]!==void 0&&g++;return g===x}function l(p){let g=p.target;g.removeEventListener("dispose",l);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(p){let g=p.target;g.removeEventListener("dispose",u);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yi("WebGLRenderer: "+i+" extension not supported."),s}}}function dv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let h in x.attributes)e.remove(x.attributes[h]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let f=r.get(x);f&&(e.remove(f),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",a),s[f.id]=new WeakRef(f),o.register(f,f.id,f),t.memory.geometries++),f}function u(x){let f=x.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function d(x){let f=x.index,h=x.attributes.position,m=0;if(h===void 0)return;let v=f!==null?f.count:h.count-1,A=h.count>=65535?Xr:Wr,S=new A(Math.ceil(v/3)*6,1),R=S.array;if(f!==null){let _=f.array;m=f.version;for(let T=0,M=0;T<v;T+=3){let C=_[T+0],D=_[T+1],P=_[T+2];R[M++]=C,R[M++]=D,R[M++]=D,R[M++]=P,R[M++]=P,R[M++]=C}}else{m=h.version;for(let _=0,T=0;_<v;_+=3){let M=_+0,C=_+1,D=_+2;R[T++]=M,R[T++]=C,R[T++]=C,R[T++]=D,R[T++]=D,R[T++]=M}}S.version=m;let b=r.get(x);b&&e.remove(b),r.set(x,S)}function p(x){let f=r.get(x);if(f){let h=x.index;h!==null&&f.version<h.version&&d(x)}else d(x);return r.get(x)}function g(){for(let x in s){let f=s[x].deref();f!==void 0&&c(f)}}return{get:l,update:u,getWireframeAttribute:p,dispose:g}}function pv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let f=0;for(let h=0;h<g;h++)f+=p[h];t.update(f,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function mv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gv(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let M=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],A=0;g===!0&&(A=1),x===!0&&(A=2),f===!0&&(A=3);let S=a.attributes.position.count*A,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*R*4*d),_=new zr(b,S,R,d);_.type=Un,_.needsUpdate=!0;let T=A*4;for(let C=0;C<d;C++){let D=h[C],P=m[C],I=v[C],N=S*R*4*C;for(let O=0;O<D.count;O++){let V=O*T;g===!0&&(s.fromBufferAttribute(D,O),b[N+V+0]=s.x,b[N+V+1]=s.y,b[N+V+2]=s.z,b[N+V+3]=0),x===!0&&(s.fromBufferAttribute(P,O),b[N+V+4]=s.x,b[N+V+5]=s.y,b[N+V+6]=s.z,b[N+V+7]=0),f===!0&&(s.fromBufferAttribute(I,O),b[N+V+8]=s.x,b[N+V+9]=s.y,b[N+V+10]=s.z,b[N+V+11]=I.itemSize===4?s.w:1)}}p={count:d,texture:_,size:new Oe(S,R)},i.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let f=0;f<l.length;f++)g+=l[f];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function xv(n,e,t,i,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,p=e.get(l,d);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return p}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var _v={[Ah]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ph]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[Dh]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};function vv(n,e,t,i,s,r){let o=new Wt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Nt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let d=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new dt(u,d),g=new rr(-1,1,1,-1,0,1),x=null,f=null,h=!1,m,v=null,A=[],S=!1,R=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),c!==null&&c.setSize(b,_);for(let T=0;T<A.length;T++){let M=A[T];M.setSize&&M.setSize(b,_)}},this.setEffects=function(b){A=b,S=A.length>0&&A[0].isRenderPass===!0;let _=o.width,T=o.height;A.length>0&&a===null&&(a=new Wt(_,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new Wt(_,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new ui(_,T),r===!0&&(l.format=Ai,l.type=Ss)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<A.length;C++){let D=A[C];D.setSize&&D.setSize(_,T),M&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(b,_){if(h||b.toneMapping===$n&&A.length===0)return!1;if(v=_,_!==null){let T=_.width,M=_.height;(o.width!==T||o.height!==M)&&this.setSize(T,M)}return S===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,h=!0;let _=performance.now(),T=(_-R)/1e3;R=_;let M=o,C=a;for(let D=0;D<A.length;D++){let P=A[D];P.enabled!==!1&&(P.render(b,C,M,T),P.needsSwap!==!1&&(M=C,C=C===a?c:a))}if(x!==b.outputColorSpace||f!==b.toneMapping){x=b.outputColorSpace,f=b.toneMapping,d.defines={},ut.getTransfer(x)===_t&&(d.defines.SRGB_TRANSFER="");let D=_v[f];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(v),b.render(p,g),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Hp=new Rn,Gp=new ui(1,1),Vp=new Jr(1),Wp=new zr,Xp=new Va,qp=new Zr,yp=[],Mp=[],Sp=new Float32Array(16),bp=new Float32Array(9),Tp=new Float32Array(4);function dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Jc(n,e){let t=Mp[e];t===void 0&&(t=new Int32Array(e),Mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function yv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function bv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Tp.set(i),n.uniformMatrix2fv(this.addr,!1,Tp),en(t,i)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),en(t,i)}}function wv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;Sp.set(i),n.uniformMatrix4fv(this.addr,!1,Sp),en(t,i)}}function Av(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Iv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Kc(n){return n.version===0&&(n.compareFunction=Wh,n.needsUpdate=!0),n}function Uv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Kc(Gp):r=Hp,t.setTexture2D(e||r,s)}function Fv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Xp,s)}function Ov(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Kc(Vp):r=qp,t.setTextureCube(e||r,s)}function kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Wp,s)}function Bv(n){switch(n){case 5126:return yv;case 35664:return Mv;case 35665:return Sv;case 35666:return bv;case 35674:return Tv;case 35675:return Ev;case 35676:return wv;case 5124:case 35670:return Av;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function zv(n,e){n.uniform1fv(this.addr,e)}function Hv(n,e){let t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gv(n,e){let t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vv(n,e){let t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function Wv(n,e){let t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xv(n,e){let t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qv(n,e){let t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yv(n,e){n.uniform1iv(this.addr,e)}function $v(n,e){n.uniform2iv(this.addr,e)}function jv(n,e){n.uniform3iv(this.addr,e)}function Zv(n,e){n.uniform4iv(this.addr,e)}function Jv(n,e){n.uniform1uiv(this.addr,e)}function Kv(n,e){n.uniform2uiv(this.addr,e)}function Qv(n,e){n.uniform3uiv(this.addr,e)}function ey(n,e){n.uniform4uiv(this.addr,e)}function ty(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Kc(Gp):o=Hp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ny(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xp,r[o])}function iy(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Kc(Vp):o=qp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function sy(n,e,t){let i=this.cache,s=e.length,r=Jc(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wp,r[o])}function ry(n){switch(n){case 5126:return zv;case 35664:return Hv;case 35665:return Gv;case 35666:return Vv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return $v;case 35668:case 35672:return jv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Kv;case 36295:return Qv;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bv(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ry(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Ep(n,e){n.seq.push(e),n.map[e.id]=e}function oy(n,e,t){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),o=Kh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ep(t,l===void 0?new tu(a,n,e):new nu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new iu(a),Ep(t,d)),t=d}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);oy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function wp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ay=37297,cy=0;function ly(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ap=new Je;function hy(n){ut._getMatrix(Ap,ut.workingColorSpace,n);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Or:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ly(n.getShaderSource(e),a)}else return r}function uy(n,e){let t=hy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fy={[Ah]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Ph]:"ACESFilmic",[Lh]:"AgX",[Dh]:"Neutral",[Ih]:"Custom"};function dy(n,e){let t=fy[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qc=new z;function py(){ut.getLuminanceCoefficients(qc);let n=qc.x.toFixed(4),e=qc.y.toFixed(4),t=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function gy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Mo(n){return n!==""}function Rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(n){return n.replace(_y,vy)}function vy(n,e){let t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return su(t)}var yy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(yy,My)}function My(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Sy={[_s]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function by(n){return Sy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ty={[es]:"ENVMAP_MODE_REFRACTION"};function Ey(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ty[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[wh]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function Ay(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wy[n.combine]||"ENVMAP_BLENDING_NONE"}function Cy(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=by(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ey(t),d=Ay(t),p=my(t),g=gy(r),x=s.createProgram(),f,h,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),h.length>0&&(h+=`
`)):(f=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),h=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Qe.tonemapping_pars_fragment:"",t.toneMapping!==$n?dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,uy("linearToOutputTexel",t.outputColorSpace),py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=su(o),o=Rp(o,t),o=Pp(o,t),a=su(a),a=Rp(a,t),a=Pp(a,t),o=Ip(o),a=Ip(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",t.glslVersion===Xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=m+f+o,A=m+h+a,S=wp(s,s.VERTEX_SHADER,v),R=wp(s,s.FRAGMENT_SHADER,A);s.attachShader(x,S),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(R)||"",N=D.trim(),O=P.trim(),V=I.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,R);else{let G=Cp(s,S,"vertex"),Z=Cp(s,R,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+G+`
`+Z)}else N!==""?qe("WebGLProgram: Program Info Log:",N):(O===""||V==="")&&(j=!1);j&&(C.diagnostics={runnable:H,programLog:N,vertexShader:{log:O,prefix:f},fragmentShader:{log:V,prefix:h}})}s.deleteShader(S),s.deleteShader(R),_=new ur(s,x),T=xy(s,x)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ay)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=R,this}var Ry=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Py(n){return n===ts||n===go||n===xo}function Iy(n,e,t,i,s,r){let o=new Hr,a=new ru,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,T,M,C,D,P){let I=C.fog,N=D.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||O,V),j=p[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=Z!==void 0?Z.length:0,re=0;N.morphAttributes.position!==void 0&&(re=1),N.morphAttributes.normal!==void 0&&(re=2),N.morphAttributes.color!==void 0&&(re=3);let Pe,J,de,fe;if(j){let be=Ri[j];Pe=be.vertexShader,J=be.fragmentShader}else{Pe=_.vertexShader,J=_.fragmentShader;let be=a.getVertexShaderStage(_),st=a.getFragmentShaderStage(_);a.update(_,be,st),de=be.id,fe=st.id}let Ie=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ye=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Xe=!!_.map,U=!!_.matcap,ee=!!H,Q=ee&&H.isPMREMTexture===!0,xe=!!_.aoMap,Ae=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,Le=!!_.normalMap,pt=!!_.displacementMap,Mt=!!_.emissiveMap,St=!!_.metalnessMap,Pt=!!_.roughnessMap,Bt=_.anisotropy>0,B=_.clearcoat>0,zt=_.diffuseRoughness>0,bt=_.dispersion>0,Tt=_.retroreflectivity>0,pe=_.iridescence>0,Ut=_.sheen>0,Ge=_.transmission>0,Ke=Bt&&!!_.anisotropyMap,L=B&&!!_.clearcoatMap,E=B&&!!_.clearcoatNormalMap,W=B&&!!_.clearcoatRoughnessMap,oe=zt&&!!_.diffuseRoughnessMap,se=pe&&!!_.iridescenceMap,me=pe&&!!_.iridescenceThicknessMap,_e=Ut&&!!_.sheenColorMap,te=Ut&&!!_.sheenRoughnessMap,ne=!!_.specularMap,ge=!!_.specularColorMap,De=!!_.specularIntensityMap,F=Ge&&!!_.transmissionMap,K=Ge&&!!_.thicknessMap,ae=!!_.gradientMap,he=!!_.alphaMap,Me=_.alphaTest>0,Se=!!_.alphaHash,$e=!!_.extensions,ce=$n;_.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(ce=n.toneMapping);let nt=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ze={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:J,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:fe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&D.instanceColor!==null,instancingMorph:Ye&&D.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:U,envMap:ee,envMapMode:ee&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?nt.length-1:null,envMapSize:Q?nt[0].width:null,aoMap:xe,lightMap:Ae,bumpMap:we,normalMap:Le,displacementMap:pt,emissiveMap:Mt,normalMapObjectSpace:Le&&_.normalMapType===tp,normalMapTangentSpace:Le&&_.normalMapType===_o,packedNormalMap:Le&&_.normalMapType===_o&&Py(_.normalMap.format),metalnessMap:St,roughnessMap:Pt,anisotropy:Bt,anisotropyMap:Ke,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:zt,diffuseRoughnessMap:oe,dispersion:bt,retroreflection:Tt,iridescence:pe,iridescenceMap:se,iridescenceThicknessMap:me,sheen:Ut,sheenColorMap:_e,sheenRoughnessMap:te,specularMap:ne,specularColorMap:ge,specularIntensityMap:De,transmission:Ge,transmissionMap:F,thicknessMap:K,gradientMap:ae,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:Se,combine:_.combine,mapUv:Xe&&g(_.map.channel),aoMapUv:xe&&g(_.aoMap.channel),lightMapUv:Ae&&g(_.lightMap.channel),bumpMapUv:we&&g(_.bumpMap.channel),normalMapUv:Le&&g(_.normalMap.channel),displacementMapUv:pt&&g(_.displacementMap.channel),emissiveMapUv:Mt&&g(_.emissiveMap.channel),metalnessMapUv:St&&g(_.metalnessMap.channel),roughnessMapUv:Pt&&g(_.roughnessMap.channel),anisotropyMapUv:Ke&&g(_.anisotropyMap.channel),clearcoatMapUv:L&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:se&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(_.sheenRoughnessMap.channel),specularMapUv:ne&&g(_.specularMap.channel),specularColorMapUv:ge&&g(_.specularColorMap.channel),specularIntensityMapUv:De&&g(_.specularIntensityMap.channel),transmissionMapUv:F&&g(_.transmissionMap.channel),thicknessMapUv:K&&g(_.thicknessMap.channel),alphaMapUv:he&&g(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Le||Bt),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Xe||he),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&Le===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:re,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Dn,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function f(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let M in _.defines)T.push(M),T.push(_.defines[M]);return _.isRawShaderMaterial===!1&&(h(T,_),m(T,_)),T.push(_.customProgramCacheKey),T.join()}function h(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function m(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let T=p[_.type],M;if(T){let C=Ri[T];M=vo.clone(C.uniforms)}else M=_.uniforms;return M}function A(_,T){let M=u.get(T);return M!==void 0?++M.usedTimes:(M=new Cy(n,T,_,s),l.push(M),u.set(T,M)),M}function S(_){if(--_.usedTimes===0){let T=l.indexOf(_);l[T]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){a.remove(_)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:R,programs:l,dispose:b}}function Ly(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Dy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Dp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Np(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,f,h,m){let v=n[e];return v===void 0?(v={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:f,renderOrder:p.renderOrder,z:h,group:m},n[e]=v):(v.id=p.id,v.object=p,v.geometry=g,v.material=x,v.materialVariant=o(p),v.groupOrder=f,v.renderOrder=p.renderOrder,v.z=h,v.group=m),e++,v}function c(p,g,x,f,h,m,v){v.reversedDepth===!0&&(h=-h);let A=a(p,g,x,f,h,m);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function l(p,g,x,f,h,m){let v=a(p,g,x,f,h,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function u(p,g){t.length>1&&t.sort(p||Dy),i.length>1&&i.sort(g||Dp),s.length>1&&s.sort(g||Dp)}function d(){for(let p=e,g=n.length;p<g;p++){let x=n[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Ny(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Np,n.set(i,[o])):s>=r.length?(o=new Np,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Uy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Fy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Oy=0;function ky(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function By(n){let e=new Uy,t=Fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new it,o=new it;function a(l){let u=0,d=0,p=0,g=0,x=0,f=0,h=0,m=0,v=0,A=0,S=0,R=0,b=0,_=0,T=0,M=0;l.sort(ky);for(let D=0,P=l.length;D<P;D++){let I=l[D],N=I.color,O=I.intensity,V=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ts?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=N.r*O,d+=N.g*O,p+=N.b*O;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[x]=Z,i.sunShadowMap[x]=H;let Y=G.getViewportCount();for(let re=0;re<Y;re++)i.sunShadowMatrix[f+re]=G.getMatrix(re),i.sunShadowCascade[f+re]=G._cascadeData[re];f+=Y,x++}i.sun[g]=j,g++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[h]=Z,i.directionalShadowMap[h]=H,i.directionalShadowMatrix[h]=I.shadow.matrix,R++}i.directional[h]=j,h++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(N).multiplyScalar(O),j.distance=V,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[v]=j;let G=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,G.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[v]=G.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=H,_++}v++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(N).multiplyScalar(O),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[A]=j,A++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let G=I.shadow,Z=t.get(I);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=I.shadow.matrix,b++}i.point[m]=j,m++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(O),j.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[S]=j,S++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let C=i.hash;(C.sunLength!==g||C.directionalLength!==h||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==S||C.numSunShadows!==x||C.numDirectionalShadows!==R||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==T)&&(i.sun.length=g,i.directional.length=h,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=f,i.sunShadowCascade.length=f,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,C.sunLength=g,C.directionalLength=h,C.pointLength=m,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=S,C.numSunShadows=x,C.numDirectionalShadows=R,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=T,i.version=Oy++)}function c(l,u){let d=0,p=0,g=0,x=0,f=0,h=0,m=u.matrixWorldInverse;for(let v=0,A=l.length;v<A;v++){let S=l[v];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let R=i.directional[p];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(S.isSpotLight){let R=i.spot[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let R=i.rectArea[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),f++}else if(S.isPointLight){let R=i.point[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),g++}else if(S.isHemisphereLight){let R=i.hemi[h];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),h++}}}return{setup:a,setupView:c,state:i}}function Up(n){let e=new By(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){i.push(d)}function c(){e.setup(t),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function zy(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Up(n),e.set(s,[a])):r>=o.length?(a=new Up(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gy=`uniform sampler2D shadow_pass;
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
}`,Vy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Wy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Fp=new it,yo=new z,Qh=new z;function Xy(n,e,t){let i=new ji,s=new Oe,r=new Oe,o=new ft,a=new Ya,c=new $a,l={},u=t.maxTextureSize,d={[Qi]:Pn,[Pn]:Qi,[Dn]:Dn},p=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Hy,fragmentShader:Gy}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new dt(x,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let m=this.type;this.render=function(b,_,T){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||b.length===0)return;this.type===Id&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let M=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(vs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=b.length;N<O;N++){let V=b[N],H=V.shadow;if(H===void 0){qe("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ar){if(V.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Wt(s.x,s.y,{format:ts,type:fn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new ui(s.x,s.y,Un),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Mi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt}else V.isPointLight?(H.map=new So(s.x),H.map.depthTexture=new Jr(s.x,pi)):(H.map=new Wt(s.x,s.y),H.map.depthTexture=new ui(s.x,s.y,pi)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Mi,this.type===_s?(H.map.depthTexture.compareFunction=G?Vh:Gh,H.map.depthTexture.minFilter=Jt,H.map.depthTexture.magFilter=Jt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,T);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let re=0;re<Z;re++){let Pe=H.getCamera(re);if(V.isPointLight){let J=H.camera,de=H.matrix,fe=V.distance||J.far;fe!==J.far&&(J.far=fe,J.updateProjectionMatrix()),yo.setFromMatrixPosition(V.matrixWorld),J.position.copy(yo),Qh.copy(J.position),Qh.add(Vy[re]),J.up.copy(Wy[re]),J.lookAt(Qh),J.updateMatrixWorld(),de.makeTranslation(-yo.x,-yo.y,-yo.z),Fp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Fp,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,re),n.clear();else{re===0&&(n.setRenderTarget(H.map),n.clear());let J=H.getViewport(re);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(o)}i=H.getFrustum(re),S(_,T,Pe,V,Y,this.type)}H.isPointLightShadow!==!0&&this.type===ar&&v(H,T),H.needsUpdate=!1}m=this.type,h.needsUpdate=!1,n.setRenderTarget(M,C,D)};function v(b,_){let T=e.update(f);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Wt(s.x,s.y,{format:ts,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,T,p,f,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,T,g,f,null)}function A(b,_,T,M){let C=null,D=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=C.uuid,I=_.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let O=N[I];O===void 0&&(O=C.clone(),N[I]=O,_.addEventListener("dispose",R)),C=O}if(C.visible=_.visible,C.wireframe=_.wireframe,M===ar?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=T}return C}function S(b,_,T,M,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===ar)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let N=e.update(b),O=b.material;if(Array.isArray(O)){let V=N.groups;for(let H=0,j=V.length;H<j;H++){let G=V[H],Z=O[G.materialIndex];if(Z&&Z.visible){let Y=A(b,Z,M,D);b.onBeforeShadow(n,b,_,T,N,Y,G),n.renderBufferDirect(T,null,N,Y,b,G),b.onAfterShadow(n,b,_,T,N,Y,G)}}}else if(O.visible){let V=A(b,O,M,D);b.onBeforeShadow(n,b,_,T,N,V,null),n.renderBufferDirect(T,null,N,V,b,null),b.onAfterShadow(n,b,_,T,N,V,null)}}let I=b.children;for(let N=0,O=I.length;N<O;N++)S(I[N],_,T,M,C,D)}function R(b){b.target.removeEventListener("dispose",R);for(let T in l){let M=l[T],C=b.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}function qy(n,e){function t(){let F=!1,K=new ft,ae=null,he=new ft(0,0,0,0);return{setMask:function(Me){ae!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),ae=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Se,$e,ce,nt){nt===!0&&(Me*=ce,Se*=ce,$e*=ce),K.set(Me,Se,$e,ce),he.equals(K)===!1&&(n.clearColor(Me,Se,$e,ce),he.copy(K))},reset:function(){F=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,ae=null,he=null,Me=null;return{setReversed:function(Se){if(K!==Se){let $e=e.get("EXT_clip_control");Se?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),K=Se;let ce=Me;Me=null,this.setClear(ce)}},getReversed:function(){return K},setTest:function(Se){Se?ue(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!F&&(n.depthMask(Se),ae=Se)},setFunc:function(Se){if(K&&(Se=fp[Se]),he!==Se){switch(Se){case La:n.depthFunc(n.NEVER);break;case Da:n.depthFunc(n.ALWAYS);break;case Na:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Fa:n.depthFunc(n.GEQUAL);break;case Oa:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Me!==Se&&(Me=Se,K&&(Se=1-Se),n.clearDepth(Se))},reset:function(){F=!1,ae=null,he=null,Me=null,K=!1}}}function s(){let F=!1,K=null,ae=null,he=null,Me=null,Se=null,$e=null,ce=null,nt=null;return{setTest:function(ze){F||(ze?ue(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(ze){K!==ze&&!F&&(n.stencilMask(ze),K=ze)},setFunc:function(ze,be,st){(ae!==ze||he!==be||Me!==st)&&(n.stencilFunc(ze,be,st),ae=ze,he=be,Me=st)},setOp:function(ze,be,st){(Se!==ze||$e!==be||ce!==st)&&(n.stencilOp(ze,be,st),Se=ze,$e=be,ce=st)},setLocked:function(ze){F=ze},setClear:function(ze){nt!==ze&&(n.clearStencil(ze),nt=ze)},reset:function(){F=!1,K=null,ae=null,he=null,Me=null,Se=null,$e=null,ce=null,nt=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,u={},d={},p={},g=new WeakMap,x=[],f=null,h=!1,m=null,v=null,A=null,S=null,R=null,b=null,_=null,T=new We(0,0,0),M=0,C=!1,D=null,P=null,I=null,N=null,O=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=j>=2);let Z=null,Y={},re=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),J=new ft().fromArray(re),de=new ft().fromArray(Pe);function fe(F,K,ae,he){let Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(K+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}let Ie={};Ie[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc($s),Le(!1),pt(Mh),ue(n.CULL_FACE),Ae(vs);function ue(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ye(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ct(F,K){return F===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===K&&p[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),p[n.DRAW_FRAMEBUFFER]=K,p[n.READ_FRAMEBUFFER]=K,!0):p[F]===K?!1:(n.bindFramebuffer(F,K),p[F]=K,!0)}function Xe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),p[F]||null}function U(F,K){let ae=x,he=!1;if(F){ae=g.get(K),ae===void 0&&(ae=[],g.set(K,ae));let Me=F.textures;if(ae.length!==Me.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,$e=Me.length;Se<$e;Se++)ae[Se]=n.COLOR_ATTACHMENT0+Se;ae.length=Me.length,he=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,he=!0);he&&n.drawBuffers(ae)}function ee(F){return f!==F?(n.useProgram(F),f=F,!0):!1}let Q={[Ms]:n.FUNC_ADD,[Dd]:n.FUNC_SUBTRACT,[Nd]:n.FUNC_REVERSE_SUBTRACT};Q[Ud]=n.MIN,Q[Fd]=n.MAX;let xe={[Od]:n.ZERO,[kd]:n.ONE,[Bd]:n.SRC_COLOR,[Th]:n.SRC_ALPHA,[Xd]:n.SRC_ALPHA_SATURATE,[Vd]:n.DST_COLOR,[Hd]:n.DST_ALPHA,[zd]:n.ONE_MINUS_SRC_COLOR,[Eh]:n.ONE_MINUS_SRC_ALPHA,[Wd]:n.ONE_MINUS_DST_COLOR,[Gd]:n.ONE_MINUS_DST_ALPHA,[qd]:n.CONSTANT_COLOR,[Yd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(F,K,ae,he,Me,Se,$e,ce,nt,ze){if(F===vs){h===!0&&(Ye(n.BLEND),h=!1);return}if(h===!1&&(ue(n.BLEND),h=!0),F!==Ld){if(F!==m||ze!==C){if((v!==Ms||R!==Ms)&&(n.blendEquation(n.FUNC_ADD),v=Ms,R=Ms),ze)switch(F){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ys:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",F);break}else switch(F){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",F);break}A=null,S=null,b=null,_=null,T.set(0,0,0),M=0,m=F,C=ze}return}Me=Me||K,Se=Se||ae,$e=$e||he,(K!==v||Me!==R)&&(n.blendEquationSeparate(Q[K],Q[Me]),v=K,R=Me),(ae!==A||he!==S||Se!==b||$e!==_)&&(n.blendFuncSeparate(xe[ae],xe[he],xe[Se],xe[$e]),A=ae,S=he,b=Se,_=$e),(ce.equals(T)===!1||nt!==M)&&(n.blendColor(ce.r,ce.g,ce.b,nt),T.copy(ce),M=nt),m=F,C=!1}function we(F,K){F.side===Dn?Ye(n.CULL_FACE):ue(n.CULL_FACE);let ae=F.side===Pn;K&&(ae=!ae),Le(ae),F.blending===cr&&F.transparent===!1?Ae(vs):Ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;a.setTest(he),he&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),St(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function pt(F){F!==Rd?(ue(n.CULL_FACE),F!==P&&(F===Mh?n.cullFace(n.BACK):F===Pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),P=F}function Mt(F){F!==I&&(H&&n.lineWidth(F),I=F)}function St(F,K,ae){F?(ue(n.POLYGON_OFFSET_FILL),(N!==K||O!==ae)&&(N=K,O=ae,o.getReversed()&&(K=-K,ae=-ae),n.polygonOffset(K,ae))):Ye(n.POLYGON_OFFSET_FILL)}function Pt(F){F?ue(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function Bt(F){F===void 0&&(F=n.TEXTURE0+V-1),Z!==F&&(n.activeTexture(F),Z=F)}function B(F,K,ae){ae===void 0&&(Z===null?ae=n.TEXTURE0+V-1:ae=Z);let he=Y[ae];he===void 0&&(he={type:void 0,texture:void 0},Y[ae]=he),(he.type!==F||he.texture!==K)&&(Z!==ae&&(n.activeTexture(ae),Z=ae),n.bindTexture(F,K||Ie[F]),he.type=F,he.texture=K)}function zt(){let F=Y[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function bt(){try{n.compressedTexImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Tt(){try{n.compressedTexImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function pe(){try{n.texSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){je("WebGLState:",F)}}function E(){try{n.texStorage3D(...arguments)}catch(F){je("WebGLState:",F)}}function W(){try{n.texImage2D(...arguments)}catch(F){je("WebGLState:",F)}}function oe(){try{n.texImage3D(...arguments)}catch(F){je("WebGLState:",F)}}function se(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function me(F,K){d[F]!==K&&(n.pixelStorei(F,K),d[F]=K)}function _e(F){J.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function te(F){de.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function ne(F,K){let ae=l.get(K);ae===void 0&&(ae=new WeakMap,l.set(K,ae));let he=ae.get(F);he===void 0&&(he=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,he,he),ae.set(F,he))}function ge(F,K,ae){let Me=l.get(K).get(F);c[Me]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ae),c[Me]=ae)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Z=null,Y={},p={},c={},g=new WeakMap,x=[],f=null,h=!1,m=null,v=null,A=null,S=null,R=null,b=null,_=null,T=new We(0,0,0),M=0,C=!1,D=null,P=null,I=null,N=null,O=null,J.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ye,bindFramebuffer:Ct,getBoundFramebuffer:Xe,drawBuffers:U,useProgram:ee,setBlending:Ae,setMaterial:we,setFlipSided:Le,setCullFace:pt,setLineWidth:Mt,setPolygonOffset:St,setScissorTest:Pt,activeTexture:Bt,bindTexture:B,unbindTexture:zt,compressedTexImage2D:bt,compressedTexImage3D:Tt,texImage2D:W,texImage3D:oe,pixelStorei:me,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:ge,texStorage2D:L,texStorage3D:E,texSubImage2D:pe,texSubImage3D:Ut,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ke,scissor:_e,viewport:te,reset:De}}function Yy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,d=new Set,p,g=new WeakMap,x=new Set,f=new FinalizationRegistry(L=>x.delete(L)),h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return h?new OffscreenCanvas(L,E):kr("canvas")}function v(L,E,W){let oe=1,se=Ke(L);if((se.width>W||se.height>W)&&(oe=W/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let me=Math.floor(oe*se.width),_e=Math.floor(oe*se.height);p===void 0&&(p=m(me,_e));let te=E?m(me,_e):p;return te.width=me,te.height=_e,te.getContext("2d").drawImage(L,0,0,me,_e),qe("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+me+"x"+_e+")."),te}else return"data"in L&&qe("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function A(L){return L.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){n.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,E,W,oe,se,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=E;if(E===n.RED&&(W===n.FLOAT&&(te=n.R32F),W===n.HALF_FLOAT&&(te=n.R16F),W===n.UNSIGNED_BYTE&&(te=n.R8),W===n.UNSIGNED_SHORT&&_e&&(te=_e.R16_EXT),W===n.SHORT&&_e&&(te=_e.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.R8UI),W===n.UNSIGNED_SHORT&&(te=n.R16UI),W===n.UNSIGNED_INT&&(te=n.R32UI),W===n.BYTE&&(te=n.R8I),W===n.SHORT&&(te=n.R16I),W===n.INT&&(te=n.R32I)),E===n.RG&&(W===n.FLOAT&&(te=n.RG32F),W===n.HALF_FLOAT&&(te=n.RG16F),W===n.UNSIGNED_BYTE&&(te=n.RG8),W===n.UNSIGNED_SHORT&&_e&&(te=_e.RG16_EXT),W===n.SHORT&&_e&&(te=_e.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RG8UI),W===n.UNSIGNED_SHORT&&(te=n.RG16UI),W===n.UNSIGNED_INT&&(te=n.RG32UI),W===n.BYTE&&(te=n.RG8I),W===n.SHORT&&(te=n.RG16I),W===n.INT&&(te=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGB8UI),W===n.UNSIGNED_SHORT&&(te=n.RGB16UI),W===n.UNSIGNED_INT&&(te=n.RGB32UI),W===n.BYTE&&(te=n.RGB8I),W===n.SHORT&&(te=n.RGB16I),W===n.INT&&(te=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),W===n.UNSIGNED_INT&&(te=n.RGBA32UI),W===n.BYTE&&(te=n.RGBA8I),W===n.SHORT&&(te=n.RGBA16I),W===n.INT&&(te=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&_e&&(te=_e.RGB16_EXT),W===n.SHORT&&_e&&(te=_e.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),E===n.RGBA){let ne=me?Or:ut.getTransfer(se);W===n.FLOAT&&(te=n.RGBA32F),W===n.HALF_FLOAT&&(te=n.RGBA16F),W===n.UNSIGNED_BYTE&&(te=ne===_t?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&_e&&(te=_e.RGBA16_EXT),W===n.SHORT&&_e&&(te=_e.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(L,E){let W;return L?E===null||E===pi||E===Ss?W=n.DEPTH24_STENCIL8:E===Un?W=n.DEPTH32F_STENCIL8:E===lr&&(W=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===Ss?W=n.DEPTH_COMPONENT24:E===Un?W=n.DEPTH_COMPONENT32F:E===lr&&(W=n.DEPTH_COMPONENT16),W}function T(L,E){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dt&&L.minFilter!==Jt?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function M(L){let E=new WeakRef(L);i.get(L).__ref=E,x.add(E),f.register(L,E,E)}function C(L){let E=i.get(L).__ref;E!==void 0&&(x.delete(E),f.unregister(E))}function D(L){I(L.target)}function P(L){N(L.target)}function I(L){L.removeEventListener("dispose",D),C(L),V(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",P),C(L),j(L)}function O(){for(let L of x){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):I(E))}x.clear(),d.clear()}function V(L){let E=i.get(L);if(E.__webglInit===void 0)return;let W=L.source,oe=g.get(W);if(oe){let se=oe[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&H(L),Object.keys(oe).length===0&&g.delete(W)}i.remove(L)}function H(L){let E=i.get(L);n.deleteTexture(E.__webglTexture);let W=L.source,oe=g.get(W);delete oe[E.__cacheKey],o.memory.textures--}function j(L){let E=i.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&I(W),L.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(E.__webglFramebuffer[se]))for(let me=0;me<E.__webglFramebuffer[se].length;me++)n.deleteFramebuffer(E.__webglFramebuffer[se][me]);else n.deleteFramebuffer(E.__webglFramebuffer[se]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[se])}else{if(Array.isArray(E.__webglFramebuffer))for(let se=0;se<E.__webglFramebuffer.length;se++)n.deleteFramebuffer(E.__webglFramebuffer[se]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let se=0;se<E.__webglColorRenderbuffer.length;se++)E.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[se]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let oe=L.textures;for(let se=0,me=oe.length;se<me;se++){let _e=i.get(oe[se]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(oe[se])}i.remove(L)}let G=0;function Z(){G=0}function Y(){return G}function re(L){G=L}function Pe(){let L=G;return L>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,L}function J(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function de(L,E){let W=i.get(L);if(L.isVideoTexture&&Ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let oe=L.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(W,L,E);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function fe(L,E){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){Ae(W,L,E);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function Ie(L,E){let W=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){Ae(W,L,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function ue(L,E){let W=i.get(L);if(L.version>0&&W.__version!==L.version){we(W,L,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let Ye={[js]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},Ct={[Dt]:n.NEAREST,[oc]:n.NEAREST_MIPMAP_NEAREST,[Uh]:n.NEAREST_MIPMAP_LINEAR,[Jt]:n.LINEAR,[Qd]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},Xe={[ip]:n.NEVER,[Wh]:n.ALWAYS,[sp]:n.LESS,[Gh]:n.LEQUAL,[rp]:n.EQUAL,[Vh]:n.GEQUAL,[op]:n.GREATER,[ap]:n.NOTEQUAL};function U(L,E){let W=E.magFilter,oe=E.minFilter;if(E.type===Un&&E.format!==Mi&&E.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((W!==Dt||oe!==Dt&&oe!==oc)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Dt,oe=oe!==Dt&&oe!==Jt&&E.mipmaps.length>0?oc:Dt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ye[E.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ye[E.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ye[E.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ct[W]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ct[oe]),E.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dt||E.minFilter!==Uh&&E.minFilter!==wi||E.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ee(L,E){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",D),M(E));let oe=E.source,se=g.get(oe);se===void 0&&(se={},g.set(oe,se));let me=J(E);if(me!==L.__cacheKey){se[me]===void 0&&(se[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),se[me].usedTimes++;let _e=se[L.__cacheKey];_e!==void 0&&(se[L.__cacheKey].usedTimes--,_e.usedTimes===0&&H(E)),L.__cacheKey=me,L.__webglTexture=se[me].texture}return W}function Q(L,E,W){return Math.floor(Math.floor(L/W)/E)}function xe(L,E,W,oe){let me=L.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,oe,E.data);else{me.sort((De,F)=>De.start-F.start);let _e=0;for(let De=1;De<me.length;De++){let F=me[_e],K=me[De],ae=F.start+F.count,he=Q(K.start,E.width,4),Me=Q(F.start,E.width,4);K.start<=ae+1&&he===Me&&Q(K.start+K.count-1,E.width,4)===he?F.count=Math.max(F.count,K.start+K.count-F.start):(++_e,me[_e]=K)}me.length=_e+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let De=0,F=me.length;De<F;De++){let K=me[De],ae=Math.floor(K.start/4),he=Math.ceil(K.count/4),Me=ae%E.width,Se=Math.floor(ae/E.width),$e=he,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,Me,Se,$e,ce,W,oe,E.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Ae(L,E,W){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);let se=ee(L,E),me=E.source;t.bindTexture(oe,L.__webglTexture,n.TEXTURE0+W);let _e=i.get(me);if(me.version!==_e.__version||se===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ce=ut.getPrimaries(ut.workingColorSpace),nt=E.colorSpace===Hi?null:ut.getPrimaries(E.colorSpace),ze=E.colorSpace===Hi||ce===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ne=v(E.image,!1,s.maxTextureSize);ne=Ge(E,ne);let ge=r.convert(E.format,E.colorSpace),De=r.convert(E.type),F=b(E.internalFormat,ge,De,E.normalized,E.colorSpace,E.isVideoTexture);U(oe,E);let K,ae=E.mipmaps,he=E.isVideoTexture!==!0,Me=_e.__version===void 0||se===!0,Se=me.dataReady,$e=T(E,ne);if(E.isDepthTexture)F=_(E.format===Ai,E.type),Me&&(he?t.texStorage2D(n.TEXTURE_2D,1,F,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,F,ne.width,ne.height,0,ge,De,null));else if(E.isDataTexture)if(ae.length>0){he&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ae[0].width,ae[0].height);for(let ce=0,nt=ae.length;ce<nt;ce++)K=ae[ce],he?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,De,K.data):t.texImage2D(n.TEXTURE_2D,ce,F,K.width,K.height,0,ge,De,K.data);E.generateMipmaps=!1}else he?(Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ne.width,ne.height),Se&&xe(E,ne,ge,De)):t.texImage2D(n.TEXTURE_2D,0,F,ne.width,ne.height,0,ge,De,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,ae[0].width,ae[0].height,ne.depth);for(let ce=0,nt=ae.length;ce<nt;ce++)if(K=ae[ce],E.format!==jn)if(ge!==null)if(he){if(Se)if(E.layerUpdates.size>0){let ze=Jh(K.width,K.height,E.format,E.type);for(let be of E.layerUpdates){let st=K.data.subarray(be*ze/K.data.BYTES_PER_ELEMENT,(be+1)*ze/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,be,K.width,K.height,1,ge,st)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,ne.depth,ge,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,F,K.width,K.height,ne.depth,0,K.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,ne.depth,ge,De,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,F,K.width,K.height,ne.depth,0,ge,De,K.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(n.TEXTURE_2D,$e,F,ae[0].width,ae[0].height);for(let ce=0,nt=ae.length;ce<nt;ce++)K=ae[ce],E.format!==jn?ge!==null?he?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,F,K.width,K.height,0,K.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,De,K.data):t.texImage2D(n.TEXTURE_2D,ce,F,K.width,K.height,0,ge,De,K.data)}else if(E.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,F,ne.width,ne.height,ne.depth),Se)if(E.layerUpdates.size>0){let ce=Jh(ne.width,ne.height,E.format,E.type);for(let nt of E.layerUpdates){let ze=ne.data.subarray(nt*ce/ne.data.BYTES_PER_ELEMENT,(nt+1)*ce/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ne.width,ne.height,1,ge,De,ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ge,De,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,ne.width,ne.height,ne.depth,0,ge,De,ne.data);else if(E.isData3DTexture)he?(Me&&t.texStorage3D(n.TEXTURE_3D,$e,F,ne.width,ne.height,ne.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ge,De,ne.data)):t.texImage3D(n.TEXTURE_3D,0,F,ne.width,ne.height,ne.depth,0,ge,De,ne.data);else if(E.isFramebufferTexture){if(Me)if(he)t.texStorage2D(n.TEXTURE_2D,$e,F,ne.width,ne.height);else{let ce=ne.width,nt=ne.height;for(let ze=0;ze<$e;ze++)t.texImage2D(n.TEXTURE_2D,ze,F,ce,nt,0,ge,De,null),ce>>=1,nt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ce){ce.appendChild(ne),d.add(E),ce.onpaint=st=>{let Gt=st.changedElements;for(let ni of d)Gt.includes(ni.image)&&(ni.needsUpdate=!0)},ce.requestPaint();return}let nt;try{nt=ce.getElementImageDefaultSize(ne)}catch(st){if(st.name!=="InvalidStateError")throw st;ce.requestPaint();return}let ze=Math.ceil(nt.width),be=Math.ceil(nt.height);if(ze===0||be===0)return;(Me||L.__width!==ze||L.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,be,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=ze,L.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:ze,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&Me){let ce=Ke(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,F,ce.width,ce.height)}for(let ce=0,nt=ae.length;ce<nt;ce++)K=ae[ce],he?Se&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ge,De,K):t.texImage2D(n.TEXTURE_2D,ce,F,ge,De,K);E.generateMipmaps=!1}else if(he){if(Me){let ce=Ke(ne);t.texStorage2D(n.TEXTURE_2D,$e,F,ce.width,ce.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,De,ne)}else t.texImage2D(n.TEXTURE_2D,0,F,ge,De,ne);A(E)&&E.mipmapsAutoUpdate===!0&&S(oe),_e.__version=me.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function we(L,E,W){if(E.image.length!==6)return;let oe=ee(L,E),se=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+W);let me=i.get(se);if(se.version!==me.__version||oe===!0){t.activeTexture(n.TEXTURE0+W);let _e=ut.getPrimaries(ut.workingColorSpace),te=E.colorSpace===Hi?null:ut.getPrimaries(E.colorSpace),ne=E.colorSpace===Hi||_e===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ge=E.isCompressedTexture||E.image[0].isCompressedTexture,De=E.image[0]&&E.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!ge&&!De?F[be]=v(E.image[be],!0,s.maxCubemapSize):F[be]=De?E.image[be].image:E.image[be],F[be]=Ge(E,F[be]);let K=F[0],ae=r.convert(E.format,E.colorSpace),he=r.convert(E.type),Me=b(E.internalFormat,ae,he,E.normalized,E.colorSpace),Se=E.isVideoTexture!==!0,$e=me.__version===void 0||oe===!0,ce=se.dataReady,nt=T(E,K);U(n.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(Me=_(E.format===Ai,E.type),$e)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,K.width,K.height,0,ae,he,null)}else if(ge){Se&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Me,K.width,K.height);for(let be=0;be<6;be++){ze=F[be].mipmaps;for(let st=0;st<ze.length;st++){let Gt=ze[st];E.format!==jn?ae!==null?Se?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,Gt.width,Gt.height,ae,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,Me,Gt.width,Gt.height,0,Gt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,Gt.width,Gt.height,ae,he,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,Me,Gt.width,Gt.height,0,ae,he,Gt.data)}}}else{if(ze=E.mipmaps,Se&&$e){ze.length>0&&nt++;let be=Ke(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,Me,be.width,be.height)}for(let be=0;be<6;be++)if(De){Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,ae,he,F[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,F[be].width,F[be].height,0,ae,he,F[be].data);for(let st=0;st<ze.length;st++){let ni=ze[st].image[be].image;Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,ni.width,ni.height,ae,he,ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,Me,ni.width,ni.height,0,ae,he,ni.data)}}else{Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ae,he,F[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,ae,he,F[be]);for(let st=0;st<ze.length;st++){let Gt=ze[st];Se?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,ae,he,Gt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,Me,ae,he,Gt.image[be])}}}A(E)&&E.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),me.__version=se.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Le(L,E,W,oe,se,me){let _e=r.convert(W.format,W.colorSpace),te=r.convert(W.type),ne=b(W.internalFormat,_e,te,W.normalized,W.colorSpace),ge=i.get(E),De=i.get(W);if(De.__renderTarget=E,!ge.__hasExternalTextures){let F=Math.max(1,E.width>>me),K=Math.max(1,E.height>>me);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,me,ne,F,K,E.depth,0,_e,te,null):t.texImage2D(se,me,ne,F,K,0,_e,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,De.__webglTexture,0,Tt(E)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,De.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(L,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,L),E.depthBuffer){let oe=E.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,me=_(E.stencilBuffer,se),_e=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(E),me,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(E),me,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,me,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,L)}else{let oe=E.textures;for(let se=0;se<oe.length;se++){let me=oe[se],_e=r.convert(me.format,me.colorSpace),te=r.convert(me.type),ne=b(me.internalFormat,_e,te,me.normalized,me.colorSpace);pe(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt(E),ne,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt(E),ne,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ne,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(L,E,W){let oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(E.depthTexture);se.__renderTarget=E;let me=oe?E.depthTexture.image[0]:E.depthTexture.image;(!se.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),oe?ue(E.depthTexture,0):de(E.depthTexture,0);let _e=se.__webglTexture,te=Tt(E),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ge=E.depthTexture.format===Ai?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Mi)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ne,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ne,_e,0);else if(E.depthTexture.format===Ai)pe(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,ne,_e,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ge,ne,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(L){let E=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let oe=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=oe}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)Mt(E.__webglFramebuffer[oe],L,oe);else L.texture.mipmaps.length>0?Mt(E.__webglFramebuffer[0],L,0):Mt(E.__webglFramebuffer,L,0);else if(W){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=n.createRenderbuffer(),pt(E.__webglDepthbuffer[oe],L,!1);else{let se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),pt(E.__webglDepthbuffer,L,!1);else{let se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(L,E,W){let oe=i.get(L);E!==void 0&&Le(oe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&St(L)}function Bt(L){let E=L.texture,W=i.get(L),oe=i.get(E);L.addEventListener("dispose",P),M(L);let se=L.textures,me=L.isWebGLCubeRenderTarget===!0,_e=se.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,o.memory.textures++),me){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(E.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let ne=0;ne<E.mipmaps.length;ne++)W.__webglFramebuffer[te][ne]=n.createFramebuffer()}else W.__webglFramebuffer[te]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<E.mipmaps.length;te++)W.__webglFramebuffer[te]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(_e)for(let te=0,ne=se.length;te<ne;te++){let ge=i.get(se[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&pe(L)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ne=se[te];W.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let ge=r.convert(ne.format,ne.colorSpace),De=r.convert(ne.type),F=b(ne.internalFormat,ge,De,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),K=Tt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,W.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),U(n.TEXTURE_CUBE_MAP,E);for(let te=0;te<6;te++)if(E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Le(W.__webglFramebuffer[te][ne],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else Le(W.__webglFramebuffer[te],L,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);A(E)?S(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let te=0,ne=se.length;te<ne;te++){let ge=se[te],De=i.get(ge),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,De.__webglTexture),U(F,ge),Le(W.__webglFramebuffer,L,ge,n.COLOR_ATTACHMENT0+te,F,0),A(ge)&&S(F)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,oe.__webglTexture),U(te,E),E.mipmaps.length>0)for(let ne=0;ne<E.mipmaps.length;ne++)Le(W.__webglFramebuffer[ne],L,E,n.COLOR_ATTACHMENT0,te,ne);else Le(W.__webglFramebuffer,L,E,n.COLOR_ATTACHMENT0,te,0);A(E)?S(te):E.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&St(L)}function B(L){let E=L.textures;for(let W=0,oe=E.length;W<oe;W++){let se=E[W];if(A(se)&&se.mipmapsAutoUpdate===!0){let me=R(L),_e=i.get(se).__webglTexture;t.bindTexture(me,_e),S(me),t.unbindTexture()}}}let zt=[];function bt(L){if(L.samples>0){if(pe(L)===!1){let E=L.textures,W=L.width,oe=L.height,se=n.COLOR_BUFFER_BIT,me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(L),te=E.length>1;if(te)for(let ge=0;ge<E.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<E.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let De=i.get(E[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,W,oe,0,0,W,oe,se,n.NEAREST),c===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&zt.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<E.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let De=i.get(E[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let E=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Tt(L){return Math.min(s.maxSamples,L.samples)}function pe(L){let E=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ut(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}function Ge(L,E){let W=L.colorSpace,oe=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Fr&&W!==Hi&&(ut.getTransfer(W)===_t?(oe!==jn||se!==Nn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),E}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=Z,this.getTextureUnits=Y,this.setTextureUnits=re,this.setTexture2D=de,this.setTexture2DArray=fe,this.setTexture3D=Ie,this.setTextureCube=ue,this.rebindTextures=Pt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=pe,this.dispose=O}function $y(n,e){function t(i,s=Hi){let r,o=ut.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===lr)return n.UNSIGNED_SHORT;if(i===ac)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===fn)return n.HALF_FLOAT;if(i===zh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===jn)return n.RGBA;if(i===Mi)return n.DEPTH_COMPONENT;if(i===Ai)return n.DEPTH_STENCIL;if(i===hc)return n.RED;if(i===uc)return n.RED_INTEGER;if(i===ts)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===dc)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pc||i===mc||i===gc||i===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===vc||i===yc||i===Mc||i===Sc||i===go||i===bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===vc)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mc)return r.COMPRESSED_R11_EAC;if(i===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===go)return r.COMPRESSED_RG11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tc||i===Ec||i===wc||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ec)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ac)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Bc||i===zc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hc||i===Gc||i===xo||i===Vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:jy,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends Si{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,p=null,g=null,x=null,f=typeof XRWebGLBinding<"u",h=new au,m={},v=t.getContextAttributes(),A=null,S=null,R=[],b=[],_=new Oe,T=null,M=null,C=new hn;C.viewport=new ft;let D=new hn;D.viewport=new ft;let P=[C,D],I=new rc,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=R[J];return de===void 0&&(de=new Qs,R[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=R[J];return de===void 0&&(de=new Qs,R[J]=de),de.getGripSpace()},this.getHand=function(J){let de=R[J];return de===void 0&&(de=new Qs,R[J]=de),de.getHandSpace()};function V(J){let de=b.indexOf(J.inputSource);if(de===-1)return;let fe=R[de];fe!==void 0&&(fe.update(J.inputSource,J.frame,l||o),fe.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let J=0;J<R.length;J++){let de=b[J];de!==null&&(b[J]=null,R[J].disconnect(de))}N=null,O=null,h.reset();for(let J in m)delete m[J];if(e.setRenderTarget(A),g=null,p=null,d=null,s=null,S=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),M!==null){let J=M.camera;J.fov=M.fov,J.zoom=M.zoom,J.updateProjectionMatrix(),M=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d===null&&f&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ie=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=v.stencil?Ai:Mi,Ie=v.stencil?Ss:pi);let Ye={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Ye),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new Wt(p.textureWidth,p.textureHeight,{format:jn,type:Nn,depthTexture:new ui(p.textureWidth,p.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Wt(g.framebufferWidth,g.framebufferHeight,{format:jn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function j(J){for(let de=0;de<J.removed.length;de++){let fe=J.removed[de],Ie=b.indexOf(fe);Ie>=0&&(b[Ie]=null,R[Ie].disconnect(fe))}for(let de=0;de<J.added.length;de++){let fe=J.added[de],Ie=b.indexOf(fe);if(Ie===-1){for(let Ye=0;Ye<R.length;Ye++)if(Ye>=b.length){b.push(fe),Ie=Ye;break}else if(b[Ye]===null){b[Ye]=fe,Ie=Ye;break}if(Ie===-1)break}let ue=R[Ie];ue&&ue.connect(fe)}}function G(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,fe=J.far;h.texture!==null&&(h.depthNear>0&&(de=h.depthNear),h.depthFar>0&&(fe=h.depthFar)),I.near=D.near=C.near=de,I.far=D.far=C.far=fe,(N!==I.near||O!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=J.layers.mask|6,C.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Ie=J.parent,ue=I.cameras;G(I,Ie);for(let Ye=0;Ye<ue.length;Ye++)G(ue[Ye],Ie);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),M===null&&J.isPerspectiveCamera&&(M={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,I,Ie)};function Z(J,de,fe){fe===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(fe.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Br*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let Y=null;function re(J,de){if(u=de.getViewerPose(l||o),x=de,u!==null){let fe=u.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let Ie=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let Xe=0;Xe<fe.length;Xe++){let U=fe[Xe],ee=null;if(g!==null)ee=g.getViewport(U);else{let xe=d.getViewSubImage(p,U);ee=xe.viewport,Xe===0&&(e.setRenderTargetTextures(S,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(S))}let Q=P[Xe];Q===void 0&&(Q=new hn,Q.layers.enable(Xe),Q.viewport=new ft,P[Xe]=Q),Q.matrix.fromArray(U.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(U.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ee.x,ee.y,ee.width,ee.height),Xe===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(Q)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){d=i.getBinding();let Xe=d.getDepthInformation(fe[0]);Xe&&Xe.isValid&&Xe.texture&&h.init(Xe,s.renderState)}if(ue&&ue.includes("camera-access")&&f){e.state.unbindTexture(),d=i.getBinding();for(let Xe=0;Xe<fe.length;Xe++){let U=fe[Xe].camera;if(U){let ee=m[U];ee||(ee=new Kr,m[U]=ee);let Q=d.getCameraImage(U);ee.sourceTexture=Q}}}}for(let fe=0;fe<R.length;fe++){let Ie=b[fe],ue=R[fe];Ie!==null&&ue!==void 0&&ue.update(Ie,de,l||o)}Y&&Y(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),x=null}let Pe=new Op;Pe.setAnimationLoop(re),this.setAnimationLoop=function(J){Y=J},this.dispose=function(){}}},Jy=new it,Yp=new Je;Yp.set(-1,0,0,0,1,0,0,0,1);function Ky(n,e){function t(h,m){h.matrixAutoUpdate===!0&&h.updateMatrix(),m.value.copy(h.matrix)}function i(h,m){m.color.getRGB(h.fogColor.value,$h(n)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function s(h,m,v,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(h,m):m.isMeshLambertMaterial?(r(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(h,m),d(h,m)):m.isMeshPhongMaterial?(r(h,m),u(h,m),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(h,m),p(h,m),m.isMeshPhysicalMaterial&&g(h,m,S)):m.isMeshMatcapMaterial?(r(h,m),x(h,m)):m.isMeshDepthMaterial?r(h,m):m.isMeshDistanceMaterial?(r(h,m),f(h,m)):m.isMeshNormalMaterial?r(h,m):m.isLineBasicMaterial?(o(h,m),m.isLineDashedMaterial&&a(h,m)):m.isPointsMaterial?c(h,m,v,A):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.bumpMap&&(h.bumpMap.value=m.bumpMap,t(m.bumpMap,h.bumpMapTransform),h.bumpScale.value=m.bumpScale,m.side===Pn&&(h.bumpScale.value*=-1)),m.normalMap&&(h.normalMap.value=m.normalMap,t(m.normalMap,h.normalMapTransform),h.normalScale.value.copy(m.normalScale),m.side===Pn&&h.normalScale.value.negate()),m.displacementMap&&(h.displacementMap.value=m.displacementMap,t(m.displacementMap,h.displacementMapTransform),h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,h.emissiveMapTransform)),m.specularMap&&(h.specularMap.value=m.specularMap,t(m.specularMap,h.specularMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let v=e.get(m),A=v.envMap,S=v.envMapRotation;A&&(h.envMap.value=A,h.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&h.envMapRotation.value.premultiply(Yp),h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap&&(h.lightMap.value=m.lightMap,h.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,h.lightMapTransform)),m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,h.aoMapTransform))}function o(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform))}function a(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function c(h,m,v,A){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*v,h.scale.value=A*.5,m.map&&(h.map.value=m.map,t(m.map,h.uvTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map,t(m.map,h.mapTransform)),m.alphaMap&&(h.alphaMap.value=m.alphaMap,t(m.alphaMap,h.alphaMapTransform)),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest)}function u(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function d(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function p(h,m){h.metalness.value=m.metalness,m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,h.metalnessMapTransform)),h.roughness.value=m.roughness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,h.roughnessMapTransform)),m.envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function g(h,m,v){h.ior.value=m.ior,m.diffuseRoughness>0&&(h.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(h.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,h.diffuseRoughnessMapTransform))),m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,h.sheenColorMapTransform)),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,h.sheenRoughnessMapTransform))),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,h.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(h.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&h.clearcoatNormalScale.value.negate())),m.dispersion>0&&(h.dispersion.value=m.dispersion),m.retroreflectivity>0&&(h.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,h.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,h.iridescenceMapTransform)),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,h.transmissionMapTransform)),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(h.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(h.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,h.specularColorMapTransform)),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,h.specularIntensityMapTransform))}function x(h,m){m.matcap&&(h.matcap.value=m.matcap)}function f(h,m){let v=e.get(m).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qy(n,e,t,i){let s={},r={};function o(v,A){let S=A.program;i.uniformBlockBinding(v,S,s[v.id])}function a(v,A){let S=s[v.id];S===void 0&&(x(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",h));let R=A.program;i.updateUBOMapping(v,R);let b=e.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){let A=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function l(v){let A=s[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,_=S.length;b<_;b++){let T=S[b];if(Array.isArray(T))for(let M=0,C=T.length;M<C;M++)u(T[M],b,M,R);else u(T,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,A,S,R){if(p(v,A,S,R)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let T=0;for(let M=0;M<_.length;M++){let C=_[M],D=f(C,!0);d(C,v.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function d(v,A,S){typeof v=="number"||typeof v=="boolean"?A[S]=v:v.isMatrix3?(A[S]=v.elements[0],A[S+1]=v.elements[1],A[S+2]=v.elements[2],A[S+3]=0,A[S+4]=v.elements[3],A[S+5]=v.elements[4],A[S+6]=v.elements[5],A[S+7]=0,A[S+8]=v.elements[6],A[S+9]=v.elements[7],A[S+10]=v.elements[8],A[S+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-S),S):v.toArray(A,S)}function p(v,A,S,R){let b=v.value,_=A+"_"+S;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let T=R[_],M=!1;for(let C=0;C<b.length;C++)g(b[C],T,C)===!0&&(M=!0);return M}return g(b,R,_)}function g(v,A,S){if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:ArrayBuffer.isView(v)?A[S]=v.slice():A[S]=v.clone(),!0;{let R=A[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return A[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function x(v){let A=v.uniforms,S=0,R=16;for(let _=0,T=A.length;_<T;_++){let M=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,D=M.length;C<D;C++){let P=M[C],I=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(A[_])||Array.isArray(P.value),O=S;for(let H=0,j=I.length;H<j;H++){let G=I[H],Z=f(G,N),Y=S%R,re=Y%Z.boundary,Pe=Y+re;S+=re,Pe!==0&&R-Pe<Z.storage&&(S+=R-Pe),H===0&&(O=S),S+=Z.storage}let V=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new V((S-O)/Float32Array.BYTES_PER_ELEMENT),P.__offset=O}}let b=S%R;return b>0&&(S+=R-b),v.__size=S,v.__cache={},this}function f(v,A){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function h(v){let A=v.target;A.removeEventListener("dispose",h),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var e1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function t1(){return Ci===null&&(Ci=new Ti(e1,16,16,ts,fn),Ci.name="DFG_LUT",Ci.minFilter=Jt,Ci.magFilter=Jt,Ci.wrapS=vi,Ci.wrapT=vi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var Zc=class{constructor(e={}){let{canvas:t=lp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:g=Nn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let f=g,h=new Set([dc,fc,uc]),m=new Set([Nn,pi,lr,Ss,cc,lc]),v=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],T=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,P=null,I=null,N=null,O=null;this._outputColorSpace=an;let V=0,H=0,j=null,G=-1,Z=null,Y=new ft,re=new ft,Pe=null,J=new We(0),de=0,fe=t.width,Ie=t.height,ue=1,Ye=null,Ct=null,Xe=new ft(0,0,fe,Ie),U=new ft(0,0,fe,Ie),ee=!1,Q=new ji,xe=new Wa,Ae=!1,we=!1,Le=new it,pt=new z,Mt=new ft,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Bt(){return j===null?ue:1}let B=i;function zt(w,k){return t.getContext(w,k)}let bt,Tt,pe,Ut,Ge,Ke,L,E,W,oe,se,me,_e,te,ne,ge,De,F,K,ae,he,Me,Se;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let k="webgl2";if(B=zt(k,w),B===null)throw zt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(w){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",be,!1),je("WebGLRenderer: "+w.message),w}function $e(){bt=new fv(B),bt.init(),he=new $y(B,bt),Tt=new tv(B,bt,e,he),pe=new qy(B,bt),Tt.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),I=B.createFramebuffer(),N=B.createFramebuffer(),O=B.createFramebuffer(),Ut=new mv(B),Ge=new Ly,Ke=new Yy(B,bt,pe,Ge,Tt,he,Ut),L=new uv(C),E=new pg(B),Me=new Q_(B,E),W=new dv(B,E,Ut,Me),oe=new xv(B,W,E,Me,Ut),F=new gv(B,Tt,Ke),ne=new nv(Ge),se=new Iy(C,L,bt,Tt,Me,ne),me=new Ky(C,Ge),_e=new Ny,te=new zy(bt),De=new K_(C,L,pe,oe,x,c),ge=new Xy(C,oe,Tt),Se=new Qy(B,Ut,Tt,pe),K=new ev(B,bt,Ut),ae=new pv(B,bt,Ut),Ut.programs=se.programs,C.capabilities=Tt,C.extensions=bt,C.properties=Ge,C.renderLists=_e,C.shadowMap=ge,C.state=pe,C.info=Ut}f!==Nn&&(M=new vv(f,t.width,t.height,a,s,r));let ce=new cu(C,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w===void 0||w===ue||(ue=w,this.setSize(fe,Ie,!1))},this.getSize=function(w){return w.set(fe,Ie)},this.setSize=function(w,k,$=!0){if(ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=w,Ie=k,t.width=Math.floor(w*ue),t.height=Math.floor(k*ue),$===!0&&(t.style.width=w+"px",t.style.height=k+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(fe*ue,Ie*ue).floor()},this.setDrawingBufferSize=function(w,k,$){fe=w,Ie=k,ue=$,t.width=Math.floor(w*$),t.height=Math.floor(k*$),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(f===Nn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Xe)},this.setViewport=function(w,k,$,X){w.isVector4?Xe.set(w.x,w.y,w.z,w.w):Xe.set(w,k,$,X),pe.viewport(Y.copy(Xe).multiplyScalar(Bt()).round())},this.getScissor=function(w){return w.copy(U)},this.setScissor=function(w,k,$,X){w.isVector4?U.set(w.x,w.y,w.z,w.w):U.set(w,k,$,X),pe.scissor(re.copy(U).multiplyScalar(Bt()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(w){pe.setScissorTest(ee=w)},this.setOpaqueSort=function(w){Ye=w},this.setTransparentSort=function(w){Ct=w},this.getClearColor=function(w){return w.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,$=!0){let X=0;if(w){let q=!1;if(j!==null){let ve=j.texture.format;q=h.has(ve)}if(q){let ve=j.texture.type,Ne=m.has(ve),ye=De.getClearColor(),Ee=De.getClearAlpha(),Ve=ye.r,Ze=ye.g,ht=ye.b;Ne?(v[0]=Ve,v[1]=Ze,v[2]=ht,v[3]=Ee,B.clearBufferuiv(B.COLOR,0,v)):(A[0]=Ve,A[1]=Ze,A[2]=ht,A[3]=Ee,B.clearBufferiv(B.COLOR,0,A))}else X|=B.COLOR_BUFFER_BIT}k&&(X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",be,!1),M!==null&&M.dispose(),De.dispose(),_e.dispose(),te.dispose(),Ke.dispose(),Ge.dispose(),L.dispose(),oe.dispose(),W.dispose(),Me.dispose(),Se.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Of),ce.removeEventListener("sessionend",kf),ls.stop()};function nt(w){w.preventDefault(),qh("WebGLRenderer: Context Lost."),D=!0}function ze(){qh("WebGLRenderer: Context Restored."),D=!1;let w=Ut.autoReset,k=ge.enabled,$=ge.autoUpdate,X=ge.needsUpdate,q=ge.type;$e(),Ut.autoReset=w,ge.enabled=k,ge.autoUpdate=$,ge.needsUpdate=X,ge.type=q}function be(w){je("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function st(w){let k=w.target;k.removeEventListener("dispose",st),Gt(k)}function Gt(w){ni(w),Ge.remove(w)}function ni(w){let k=Ge.get(w).programs;k!==void 0&&(k.forEach(function($){se.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,$,X,q,ve){k===null&&(k=St);let Ne=q.isMesh&&q.matrixWorld.determinantAffine()<0,ye=g0(w,k,$,X,q);pe.setMaterial(X,Ne);let Ee=$.index,Ve=1;if(X.wireframe===!0){if(Ee=W.getWireframeAttribute($),Ee===void 0)return;Ve=2}let Ze=$.drawRange,ht=$.attributes.position,ke=Ze.start*Ve,rt=(Ze.start+Ze.count)*Ve;ve!==null&&(ke=Math.max(ke,ve.start*Ve),rt=Math.min(rt,(ve.start+ve.count)*Ve)),Ee!==null?(ke=Math.max(ke,0),rt=Math.min(rt,Ee.count)):ht!=null&&(ke=Math.max(ke,0),rt=Math.min(rt,ht.count));let Ft=rt-ke;if(Ft<0||Ft===1/0)return;Me.setup(q,X,ye,$,Ee);let Rt,wt=K;if(Ee!==null&&(Rt=E.get(Ee),wt=ae,wt.setIndex(Rt)),q.isMesh)X.wireframe===!0?(pe.setLineWidth(X.wireframeLinewidth*Bt()),wt.setMode(B.LINES)):wt.setMode(B.TRIANGLES);else if(q.isLine){let xn=X.linewidth;xn===void 0&&(xn=1),pe.setLineWidth(xn*Bt()),q.isLineSegments?wt.setMode(B.LINES):q.isLineLoop?wt.setMode(B.LINE_LOOP):wt.setMode(B.LINE_STRIP)}else q.isPoints?wt.setMode(B.POINTS):q.isSprite&&wt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))wt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let xn=q._multiDrawStarts,Ue=q._multiDrawCounts,Cn=q._multiDrawCount,xt=Ee?E.get(Ee).bytesPerElement:1,hs=Ge.get(X).currentProgram.getUniforms();for(let _n=0;_n<Cn;_n++)hs.setValue(B,"_gl_DrawID",_n),wt.render(xn[_n]/xt,Ue[_n])}else if(q.isInstancedMesh)wt.renderInstances(ke,Ft,q.count);else if($.isInstancedBufferGeometry){let xn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,xn);wt.renderInstances(ke,Ft,Ue)}else wt.render(ke,Ft)};function Ff(w,k,$,X){P!==null&&w.isNodeMaterial&&P.setObject(X,w),Ae===!0&&ne.setState(w,$,!1),w.transparent===!0&&w.side===Dn&&w.forceSinglePass===!1?(w.side=Pn,w.needsUpdate=!0,wr(w,k,X),w.side=Qi,w.needsUpdate=!0,wr(w,k,X),w.side=Dn):wr(w,k,X)}this.compile=function(w,k,$=null){$===null&&($=w),P!==null&&P.renderStart(w,k,$),b=te.get($),b.init(k),T.push(b),$.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),w!==$&&w.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),we=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,we),Ae===!0&&ne.setGlobalState(this.clippingPlanes,k),P!==null&&ge.render(b.state.shadowsArray,$,k);let X=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ve=q.material;if(ve)if(Array.isArray(ve))for(let Ne=0;Ne<ve.length;Ne++){let ye=ve[Ne];Ff(ye,$,k,q),X.add(ye)}else Ff(ve,$,k,q),X.add(ve)}),b=T.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(w,k,$=null){let X=this.compile(w,k,$);return new Promise(q=>{function ve(){if(X.forEach(function(Ne){let Ee=Ge.get(Ne).currentProgram;(Ee===void 0||Ee.isReady())&&X.delete(Ne)}),X.size===0){q(w);return}setTimeout(ve,10)}bt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Fl=null;function p0(w){Fl&&Fl(w)}function Of(){ls.stop()}function kf(){ls.start()}let ls=new Op;ls.setAnimationLoop(p0),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(w){Fl=w,ce.setAnimationLoop(w),w===null?ls.stop():ls.start()},ce.addEventListener("sessionstart",Of),ce.addEventListener("sessionend",kf),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;P!==null&&P.renderStart(w,k);let $=ce.enabled===!0&&ce.isPresenting===!0,X=M!==null&&(j===null||$)&&M.begin(C,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,k,j),b=te.get(w,T.length),b.init(k),b.state.textureUnits=Ke.getTextureUnits(),T.push(b),Le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xe.setFromArrayCamera(k):Q.setFromProjectionMatrix(Le,qn,k.reversedDepth),we=this.localClippingEnabled,Ae=ne.init(this.clippingPlanes,we),R=_e.get(w,_.length),R.init(),_.push(R),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Ne=C.xr.getDepthSensingMesh();Ne!==null&&Ol(Ne,k,-1/0,C.sortObjects)}Ol(w,k,0,C.sortObjects),R.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&R.sort(Ye,Ct),Pt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Pt&&De.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&ne.beginShadows();let q=b.state.shadowsArray;if(ge.render(q,w,k),Ae===!0&&ne.endShadows(),(X&&M.hasRenderPass())===!1){let Ne=R.opaque,ye=R.transmissive;if(b.setupLights(),k.isArrayCamera){let Ee=k.cameras;if(ye.length>0)for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++){let ht=Ee[Ve];zf(Ne,ye,w,ht)}Pt&&De.render(w);for(let Ve=0,Ze=Ee.length;Ve<Ze;Ve++){let ht=Ee[Ve];Bf(R,w,ht,ht.viewport)}}else ye.length>0&&zf(Ne,ye,w,k),Pt&&De.render(w),Bf(R,w,k)}j!==null&&H===0&&(Ke.updateMultisampleRenderTarget(j),Ke.updateRenderTargetMipmap(j)),X&&M.end(C),w.isScene===!0&&w.onAfterRender(C,w,k),Me.resetDefaultState(),G=-1,Z=null,T.pop(),T.length>0?(b=T[T.length-1],Ke.setTextureUnits(b.state.textureUnits),Ae===!0&&ne.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,P!==null&&P.renderEnd()};function Ol(w,k,$,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Ne=k.isArrayCamera?xe:Q;if(!w.frustumCulled||w.intersectsFrustum(Ne)){X&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Le);let ye=oe.update(w),Ee=w.material;Ee.visible&&R.push(w,ye,Ee,$,Mt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Ne=k.isArrayCamera?xe:Q;if(!w.frustumCulled||w.intersectsFrustum(Ne)){let ye=oe.update(w),Ee=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Mt.copy(ye.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(Le)),Array.isArray(Ee)){let Ve=ye.groups;for(let Ze=0,ht=Ve.length;Ze<ht;Ze++){let ke=Ve[Ze],rt=Ee[ke.materialIndex];rt&&rt.visible&&R.push(w,ye,rt,$,Mt.z,ke,k)}}else Ee.visible&&R.push(w,ye,Ee,$,Mt.z,null,k)}}}let ve=w.children;for(let Ne=0,ye=ve.length;Ne<ye;Ne++)Ol(ve[Ne],k,$,X)}function Bf(w,k,$,X){let{opaque:q,transmissive:ve,transparent:Ne}=w;b.setupLightsView($),Ae===!0&&ne.setGlobalState(C.clippingPlanes,$),X&&pe.viewport(Y.copy(X)),q.length>0&&Ko(q,k,$),ve.length>0&&Ko(ve,k,$),Ne.length>0&&Ko(Ne,k,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function zf(w,k,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){let ke=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Wt(1,1,{generateMipmaps:!0,type:ke?fn:Nn,minFilter:wi,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ve=b.state.transmissionRenderTarget[X.id],Ne=X.viewport||Y;ve.setSize(Ne.z*C.transmissionResolutionScale,Ne.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ve=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(J),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),Pt&&De.render($);let Ze=C.toneMapping;C.toneMapping=$n;let ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),Ae===!0&&ne.setGlobalState(C.clippingPlanes,X),Ko(w,$,X),Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve),bt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let rt=0,Ft=k.length;rt<Ft;rt++){let Rt=k[rt],{object:wt,geometry:xn,material:Ue,group:Cn}=Rt;if(Ue.side===Dn&&wt.layers.test(X.layers)){let xt=Ue.side;Ue.side=Pn,Ue.needsUpdate=!0,Hf(wt,$,X,xn,Ue,Cn),Ue.side=xt,Ue.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve))}C.setRenderTarget(ye,Ee,Ve),C.setClearColor(J,de),ht!==void 0&&(X.viewport=ht),C.toneMapping=Ze}function Ko(w,k,$){let X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ve=w.length;q<ve;q++){let Ne=w[q],{object:ye,geometry:Ee,group:Ve}=Ne,Ze=Ne.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),ye.layers.test($.layers)&&Hf(ye,k,$,Ee,Ze,Ve)}}function Hf(w,k,$,X,q,ve){P!==null&&q.isNodeMaterial&&P.setObject(w,q),w.onBeforeRender(C,k,$,X,q,ve),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(C,k,$,X,w,ve),q.transparent===!0&&q.side===Dn&&q.forceSinglePass===!1?(q.side=Pn,q.needsUpdate=!0,C.renderBufferDirect($,k,X,q,w,ve),q.side=Qi,q.needsUpdate=!0,C.renderBufferDirect($,k,X,q,w,ve),q.side=Dn):C.renderBufferDirect($,k,X,q,w,ve),w.onAfterRender(C,k,$,X,q,ve)}function Gf(w){let k=0;for(let $ of w)$.texture!==null&&k++;return k}function wr(w,k,$){k.isScene!==!0&&(k=St);let X=Ge.get(w),q=b.state.lights,ve=b.state.shadowsArray,Ne=q.state.version,ye=se.getParameters(w,q.state,ve,k,$,b.state.lightProbeGridArray),Ee=se.getProgramCacheKey(ye),Ve=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=L.get(w.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",st),Ve=new Map,X.programs=Ve,X.programVariants=new Map);let ht=Ve.get(Ee);if(ht!==void 0){if(X.currentProgram===ht&&X.lightsStateVersion===Ne)return Wf(w,ye),ht}else ye.uniforms=se.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,$,ye),w.onBeforeCompile(ye,C),ht=se.acquireProgram(ye,Ee),Ve.set(Ee,ht),X.uniforms=ye.uniforms;let ke=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=ne.uniform),Wf(w,ye),X.needsLights=_0(w),X.lightsStateVersion=Ne,X.needsLights&&(ke.ambientLightColor.value=q.state.ambient,ke.sunLights.value=q.state.sun,ke.sunLightShadows.value=q.state.sunShadow,ke.directionalLights.value=q.state.directional,ke.directionalLightShadows.value=q.state.directionalShadow,ke.spotLights.value=q.state.spot,ke.spotLightShadows.value=q.state.spotShadow,ke.rectAreaLights.value=q.state.rectArea,ke.ltc_1.value=q.state.rectAreaLTC1,ke.ltc_2.value=q.state.rectAreaLTC2,ke.pointLights.value=q.state.point,ke.pointLightShadows.value=q.state.pointShadow,ke.hemisphereLights.value=q.state.hemi,ke.sunShadowMatrix.value=q.state.sunShadowMatrix,ke.sunShadowCascade.value=q.state.sunShadowCascade,ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,ke.spotLightMatrix.value=q.state.spotLightMatrix,ke.spotLightMap.value=q.state.spotLightMap,ke.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Gf(b.state.lightProbeGridArray),X.currentProgram=ht,X.uniformsList=null,ht}function m0(w,k,$,X,q){let ve=Ge.get(w),Ne=ve.currentProgram.id+","+X+","+q,ye=ve.programVariants.get(Ne);return ye===void 0?(ye=wr(w,k,$),ve.programVariants.set(Ne,ye)):(ve.currentProgram=ye,ve.uniformsList=null,ve.outputColorSpace=X,ve.toneMapping=q),ye}function Vf(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Wf(w,k){let $=Ge.get(w);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function g0(w,k,$,X,q){k.isScene!==!0&&(k=St),Ke.resetTextureUnits();let ve=k.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,ye=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ut.workingColorSpace,Ee=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ve=L.get(X.envMap||Ne,Ee),Ze=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,Ft=!!$.morphAttributes.color,Rt=$n;X.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xn=wt!==void 0?wt.length:0,Ue=Ge.get(X),Cn=b.state.lights;if(Ae===!0&&(we===!0||w!==Z)){let It=w===Z&&X.id===G;ne.setState(X,w,It)}let xt=!1,hs=!1;X.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Cn.state.version||q.isBatchedMesh&&Ue.batching===!1||!q.isBatchedMesh&&Ue.batching===!0||q.isBatchedMesh&&Ue.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ue.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ue.instancing===!1||!q.isInstancedMesh&&Ue.instancing===!0||q.isSkinnedMesh&&Ue.skinning===!1||!q.isSkinnedMesh&&Ue.skinning===!0||q.isInstancedMesh&&Ue.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ue.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ue.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ue.instancingMorph===!1&&q.morphTexture!==null||Ue.envMap!==Ve||X.fog===!0&&Ue.fog!==ve||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ne.numPlanes||Ue.numIntersection!==ne.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==ht||Ue.morphTargets!==ke||Ue.morphNormals!==rt||Ue.morphColors!==Ft||Ue.morphTargetsCount!==xn||Ue.numLightProbeGrids!==Gf(b.state.lightProbeGridArray)?xt=!0:(Ue.outputColorSpace!==ye||Ue.toneMapping!==Rt)&&(hs=!0):(xt=!0,Ue.__version=X.version);let _n=Ue.currentProgram;(xt===!0||hs===!0)&&(_n=hs===!0?m0(X,k,q,ye,Rt):wr(X,k,q),P&&X.isNodeMaterial&&P.onUpdateProgram(X,_n,Ue));let Qo=!1,Wi=!1,us=!1,mt=_n.getUniforms(),on=Ue.uniforms;if(pe.useProgram(_n.program)&&(Qo=!0,Wi=!0,us=!0),X.id!==G&&(G=X.id,Wi=!0),Qo||Z!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),mt.setValue(B,"projectionMatrix",w.projectionMatrix),mt.setValue(B,"viewMatrix",w.matrixWorldInverse);let jt=mt.map.cameraPosition;jt!==void 0&&jt.setValue(B,pt.setFromMatrixPosition(w.matrixWorld)),Tt.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&mt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Wi=!0,us=!0)}if(Ue.needsLights&&(Cn.state.sunShadowMap.length>0&&mt.setValue(B,"sunShadowMap",Cn.state.sunShadowMap,Ke),Cn.state.directionalShadowMap.length>0&&mt.setValue(B,"directionalShadowMap",Cn.state.directionalShadowMap,Ke),Cn.state.spotShadowMap.length>0&&mt.setValue(B,"spotShadowMap",Cn.state.spotShadowMap,Ke),Cn.state.pointShadowMap.length>0&&mt.setValue(B,"pointShadowMap",Cn.state.pointShadowMap,Ke)),q.isSkinnedMesh){mt.setOptional(B,q,"bindMatrix"),mt.setOptional(B,q,"bindMatrixInverse");let It=q.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(B,"boneTexture",It.boneTexture,Ke))}q.isBatchedMesh&&(mt.setOptional(B,q,"batchingTexture"),mt.setValue(B,"batchingTexture",q._matricesTexture,Ke),mt.setOptional(B,q,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",q._indirectTexture,Ke),mt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",q._colorsTexture,Ke));let ii=$.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&F.update(q,$,_n),(Wi||Ue.receiveShadow!==q.receiveShadow)&&(Ue.receiveShadow=q.receiveShadow,mt.setValue(B,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(on.envMapIntensity.value=k.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=t1()),Wi){if(mt.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&x0(on,us),ve&&X.fog===!0&&me.refreshFogUniforms(on,ve),me.refreshMaterialUniforms(on,X,ue,Ie,b.state.transmissionRenderTarget[w.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let It=S,jt=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(It.textures[jt]=gi.texture,It.min[jt]=gi.boundingBox.min,It.max[jt]=gi.boundingBox.max,It.resolution[jt]=gi.resolution,It.intensity[jt]=gi.intensity,jt++);for(let gi in It)It[gi].length=jt;on.probesSH.value=It.textures,on.probesMin.value=It.min,on.probesMax.value=It.max,on.probesResolution.value=It.resolution,on.probesIntensity.value=It.intensity}ur.upload(B,Vf(Ue),on,Ke)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ur.upload(B,Vf(Ue),on,Ke),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&mt.setValue(B,"center",q.center),mt.setValue(B,"modelViewMatrix",q.modelViewMatrix),mt.setValue(B,"normalMatrix",q.normalMatrix),mt.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let It=X.uniformsGroups;for(let jt=0,gi=It.length;jt<gi;jt++){let qf=It[jt];Se.update(qf,_n),Se.bind(qf,_n)}}return _n}function x0(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function _0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,k,$){let X=Ge.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ge.get(w.texture).__webglTexture=k,Ge.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let $=Ge.get(w);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,$=0){j=w,V=k,H=$;let X=null,q=!1,ve=!1;if(w){let ye=Ge.get(w);if(ye.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),Y.copy(w.viewport),re.copy(w.scissor),Pe=w.scissorTest,pe.viewport(Y),pe.scissor(re),pe.setScissorTest(Pe),G=-1;return}else if(ye.__webglFramebuffer===void 0)Ke.setupRenderTarget(w);else if(ye.__hasExternalTextures)Ke.rebindTextures(w,Ge.get(w.texture).__webglTexture,Ge.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ze=w.depthTexture;if(ye.__boundDepthTexture!==Ze){if(Ze!==null&&Ge.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(w)}}let Ee=w.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);let Ve=Ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[k])?X=Ve[k][$]:X=Ve[k],q=!0):w.samples>0&&Ke.useMultisampledRTT(w)===!1?X=Ge.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[$]:X=Ve,Y.copy(w.viewport),re.copy(w.scissor),Pe=w.scissorTest}else Y.copy(Xe).multiplyScalar(ue).round(),re.copy(U).multiplyScalar(ue).round(),Pe=ee;if($!==0&&(X=I),pe.bindFramebuffer(B.FRAMEBUFFER,X)&&pe.drawBuffers(w,X),pe.viewport(Y),pe.scissor(re),pe.setScissorTest(Pe),q){let ye=Ge.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,$)}else if(ve){let ye=k;for(let Ee=0;Ee<w.textures.length;Ee++){let Ve=Ge.get(w.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,Ve.__webglTexture,$,ye)}}else if(w!==null&&$!==0){let ye=Ge.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,$)}G=-1};function Xf(w){let k=Ge.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Tt.textureFormatReadable(w.format),k.__typeReadable=Tt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,$,X,q,ve,Ne,ye=0){if(!(w&&w.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ve=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);try{let Ze=w.textures[ye],ht=Ze.format,ke=Ze.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let rt=Xf(Ze);if(rt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&$>=0&&$<=w.height-q&&B.readPixels(k,$,X,q,he.convert(ht),he.convert(ke),ve)}finally{pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,k,$,X,q,ve,Ne,ye=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ee=Ee[Ne]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(k>=0&&k<=w.width-X&&$>=0&&$<=w.height-q){let Ve=pe.getBoundFramebuffer(B.READ_FRAMEBUFFER);pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);let Ze=w.textures[ye],ht=Ze.format,ke=Ze.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let rt=Xf(Ze);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.bufferData(B.PIXEL_PACK_BUFFER,ve.byteLength,B.STREAM_READ),B.readPixels(k,$,X,q,he.convert(ht),he.convert(ke),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);let Rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await up(B,Rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ve),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ft),B.deleteSync(Rt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,$=0){let X=Math.pow(2,-$),q=Math.floor(w.image.width*X),ve=Math.floor(w.image.height*X),Ne=k!==null?k.x:0,ye=k!==null?k.y:0;Ke.setTexture2D(w,0),pe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Ne,ye,q,ve),pe.unbindTexture()},this.copyTextureToTexture=function(w,k,$=null,X=null,q=0,ve=0){let Ne,ye,Ee,Ve,Ze,ht,ke,rt,Ft,Rt=w.isCompressedTexture?w.mipmaps[ve]:w.image;if($!==null)Ne=$.max.x-$.min.x,ye=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,Ze=$.min.y,ht=$.isBox3?$.min.z:0;else{let mt=Math.pow(2,-q);Ne=Math.floor(w.width*mt),ye=Math.floor(w.height*mt),w.isDataArrayTexture?Ee=Rt.depth:w.isData3DTexture?Ee=Math.floor(Rt.depth*mt):Ee=1,Ve=0,Ze=0,ht=0}X!==null?(ke=X.x,rt=X.y,Ft=X.z):(ke=0,rt=0,Ft=0);let wt=he.convert(k.format),xn=he.convert(k.type),Ue;k.isData3DTexture?(Ke.setTexture3D(k,0),Ue=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ke.setTexture2DArray(k,0),Ue=B.TEXTURE_2D_ARRAY):(Ke.setTexture2D(k,0),Ue=B.TEXTURE_2D),pe.activeTexture(B.TEXTURE0),pe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),pe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),pe.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=pe.getParameter(B.UNPACK_ROW_LENGTH),xt=pe.getParameter(B.UNPACK_IMAGE_HEIGHT),hs=pe.getParameter(B.UNPACK_SKIP_PIXELS),_n=pe.getParameter(B.UNPACK_SKIP_ROWS),Qo=pe.getParameter(B.UNPACK_SKIP_IMAGES);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ve),pe.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,ht);let Wi=w.isDataArrayTexture||w.isData3DTexture,us=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let mt=Ge.get(w),on=Ge.get(k),ii=Ge.get(mt.__renderTarget),It=Ge.get(on.__renderTarget);pe.bindFramebuffer(B.READ_FRAMEBUFFER,ii.__webglFramebuffer),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let jt=0;jt<Ee;jt++)Wi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(w).__webglTexture,q,ht+jt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,ve,Ft+jt)),B.blitFramebuffer(Ve,Ze,Ve+Ne,Ze+ye,ke,rt,ke+Ne,rt+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ge.has(w)){let mt=Ge.get(w),on=Ge.get(k);pe.bindFramebuffer(B.READ_FRAMEBUFFER,N),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let ii=0;ii<Ee;ii++)Wi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,mt.__webglTexture,q,ht+ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,q),us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,on.__webglTexture,ve,Ft+ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,on.__webglTexture,ve),q!==0?B.blitFramebuffer(Ve,Ze,Ve+Ne,Ze+ye,ke,rt,ke+Ne,rt+ye,B.COLOR_BUFFER_BIT,B.NEAREST):us?B.copyTexSubImage3D(Ue,ve,ke,rt,Ft+ii,Ve,Ze,Ne,ye):B.copyTexSubImage2D(Ue,ve,ke,rt,Ve,Ze,Ne,ye);pe.bindFramebuffer(B.READ_FRAMEBUFFER,null),pe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else us?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ue,ve,ke,rt,Ft,Ne,ye,Ee,wt,xn,Rt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ue,ve,ke,rt,Ft,Rt.width,Rt.height,Ee,wt,Rt.data):B.texSubImage3D(Ue,ve,ke,rt,Ft,Ne,ye,Ee,wt,xn,Rt):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ve,ke,rt,Ne,ye,wt,xn,Rt.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ve,ke,rt,Rt.width,Rt.height,wt,Rt.data):B.texSubImage2D(B.TEXTURE_2D,ve,ke,rt,Ne,ye,wt,xn,Rt);pe.pixelStorei(B.UNPACK_ROW_LENGTH,Cn),pe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt),pe.pixelStorei(B.UNPACK_SKIP_PIXELS,hs),pe.pixelStorei(B.UNPACK_SKIP_ROWS,_n),pe.pixelStorei(B.UNPACK_SKIP_IMAGES,Qo),ve===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Ue),pe.unbindTexture()},this.initRenderTarget=function(w){Ge.get(w).__webglFramebuffer===void 0&&Ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ke.setTextureCube(w,0):w.isData3DTexture?Ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ke.setTexture2DArray(w,0):Ke.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){V=0,H=0,j=null,pe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var In=[[1,0],[0,1],[-1,0],[0,-1]];function hu(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var To=(n,e)=>{let t=Math.imul(n^2654435769,2246822507)^Math.imul(e+1,3266489909);return t=Math.imul(t^t>>>15,668265263),(t^t>>>13)>>>0},lu=class{constructor(){this.a=[]}push(e,t){let i=this.a,s=i.length;for(i.push([e,t]);s;){let r=s-1>>1;if(i[r][0]<=i[s][0])break;[i[r],i[s]]=[i[s],i[r]],s=r}}pop(){let e=this.a,t=e[0],i=e.pop();if(e.length){e[0]=i;let s=0;for(;;){let r=2*s+1;if(r>=e.length||(r+1<e.length&&e[r+1][0]<e[r][0]&&r++,e[s][0]<=e[r][0]))break;[e[r],e[s]]=[e[s],e[r]],s=r}}return t}get n(){return this.a.length}};function Zp(n,e,t,i,s=0){let r=new Float32Array(n*n).fill(1e9),o=new Int32Array(n*n).fill(-1),a=new lu,c=t%n,l=t/n|0;for(r[e]=0,a.push(0,e);a.n;){let[,u]=a.pop();if(u===t){let x=[u],f=u;for(;f!==e;)x.push(f=o[f]);return x.reverse()}let d=u%n,p=u/n|0,g=o[u]<0?0:u-o[u];for(let[x,f]of In){let h=d+x,m=p+f;if(h<0||m<0||h>=n||m>=n)continue;let v=m*n+h,A=i(v,v===t);if(A<0)continue;let S=r[u]+A+(g&&v-u!==g?s:0);S<r[v]-1e-6&&(r[v]=S,o[v]=u,a.push(S+.5*(Math.abs(h-c)+Math.abs(m-l)),v))}}return null}var n1={bed:{w:.95,d:2},desk:{w:1.5,d:.75,h:.78},cabinet:{w:.95,d:.45},shelf:{w:1.8,d:.5},optable:{w:.8,d:2,h:.95},gurney:{w:.7,d:1.9,h:.8,side:1},sink:{w:.6,d:.5},tub:{w:1.7,d:.8},drawers:{w:2.15,d:.8},boxes:{w:1.1,d:.9},iv:{w:.4,d:.4,thin:1},wheelchair:{w:.7,d:.9,thin:1},generator:{w:2,d:1.1},barrel:{w:.65,d:.65},locker:{w:.8,d:.6},chair:{w:.5,d:.5,thin:1},panel:{w:1.1,d:.25,thin:1}},$p={ward:["bed","bed","bed","iv","cabinet","locker","wheelchair","chair"],office:["desk","desk","cabinet","cabinet","chair","shelf","locker"],storage:["shelf","shelf","boxes","boxes","barrel","locker"],surgery:["cabinet","sink","iv","gurney","desk","locker"],bath:["sink","sink","tub","tub","locker"],morgue:["drawers","drawers","gurney","sink","cabinet","locker"],tech:["barrel","boxes","generator","locker","shelf"]},jp=["listener","doll","crawler","moth","orderly"];function Jp(n,e,t){for(let i=0;i<40;i++){let s=i1(To(n,i),e,t);if(s)return s}throw new Error("generator")}function i1(n,e,t){let i=hu(n),s=(U,ee)=>U+Math.floor(i()*(ee-U+1)),r=U=>U[Math.floor(i()*U.length)],o=U=>{for(let ee=U.length-1;ee>0;ee--){let Q=Math.floor(i()*(ee+1));[U[ee],U[Q]]=[U[Q],U[ee]]}return U},a=27+Math.min(e,6)*3,c=new Uint8Array(a*a),l=new Uint8Array(a*a),u=new Int16Array(a*a).fill(-1),d=(U,ee)=>ee*a+U,p=[],g=7+e*2,x=(U,ee)=>{for(let Q=0;Q<90;Q++){let xe=s(3,a-4-U),Ae=s(3,a-4-ee);if(p.every(we=>xe+U+3<=we.x||we.x+we.w+3<=xe||Ae+ee+3<=we.y||we.y+we.h+3<=Ae))return p.push({x:xe,y:Ae,w:U,h:ee,i:p.length,doors:[]}),1}};x(5,5);for(let U=0;U<g*3&&p.length<g;U++)x(s(3,6),s(3,6));if(p.length<6)return null;let f=p[0];for(let U of p)for(let ee=U.y-1;ee<=U.y+U.h;ee++)for(let Q=U.x-1;Q<=U.x+U.w;Q++){let xe=d(Q,ee);Q<U.x||ee<U.y||Q>=U.x+U.w||ee>=U.y+U.h?l[xe]=1:(c[xe]=1,u[xe]=U.i)}for(let U=0;U<5;U++)if(U!==2){let ee=d(f.x+U,f.y);c[ee]=0,l[ee]=1,u[ee]=-1}else c[d(f.x+U,f.y)]=4;let h={cx:f.x+2,cy:f.y,x:(f.x+2.5)*2.2,z:(f.y+.5)*2.2},m=U=>[U.x+U.w/2,U.y+U.h/2],v=(U,ee)=>{let[Q,xe]=m(U),[Ae,we]=m(ee);return Math.abs(Q-Ae)+Math.abs(xe-we)},A=[],S=[p[0]],R=p.slice(1);for(;R.length;){let U=null;for(let ee of S)for(let Q of R){let xe=v(ee,Q);(!U||xe<U[2])&&(U=[ee,Q,xe])}A.push(U),S.push(U[1]),R.splice(R.indexOf(U[1]),1)}for(let U of p)for(let ee of p)U.i<ee.i&&v(U,ee)<18&&i()<.5&&!A.some(Q=>Q[0]===U&&Q[1]===ee||Q[0]===ee&&Q[1]===U)&&A.push([U,ee]);let b=[],_=new Int16Array(a*a).fill(-1),T=(U,ee)=>{let[Q,xe]=m(U),[Ae,we]=m(ee),Le=Math.abs(Ae-Q)>Math.abs(we-xe)?Ae>Q?0:2:we>xe?1:3;i()<.25&&(Le=s(0,3)),U.i===0&&Le===3&&(Le=r([0,1,2]));let pt=U.doors.find(zt=>zt.d===Le);if(pt&&(i()<.6||U.w<5&&U.h<5))return pt;let Mt=U.i===0&&Le!==1?2:1,St,Pt;Le===0||Le===2?(St=Le===0?U.x+U.w:U.x-1,Pt=U.y+s(Mt,U.h-2)):(Pt=Le===1?U.y+U.h:U.y-1,St=U.x+s(1,U.w-2));let Bt=U.doors.find(zt=>Math.abs(zt.x-St)+Math.abs(zt.y-Pt)<2);if(Bt)return Bt;let B={i:b.length,x:St,y:Pt,d:Le,axis:Le%2,open:i()<.3,ox:St+In[Le][0],oy:Pt+In[Le][1],wx:(St+.5)*2.2,wz:(Pt+.5)*2.2,metal:i()<.4};return c[d(St,Pt)]=3,_[d(St,Pt)]=B.i,b.push(B),U.doors.push(B),B};for(let[U,ee]of A){let Q=T(U,ee),xe=T(ee,U),Ae=Zp(a,d(Q.ox,Q.oy),d(xe.ox,xe.oy),we=>{let Le=we%a,pt=we/a|0;return Le<1||pt<1||Le>a-2||pt>a-2||l[we]||c[we]===1||c[we]===4?-1:c[we]===2?.55:1},.8);if(!Ae)return null;for(let we of Ae)c[we]=2}let M={N:a,g:c,rooms:p,doors:b,doorAt:_,roomAt:u,elev:h,seed:n,floor:e,night:t,props:[],cols:[],colAt:new Map,blocked:new Uint8Array(a*a),items:[],nodes:[],lamps:[],lockers:[],decals:[]},C=(U,ee)=>U>=0&&ee>=0&&U<a&&ee<a&&c[d(U,ee)]!==0;M.obj=r(["fuse","valve","candle"]),M.mod=e===1?"none":r(["none","blackout","fog","flood","red","none"]);let D=p.slice(1).sort((U,ee)=>v(ee,f)-v(U,f));f.kind="lobby";let P=o(["ward","office","storage","surgery","bath","morgue"]);p.slice(1).forEach((U,ee)=>U.kind=ee<6?P[ee]:r(P)),D[0].kind="tech";let I=(U,ee,Q,xe)=>{let Ae={x0:U,z0:ee,x1:Q,z1:xe};M.cols.push(Ae);for(let we=Math.floor(ee/2.2);we<=Math.floor(xe/2.2);we++)for(let Le=Math.floor(U/2.2);Le<=Math.floor(Q/2.2);Le++){let pt=d(Le,we);M.colAt.has(pt)?M.colAt.get(pt).push(Ae):M.colAt.set(pt,[Ae])}};for(let U of b)U.axis===0?(I(U.wx-.14,U.wz-1.1,U.wx+.14,U.wz-.55),I(U.wx-.14,U.wz+.55,U.wx+.14,U.wz+1.1)):(I(U.wx-1.1,U.wz-.14,U.wx-.55,U.wz+.14),I(U.wx+.55,U.wz-.14,U.wx+1.1,U.wz+.14));let N=new Set(b.map(U=>d(U.x-In[U.d][0],U.y-In[U.d][1]))),O=new Set(N);O.add(d(h.cx,h.cy+1));let V=U=>{let ee=[];for(let Ae=U.y;Ae<U.y+U.h;Ae++)for(let we=U.x;we<U.x+U.w;we++){let Le=d(we,Ae);c[Le]!==0&&!M.blocked[Le]&&ee.push(Le)}let Q=new Set([ee[0]]),xe=[ee[0]];for(;xe.length;){let Ae=xe.pop();for(let we of[1,-1,a,-a])u[Ae+we]===U.i&&!M.blocked[Ae+we]&&c[Ae+we]!==0&&!Q.has(Ae+we)&&(Q.add(Ae+we),xe.push(Ae+we))}return Q.size===ee.length},H=(U,ee,Q,xe,Ae,we)=>{let Le=n1[U],pt=d(ee,Q);if(O.has(pt))return null;if(!Le.thin&&Ae&&(M.blocked[pt]=1,!V(Ae)))return M.blocked[pt]=0,null;let Mt=Le.w,St=Le.d,Pt,[Bt,B]=In[xe];Pt=Math.atan2(-Bt,-B);let zt=we?0:2.2/2-St/2-.04;Le.side&&!we&&(zt=2.2/2-Mt/2-.05,Pt+=Math.PI/2,[Mt,St]=[St,Mt]);let bt=(ee+.5)*2.2+Bt*zt,Tt=(Q+.5)*2.2+B*zt,pe=(Bt?St:Mt)/2,Ut=(Bt?Mt:St)/2,Ge={type:U,x:bt,z:Tt,ry:Pt,fx:-Bt,fz:-B,h:Le.h,s:s(0,1e6),r:Ae};return O.add(pt),M.props.push(Ge),I(bt-pe,Tt-Ut,bt+pe,Tt+Ut),U==="locker"&&(Ge.li=M.lockers.length,M.lockers.push(Ge)),Ge},j=U=>{let ee=[];for(let Q=U.y;Q<U.y+U.h;Q++)for(let xe=U.x;xe<U.x+U.w;xe++)c[d(xe,Q)]===1&&In.forEach(([Ae,we],Le)=>{c[d(xe+Ae,Q+we)]===0&&ee.push([xe,Q,Le])});return o(ee)},G=Math.min(2+Math.ceil(e/2)+(t>2?1:0),p.length-2),Z=o(p.slice(2).filter(U=>U!==D[0])).slice(0,G-(M.obj==="fuse"?0:1));M.obj!=="fuse"&&Z.push(D[0]);let Y=M.obj==="fuse"?[D[0]]:Z;for(let U of Y){let ee=0;for(let[Q,xe,Ae]of j(U)){if(O.has(d(Q,xe)))continue;let[we,Le]=In[Ae],pt=M.obj==="candle"?.35:.97;O.add(d(Q,xe)),M.nodes.push({i:M.nodes.length,type:M.obj==="fuse"?"panel":M.obj,x:(Q+.5)*2.2+we*pt,z:(xe+.5)*2.2+Le*pt,y:M.obj==="candle"?.3:1.25,ry:Math.atan2(-we,-Le),done:!1}),ee=1;break}if(!ee)return null}M.need=M.obj==="fuse"?Z.length:M.nodes.length;for(let U of p){if(U.kind==="lobby"){for(let[we,Le,pt]of j(U).slice(0,5))H(r(["chair","chair","wheelchair","cabinet","locker"]),we,Le,pt,U);continue}(U.kind==="surgery"||U.kind==="morgue")&&U.w>3&&U.h>3&&H("optable",U.x+(U.w>>1),U.y+(U.h>>1),1,U,!0);let ee=j(U),Q=Math.min(3+(U.w*U.h>>2),11),xe=0,Ae=0;for(let[we,Le,pt]of ee){if(xe>=Q)break;let Mt=r($p[U.kind]);Mt==="locker"&&Ae++&&(Mt=$p[U.kind][0]),H(Mt,we,Le,pt,U)&&xe++}}let re=[];for(let U=1;U<a-1;U++)for(let ee=1;ee<a-1;ee++)c[d(ee,U)]===2&&re.push([ee,U]);let Pe=(U,ee)=>In.some(([Q,xe])=>c[d(U+Q,ee+xe)]===3);for(let[U,ee]of re)if(i()<.13&&!Pe(U,ee)){let Q=[0,1,2,3].filter(xe=>!C(U+In[xe][0],ee+In[xe][1]));Q.length&&H(r(["locker","locker","gurney","chair","wheelchair","barrel","iv"]),U,ee,r(Q),null)}let J=M.mod==="blackout"?0:Math.max(.2,.55-e*.05),de=(U,ee,Q)=>{let xe=M.mod==="red"||i()<.1;M.lamps.push({x:U,z:ee,y:2.9-.1,on:i()<J,flick:i()<.5?i()*.9+.1:0,ph:i()*100,col:xe?[1,.12,.06]:Q&&i()<.5?[1,.72,.42]:[.72,.9,1],ax:i()<.5})};for(let U of p)U.i&&de((U.x+U.w/2)*2.2,(U.y+U.h/2)*2.2,1);M.lamps.push({x:h.x,z:h.z,y:2.9-.1,on:!0,flick:.3,ph:3,col:[.75,1,.85],elev:!0}),de((f.x+2.5)*2.2,(f.y+3)*2.2,1),M.lamps.at(-1).on=!0;let fe=[];for(let[U,ee]of o(re.slice()))fe.every(Q=>Math.abs(Q[0]-U)+Math.abs(Q[1]-ee)>4)&&(fe.push([U,ee]),de((U+.5)*2.2,(ee+.5)*2.2,0));let Ie=U=>{let ee=M.props.filter(Q=>Q.r===U&&Q.h&&!Q.item&&!M.blocked[Zn(M,Q.x+Q.fx*1.6,Q.z+Q.fz*1.6)]&&!s1(M,Q.x+Q.fx*1.6,Q.z+Q.fz*1.6)).map(Q=>({x:Q.x,z:Q.z,y:Q.h,p:Q}));for(let Q=U.y;Q<U.y+U.h;Q++)for(let xe=U.x;xe<U.x+U.w;xe++){let Ae=d(xe,Q);c[Ae]===1&&!M.blocked[Ae]&&!O.has(Ae)&&ee.push({x:(xe+.25+i()*.5)*2.2,z:(Q+.25+i()*.5)*2.2,y:0,c:Ae})}return o(ee)},ue=(U,ee)=>{let Q=Ie(ee);if(!Q.length)return!1;let xe=i()<.6&&Q.find(Ae=>Ae.p)||Q[0];return xe.p?xe.p.item=1:O.add(xe.c),M.items.push({i:M.items.length,type:U,x:xe.x,y:xe.y,z:xe.z,ry:i()*6,taken:!1}),!0};if(M.obj==="fuse"){for(let U of Z)if(!ue("fuse",U))return null}let Ye=()=>r(p.slice(1));for(let[U,ee]of[["battery",4+e],["medkit",1+(i()<.5)],["flare",2+(e>2)],["bottle",3],["file",2]])for(let Q=0;Q<ee;Q++)ue(U,Ye());for(let U=0;U<14+e*7;U++){let[ee,Q]=i()<.5?r(re):(we=>[s(we.x,we.x+we.w-1),s(we.y+(we.i?0:1),we.y+we.h-1)])(r(p)),xe=[0,1,2,3].filter(we=>!C(ee+In[we][0],Q+In[we][1])),Ae=xe.length&&i()<.45?r(xe):-1;M.decals.push({x:(ee+.5)*2.2,z:(Q+.5)*2.2,w:Ae,a:i()*6.28,s:.6+i()*1.3,k:s(0,3),oy:.8+i()*.9})}let Ct=Math.min(1+e+(t>1?1:0),7),Xe=o(jp.slice());M.spawns=[];for(let U=0;U<Ct;U++){let ee=D[U%Math.max(3,D.length>>1)]||D[0];M.spawns.push({type:U<5?Xe[U]:r(jp),x:(ee.x+(ee.w>>1)+.5)*2.2,z:(ee.y+(ee.h>>1)+.5)*2.2})}return M}var Zn=(n,e,t)=>Math.floor(t/2.2)*n.N+Math.floor(e/2.2),s1=(n,e,t)=>{let i=Math.floor(e/2.2),s=Math.floor(t/2.2);return i<0||s<0||i>=n.N||s>=n.N||n.g[s*n.N+i]===0};function Ts(n,e,t,i,s,r,o){let a=Math.floor(e/2.2),c=Math.floor(t/2.2),l=i>0?1:-1,u=s>0?1:-1,d=Math.abs(2.2/(i||1e-9)),p=Math.abs(2.2/(s||1e-9)),g=(i>0?(a+1)*2.2-e:e-a*2.2)/Math.abs(i||1e-9),x=(s>0?(c+1)*2.2-t:t-c*2.2)/Math.abs(s||1e-9),f=0;for(let h=0;h<90;h++){if(a<0||c<0||a>=n.N||c>=n.N||n.g[c*n.N+a]===0)return Math.min(f,r);let m=n.doorAt[c*n.N+a];if(m>=0){let v=n.doors[m],A=v.axis===0?(v.wx-e)/(i||1e-9):(v.wz-t)/(s||1e-9),S=Math.min(g,x);if(A>=f&&A<=S){let R=v.axis===0?t+s*A-v.wz:e+i*A-v.wx;if(!(v.open||o&&v.ajar)||Math.abs(R)>(o?.62:.55))return Math.min(A,r)}}if(g<x?(f=g,g+=d,a+=l):(f=x,x+=p,c+=u),f>r)return r}return r}function tn(n,e,t,i,s,r){let o=i-e,a=s-t,c=Math.hypot(o,a);return c<.01||Ts(n,e,t,o/c,a/c,c,r)>=c-.02}function Kp(n,e,t){for(let i=0;i<2;i++){let s=Math.floor(e.x/2.2),r=Math.floor(e.z/2.2),o=(a,c,l,u)=>{let d=Math.max(a,Math.min(l,e.x)),p=Math.max(c,Math.min(u,e.z)),g=e.x-d,x=e.z-p,f=Math.hypot(g,x);if(!(f>=t))if(f>1e-5)e.x=d+g/f*t,e.z=p+x/f*t;else{let h=[e.x-a,l-e.x,e.z-c,u-e.z],m=h.indexOf(Math.min(...h));m===0?e.x=a-t:m===1?e.x=l+t:m===2?e.z=c-t:e.z=u+t}};for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=s+c,u=r+a,d=u*n.N+l;if(l<0||u<0||l>=n.N||u>=n.N||n.g[d]===0){o(l*2.2,u*2.2,l*2.2+2.2,u*2.2+2.2);continue}for(let g of n.colAt.get(d)||[])o(g.x0,g.z0,g.x1,g.z1);let p=n.doorAt[d];if(p>=0&&!n.doors[p].open){let g=n.doors[p];g.axis===0?o(g.wx-.06,g.wz-.55,g.wx+.06,g.wz+.55):o(g.wx-.55,g.wz-.06,g.wx+.55,g.wz+.06)}}}}function Qp(n,e,t,i,s){let r=Zn(n,e,t),o=Zn(n,i,s);return n.g[o]===0||n.g[r]===0?null:Zp(n.N,r,o,(a,c)=>n.g[a]===0||n.blocked[a]&&!c?-1:n.g[a]===3?1.6:1)}var em=(n,e,t)=>{let i=Math.tan(e*Math.PI/360);return Math.atan2(i*n,Math.cos(t)-i*Math.abs(Math.sin(t)))};function Qc(n,e,t,i,s){let r=t-e.x,o=i-e.z,a=Math.hypot(r,o);if(a>30)return!1;if(a<.25)return!0;let c=-o/a,l=r/a,u=(e.va||1.1)+.06+.05/Math.max(a,.1);for(let d=-14;d<=14;d++){let p=d/14*s,g=r+c*p,x=o+l*p,f=Math.atan2(-g,-x)-e.yaw;if(f=Math.abs(Math.atan2(Math.sin(f),Math.cos(f))),f<u&&tn(n,e.x,e.z,e.x+g,e.z+x,!0))return!0}return!1}function pr(n,e,t,i,s,r,o,a){if(e.st==="dead")return!1;let c=e.hid>=0&&n.lockers[e.hid],l=[c?{x:c.x+c.fx*.2,z:c.z+c.fz*.2,yaw:e.yaw,va:e.va}:e];!e.me&&!c&&e.tx!==void 0&&l.push({x:e.tx,z:e.tz,yaw:e.tyaw??e.yaw,va:e.va});let u=s+Math.sin(a)*.7,d=r+Math.cos(a)*.7;for(let p of l){if(!Qc(n,p,s,r,o)&&!Qc(n,p,u,d,.2))continue;if(Math.hypot(p.x-s,p.z-r)<5||e.fl||i?.(s,r)||i?.(p.x,p.z)||t.some(x=>x.fl&&x.st==="ok"&&Math.hypot(x.x-s,x.z-r)<22))return!0}return!1}var Vn=1024,tm=Vn-1,uu=(n,e,t)=>{let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function el(n,e,t,i){let s=new Float32Array(Vn*Vn),r=1,o=0;for(let a=0;a<e;a++,r*=.5){let c=n<<a;o+=r;let l=new Float32Array(c*c);for(let g=0;g<c*c;g++)l[g]=uu(g%c,g/c|0,t+a);let u=new Int32Array(Vn),d=new Int32Array(Vn),p=new Float32Array(Vn);for(let g=0;g<Vn;g++){let x=g/Vn*c,f=x|0,h=x-f;u[g]=f,d[g]=(f+1)%c,p[g]=h*h*(3-2*h)}for(let g=0;g<Vn;g++){let x=u[g]*c,f=d[g]*c,h=p[g];for(let m=0;m<Vn;m++){let v=l[x+u[m]],A=l[x+d[m]],S=l[f+u[m]],R=l[f+d[m]],b=p[m],_=v+(A-v)*b,T=S+(R-S)*b,M=_+(T-_)*h;i&&(M=1-Math.abs(M*2-1)),s[g*Vn+m]+=M*r}}}for(let a=0;a<s.length;a++)s[a]/=o;return s}var gt=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Ht=(n,e,t)=>n+(e-n)*t;async function nm(n,e){let t=async p=>{n(p),await new Promise(g=>setTimeout(g))};await t(.02);let i=el(4,7,1),s=el(8,6,40),r=el(64,3,80);await t(.15);let o=el(3,6,120,!0),a=(p,g,x)=>p[(x&tm)*Vn+(g&tm)],c={},l=(p,g,x,f,h,m)=>{let v=g*g,A=new Uint8Array(v*4),S=new Uint8Array(v*4),R=new Uint8Array(v*4),b=new Float32Array(v),_={r:0,g:0,b:0,h:0,rough:.8,metal:0},T=Vn/g;for(let P=0;P<g;P++)for(let I=0;I<g;I++){let N=P*g+I;_.metal=0,m(I/g,P/g,I*T,P*T,_),b[N]=_.h,A[N*4]=Math.max(0,Math.min(255,_.r)),A[N*4+1]=Math.max(0,Math.min(255,_.g)),A[N*4+2]=Math.max(0,Math.min(255,_.b)),A[N*4+3]=255,R[N*4+1]=Math.max(0,Math.min(1,_.rough))*255,R[N*4+2]=_.metal*255,R[N*4+3]=255}let M=g-1;for(let P=0;P<g;P++)for(let I=0;I<g;I++){let N=P*g+I,O=(b[P*g+(I+1&M)]-b[P*g+(I-1&M)])*h*g/512,V=(b[(P+1&M)*g+I]-b[(P-1&M)*g+I])*h*g/512,H=1/Math.hypot(O,V,1);S[N*4]=(-O*H*.5+.5)*255,S[N*4+1]=(-V*H*.5+.5)*255,S[N*4+2]=(H*.5+.5)*255,S[N*4+3]=255}let C=(P,I)=>{let N=new Ti(P,g,g);return N.wrapS=N.wrapT=js,N.magFilter=Jt,N.minFilter=wi,N.generateMipmaps=!0,N.anisotropy=e,I&&(N.colorSpace=an),N.repeat.set(1/x,1/f),N.needsUpdate=!0,N},D=C(R);c[p]={map:C(A,!0),normalMap:C(S),roughnessMap:D,metalnessMap:D}},u=(p,g,x,f,h)=>{p.r=g*h,p.g=x*h,p.b=f*h},d=(p,g,x=38,f=30,h=20)=>{p.r=Ht(p.r,x,g),p.g=Ht(p.g,f,g),p.b=Ht(p.b,h,g)};await t(.25),l("paint",1024,4.4,2.9,3,(p,g,x,f,h)=>{let m=a(i,x,f),v=a(s,x,f),A=a(r,x,f),S=g<.43,R=Math.abs(g-.435)<.007,b=m*.62+v*.38+(g<.12?.06:0)+(g>.9?.05:0),_=gt(.565,.58,b),T=gt(.54,.565,b)*(1-_),M=gt(.68,.7,b);if(R?u(h,40,44,38,.9+A*.3):S?u(h,74,96,82,.8+v*.4):u(h,164,158,136,.75+v*.4),_){let P=118+50*A;h.r=Ht(h.r,P,_),h.g=Ht(h.g,P*.94,_),h.b=Ht(h.b,P*.84,_)}if(M){let P=.7+A*.6;h.r=Ht(h.r,98*P,M),h.g=Ht(h.g,58*P,M),h.b=Ht(h.b,44*P,M)}h.h=A*.12+v*.1+(1-_)*.35+T*.3-M*.2,h.rough=Ht(S?.42:.66,.95,_)+(A-.5)*.2;let C=gt(.52,.75,a(s,x*3,f>>4))*gt(.2,1,g+(m-.5)),D=a(o,x,f)>.925?1:0;d(h,C*.55,58,40,22),d(h,gt(.14,0,g+(v-.5)*.12)*.8+gt(.9,1.02,g)*.5),D&&(d(h,.75,20,17,14),h.h-=.5),h.rough-=C*.15}),await t(.38),l("tile",1024,2.2,2.9,7,(p,g,x,f,h)=>{let A=p*14,S=g*19,R=A|0,b=S|0,_=A-R,T=S-b,M=Math.min(_,1-_,T,1-T),C=uu(R,b,7),D=C>.955,P=a(s,x,f),I=a(r,x,f),N=a(i,x,f),O=gt(.03,.055,M);D||O<.5?(u(h,92,88,78,.55+I*.6),h.h=I*.15-(D?.3:0),h.rough=.95):(u(h,176,182,170,.82+C*.16+(P-.5)*.25),h.h=.6*gt(.03,.1,M)+(C-.5)*.12*_,h.rough=.14+P*.25,C>.8&&Math.abs(_-T+(I-.5)*.5)<.018&&(d(h,.8),h.h-=.3));let V=gt(.5,.75,a(s,x*2,f>>3))*gt(.45,.65,N);d(h,V*.75,66,44,20),d(h,gt(.2,0,g+(P-.5)*.2)*.65),h.rough+=V*.4}),await t(.5),l("concrete",1024,3,3,5,(p,g,x,f,h)=>{let m=a(i,x,f),v=a(s,x,f),A=a(r,x,f),S=gt(.52,.66,m),R=a(o,x,f)>.93;u(h,112,108,100,.55+v*.5+A*.25),h.h=A*.3+v*.5,h.rough=.92-S*.55,d(h,S*.55,24,24,22),R&&(d(h,.8,14,13,12),h.h-=.6),A>.74&&(h.h-=.3)}),await t(.6),l("floor",1024,2.2,2.2,5,(p,g,x,f,h)=>{let v=p*6,A=g*6,S=v|0,R=A|0,b=v-S,_=A-R,T=Math.min(b,1-b,_,1-_),M=uu(S,R,3),C=a(i,x,f),D=a(s,x,f),P=a(r,x,f),I=S+R&1,N=gt(.5,.6,C);M>.94?(u(h,70,62,52,.6+P*.7),h.rough=.95,h.h=P*.3-.4):(I?u(h,70,78,74,.7+D*.5):u(h,142,136,118,.7+D*.45),h.rough=.38+D*.35,h.h=.3*gt(0,.025,T)+P*.06,T<.012&&d(h,.8,16,14,12)),d(h,gt(.48,.75,D)*.7,30,25,18),d(h,N*.35,12,12,11),h.rough=Ht(h.rough,.13+P*.08,N),h.h*=1-N*.85}),await t(.7),l("ceil",512,2.2,2.2,5,(p,g,x,f,h)=>{let m=p*4%1,v=g*4%1,A=Math.min(m,1-m,v,1-v),S=a(i,x,f),R=a(s,x,f),b=a(r,x,f),_=gt(.5,.6,S)*(1-gt(.62,.75,S)*.5);u(h,128,124,110,.7+b*.4),h.h=(b>.62?-.4:0)+gt(.02,.05,A)*.5,h.rough=.95,d(h,_*.7,62,42,20),A<.03&&(u(h,70,70,66,.8),h.rough=.5),R>.68&&(d(h,.85,10,9,8),h.h-=.4)}),l("metal",512,1.2,1.2,5,(p,g,x,f,h)=>{let m=a(i,x,f),v=a(s,x,f),A=a(r,x,f),S=gt(.53,.57,m*.55+v*.45);if(u(h,122,134,128,.75+v*.3),h.rough=.36+A*.2,h.metal=.25,h.h=.4+A*.05,S){let R=.55+A*.9;h.r=Ht(h.r,104*R,S),h.g=Ht(h.g,54*R,S),h.b=Ht(h.b,26*R,S),h.h=Ht(h.h,A*.5,S),h.rough=Ht(h.rough,.95,S),h.metal*=1-S}}),await t(.8),l("steel",512,.9,.9,1,(p,g,x,f,h)=>{let m=a(r,x>>4,f*3),v=a(s,x,f);u(h,150,154,156,.7+m*.3),h.metal=.85,h.rough=.24+m*.2+gt(.5,.7,v)*.35,h.h=m*.25,d(h,gt(.55,.75,v)*.6,60,40,26)}),l("wood",512,1.1,2.1,5,(p,g,x,f,h)=>{let m=a(r,x*2,f>>3),v=a(i,x,f),A=a(s,x,f),S=Math.sin((p*9+v*5)*6.28)*.5+.5;u(h,96,70,46,.5+m*.5+S*.18),h.rough=.55+m*.3,h.h=m*.5;let R=gt(.55,.58,A);if(R<1){let b=.8+v*.3;h.r=Ht(118*b,h.r,R),h.g=Ht(126*b,h.g,R),h.b=Ht(112*b,h.b,R),h.h=Ht(.7,h.h,R),h.rough=Ht(.5,.85,R)}d(h,gt(.25,0,g)*.5)}),l("cloth",512,.9,.9,4,(p,g,x,f,h)=>{let m=a(i,x,f),v=a(s,x,f),A=a(r,x,f),S=(Math.sin(p*900)+Math.sin(g*900))*.06;u(h,156,148,126,.7+v*.35+S),h.h=v*1.2+S,h.rough=.97,d(h,gt(.5,.66,m)*.75,74,48,26),d(h,gt(.62,.7,v)*.7,52,14,9)}),await t(.9),c.blood=[0,1,2,3].map(p=>{let x=new Uint8Array(262144);for(let h=0;h<256;h++)for(let m=0;m<256;m++){let v=m/256*2-1,A=h/256*2-1,S=(h*256+m)*4,R=a(i,m*2+p*260,h*2+p*97),b=a(s,m*3+p*200,h*3),_=Math.hypot(v,A),T=gt(.48,.56,R*.7+b*.45-_*.55+(p===3?0:.1));p>1&&(T=Math.max(T,gt(.56,.62,a(s,m*3+p*70,h>>2))*gt(.95,.3,Math.abs(v)+(A>0?A:-A*.6))*(A<.1?1:0))),T*=gt(1,.8,_);let M=.6+b*.6;x[S]=72*M,x[S+1]=7*M,x[S+2]=5*M,x[S+3]=T*235}let f=new Ti(x,256,256);return f.colorSpace=an,f.magFilter=Jt,f.minFilter=wi,f.generateMipmaps=!0,f.needsUpdate=!0,f});{let g=new Uint8Array(262144);for(let f=0;f<256;f++)for(let h=0;h<256;h++){let m=Math.hypot(h/256*2-1,f/256*2-1),v=a(s,h*2,f*2),A=(Math.exp(-m*m*9)*.75+.3*gt(1,.55,m)+.13*Math.exp(-((m-.62)**2)*220)+.07*Math.exp(-((m-.4)**2)*300))*(.82+v*.3)*gt(1,.86,m),S=(f*256+h)*4;g[S]=Math.min(255,A*255),g[S+1]=Math.min(255,A*247),g[S+2]=Math.min(255,A*228),g[S+3]=255}let x=new Ti(g,256,256);x.magFilter=x.minFilter=Jt,x.needsUpdate=!0,c.cookie=x}return await t(1),c}var Eo=new z;function Jn(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Eo.copy(e),Eo[i]=0,Eo.normalize();let l=.5*o/(o+a),u=1-Eo.angleTo(n)/c;return Math.sign(Eo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var wo=class n extends Kt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,p=this.attributes.normal.array,g=this.attributes.uv.array,x=d.length/6,f=new z,h=.5/o;for(let m=0,v=0;m<d.length;m+=3,v+=2)switch(c.fromArray(d,m),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),d[m+0]=u.x*Math.sign(c.x)+l.x*r,d[m+1]=u.y*Math.sign(c.y)+l.y*r,d[m+2]=u.z*Math.sign(c.z)+l.z*r,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/x)){case 0:f.set(1,0,0),g[v+0]=Jn(f,l,"z","y",r,i),g[v+1]=1-Jn(f,l,"y","z",r,t);break;case 1:f.set(-1,0,0),g[v+0]=1-Jn(f,l,"z","y",r,i),g[v+1]=1-Jn(f,l,"y","z",r,t);break;case 2:f.set(0,1,0),g[v+0]=1-Jn(f,l,"x","z",r,e),g[v+1]=Jn(f,l,"z","x",r,i);break;case 3:f.set(0,-1,0),g[v+0]=1-Jn(f,l,"x","z",r,e),g[v+1]=1-Jn(f,l,"z","x",r,i);break;case 4:f.set(0,0,1),g[v+0]=1-Jn(f,l,"x","y",r,e),g[v+1]=1-Jn(f,l,"y","x",r,t);break;case 5:f.set(0,0,-1),g[v+0]=Jn(f,l,"x","y",r,e),g[v+1]=1-Jn(f,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ns=new z,dn=(n=0,e=0,t=0,i=0,s=0,r=0)=>new it().compose(new z(n,e,t),new Yn().setFromEuler(new Hn(i,s,r,"YXZ")),new z(1,1,1));function im(n){let e={};for(let t of["paint","tile","concrete","floor","ceil","metal","steel","wood","cloth"])e[t]=new qt({...n[t],roughness:1,metalness:1,vertexColors:!0});return e.cloth.side=Dn,e.dark=new qt({color:1381391,roughness:.7,vertexColors:!0}),e.plain=new qt({roughness:.55,vertexColors:!0}),e.blood=n.blood.map(t=>new qt({map:t,transparent:!0,roughness:.13,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),e}var tl=class{constructor(){this.b=new Map}buf(e,t,i){let s=e+"|"+Math.floor(t/15.4)+"|"+Math.floor(i/15.4),r=this.b.get(s);return r||this.b.set(s,r={mat:e,p:[],n:[],u:[],c:[]}),r}geo(e,t,i,s=[1,1,1],r){let o=t.index?t.toNonIndexed():t,a=o.attributes.position,c=o.attributes.normal,l=o.attributes.uv,u=new Je().getNormalMatrix(i),d=i.elements,p=this.buf(e,r?r.x:d[12],r?r.z:d[14]);for(let g=0;g<a.count;g++)ns.fromBufferAttribute(a,g).applyMatrix4(i),p.p.push(ns.x,ns.y,ns.z),ns.fromBufferAttribute(c,g).applyMatrix3(u).normalize(),p.n.push(ns.x,ns.y,ns.z),p.u.push(l.getX(g),l.getY(g)),p.c.push(...s)}quad(e,t,i,s,r,o,a,c=[1,1,1]){let l=this.buf(e,t[0],t[2]);for(let[u,d]of[[t,0],[i,1],[s,2],[t,0],[s,2],[r,3]])l.p.push(...u),l.n.push(...o),l.u.push(...a[d]),l.c.push(...c)}build(e,t){for(let i of this.b.values()){let s=new Nt,r=(a,c)=>new ot(a,c);s.setAttribute("position",r(i.p,3)),s.setAttribute("normal",r(i.n,3)),s.setAttribute("uv",r(i.u,2)),s.setAttribute("color",r(i.c,3));let o=new dt(s,t[i.mat]);o.castShadow=i.mat!=="floor",o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o)}}};function Tn(n,e,t){let i=new Kt(n,e,t),s=i.attributes.uv,r=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let o=0;o<24;o++){let[a,c]=r[o>>2];s.setXY(o,s.getX(o)*a+.13,s.getY(o)*c+.21)}return i}function r1(n,e,t,i){let s=new wo(n,e,t,3,i),r=s.attributes.uv,o=s.attributes.position;for(let a=0;a<r.count;a++)r.setXY(a,o.getX(a)+o.getY(a)*.5,o.getZ(a)+o.getY(a)*.5);return s}function mr(n,e,t,i=12,s=!1){let r=new Ot(n,e,t,i,1,s),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*n*6.28,o.getY(a)*t);return r}var o1={bed(n,e){let{b:t,c:i}=n;for(let s of[-.42,.42]){for(let r of[-.93,.93])i("metal",.022,.022,r<0?1.05:.8,s,r<0?.52:.4,r);t("metal",.04,.05,1.86,s,.42,0)}for(let[s,r]of[[-.93,1.02],[.93,.78]]){i("metal",.02,.02,.84,0,r,s,0,Math.PI/2),i("metal",.014,.014,.84,0,r-.3,s,0,Math.PI/2);for(let o=-2;o<3;o++)i("metal",.01,.01,r-.42,o*.14,.42+(r-.42)/2,s)}n.r("cloth",.84,.17,1.8,.05,0,.54,0,0,0,(e()-.5)*.03),e()<.75&&n.r("cloth",.5,.12,.33,.055,(e()-.5)*.15,.68,-.7,0,(e()-.5)*.8),e()<.6&&(n.r("cloth",.9,.06,.8,.03,.03,.64,.35,0,.1,.04,[.55,.6,.58]),t("cloth",.02,.35,.7,.45,.47,.38,0,0,.1,[.55,.6,.58]))},desk(n,e){let{b:t}=n;t("wood",1.5,.05,.75,0,.755,0),t("wood",.42,.7,.68,-.5,.37,0),t("wood",.05,.73,.7,.7,.365,0),t("wood",1.2,.4,.03,.1,.5,-.32);for(let i=0;i<3;i++)t("wood",.38,.2,.02,-.5,.16+i*.225,.35,0,0,0,[.8,.8,.8]),t("steel",.12,.015,.03,-.5,.18+i*.225,.37);for(let i=0;i<6;i++)t("plain",.2,.003,.28,-.5+e()*1.1,.783+i*.002,(e()-.5)*.4,0,e()*3,0,[.5,.47,.38]);e()<.6&&(t("dark",.4,.32,.36,.35,.95,-.1,0,-.3),t("steel",.33,.25,.01,.29,.96,.078,0,-.3,0,[.1,.12,.12]))},chair(n){let{b:e,c:t}=n;for(let i of[-.19,.19])for(let s of[-.19,.19])t("steel",.014,.014,s<0?.88:.45,i,s<0?.44:.22,s);n.r("wood",.44,.035,.42,.015,0,.46,0),e("wood",.42,.2,.02,0,.76,-.2,-.08)},cabinet(n,e){let{b:t}=n;t("metal",.95,1.9,.43,0,.97,0);for(let i of[-.235,.235]){let s=e()<.25?.5:0;t("metal",.455,1.8,.02,i,.97,.225,0,0,0,s?[.7,.7,.7]:[.92,.95,.92]),t("steel",.02,.14,.03,i*.2,1,.245)}for(let i=0;i<4;i++)t("dark",.3,.008,.01,-.235,1.55+i*.04,.236);e()<.6&&t("wood",.4,.28,.32,(e()-.5)*.3,2.06,0,0,e()*.5)},shelf(n,e){let{b:t}=n;for(let i of[-.88,.88])for(let s of[-.22,.22])t("metal",.04,2,.04,i,1,s);for(let i=0;i<4;i++){let s=.2+i*.55;t("metal",1.76,.025,.46,0,s,0);let r=-.8;for(;r<.6;){let o=.12+e()*.35,a=.1+e()*.33;e()<.72&&(e()<.4?n.c("plain",o*.3,o*.3,a,r+o/2,s+a/2+.013,(e()-.5)*.15,0,0,e()<.5?[.16,.09,.03]:[.2,.28,.24]):t("wood",o,a,.3,r+o/2,s+a/2+.013,0,0,(e()-.5)*.3,0,[.9,.8,.6])),r+=o+.06}}},optable(n){let{b:e,c:t}=n;t("steel",.3,.34,.06,0,.03,0),t("steel",.09,.12,.8,0,.45,0),n.r("steel",.62,.06,1.95,.02,0,.87,0),n.r("cloth",.58,.08,1.9,.035,0,.92,0,0,0,0,[.35,.42,.38]);for(let i of[-.36,.36])e("cloth",.06,.015,.5,i,.86,-.2,.3);t("steel",.025,.025,.7,0,2.9-.35,0),t("steel",.42,.3,.12,0,2.15,0,.25);for(let i=0;i<6;i++)t("plain",.08,.08,.02,Math.cos(i*1.047)*.24,2.09-Math.sin(i*1.047)*.06,Math.sin(i*1.047)*.24,.25,0,[.6,.62,.55])},gurney(n,e){let{b:t,c:i}=n;for(let s of[-.3,.3])for(let r of[-.8,.8])i("steel",.016,.016,.68,s,.42,r),i("dark",.06,.06,.03,s,.06,r,0,Math.PI/2);t("steel",.64,.03,1.86,0,.72,0),n.r("cloth",.6,.08,1.8,.035,0,.77,0,0,0,0,[.5,.52,.5]),e()<.45&&(n.r("cloth",.44,.24,1,.11,0,.9,-.1),n.r("cloth",.2,.22,.26,.1,0,.9,-.72),n.r("cloth",.36,.17,.7,.08,0,.87,.6))},sink(n){let{b:e,c:t}=n;n.r("plain",.56,.2,.44,.06,0,.84,0,0,0,0,[.42,.42,.38]),e("dark",.42,.02,.3,0,.942,.02),t("steel",.012,.012,.24,0,1.05,-.16),t("steel",.012,.012,.16,0,1.16,-.09,Math.PI/2),t("steel",.025,.025,.74,0,.37,-.05),e("steel",.5,.6,.015,0,1.6,-.235,0,0,0,[.6,.65,.62])},tub(n,e){let{b:t}=n,i=[.4,.4,.36];n.r("plain",1.65,.1,.78,.04,0,.12,0,0,0,0,i);for(let s of[-.35,.35])n.r("plain",1.65,.52,.08,.035,0,.35,s,0,0,0,i);for(let s of[-.79,.79])n.r("plain",.08,.52,.76,.035,s,.35,0,0,0,0,i);t("dark",1.5,.01,.64,0,.42+e()*.1,0,0,0,0,e()<.5?[2.5,.25,.15]:[.8,.9,.7]),n.c("steel",.015,.015,.3,-.7,.75,0)},drawers(n,e){let{b:t}=n;t("steel",2.15,2.1,.74,0,1.05,-.02,0,0,0,[.5,.52,.52]);for(let i=0;i<3;i++)for(let s=0;s<3;s++){let r=-.7+i*.7,o=.4+s*.66;e()<.14?(t("dark",.6,.56,.02,r,o,.352),t("steel",.52,.03,.5,r,o-.15,.55)):(t("steel",.63,.59,.04,r,o,.365),t("steel",.2,.03,.05,r,o+.1,.41),t("plain",.12,.07,.01,r,o-.12,.39,0,0,0,[.5,.47,.35]))}},boxes(n,e){for(let t=0;t<5;t++){let i=.35+e()*.25,s=.28+e()*.2;n.b("wood",i,s,i*.9,t<3?-.32+t*.32:(e()-.5)*.5,t<3?s/2:.4+s/2,(e()-.5)*.3,0,e()-.5,0,[1,.85,.6])}},iv(n){let{c:e}=n;for(let t=0;t<5;t++){let i=t*1.257;n.b("steel",.26,.02,.025,Math.cos(i)*.13,.05,Math.sin(i)*.13,0,-i)}e("steel",.012,.012,1.85,0,.95,0),e("steel",.008,.008,.34,0,1.86,0,0,Math.PI/2),n.r("plain",.13,.2,.04,.018,.13,1.7,0,0,0,0,[.35,.2,.14]),e("dark",.004,.004,1,.13,1.1,.02,.1)},wheelchair(n){let{b:e,c:t}=n;for(let i of[-.29,.29]){n.g("dark",new Ei(.29,.018,8,28),i,.3,-.08,0,Math.PI/2),n.g("steel",new Ei(.25,.008,6,24),i*1.1,.3,-.08,0,Math.PI/2);for(let s=0;s<6;s++)t("steel",.003,.003,.56,i,.3,-.08,s*Math.PI/6);t("dark",.08,.08,.03,i*.9,.08,.36,0,Math.PI/2),t("steel",.013,.013,.92,i*.85,.55,-.28),e("dark",.05,.03,.34,i*.9,.72,-.05),t("steel",.012,.012,.5,i*.85,.3,.3,-.3)}e("cloth",.48,.02,.44,0,.48,0,0,0,0,[.2,.2,.22]),e("cloth",.48,.42,.02,0,.76,-.27,-.05,0,0,[.2,.2,.22]);for(let i of[-.13,.13])e("steel",.14,.015,.2,i,.12,.44,.3)},generator(n){let{b:e,c:t}=n;e("metal",2,.14,1.05,0,.07,0),n.r("metal",1.2,.8,.8,.05,-.3,.6,0,0,0,0,[.55,.7,.5]),t("steel",.36,.36,.6,.6,.58,0,0,Math.PI/2);for(let i=0;i<7;i++)e("dark",.02,.5,.82,-.75+i*.14,.62,0);t("metal",.06,.06,1.7,-.6,1.75,-.2),t("steel",.12,.12,.5,-.6,1.3,-.2),e("metal",.4,.4,.3,.55,1.16,-.1)},barrel(n,e){let t=e()<.5?[.9,.5,.3]:[.5,.65,.75];n.c("metal",.29,.29,.88,0,.44,0,0,0,t,20);for(let i of[.02,.3,.6,.87])n.g("metal",new Ei(.292,.012,6,24),0,i,0,Math.PI/2)},locker(n){let{b:e}=n,t=[.7,.82,.85];e("metal",.03,2,.58,-.385,1,0,0,0,0,t),e("metal",.03,2,.58,.385,1,0,0,0,0,t),e("metal",.8,.03,.58,0,1.99,0,0,0,0,t),e("metal",.8,2,.02,0,1,-.28,0,0,0,t),e("metal",.76,1.92,.02,0,1,.28,0,0,0,t);for(let i=0;i<6;i++)e("dark",.42,.014,.012,0,1.52+i*.045,.288);e("steel",.03,.16,.04,.3,1.02,.3),e("plain",.14,.07,.005,0,1.4,.292,0,0,0,[.5,.45,.3])}};function sm(n,e){let t=new Zt,i=new tl,{N:s,g:r}=n,o=(f,h)=>f<0||h<0||f>=s||h>=s?0:r[h*s+f],a={group:t,doors:[],items:[],nodes:[],L:n},c=f=>{let h=n.roomAt[f];if(h<0)return"paint";let m=n.rooms[h].kind;return{bath:"tile",surgery:"tile",morgue:"tile",tech:"concrete",storage:"concrete"}[m]||"paint"},l=f=>{let h=n.roomAt[f];return h>=0&&["tech","storage","morgue"].includes(n.rooms[h].kind)?"concrete":"floor"},u=n.mod==="red"?[1,.92,.88]:[1,1,1];for(let f=0;f<s;f++)for(let h=0;h<s;h++){let m=f*s+h,v=r[m];if(v===0)continue;let A=h*2.2,S=f*2.2,R=A+2.2,b=S+2.2,_=v===4,T=(I,N)=>[I,N];i.quad(_?"steel":l(m),[A,0,b],[R,0,b],[R,0,S],[A,0,S],[0,1,0],[T(A,-b),T(R,-b),T(R,-S),T(A,-S)],_?[.35,.35,.35]:u),i.quad(_?"steel":v===2||n.roomAt[m]>=0&&c(m)!=="concrete"?"ceil":"concrete",[A,2.9,S],[R,2.9,S],[R,2.9,b],[A,2.9,b],[0,-1,0],[T(A,S),T(R,S),T(R,b),T(A,b)],u);let M=_?"steel":v===3?"paint":c(m),C=[o(h+1,f),o(h,f+1),o(h-1,f),o(h,f-1)],D=[[[R,S],[R,b],[-1,0,0]],[[R,b],[A,b],[0,0,-1]],[[A,b],[A,S],[1,0,0]],[[A,S],[R,S],[0,0,1]]],P=M==="paint"?"wood":M==="concrete"?null:"metal";C.forEach((I,N)=>{if(I!==0)return;let[O,V,H]=D[N],j=N%2?O[0]:O[1],G=N%2?V[0]:V[1];i.quad(M,[O[0],0,O[1]],[V[0],0,V[1]],[V[0],2.9,V[1]],[O[0],2.9,O[1]],H,[T(j,0),T(G,0),T(G,2.9),T(j,2.9)],_?[.5,.5,.5]:u);let Z=(O[0]+V[0])/2+H[0]*.012,Y=(O[1]+V[1])/2+H[2]*.012,re=N%2?0:Math.PI/2;P&&!_&&i.geo(P,Tn(2.2,.11,.024),dn(Z,.055,Y,0,re),[.45,.42,.4]),v===2&&N<2&&(i.geo("metal",mr(.045,.045,2.2,10,!0),dn(Z+H[0]*.1,2.9-.16,Y+H[2]*.1,N%2?0:Math.PI/2,0,N%2?Math.PI/2:0),[.9,.8,.7]),i.geo("steel",mr(.022,.022,2.2,8,!0),dn(Z+H[0]*.06,2.9-.29,Y+H[2]*.06,N%2?0:Math.PI/2,0,N%2?Math.PI/2:0),[.5,.4,.35]),(h+f)%2&&i.geo("steel",Tn(.03,.26,.16),dn(Z+H[0]*.06,2.9-.2,Y+H[2]*.06,0,re+Math.PI/2))),v===2&&(h*7+f*3)%5===0&&i.geo("wood",Tn(2.2,.14,.035),dn(Z+H[0]*.02,.95,Y+H[2]*.02,0,re),[.8,.8,.8])})}for(let f of n.doors){let h=dn(f.wx,0,f.wz,0,f.axis===0?Math.PI/2:0),m=(M,C,D,P,I,N,O,V)=>i.geo(M,Tn(C,D,P),h.clone().multiply(dn(I,N,O)),V),v=2.2/2-.55,A="paint";for(let M of[-1,1])m(A,v,2.9,.28,M*(.55+v/2),2.9/2,0),m("metal",.07,2.15,.34,M*.55,1.075,0,[.5,.55,.5]);m(A,1.1,2.9-2.15,.28,0,2.15+(2.9-2.15)/2,0),m("metal",1.17,.07,.34,0,2.15,0,[.5,.55,.5]);let S=new Zt;S.position.set(f.axis===0?f.wx:f.wx-.51,0,f.axis===0?f.wz+.51:f.wz);let R=f.axis===0?Math.PI/2:0,b=new tl,_=(M,C,D,P,I,N=0,O=0,V)=>b.geo(M,C,dn(D,P,I,N,0,O),V,{x:0,z:0}),T=f.metal?"metal":"wood";if(f.metal){_(T,Tn(1.02,2.1,.05),.51,1.06,0);for(let M of[-.03,.03])_("steel",Tn(.9,.3,.008),.51,.2,M),_("dark",Tn(.3,.4,.006),.51,1.6,M)}else{_(T,Tn(1.02,1.35,.045),.51,.69,0),_(T,Tn(1.02,.18,.045),.51,2.02,0);for(let M of[.14,.88])_(T,Tn(.28,.57,.045),M,1.645,0);for(let M of[-.026,.026])_("wood",Tn(.7,.5,.01),.51,.42,M,0,0,[.8,.8,.8]);for(let M=0;M<3;M++)_("steel",mr(.006,.006,.57,6),.37+M*.14,1.645,0)}for(let M of[-.06,.06])_("steel",mr(.012,.012,.07,8),.93,1.02,M*.8,Math.PI/2),_("steel",Tn(.13,.02,.02),.88,1.02,M*1.3);b.build(S,e),S.rotation.y=R,t.add(S),a.doors.push({piv:S,b0:R,a:f.open?1:0,D:f}),S.rotation.y=R+(f.open?1.75:0)}for(let f of n.props){let h=dn(f.x,0,f.z,0,f.ry),m=hu(f.s);f.type==="chair"&&m()<.3&&h.multiply(dn(0,.2,0,-Math.PI/2,m()*3));let A=(S,R,b,_,T,M=0,C=0,D=0,P)=>i.geo(S,R,h.clone().multiply(dn(b,_,T,M,C,D)),P,f);o1[f.type]({b:(S,R,b,_,T,M,C,D,P,I,N)=>A(S,Tn(R,b,_),T,M,C,D,P,I,N),r:(S,R,b,_,T,M,C,D,P,I,N,O)=>A(S,r1(R,b,_,T),M,C,D,P,I,N,O),c:(S,R,b,_,T,M,C,D,P,I,N)=>A(S,mr(R,b,_,N),T,M,C,D,0,P,I),g:(S,R,b,_,T,M,C)=>A(S,R,b,_,T,M,C)},m)}{let f=n.elev,h=f.z+2.2/2;for(let m of[-1,1])i.geo("steel",Tn(.4,2.9,.3),dn(f.x+m*.9,2.9/2,h+.02),[.6,.6,.6]),i.geo("steel",Tn(.36,2.3,.06),dn(f.x+m*.85,1.15,h-.16)),i.geo("steel",mr(.02,.02,2.2-.3,8),dn(f.x+m*1.02,1,f.z,Math.PI/2));i.geo("steel",Tn(2.2,2.9-2.3,.3),dn(f.x,2.3+(2.9-2.3)/2,h+.02),[.6,.6,.6]),a.sign=du("V\xDDTAH","#7dffb0"),a.sign.position.set(f.x,2.55,h+.185),t.add(a.sign)}i.build(t,e);let d=n.lamps.length,p=new nr(new Kt(1.15,.035,.07),new Sn,d),g=new nr(new Kt(1.25,.05,.2),e.steel.clone(),d);g.material.vertexColors=!1,n.lamps.forEach((f,h)=>{let m=f.ax?0:Math.PI/2;p.setMatrixAt(h,dn(f.x,2.9-.085,f.z,0,m)),g.setMatrixAt(h,dn(f.x,2.9-.035,f.z,0,m)),p.setColorAt(h,new We(0,0,0))}),p.frustumCulled=g.frustumCulled=!1,t.add(p,g),a.tube=p;let x=new fi(1,1);for(let f of n.decals){let h=new dt(x,e.blood[f.w>=0?2+(f.k&1):f.k&1]);if(f.w<0)h.rotation.set(-Math.PI/2,0,f.a),h.position.set(f.x,.006,f.z);else{let[m,v]=In[f.w];h.position.set(f.x+m*(2.2/2-.012),f.oy,f.z+v*(2.2/2-.012)),h.rotation.y=Math.atan2(-m,-v)}h.scale.setScalar(f.s),h.receiveShadow=!0,h.renderOrder=1,t.add(h)}if(n.mod==="flood"){let f=new dt(new fi(s*2.2,s*2.2),new qt({color:725520,roughness:.05,metalness:.2,transparent:!0,opacity:.72,normalMap:e.concrete.normalMap.clone(),normalScale:new Oe(.35,.35)}));f.material.normalMap.repeat.set(s,s),f.material.normalMap.needsUpdate=!0,f.rotation.x=-Math.PI/2,f.position.set(s*2.2/2,.07,s*2.2/2),f.receiveShadow=!0,t.add(f),a.water=f}for(let f of n.items){let h=pu(f.type,e);h.position.set(f.x,f.y,f.z),h.rotation.y=f.ry,t.add(h),a.items.push(h)}for(let f of n.nodes){let h=a1(f.type,e,n);h.position.set(f.x,0,f.z),h.rotation.y=f.ry,t.add(h),a.nodes.push(h)}return t.traverse(f=>{f.isMesh&&!f.matrixAutoUpdate&&f.updateMatrix()}),a.dispose=()=>{t.traverse(f=>{f.geometry&&f.geometry!==x&&f.geometry.dispose()}),t.removeFromParent()},a}function du(n,e,t=.7){let i=document.createElement("canvas");i.width=256,i.height=64;let s=i.getContext("2d");s.font="600 44px Bahnschrift, Arial Narrow, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(n,128,34);let r=new xs(i);return r.colorSpace=an,new dt(new fi(t,t/4),new Sn({map:r,transparent:!0,depthWrite:!1}))}var nn=(n,e,t=0,i=0,s=0,r=0,o=0,a=0)=>{let c=new dt(n,e);return c.position.set(t,i,s),c.rotation.set(r,o,a),c.castShadow=c.receiveShadow=!0,c},En=(n,e=.5,t=0,i=0,s=1)=>new qt({color:n,roughness:e,metalness:t,emissive:i,emissiveIntensity:s});function pu(n){let e=new Zt,t=(s,r,o,a=0,c=14)=>{let l=nn(new Ot(s,s,r,c),o,0,a,0);return e.add(l),l},i=s=>e.children.forEach(r=>{let o=r.position.y;r.position.set(o,s,0),r.rotation.z=Math.PI/2});if(n==="fuse"&&(t(.045,.16,En(14208432,.3,0,16752688,.12)),t(.05,.04,En(11563066,.25,.9),.09),t(.05,.04,En(11563066,.25,.9),-.09),i(.05)),n==="battery")for(let s of[-.03,.03]){let r=nn(new Ot(.022,.022,.09,12),En(1845792,.4,.3,2162528,.04),0,.024,s,0,0,Math.PI/2),o=nn(new Ot(.0225,.0225,.03,12),En(12615728,.3,.8),.035,.024,s,0,0,Math.PI/2);e.add(r,o)}if(n==="medkit"&&e.add(nn(new wo(.3,.11,.2,3,.02),En(12170404,.5),0,.055,0),nn(new Kt(.11,.004,.035),En(10490896,.5,0,16719888,.15),0,.112,0),nn(new Kt(.035,.004,.11),En(10490896,.5,0,16719888,.15),0,.112,0)),n==="flare"&&(t(.018,.2,En(10230290,.55,0,16719888,.1)),t(.02,.03,En(2236962,.6),.11),i(.02)),n==="bottle"){let s=new qt({color:2047270,roughness:.08,transparent:!0,opacity:.75});e.add(nn(new eo([[0,0],[.036,0],[.038,.02],[.038,.15],[.014,.2],[.014,.26],[.017,.265]].map(r=>new Oe(...r)),16),s))}return n==="file"&&e.add(nn(new Kt(.23,.015,.31),En(9072450,.8,0,16760928,.035),0,.008,0),nn(new Kt(.21,.012,.29),En(12103834,.9),.01,.02,.005,0,.06)),e}function a1(n,e,t){let i=new Zt,s=r=>{let o=e[r].clone();return o.vertexColors=!1,o};if(n==="panel"){i.add(nn(new Kt(.9,1.2,.16),s("metal"),0,1.4,0)),i.add(nn(new Kt(.74,1,.02),En(1315855,.7),0,1.4,.075)),i.slots=[];for(let r=0;r<t.need;r++){let o=-.24+r%3*.24,a=1.62-(r/3|0)*.36;i.add(nn(new Kt(.13,.24,.03),s("steel"),o,a,.09));let c=nn(new Ot(.035,.035,.18,12),En(14208432,.3,0,16752688,1.6),o,a,.13);c.visible=!1,i.add(c),i.slots.push(c)}}if(n==="valve"){i.add(nn(new Ot(.09,.09,2.9,14),s("metal"),0,2.9/2,0)),i.add(nn(new Ot(.12,.12,.12,14),s("steel"),0,1.25,0)),i.add(nn(new Ot(.03,.03,.22,10),s("steel"),0,1.25,.12,Math.PI/2));let r=new Zt,o=En(9182226,.45,.4,16719888,.06);r.add(nn(new Ei(.17,.018,10,28),o));for(let a=0;a<3;a++)r.add(nn(new Ot(.011,.011,.33,8),o,0,0,0,0,0,a*Math.PI/3));r.position.set(0,1.25,.22),i.add(r),i.wheel=r}if(n==="candle"){let r=En(12101768,.6,0,16744496,.05);i.fl=[];for(let a=0;a<7;a++){let c=a*2.4,l=a?.1+a*.028:0,u=.12+a*37%11*.017,d=Math.cos(c)*l,p=Math.sin(c)*l;i.add(nn(new Ot(.026,.031,u,10),r,d,u/2,p));let g=new dt(new di(.013,8,8),new Sn({color:new We(9,4.2,1.2)}));g.scale.y=2.3,g.position.set(d,u+.035,p),g.visible=!1,i.add(g),i.fl.push(g)}let o=new dt(new to(.5,.53,40),new qt({color:4851974,roughness:.3,side:2}));o.rotation.x=-Math.PI/2,o.position.y=.008,i.add(o)}return i}function c1(n,e,t,i,s){let r=Math.ceil((i[0]-t[0])/s)+1,o=Math.ceil((i[1]-t[1])/s)+1,a=Math.ceil((i[2]-t[2])/s)+1,c=new Float32Array(r*o*a).fill(9),l=(f,h,m)=>{let v=Math.max(m-Math.abs(f-h),0)/m;return Math.min(f,h)-v*v*m*.25};for(let f of n){let[h,m,v]=f.a,[A,S,R]=f.b,b=Math.max(f.ra,f.rb)*(f.sz>1?f.sz:1)+.1,_=A-h,T=S-m,M=R-v,C=_*_+T*T+M*M||1e-9,D=[Math.min(h,A)-b,Math.min(m,S)-b,Math.min(v,R)-b],P=[Math.max(h,A)+b,Math.max(m,S)+b,Math.max(v,R)+b],I=(N,O,V)=>Math.max(0,Math.min(V-1,Math.round((N-t[O])/s)));for(let N=I(D[2],2,a);N<=I(P[2],2,a);N++)for(let O=I(D[1],1,o);O<=I(P[1],1,o);O++)for(let V=I(D[0],0,r);V<=I(P[0],0,r);V++){let H=t[0]+V*s-h,j=t[1]+O*s-m,G=t[2]+N*s-v,Z=Math.max(0,Math.min(1,(H*_+j*T+G*M)/C)),Y=H-_*Z,re=j-T*Z,Pe=(G-M*Z)/(f.sz||1),J=(Math.sqrt(Y*Y+re*re+Pe*Pe)-(f.ra+(f.rb-f.ra)*Z))*(f.sz<1?f.sz:1),de=(N*o+O)*r+V;c[de]=l(c[de],J,f.k||.05)}}for(let f of e){let h=f.r*1.6+.05;for(let m=0;m<a;m++){let v=t[2]+m*s-f.p[2];if(!(Math.abs(v)>h))for(let A=0;A<o;A++){let S=t[1]+A*s-f.p[1];if(!(Math.abs(S)>h*1.6))for(let R=0;R<r;R++){let b=t[0]+R*s-f.p[0];if(Math.abs(b)>h*1.6)continue;let _=(m*o+A)*r+R,T=Math.hypot(b/(f.sx||1),S/(f.sy||1),v)-f.r;c[_]=-l(-c[_],T,.02)}}}}let u=[],d=new Int32Array(r*o*a).fill(-1),p=[],g=(f,h,m)=>(m*o+h)*r+f;for(let f=0;f<a-1;f++)for(let h=0;h<o-1;h++)for(let m=0;m<r-1;m++){let v=0;for(let _=0;_<8;_++)c[g(m+(_&1),h+(_>>1&1),f+(_>>2))]<0&&(v|=1<<_);if(!v||v===255)continue;let A=0,S=0,R=0,b=0;for(let _=0;_<8;_++)for(let T of[1,2,4]){if(_&T)continue;let M=_|T;if((v>>_&1)===(v>>M&1))continue;let C=c[g(m+(_&1),h+(_>>1&1),f+(_>>2))],D=c[g(m+(M&1),h+(M>>1&1),f+(M>>2))],P=C/(C-D);A+=(_&1)+(T===1?P:0),S+=(_>>1&1)+(T===2?P:0),R+=(_>>2)+(T===4?P:0),b++}d[g(m,h,f)]=u.length/3,u.push(t[0]+(m+A/b)*s,t[1]+(h+S/b)*s,t[2]+(f+R/b)*s)}let x=(f,h,m,v,A)=>{f<0||h<0||m<0||v<0||(A?p.push(f,h,m,f,m,v):p.push(f,m,h,f,v,m))};for(let f=1;f<a-1;f++)for(let h=1;h<o-1;h++)for(let m=1;m<r-1;m++){let v=c[g(m,h,f)]<0;v!==c[g(m+1,h,f)]<0&&x(d[g(m,h-1,f-1)],d[g(m,h,f-1)],d[g(m,h,f)],d[g(m,h-1,f)],v),v!==c[g(m,h+1,f)]<0&&x(d[g(m-1,h,f-1)],d[g(m-1,h,f)],d[g(m,h,f)],d[g(m,h,f-1)],v),v!==c[g(m,h,f+1)]<0&&x(d[g(m-1,h-1,f)],d[g(m,h-1,f)],d[g(m,h,f)],d[g(m-1,h,f)],v)}return{P:u,I:p}}var l1={listener:{h:2.12,sh:.2,arm:1.02,leg:1.02,th:.78,head:.105,chest:.135,belly:.085,hand:.2,neck:.16,ribs:1,col:[.5,.41,.35],rough:.42,bump:1},doll:{h:1.72,sh:.165,arm:.68,leg:.8,th:.85,head:.105,chest:.105,belly:.08,hand:.12,neck:.1,skirt:1,col:[.68,.64,.58],rough:.2,bump:.12,por:1},crawler:{h:1.7,sh:.19,arm:.92,leg:.9,th:.68,head:.1,chest:.125,belly:.07,hand:.19,neck:.14,ribs:1,col:[.3,.29,.29],rough:.3,bump:1.2},moth:{h:2,sh:.18,arm:1.05,leg:.85,th:.6,head:.095,chest:.12,belly:.07,hand:.24,neck:.13,ribs:1,col:[.15,.145,.16],rough:.6,bump:1.4},orderly:{h:2.18,sh:.3,arm:.92,leg:.98,th:1.6,head:.15,chest:.23,belly:.24,hand:.14,neck:.1,sack:1,col:[.42,.34,.28],rough:.6,bump:.7},human:{h:1.78,sh:.19,arm:.7,leg:.86,th:1.2,head:.108,chest:.15,belly:.13,hand:.11,neck:.09,cloth:1,col:[.4,.3,.24],rough:.75,bump:.5}},rm={};function h1(n){let e=l1[n],t=[],i=[],s=[],r=(P,I,N,O,V)=>(t.push({n:P,p:I,x:N,y:O,z:V}),P),o=(P,I,N,O,V=O,H,j)=>i.push({bone:P,a:I,b:N,ra:O,rb:V,k:H,sz:j}),a=P=>{P(1,"L"),P(-1,"R")},c=e.leg+.06,l=e.h-c-e.neck-e.head*2.4,u=c+l*.62,d=c+l*.95,p=c+l+0,g=p+e.neck,x=e.th,f=e.head;if(r("hips",null,0,c,0),r("spine","hips",0,c+l*.3,0),r("chest","spine",0,u,-.01),r("neck","chest",0,p,-.01),r("head","neck",0,g,.02),o("hips",[-.07*Math.sqrt(x),c,0],[.07*Math.sqrt(x),c,0],e.belly*1.05),o("spine",[0,c+.04,0],[0,u-.06,0],e.belly,e.belly*.95,.08),o("chest",[0,u,0],[0,d-.05,-.01],e.chest,e.chest*.9,.09,.8),a(P=>o("chest",[P*e.chest*.45,u+.02,0],[P*e.sh*.7,d-.04,-.01],e.chest*.72,e.chest*.55,.06,.85)),e.ribs)for(let P=0;P<5;P++)a(I=>{let N=u-.09+P*.052,O=e.chest*(1.12-P*.03);o("chest",[I*O*1.02,N+.02,-.02],[I*O*.55,N-.012,e.chest*.86],.0095,.0095,.022)});if(e.ribs)for(let P=0;P<9;P++)o(P<4?"spine":"chest",[0,c+.06+P*l*.1,-e.belly*(P<4?1:1.25)],[0,c+.075+P*l*.1,-e.belly*(P<4?1.15:1.45)],.013,.01,.025);a(P=>o("chest",[P*.03,d+.01,.05],[P*e.sh,d+.015,0],.017*Math.sqrt(x),.02*Math.sqrt(x),.04)),o("neck",[0,d-.02,-.02],[0,g+.02,.01],.044*Math.sqrt(x)+(e.sack?.06:0),.038*Math.sqrt(x)+(e.sack?.05:0),.05);let h=g+f*1.05,m=.035;if(o("head",[0,h+f*.15,m-f*.12],[0,h+f*.1,m+f*.06],f*.95,f*.86,.04),o("head",[0,h-f*.5,m+f*.2],[0,h-f*.85,m+f*.42],f*.6,f*.42,.05),e.sack||(a(P=>o("head",[P*f*.55,h-f*.12,m+f*.62],[P*f*.75,h-f*.02,m+f*.2],f*.16,f*.14,.035)),o("head",[0,h+f*.12,m+f*.84],[0,h-f*.22,m+f*1.02],f*.09,f*.15,.03),a(P=>o("head",[P*f*.12,h+f*.22,m+f*.82],[P*f*.62,h+f*.2,m+f*.66],f*.12,f*.1,.03))),n==="listener"?(s.push({p:[0,h-f*.62,m+f*1],r:f*.42,sx:.85,sy:1.75}),a(P=>s.push({p:[P*f*.36,h+f*.04,m+f*1.06],r:f*.16,sx:1.2})),a(P=>o("head",[P*f*.92,h+f*.25,m-f*.1],[P*f*1.35,h+f*.75,m-f*.5],f*.2,f*.1,.03,.5))):!e.sack&&n!=="human"?(a(P=>s.push({p:[P*f*.37,h+f*.02,m+f*.95],r:f*(n==="doll"?.2:.25),sx:1.1})),s.push({p:[0,h-f*.68,m+f*1],r:f*(n==="doll"?.12:.27),sx:n==="doll"?2.1:1.35,sy:n==="doll"?.6:1.2})):n==="human"&&o("head",[0,h+f*.3,m-f*.15],[0,h+f*.32,m],f*1.08,f*.98,.015),e.sack&&(o("head",[0,h+f*.5,m-.02],[0,h-f*.8,m+.02],f*.85,f*1.12,.05),o("head",[-.05,g-.02,.02],[.05,g-.02,.02],f*.85,f*.85,.03),a(P=>s.push({p:[P*f*.4,h+f*.15,m+f*1.08],r:f*.15,sy:1.2})),s.push({p:[0,h-f*.55,m+f*1.22],r:f*.13,sx:3})),a((P,I)=>{let O=P*e.sh,V=e.arm*.48,H=e.arm-V,j=Math.sin(.5)*P,G=-Math.cos(.5),Z=[O+j*V,d+G*V,0],Y=[Z[0]+j*H,Z[1]+G*H,0],re=.036*x;r("ua"+I,"chest",O,d,0),r("la"+I,"ua"+I,...Z),r("ha"+I,"la"+I,...Y),o("ua"+I,[O,d,0],[O+j*.1,d+G*.1,0],re*1.45,re*1.2,.06),o("ua"+I,[O,d,0],Z,re*1.1,re*.85,.04),o("la"+I,Z,[Z[0]+j*H*.35,Z[1]+G*H*.35,0],re*.95,re*1,.03),o("la"+I,Z,Y,re*.95,re*.62,.03);let Pe=e.hand,J=-G*P,de=j*P;o("ha"+I,Y,[Y[0]+j*Pe*.4,Y[1]+G*Pe*.4,0],.024*Math.sqrt(x),.03*Math.sqrt(x),.02,1.3);for(let Ye=0;Ye<4;Ye++){let Ct=(Ye-1.5)*.021*Math.sqrt(x),Xe=[Y[0]+j*Pe*.42,Y[1]+G*Pe*.42,Ct],U=[Y[0]+j*Pe*.78+(n==="human"?0:J*.012*P),Y[1]+G*Pe*.78,Ct*1.3+.004],ee=[U[0]+j*Pe*.42-J*P*.015,U[1]+G*Pe*.42,Ct*1.45+.012];o("ha"+I,Xe,U,.0105,.0095,.01),o("ha"+I,U,ee,.0095,.0062,.008)}o("ha"+I,[Y[0]+j*Pe*.1,Y[1]+G*Pe*.1,.02],[Y[0]+j*Pe*.5,Y[1]+G*Pe*.5,.062],.012,.008,.012);let fe=P*.085*Math.max(1,Math.sqrt(x)*.95),Ie=.06+e.leg*.5,ue=.052*x;r("ul"+I,"hips",fe,c-.01,0),r("ll"+I,"ul"+I,fe,Ie,.01),r("fo"+I,"ll"+I,fe,.07,0),o("ul"+I,[fe,c-.03,0],[fe,Ie,.01],ue*1.25,ue*.8,.05),o("ll"+I,[fe,Ie+.01,.018],[fe,Ie-.02,.016],ue*.85,ue*.8,.03),o("ll"+I,[fe,Ie,.01],[fe,Ie-.14,-.012],ue*.75,ue*.85,.03),o("ll"+I,[fe,Ie-.1,-.008],[fe,.08,0],ue*.8,ue*.5,.03),o("fo"+I,[fe,.05,-.03],[fe,.035,.13],.034,.026,.03),n==="human"&&o("fo"+I,[fe,.05,-.03],[fe,.045,.15],.05,.045,.03)}),e.skirt)for(let P=0;P<26;P++){let I=P/26*6.283,N=Math.cos(I),O=Math.sin(I),V=P%2?1:.88;o("hips",[N*.07,c+.1,O*.06],[N*.235*V,.3+Math.sin(P*5)*.03,O*.22*V],.034,.03,.035)}e.cloth&&(o("chest",[0,c+.05,0],[0,d-.06,-.01],.15,.16,.05,.82),a((P,I)=>{}),o("chest",[0,u-.1,-.17],[0,d-.06,-.17],.085,.085,.025));let v=n==="orderly"?.018:.0135,A=e.sh+e.arm*.55+e.hand+.08,{P:S,I:R}=c1(i,s,[-A,-.02,-.34],[A,e.h+.22,.36],v),b=S.length/3,_=new Uint16Array(b*4),T=new Float32Array(b*4),M=new Float32Array(b*3),C=Object.fromEntries(t.map((P,I)=>[P.n,I]));for(let P=0;P<b;P++){let I=S[P*3],N=S[P*3+1],O=S[P*3+2],V=new Map;for(let Y of i){let re=[Y.b[0]-Y.a[0],Y.b[1]-Y.a[1],Y.b[2]-Y.a[2]],Pe=re[0]**2+re[1]**2+re[2]**2||1e-9,J=Math.max(0,Math.min(1,((I-Y.a[0])*re[0]+(N-Y.a[1])*re[1]+(O-Y.a[2])*re[2])/Pe)),de=Math.max(0,Math.hypot(I-Y.a[0]-re[0]*J,N-Y.a[1]-re[1]*J,O-Y.a[2]-re[2]*J)-(Y.ra+(Y.rb-Y.ra)*J)),fe=1/(de+.012)**4,Ie=C[Y.bone];V.get(Ie)>fe||V.set(Ie,fe)}let H=[...V].sort((Y,re)=>re[1]-Y[1]).slice(0,4),j=H.reduce((Y,re)=>Y+re[1],0);H.forEach(([Y,re],Pe)=>{_[P*4+Pe]=Y,T[P*4+Pe]=re/j});let G=[...e.col],Z=1;for(let Y of s){let re=Math.hypot((I-Y.p[0])/(Y.sx||1),(N-Y.p[1])/(Y.sy||1),O-Y.p[2])/Y.r;if(re<1.75){let Pe=Math.max(0,Math.min(1,(re-.95)/.7));Z*=.03+.97*Pe,n!=="doll"&&n!=="orderly"&&(G[1]*=.6+.4*Pe,G[2]*=.55+.45*Pe)}}if(e.skirt&&N<d+0&&N>.28&&Math.abs(I)<.3+0&&[...V.keys()].length&&!/^[lhu][ae]/.test(t[H[0][0]].n)&&!/a[LR]/.test(t[H[0][0]].n)&&(G=[.36,.34,.29],Math.sin(I*19+N*7)*Math.sin(N*13-I*5)>.45&&(G=[.2,.05,.035])),e.sack){let Y=t[H[0][0]].n;Y==="head"||Y==="neck"?G=[.3,.25,.17]:O>.02&&N>.5&&N<d&&Math.abs(I)<.33&&!/a[LR]|h[a]/.test(Y)?(G=[.36,.35,.31],Math.sin(I*11+1)*Math.sin(N*7)+Math.sin(I*23+N*17)*.3>.3&&(G=[.2,.03,.02])):/^ul|^ll|^fo|hips/.test(Y)?G=[.1,.1,.11]:/^ua|chest|spine/.test(Y)&&(G=[.24,.27,.26])}if(e.cloth){let Y=t[H[0][0]].n;Y==="head"?(N>h+f*.12||O<m)&&(G=[.05,.05,.055]):/^h/.test(Y)&&Y!=="hips"?G=[.06,.055,.05]:/^fo/.test(Y)?G=[.04,.035,.03]:/^ul|^ll|hips/.test(Y)?G=[.09,.1,.12]:G=[-1,-1,-1]}if(n==="listener"||n==="crawler"){let Y=t[H[0][0]].n;/^ha/.test(Y)&&(G[0]*=.5,G[1]*=.35,G[2]*=.32),Y==="head"&&N<h-f*.5&&(G[0]*=.8,G[1]*=.5,G[2]*=.45)}M.set(G[0]<0?G:G.map(Y=>Math.max(.006,Y*Y*1.05)*Z),P*3)}let D=new Nt;return D.setAttribute("position",new ot(S,3)),D.setAttribute("rest",new ot(S.slice(),3)),D.setAttribute("color",new un(M,3)),D.setAttribute("skinIndex",new un(_,4)),D.setAttribute("skinWeight",new un(T,4)),D.setIndex(R),D.computeVertexNormals(),{g:D,B:t,s:e,hy:h,hr:f,hz:m,hip:c}}function u1(n,e={}){let t=new qt({vertexColors:!0,roughness:n.rough,metalness:0,...e});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rest; varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=rest;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; float hB; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float nA=n3(vRest*11.),nB=n3(vRest*38.),nC=n3(vRest*130.); float vein=1.-smoothstep(.0,.06,abs(n3(vRest*vec3(15.,9.,15.)+nA*1.5)-.5));
${n.por?"float cr=1.-smoothstep(.0,.014,abs(n3(vRest*8.+nB*.25)-.5)); diffuseColor.rgb*=(.85+.2*nA)*(1.-cr*.85); hB=-cr*.004; float dA=smoothstep(.55,.8,nA); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.45,.36,.25),dA*.7);":`diffuseColor.rgb*=.5+.55*nA+.45*nB; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.35,.4),vein*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.012,.008),smoothstep(.72,.8,nA*.75+nB*.25)*.8); hB=(nB*.006+nC*.0016+vein*.002)*${n.bump.toFixed(2)};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(nB-.5)*.35,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1)*faceDirection;vec3 gr=sign(dt)*(dFdx(hB)*R1+dFdy(hB)*R2);normal=normalize(abs(dt)*normal-gr);}`)},t.customProgramCacheKey=()=>"skin"+(n.por?"p":n.bump),t}var Ro={};function mu(n){rm[n]||=h1(n)}function Po(n,e){mu(n);let t=rm[n],i=new Zt,s={},r=t.B.map(x=>{let f=new tr;f.name=x.n,s[x.n]=f;let h=x.p&&t.B.find(m=>m.n===x.p);return f.position.set(x.x-(h?h.x:0),x.y-(h?h.y:0),x.z-(h?h.z:0)),h&&s[x.p].add(f),f}),o=t.g;if(e){o=t.g.clone();let x=o.attributes.color,f=new We(e);for(let h=0;h<x.count;h++)x.getX(h)<0&&x.setXYZ(h,f.r,f.g,f.b)}let a=new qr(o,Ro[n]||=u1(t.s,n==="moth"?{side:Dn}:{}));a.add(s.hips),a.updateMatrixWorld(!0),a.bind(new Yr(r)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a);let c=s.head,l=t.B.find(x=>x.n==="head"),u=(x,f,h,m,v,A=0,S=0)=>{let R=new dt(x,f);return R.position.set(h,m-l.y,v-l.z),R.rotation.set(A,0,S),c.add(R),R},{hy:d,hr:p,hz:g}=t;if(n==="listener"||n==="crawler"){let x=Ro.teeth||=new qt({color:9273696,roughness:.25}),f=new ir(p*.05,p*.3,5),h=n==="listener",m=p*(h?.32:.3),v=p*(h?.62:.28);for(let A=0;A<18;A++){let S=A/18*6.283;Math.abs(Math.sin(S))<.3||u(f,x,Math.cos(S)*m,d-p*.64+Math.sin(S)*v,g+p*(h?.84:.92)-Math.abs(Math.sin(S))*p*.1,0,S+Math.PI/2)}}if(n==="crawler"||n==="moth"||n==="orderly"){let x={crawler:[2.2,2.1,1.5],moth:[3.5,3.8,4.5],orderly:[2.2,.5,.1]}[n];i.eyes=[-1,1].map(f=>u(new di(p*(n==="crawler"?.1:.055),10,10),new Sn({color:new We(...x)}),f*p*(n==="orderly"?.4:.37),d+p*(n==="orderly"?.15:.02),g+p*(n==="orderly"?1:.78)))}if(n==="doll"){let x=Ro.hair||=new qt({color:723208,roughness:.5,side:2});for(let h=0;h<46;h++){let m=-2.5+h/45*5,v=p*(1+h%3*.05),A=.3+h*7%5*.04,S=new Ot(.012,.003,A,5);S.translate(0,-A/2,0);let R=u(S,x,Math.sin(m)*v*.9,d+p*.55,g-p*.1-Math.cos(m)*v*.85);R.rotation.set(-Math.cos(m)*.12,0,Math.sin(m)*.1),R.castShadow=!0}let f=u(new di(p*1.06,20,12,0,6.3,0,1.35),x,0,d+p*.15,g-p*.1,-.35);f.castShadow=!0}if(n==="moth"){let x=Ro.shroud||=(()=>{let f=new qt({color:789518,roughness:.9,side:2});return f.userData.t={value:0},f.onBeforeCompile=h=>{h.uniforms.uT=f.userData.t,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv; float k=1.-uv.y; transformed.z+=sin(uT*2.3+k*5.+position.x*9.)*.13*k; transformed.x+=sin(uT*1.7+k*4.+position.z*7.)*.09*k;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU; float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(nn(vU*vec2(9.,5.))*.6+nn(vU*vec2(34.,14.))*.4+vU.y*.62<.5+pow(abs(vU.x-.5)*2.,2.)*.62+smoothstep(.82,1.,vU.y)*.4) discard;`)},f})();for(let f=0;f<9;f++){let h=f/9*6.283,m=new fi(.42,1.5,6,18);m.translate(0,-.75,.1);let v=new dt(m,x);v.position.y=.12,v.rotation.y=h,v.rotation.x=.1,v.castShadow=!0,s[f%2?"chest":"spine"].add(v)}["ulL","ulR"].forEach(f=>s[f].scale.setScalar(.01))}if(n==="orderly"){let x=new Zt,f=new qt({color:2762016,roughness:.5,metalness:.8}),h=(A,S)=>{let R=new dt(A,f);R.position.y=S,x.add(R)};h(new Ot(.07,.08,.04,12),-.34),h(new ir(.08,.07,12),-.1),h(new Ei(.05,.006,6,16),-.03);for(let A=0;A<4;A++){let S=new dt(new Ot(.005,.005,.2,5),f);S.position.set(Math.cos(A*1.57)*.062,-.22,Math.sin(A*1.57)*.062),x.add(S)}let m=new dt(new di(.028,10,10),new Sn({color:new We(12,3.2,.7)}));m.scale.y=1.5,m.position.y=-.24,x.add(m);let v=new Zt;v.position.set(-.07,-.12,0),v.add(x),s.haR.add(v),i.lantern=m,i.lanG=x}return i.b=s,i.type=n,i.hipY=t.hip,i.ph=Math.random()*9,i.dist=0,i.pose=0,i.crouch=0,i}var xr=.42;function Io(n,e,t,i,s){let r=n.b,o=(x,f,h=0,m=0)=>r[x].rotation.set(f,h,m),a=Math.sin,c=n.type;n.dist+=i*e,n.sp=(n.sp||0)+(i-(n.sp||0))*Math.min(1,e*8);let l=Math.min(1,n.sp/3.8),u=Math.min(1,n.sp/.8),d=n.dist*(c==="orderly"?3.3:3.6-l*.9)+n.ph,p=a(t*1.6+n.ph),g=(x,f)=>{for(let[h,m]of[["L",0],["R",Math.PI]]){let v=a(d+m);o("ul"+h,-v*x-f*.15-.05*u),o("ll"+h,.06+Math.max(0,a(d+m-1.9+Math.PI))*f+.1*u),o("fo"+h,v*.2*u)}};if(c==="human"){let x=n.crouch+=((n.cr?1:0)-n.crouch)*Math.min(1,e*9),f=n.down=(n.down||0)+((n.dn?1:0)-(n.down||0))*Math.min(1,e*5);if(g((.45+.35*l)*u,(.6+.7*l)*u),x>.01)for(let h of"LR")r["ul"+h].rotation.x-=1.15*x,r["ll"+h].rotation.x+=1.9*x,r["fo"+h].rotation.x-=.75*x;n.children[0].position.y=-.36*x+Math.abs(a(d))*.03*u,o("spine",.1*l+.35*x,0,a(d)*.03*u),o("chest",.05*p*.3,a(d)*.1*u),o("neck",-.1*x),o("head",(n.pitch||0)*-.6-.2*x),o("uaL",-a(d+Math.PI)*.5*u,0,-xr),o("laL",-.3-.7*l),o("uaR",-1-(n.pitch||0)*.9,.25,xr*.7),o("laR",-.75),o("haR",.1),n.children[0].rotation.x=-f*1.5,n.children[0].position.y+=f*.16;return}if(c==="listener"){let x=s===2?1:0;n.hunt=(n.hunt||0)+(x-(n.hunt||0))*Math.min(1,e*5);let f=n.hunt,h=a(t*23)*a(t*1.7+n.ph)>.75?a(t*61)*.22:0;g((.42+.35*l)*u,(.65+.6*l)*u),n.children[0].position.y=-.07-.06*f+Math.abs(a(d))*.04*u,o("hips",.06),o("spine",.22+.28*f+p*.02,a(d)*.06),o("chest",.2+.14*f,-a(d)*.1*u,h*.3),o("neck",.1-.1*f,a(t*.7+n.ph)*.4*(1-f),a(t*.9)*.25),o("head",-.32-.3*f+h,a(t*1.1+n.ph)*.5*(1-f),a(t*.53)*.45+h);for(let[m,v]of[["L",1],["R",-1]])o("ua"+m,-.15-1.1*f+a(d*v)*.25*u,0,v*(-xr+.12+.1*f)),o("la"+m,-.35-.5*f+a(t*2.1+v)*.06),o("ha"+m,.25+a(t*3+v)*.1,0,v*h);return}if(c==="doll"){let x=Math.floor(n.dist/.85)+(n.seed||0),f=m=>{let v=Math.sin(x*127.1+m*311.7)*43758.5;return(v-Math.floor(v))*2-1};if(n.pose===x&&!n.scare)return;n.pose=x;let h=n.near?1:0;for(let[m,v,A]of[["L",1,1],["R",-1,2]]){let S=f(A*7);o("ul"+m,-.35*S*v*(x%2?1:-1)),o("ll"+m,.15+Math.abs(f(A*9))*.35),o("ua"+m,h?-1.45+f(A)*.2:-.5-f(A)*.9,0,v*(-xr+Math.abs(f(A+3))*.5)),o("la"+m,-.25-Math.abs(f(A+5))*1.2),o("ha"+m,.3*f(A+8),0,f(A+4)*.4)}o("spine",.12+f(11)*.14,f(12)*.2,f(13)*.12),o("chest",.05,f(14)*.2),o("neck",.05,f(15)*.2,f(16)*.3),o("head",-.1+f(17)*.15,f(18)*.3,f(19)*.55);return}if(c==="crawler"){let x=1-(n.stand||0);n.children[0].position.set(0,.5-n.hipY+Math.abs(a(d*1.6))*.04*u,-.35);let f=d*1.7;o("hips",1.38,a(f)*.08,a(f)*.05),o("spine",.12+p*.02,0,a(f)*.12*u),o("chest",.1,0,-a(f)*.15*u),o("neck",-.55),o("head",-.75,a(t*3.1+n.ph)*.25,a(t*7)*a(t*.9)>.6?a(t*47)*.3:a(t*.8)*.3);for(let[h,m,v]of[["L",1,0],["R",-1,Math.PI]]){let A=a(f+v)*u,S=Math.max(0,Math.cos(f+v))*u;o("ua"+h,-1.35-A*.5-S*.25,0,m*(.5+S*.15)),o("la"+h,-.25-S*.3,0,m*-.95),o("ha"+h,-.7,0,0);let R=-A,b=Math.max(0,Math.cos(f+v+Math.PI))*u;o("ul"+h,-1.75-R*.4-b*.3,0,m*.75),o("ll"+h,1.5+b*.5,0,0),o("fo"+h,.5)}return}if(c==="moth"){Ro.shroud.userData.t.value=t,n.children[0].position.y=.12+a(t*1.3+n.ph)*.09;let x=s===2?1:0;n.hunt=(n.hunt||0)+(x-(n.hunt||0))*Math.min(1,e*3);let f=n.hunt;o("hips",.15+.15*f),o("spine",.12,a(t*.6)*.1),o("chest",.14),o("neck",.12),o("head",-.15-.3*f+(a(t*31)*a(t*1.3)>.8?.25:0),a(t*.8)*.2,a(t*.47+n.ph)*.5);for(let[h,m]of[["L",1],["R",-1]])o("ua"+h,-.35-.95*f+a(t*1.1+m)*.12,0,m*(.05+a(t*.9+m)*.1)),o("la"+h,-.7+a(t*1.4+m)*.15),o("ha"+h,.5+a(t*2+m)*.2);return}if(c==="orderly"){let x=n.hunt=(n.hunt||0)+((s===2?1:0)-(n.hunt||0))*Math.min(1,e*4);g((.34+.25*l)*u,(.5+.5*l)*u),n.children[0].position.y=-.03+Math.abs(a(d))*.045*u,n.children[0].rotation.z=a(d)*.035*u,o("spine",.1+.14*x+p*.015,a(d)*.08*u),o("chest",.06,-a(d)*.1*u),o("neck",.1),o("head",.02-.1*x,s===2?0:a(t*.8+n.ph)*.5,a(t*.4)*.12),o("uaL",a(d)*.4*u-1.1*x,0,-xr+.22),o("laL",-.3-.4*x),o("uaR",-.55-.25*x,0,xr-.2),o("laR",-.75);let f=n.lanG;f&&(f.parent.rotation.set(1.3+.25*x,0,0),f.rotation.x=a(d*1)*.16*u,f.rotation.z=a(t*1.9)*.06)}}var nl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},f1=new rr(-1,1,1,-1,0,1),gu=class extends Nt{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},d1=new gu,Es=class{constructor(e){this._mesh=new dt(d1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var il={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var om={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _r=class n extends nl{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,o,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Wt(r,o,{type:fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Wt(r,o,{type:fn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=om;this.highPassUniforms=vo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vo.clone(il.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:il.vertexShader,fragmentShader:il.fragmentShader,premultipliedAlpha:!0,blending:ys,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Sn,this._fsQuad=new Es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new Xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_r.BlurDirectionX=new Oe(1,0);_r.BlurDirectionY=new Oe(0,1);var Pi=4,is=8,am="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",sl=class{constructor(e){let t=this.r=new Zc({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=_s,t.toneMapping=$n,t.info.autoReset=!1,this.scale=1,this.q=1;let i={type:fn};this.a=new Wt(4,4,{...i,samples:2,depthTexture:new ui(4,4)}),this.b=new Wt(4,4,{...i,depthBuffer:!1}),this.bloom=new _r(new Oe(4,4),.55,.75,.9),this.fog=new Es(new Xt({vertexShader:am,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},tD:{value:null},iP:{value:new it},cW:{value:new it},cam:{value:new z},res:{value:new Oe},t:{value:0},dens:{value:.02},pr:{value:1},ao:{value:1},sP:{value:Array.from({length:Pi},()=>new ft)},sD:{value:Array.from({length:Pi},()=>new ft)},sC:{value:Array.from({length:Pi},()=>new z)},pP:{value:Array.from({length:is},()=>new ft)},pC:{value:Array.from({length:is},()=>new z)}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tD; uniform mat4 iP,cW; uniform vec3 cam; uniform vec2 res; uniform float t,dens,pr,ao;
uniform vec4 sP[${Pi}],sD[${Pi}]; uniform vec3 sC[${Pi}]; uniform vec4 pP[${is}]; uniform vec3 pC[${is}];
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 vp(vec2 u){vec4 p=iP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return p.xyz/p.w;}
void main(){ vec3 c=texture2D(tC,vUv).rgb, P=vp(vUv); float d=length(P), j=hash(gl_FragCoord.xy+fract(t)*61.);
 if(ao>.5&&d<22.){ vec2 e=1./res; vec3 r=vp(vUv+vec2(e.x,0.))-P,l=P-vp(vUv-vec2(e.x,0.)),u=vp(vUv+vec2(0.,e.y))-P,b=P-vp(vUv-vec2(0.,e.y)); vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b)); float s=0.,R=.55/max(-P.z,.4); 
  for(int i=0;i<10;i++){float a=(float(i)+j)/10.,g=float(i)*2.4+j*6.283; vec2 o=vec2(cos(g),sin(g)*res.x/res.y)*a*R*.6; vec3 v=vp(vUv+o)-P; float q=dot(v,v); s+=max(0.,dot(N,v)-.02-.004*d)*max(0.,1.-q*1.8)/(q+.02);} c*=mix(1.,clamp(1.-s*.17,0.,1.),.95);}
 vec3 rd=normalize((cW*vec4(P,0.)).xyz); float D=min(d,26.); vec3 f=vec3(0.);
 for(int i=0;i<${Pi};i++){ if(sP[i].w<=0.)continue; float len=min(sP[i].w,16.); vec3 o=cam-sP[i].xyz; float mx=min(D,length(o)+len),st=mx/12.; float acc=0.; for(int k=0;k<12;k++){ vec3 p=o+rd*st*(float(k)+j); float l=length(p); if(l>len)continue; float ct=dot(p,sD[i].xyz)/max(l,.001); float cone=smoothstep(sD[i].w,mix(sD[i].w,1.,.75),ct); if(cone>0.){acc+=cone*cone/(1.+l*l*.35)*(.35+1.3*n3((p+sP[i].xyz)*2.2+vec3(t*.12,-t*.07,t*.05)));} } f+=sC[i]*acc*st; }
 for(int i=0;i<${is};i++){ if(pP[i].w<=0.)continue; vec3 o=pP[i].xyz-cam; float b=dot(o,rd),h=sqrt(max(dot(o,o)-b*b,.0))+.12; f+=pC[i]*pP[i].w*(atan((D-b)/h)-atan(-b/h))/h; }
 c=c*exp(-d*dens*1.6)+f*dens; gl_FragColor=vec4(max(c,0.),1.); }`})),this.fin=new Es(new Xt({vertexShader:am,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},t:{value:0},exp:{value:1},hurt:{value:0},fear:{value:0},fade:{value:0},lock:{value:0},asp:{value:1},gray:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform float t,exp,hurt,fear,fade,lock,asp,gray;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){ vec2 u=vUv-.5; float r2=dot(u,u); u*=1.+r2*(-.05-.04*fear); vec2 w=u+.5; w.x+=sin(w.y*24.+t*9.)*.0012*fear*fear+(h(vec2(floor(w.y*90.),floor(t*24.)))-.5)*.05*step(.93,h(vec2(floor(w.y*14.),floor(t*18.))))*hurt; vec2 o=u*(.0022+.006*fear+.012*hurt)*(r2*3.+.15);
 vec3 c=vec3(texture2D(tC,w+o).r,texture2D(tC,w).g,texture2D(tC,w-o).b)*exp; c=aces(c*1.1);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.86-gray*.8); c=mix(c*vec3(.93,1.,1.05),c*vec3(1.04,1.,.94),smoothstep(0.,.55,l));
 c*=1.-smoothstep(.12,.62,r2*(1.+.7*fear))*.85; c=mix(c,vec3(.32,.0,.0)*(l+.12),hurt*smoothstep(.02,.4,r2)); 
 c=pow(max(c,0.),vec3(1./2.2)); float g=h(gl_FragCoord.xy+fract(t*7.)*431.)-.5; c+=g*mix(.062,.02,smoothstep(0.,.6,l));
 if(lock>0.){vec2 q=(vUv-.5)*vec2(asp,1.); float s=0.; for(int i=0;i<6;i++){float y=.2-float(i)*.075; s=max(s,(1.-smoothstep(.012,.021,abs(q.y-y)))*(1.-smoothstep(.55,.585,abs(q.x))));} c*=mix(1.,s,lock);}
 gl_FragColor=vec4(c*(1.-fade),1.); }`})),this.resize()}resize(){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,1.5)*this.scale;this.r.setPixelRatio(1);let s=Math.max(4,e*i|0),r=Math.max(4,t*i|0);this.r.setSize(s,r,!1),this.a.setSize(s,r),this.b.setSize(s,r),this.bloom.setSize(s,r),this.fog.material.uniforms.res.value.set(s,r),this.fin.material.uniforms.asp.value=e/t}render(e,t,i,s){let r=this.r,o=this.fog.material.uniforms,a=this.fin.material.uniforms;r.info.reset(),r.setRenderTarget(this.a),r.clear(),r.render(e,t),o.tC.value=this.a.texture,o.tD.value=this.a.depthTexture,o.iP.value.copy(t.projectionMatrixInverse),o.cW.value.copy(t.matrixWorld),o.cam.value.setFromMatrixPosition(t.matrixWorld),o.t.value=i%100,o.ao.value=this.q,r.setRenderTarget(this.b),this.fog.render(r),this.bloom.render(r,null,this.b,s,!1),a.tC.value=this.b.texture,a.t.value=i%100,r.setRenderTarget(null),this.fin.render(r)}};var cm=`(()=>{var{sin:m,cos:i0,exp:j,PI:T,random:k,tanh:$,min:O,max:E,abs:S0,floor:a0,tan:w0}=Math,F=T*2,s=(t,o)=>t+k()*(o-t),a=t=>new Float32Array(E(1,t*44100|0)),U=t=>typeof t=="function"?t:()=>t,M=t=>{let o=a(t);for(let n=0;n<o.length;n++)o[n]=k()*2-1;return o},e=(t,o,n=1,r=0)=>{let c=r*44100|0,l=O(o.length,t.length-c);for(let f=0;f<l;f++)t[c+f]+=o[f]*n;return t},B=(t,o)=>{for(let n=0;n<t.length;n++)t[n]*=o(n/44100);return t},S=(t,o)=>{let n=0;for(let r=0;r<t.length;r++){let c=r/44100;for(;n<o.length-2&&c>o[n+1][0];)n++;let[l,f]=o[n],[u,p]=o[n+1],R=E(0,O(1,(c-l)/(u-l||1))),i=R*R*(3-2*R);t[r]*=f+(p-f)*i}return t},h0=(t,o,n=.001)=>B(t,r=>O(1,r/n)*j(-r/o));function e0(t,o,n,r=.7){let c=U(n),l=new Float32Array(t.length),f=0,u=0,p=0,R=1/r,i=0,h=0,A=0;for(let v=0;v<t.length;v++){v&15||(p=w0(T*O(.45,E(12,c(v/44100))/44100)),i=1/(1+p*(p+R)),h=p*i,A=p*h);let y=t[v]-u,N=i*f+h*y,K=u+h*f+A*y;f=2*N-f,u=2*K-u,l[v]=o==="lp"?K:o==="bp"?N*R:t[v]-R*N-K}return l}var w=(t,o,n)=>e0(t,"lp",o,n),x=(t,o,n)=>e0(t,"hp",o,n),q=(t,o,n)=>e0(t,"bp",o,n);function d(t,o,n=0){let r=new Float32Array(t.length+(n*44100|0));for(let[c,l,f]of o){if(c>44100*.45)continue;let u=j(-1/(l*44100)),p=2*u*i0(F*c/44100),R=u*u,i=f*(1-R)*6,h=0,A=0;for(let v=0;v<r.length;v++){let y=p*h-R*A+(v<t.length?t[v]:0)*i;A=h,h=y,r[v]+=y}}return r}var g=(t=.004)=>h0(M(t*5),t,2e-4),L=(t,o,n,r=1.4)=>Array.from({length:o},(c,l)=>[t*(1+l*s(.55,.75)*r+l*l*.035)*s(.97,1.03),n/(1+l*.22)*s(.6,1.2),s(.4,1)/(1+l*.12)]);function t0(t,o,n=.15,r=1){let c=a(t),l=U(o),f=U(r),u=0,p=1,R=0;for(let i=0;i<c.length;i++){let h=i/44100;if(R>0){R--;continue}if(u+=l(h)/44100*(1+(k()-.5)*n*6),u>=1){u-=1,p=.75*p+.25*s(.2,1.5);let A=p*f(h),v=s(6,22)|0;for(let y=0;y<v&&i+y<c.length;y++)c[i+y]+=A*(1-y/v)*(y&1?-.55:1)*s(.6,1);k()<n*.06&&(R=s(.004,.035)*44100)}}return c}var C=(t,o=s(0,99))=>n=>.5+.5*m(n*t+o)*i0(n*t*.617+o*2)*.7+.15*m(n*t*2.71+o*3);function I(t,{f0:o=110,jit:n=.02,rough:r=0,breath:c=.3,voice:l=1,form:f,drive:u=1,sub:p=0}){let R=a(t),i=U(o),h=U(r),A=U(c),v=U(l),y=0,N=0,K=0,X=1,Y=0;for(let H=0;H<R.length;H++){let D=H/44100,z=h(D);H&63||(N=N*.9+(k()-.5)*n),y+=i(D)*(1+N)/44100,y>=1&&(y-=1,K++,X=1-z*k()*.9,p&&K&1&&(X*=1-p));let G=y<.6?m(T*y/.6)**2*(y/.6):0,m0=G-(y>.55&&y<.62?.9:0);Y=Y*.3+(k()*2-1)*.7,R[H]=(m0*X*v(D)+Y*A(D)*(.45+.55*G))*1}let V=a(t);for(let[H,D,z]of f)e(V,q(R,H,D),z);if(u>1)for(let H=0;H<V.length;H++)V[H]=$(V[H]*u);return V}function b(t,o=.2){let n=0,r=0;for(let i=0;i<t.length;i++){let h=t[i];n=h-r+.9965*n,r=h,t[i]=n}let c=44100*.06|0,l=0,f=1e-9,u=1e-9;for(let i=0;i<t.length;i++)l+=t[i]*t[i],i>=c&&(l-=t[i-c]*t[i-c]),f=E(f,l/O(c,t.length)),u=E(u,S0(t[i]));let p=O(o/Math.sqrt(f),.98/u),R=O(t.length>>2,44100*.012|0);for(let i=0;i<t.length;i++)t[i]*=p;for(let i=0;i<R;i++)t[t.length-1-i]*=i/R;return t}var P=(t,o,n=1)=>{let r=a(o*5),c=0;for(let l=0;l<r.length;l++){let f=l/44100;c+=t*(1+1.1*j(-f/.012))/44100,r[l]=m(F*c)*j(-f/o)*O(1,f/.0015)*n}return r},_=(t,o,n=1800,r=6500)=>{let c=a(t+.02);for(let l=0;l<o;l++)e(c,d(g(4e-4),[[s(n,r),s(8e-4,.003),1]]),s(.1,1)**2,k()**1.4*t);return c},r0=(t,o,n)=>{let r=a(n*5),c=0;for(let l=0;l<r.length;l++){let f=l/44100;c+=t*(1+o*f/n)/44100,r[l]=m(F*c)*j(-f/n)*O(1,f/.001)}return r},W=()=>{let t=a(.16);return e(t,d(g(8e-4),[[1350,.012,1],[2870,.009,.8],[4300,.006,.6],[620,.016,.7]]),.8),e(t,d(g(9e-4),[[980,.014,1],[2210,.01,.8],[3900,.005,.5]]),1,.055),e(t,P(170,.018),.25,.056),t};function o0(t){let o=a(.42),n=t?.3:1,r=s(.065,.095),c=s(.92,1.08);e(o,P(78*c,.03),.95*n),e(o,w(g(.006),900*c),1.6*n),e(o,d(g(.0012),[[245*c,.018,1],[410*c,.013,.8],[830*c,.007,.55],[1650*c,.004,.35]]),.7*n);let l=S(q(M(.17),f=>1500+1800*f/.17,.8),[[0,0],[.03,.5],[.07,1],[.17,0]]);return e(o,l,t?.16:.1,.02),e(o,w(g(.005),1500),.55*n,r),e(o,d(g(.001),[[520*c,.009,1],[1300*c,.005,.6]]),.3*n,r),e(o,_(.17,t?16:26),t?.13:.2,.008),o}function R0(){let t=a(.75);e(t,S(w(M(.3),o=>2800*j(-o*7)+500),[[0,0],[.012,1],[.09,.4],[.3,0]]),.5);for(let o=0;o<34;o++)e(t,r0(s(380,1700),s(.1,.7),s(.006,.022)),s(.04,.22),.02+k()**1.8*.5);return e(t,P(90,.03),.5),t}function s0(t,o){let n=C(s(5,8)),r=C(s(9,14)),c=o?s(120,175):s(62,95),l=h=>{let A=h/t;return c*(.55+1.5*m(T*O(1,A*1.08))**.8*(.55+.75*n(h))+.25*r(h))},f=h=>{let A=h/t;return E(0,r(h)*1.5-.28)*O(1,A*14)*O(1,(1-A)*7)},u=t0(t,l,o?.05:.1,f),p=s(.93,1.08),i=d(u,(o?[[410,.03,.7],[905,.035,1],[1480,.03,.9],[2350,.024,.8],[3380,.015,.5],[4700,.01,.3]]:[[215,.012,.8],[398,.014,1],[640,.013,1],[985,.011,.85],[1480,.008,.6],[2260,.006,.45],[3300,.004,.25]]).map(h=>[h[0]*p,h[1],h[2]]),.15);return e(i,B(q(M(t),h=>l(h)*9,1.1),f),.035),i}var f0=t=>{let o=s(.95,1.25),n=a(o+.5);return e(n,b(W()),.55),e(n,b(s0(o,t)),.8,.13),e(n,P(68,.05),.12,o+.1),n},u0=t=>{let o=s(.4,.55),n=a(o+1);e(n,b(s0(o,t)),.5);let r=o-.02;return e(n,b(t?e(d(g(.002),L(150,14,.16),.7),P(62,.07),.8):e(d(g(.003),[[92,.05,1],[148,.04,.9],[236,.03,.7],[410,.018,.5],[760,.01,.3]],.3),P(70,.05),.7)),1,r),e(n,b(W()),.4,r+.02),n};function J(t,o){let n=t?o?.52:1.15:o?.68:1.5,r=M(n),c=t?.62:.24,l=s(1.5,2.4),f=C(s(26,40)),u=s(.95,1.06),p=a(n),R=t?[[h=>(560+260*h/n)*u,3,.55],[h=>(1450+420*h/n)*u,5.5,1.1],[2650*u,6,.6],[4e3*u,4,.22]]:[[h=>(620-170*h/n)*u,3.4,1.1],[h=>(1240-300*h/n)*u,5,.9],[2380*u,6,.28],[3500*u,4,.07]];for(let[h,A,v]of R)e(p,q(r,h,A),v*(o?1:.8));let i=S(B(p,h=>.82+.3*f(h)),[[0,0],[n*c*.55,.5],[n*c,1],[n*(c+.3*(1-c)),t?.6:.55],[n,0]]);return!t&&o&&e(i,S(I(n,{f0:h=>118-26*h/n,voice:.5,breath:.6,rough:.5,form:[[540,5,1],[1050,7,.5],[2300,8,.15]]}),[[0,0],[.08,1],[n*.55,.25],[n,0]]),.16),x(w(w(i,t?o?5200:3e3:o?3600:2200),7e3),160)}var n0=(t,o)=>d(g(6e-4),[[t,o,1],[t*2.003,o*.5,.5],[t*2.98,o*.35,.3],[t*4.21,o*.2,.22],[t*5.42,o*.13,.14]],o*4);function Q(t,o,{att:n=.4,rel:r=.5,cut:c=1400,trem:l=0,scr:f=.02,n:u=4,gl:p=0}={}){let R=a(o);for(let A of t)for(let v=0;v<u;v++){let y=1+s(-.007,.007),N=s(4.6,6.2),K=s(0,6),X=s(.002,.005),Y=s(11,14.5),V=s(0,6),H=k(),D=a(o);for(let z=0;z<D.length;z++){let G=z/44100;H+=A*y*(1+X*m(F*N*G+K)+p*G/o)/44100,H-=a0(H),D[z]=(H*2-1+(k()-.5)*f*6)*(l?1-l*(.5+.5*m(F*Y*G+V)):1)}e(R,D,.3)}let i=w(R,U(c),.8),h=e(q(i,290,1.4),q(i,1150,1.2),.55);return S(e(h,i,.5),[[0,0],[n,1],[E(n,o-r),.9],[o,0]])}var Z=(t,o,n,r,c=.5)=>S(I(t,{f0:l=>o+(n-o)*m(T*O(1,l/t*.8))+40*m(l*41),jit:.09,rough:.75,breath:c,sub:.45,form:[[l=>720+380*m(T*l/t),3,1],[l=>1500+500*m(T*l/t),4,.9],[2900,5,.8],[4100,4,.45]],drive:r}),[[0,0],[.05,1],[t*.7,.8],[t,0]]),c0={step:[8,()=>o0(!1)],soft:[6,()=>o0(!0)],wet:[6,()=>e(R0(),o0(!1),.5)],doorO:[4,()=>f0(!1)],doorC:[3,()=>u0(!1)],doorOM:[4,()=>f0(!0)],doorCM:[3,()=>u0(!0)],slam:[3,()=>{let t=a(1.6);e(t,b(e(d(g(.004),[[58,.12,1],[91,.1,1],[147,.07,.8],[262,.04,.6],[520,.02,.4]],.8),P(48,.13),1.2)),1),e(t,b(d(g(.001),L(380,9,.09),.4)),.3,.03);for(let o=0;o<6;o++)e(t,W(),s(.05,.25),.09+o*s(.05,.08));return t}],inhS:[3,()=>J(!0,!1)],exhS:[3,()=>J(!1,!1)],inhH:[5,()=>J(!0,!0)],exhH:[5,()=>J(!1,!0)],heart:[2,()=>{let t=a(.6);return e(t,P(44,.05)),e(t,w(g(.01),160),1.2),e(t,P(52,.035),.65,.23),e(t,w(g(.007),200),.7,.23),w(t,210)}],click:[3,()=>{let t=a(.12);return e(t,d(g(4e-4),[[2600,.004,1],[4700,.003,.7],[1200,.006,.6]])),e(t,d(g(4e-4),[[3300,.003,1],[1700,.005,.7]]),.6,s(.022,.035)),t}],pick:[4,()=>{let t=a(.4),o=C(30);return e(t,S(B(q(M(.32),2300,.7),n=>.3+o(n)),[[0,0],[.05,1],[.13,.3],[.2,.7],[.32,0]]),.3),e(t,d(g(8e-4),[[s(600,900),.012,1],[s(1700,2300),.008,.6]]),.5,.03),t}],locker:[3,()=>{let t=a(1.5);return e(t,b(d(g(.0015),L(s(120,150),26,.22,1.1),.9)),.9),e(t,b(s0(.35,!0)),.3,.12),e(t,b(d(g(.002),L(s(100,130),22,.3,1.1),.9)),1,.47),e(t,b(W()),.35,.5),t}],glass:[3,()=>{let t=a(1.5);e(t,h0(x(M(.09),2500),.014),.9),e(t,P(210,.012),.4);for(let o=0;o<75;o++){let n=s(2100,9500);e(t,d(g(2e-4),[[n,s(.006,.05),1],[n*s(1.4,1.9),s(.004,.02),.5]],.15),s(.1,1)**2*1.5,o<24?k()*.03:.03+k()**1.7*.85)}return t}],flare:[2,()=>{let o=C(23),n=S(B(x(M(3),r=>1100+2600*j(-r*4)),r=>.5+.7*o(r)),[[0,0],[.04,1],[.35,.5],[2,.3],[3,0]]);e(n,S(q(M(.25),2900,2),[[0,0],[.05,.8],[.25,0]]),1);for(let r=0;r<60;r++)e(n,_(.01,2,900,5e3),s(.4,1.6),k()*2.6);return n}],candle:[2,()=>{let t=a(1.6),o=C(60);return e(t,S(B(q(M(.26),n=>3e3+3500*n,1.1),n=>.3+o(n)),[[0,0],[.05,1],[.2,.8],[.26,0]]),.8),e(t,S(w(M(1.1),n=>900+2600*j(-n*6)),[[0,0],[.07,1],[.3,.35],[1.1,0]]),.8,.22),e(t,_(1,24,800,4e3),.5,.25),t}],valve:[3,()=>{let o=C(6),n=s(260,330),r=t0(.95,l=>n*(.8+.5*o(l)),.035,l=>E(0,o(l*1.6)*1.4-.2)),c=d(r,[[690,.05,1],[1130,.06,1],[1870,.05,.8],[2790,.04,.6],[4100,.02,.3]],.25);return e(c,w(B(M(.95),o),260),.15),S(c,[[0,0],[.08,1],[.95*.8,.8],[.95+.25,0]])}],steam:[2,()=>{let o=C(17),n=S(B(e(x(M(3.2),2200),q(M(3.2),r=>5200-900*r,1.6),.9),r=>.8+.3*o(r)),[[0,0],[.05,1],[1.1,.7],[3.2,0]]);return e(n,b(d(g(.002),L(210,12,.2),.4)),.5),n}],insert:[2,()=>{let t=a(1.9);e(t,b(d(g(.0012),[[330,.03,1],[720,.02,.9],[1610,.012,.7],[3100,.006,.4]],.1)),.8),e(t,P(95,.05),.5,.07),e(t,b(W()),.7,.07);let o=a(1.6);for(let n=0;n<o.length;n++){let r=n/44100;o[n]=$(3*m(F*50*r))*.5+m(F*100*r)*.6+m(F*300*r)*.16}e(t,S(o,[[0,0],[.2,.8],[.8,.45],[1.6,0]]),.22,.12);for(let n=0;n<9;n++)e(t,_(.02,6),1.2,.1+k()*.25);return t}],zap:[4,()=>{let t=a(.4),o=0;for(;o<.3;)e(t,_(.012,9,1500,9e3),s(.4,1.4),o),e(t,q(g(.002),3500,1),.5,o),o+=k()<.7?.01:s(.02,.08);return t}],bang:[5,()=>{let t=a(4);return e(t,w(d(g(.005),L(s(48,80),24,1.1,1),3),s(420,800))),e(t,P(s(38,52),.16),1.2),k()<.5&&e(t,w(d(g(.004),L(s(60,100),16,.7,1),2),500),.5,s(.25,.7)),t}],groan:[4,()=>{let t=s(2.6,3.8),o=C(2.2),n=s(24,40),r=t0(t,c=>n*(.6+1.1*o(c)),.05,c=>o(c*.7));return S(w(d(r,L(s(62,95),14,.16,1),.6),900),[[0,0],[t*.3,1],[t*.7,.7],[t+.6,0]])}],drip:[5,()=>{let t=a(.5),o=s(700,1250);return e(t,d(g(4e-4),[[o*2.7,.004,1]]),.3),e(t,r0(o,s(.25,.6),s(.016,.03)),1,.006),k()<.6&&e(t,r0(o*1.5,.5,.012),.35,s(.05,.1)),t}],whisper:[5,()=>{let t=a(2.2),o=.05;for(;o<1.8;){let n=s(.09,.24),r=M(n),c=s(420,850),l=s(1100,2400),f=a(n);if(k()<.35)e(f,q(r,s(5e3,6800),2),1.1);else for(let[u,p,R]of[[c,4,.8],[l,5,1],[2900,5,.5]])e(f,q(r,i=>u*(1+.25*i/n),p),R);e(t,S(f,[[0,0],[n*.3,1],[n,0]]),s(.4,1),o),o+=n*s(.75,1.1)+(k()<.22?.2:0)}return t}],heal:[2,()=>{let t=a(2),o=C(26);return e(t,S(B(q(M(.7),1900,.6),n=>.2+o(n)),[[0,0],[.1,1],[.4,.6],[.7,0]]),.35),e(t,b(J(!1,!1)),.8,.5),t}],burn:[3,()=>{let t=C(40),o=S(B(x(M(.5),1800),n=>.3+t(n)),[[0,0],[.05,1],[.5,0]]);return e(o,_(.42,50,900,5e3),1.6),o}],lisClick:[6,()=>{let t=a(1.5),o=0,n=s(.13,.2);for(;o<1.2;){let r=s(.9,1.12);e(t,d(g(7e-4),[[980*r,.006,1],[1740*r,.005,.9],[2900*r,.003,.5],[420*r,.009,.6]]),s(.6,1),o),o+=n,n=E(.028,n*s(.68,.97)),k()<.06&&(o+=.25)}return e(t,S(I(1.2,{f0:34,rough:.8,voice:.7,breath:.5,form:[[480,3,1],[1100,4,.6]]}),[[0,0],[.4,1],[1.2,0]]),.1),t}],lisHunt:[3,()=>e(Z(1.5,230,560,3.2),Z(1.5,118,270,2.5),.7)],doll:[5,()=>{let t=s(.28,.5),o=C(9),n=t0(t,l=>150+160*o(l),.12,o),r=s(.9,1.12),c=d(n,[[1180*r,.012,.8],[2140*r,.014,1],[3370*r,.01,.8],[5200*r,.006,.4]],.2);return e(c,d(g(5e-4),[[1720*r,.03,1],[2950*r,.02,.7],[4600*r,.012,.4]],.2),1.4,t*.9),c}],dollhum:[2,()=>{let t=a(6.5);return[659.3,523.3,587.3,440,493.9,415.3,440].forEach((o,n)=>e(t,n0(o*2*(1+s(-.006,.004)),.55),.8-n*.05,n*.52+n*n*.035)),t}],crawl:[5,()=>{let t=a(1.3),o=.02;for(;o<1.15;)e(t,d(g(5e-4),[[s(1500,2600),.005,1],[s(3200,5200),.003,.7],[s(300,500),.008,.6]]),s(.4,1),o),k()<.5&&e(t,S(q(M(.05),s(2500,4500),2),[[0,0],[.01,1],[.05,0]]),.35,o),o+=k()<.2?s(.13,.24):s(.035,.075);return t}],crawlRasp:[4,()=>S(I(1.7,{f0:o=>27+12*m(o*2.4),jit:.2,rough:.9,voice:1,breath:o=>.5+.3*m(o*5),form:[[390,3,1],[980,4,.8],[2250,5,.6],[3600,4,.3]],drive:2}),[[0,0],[.35,1],[1.1,.7],[1.7,0]])],crawlHunt:[3,()=>e(Z(1.05,420,760,4,.9),S(q(M(1),t=>5200-2600*t,1.5),[[0,0],[.04,1],[1,0]]),.35)],moth:[4,()=>{let o=a(2.4),n=w(M(2.4),1500),r=C(3),c=s(19,25),l=0;for(let f=0;f<o.length;f++){let u=f/44100;l+=c*(.85+.4*r(u))/44100;let p=l%1;o[f]=n[f]*(p<.3?m(T*p/.3):.06)*(.4+r(u))}return e(o,I(2.4,{f0:f=>71+5*m(f*3),rough:.4,voice:.6,breath:.5,form:[[330,4,1],[760,5,.5]]}),.3),S(o,[[0,0],[.5,1],[1.7,.8],[2.4,0]])}],mothHunt:[3,()=>{let o=a(2.2);for(let n of[196,207.6,293.7,311])e(o,I(2.2,{f0:r=>n*(1+.03*m(r*4+n)+.06*r),rough:.3,voice:.6,breath:1,form:[[620,5,1],[1250,6,.8],[2800,5,.5]]}),.5);return S(o,[[0,0],[.6,1],[1.5,.8],[2.2,0]])}],ordBreath:[4,()=>{let t=a(3.1);return e(t,b(w(J(!0,!1),1300)),.7),e(t,S(I(1.6,{f0:o=>68-12*o,rough:.6,voice:.55,breath:.9,form:[[310,3,1],[700,4,.7],[1500,5,.25]]}),[[0,0],[.2,1],[.9,.5],[1.6,0]]),.9,1.35),w(t,1500)}],ordHunt:[3,()=>{let o=S(I(1.6,{f0:n=>72+48*m(T*n/1.6),jit:.08,rough:.7,sub:.5,breath:.6,form:[[n=>380+260*m(T*n/1.6),3,1],[980,4,.9],[2300,5,.4]],drive:4}),[[0,0],[.09,1],[1,.8],[1.6,0]]);return w(o,2600)}],ostep:[5,()=>{let t=a(.95);e(t,P(46,.085),1.3),e(t,w(g(.012),420),2.2),e(t,d(g(.002),[[130,.035,1],[240,.02,.6]]),.8),e(t,_(.25,30,900,4200),.3,.02);let o=.06;for(let n=0;n<9;n++){let r=s(2300,5200);e(t,d(g(3e-4),[[r,.035,1],[r*1.53,.02,.6]],.12),s(.06,.22),o),o+=s(.02,.085)}return t}],scare:[3,()=>{let t=a(2.4);return e(t,b(e(Z(1.3,330,820,5,.8),Z(1.3,150,340,4),.8)),1),e(t,b(e(P(41,.28),w(g(.03),700),2)),1.1),e(t,b(Q([311,329.6,466,493.9,740,784],1.9,{att:.02,rel:1.1,cut:5200,trem:.5,scr:.09,n:2,gl:.05})),.75),t}],sting:[2,()=>{let t=a(4);return e(t,b(e(P(36,.4),w(g(.02),300),2)),.9),e(t,b(Q([55,58.3,82.4,87.3,116.5],3.8,{att:.06,rel:2.8,cut:o=>1700*j(-o*.8)+250,scr:.05,n:3})),.8),t}],power:[1,()=>{let t=a(8.5);e(t,b(d(g(.003),L(75,20,.5,1),1.5)),1);let o=a(8.3),n=0;for(let r=0;r<o.length;r++){let c=r/44100,l=100*(1-j(-c*1.6));n+=l/44100,o[r]=m(F*n)+.5*m(F*n*2)+.3*m(F*n*3.01)}e(t,S(o,[[0,0],[1.4,1],[6,.7],[8.3,0]]),.07);for(let r=0;r<4;r++){let l=a(1.25),f=0;for(let u=0;u<l.length;u++){let p=u/44100;f+=(310+190*m(T*O(1,p/1.25))**.7)/44100,l[u]=$(2.5*m(F*f))+.3*$(3*m(F*f*1.006))}e(t,S(e(q(l,950,1.3),q(l,1900,2),.7),[[0,0],[.12,1],[1,.8],[1.25,0]]),.22,1.3+r*1.75)}return t}],lift:[1,()=>{let o=C(4),n=a(6),r=0;for(let c=0;c<n.length;c++){let l=c/44100;r+=(26+22*O(1,l/1.6))/44100,n[c]=($(2*m(F*r))*.5+m(F*r*3.02)*.25+m(F*r*7.1)*.08)*(.8+.3*o(l))}e(n,B(w(M(6),340),o),.7);for(let c=0;c<16;c++)e(n,w(W(),1900),s(.1,.4),.4+c*.33+s(0,.08));return e(n,b(d(g(.003),L(85,18,.4,1),1)),.8),S(n,[[0,1],[.1,1],[4.6,1],[6,0]])}],ding:[1,()=>e(n0(988,.7),n0(784,.9),.8)],win:[1,()=>{let t=a(9);return[[130.8,196,261.6,329.6],[174.6,220,261.6,349.2],[130.8,196,329.6,392]].forEach((o,n)=>e(t,Q(o,4,{att:1.2,rel:1.8,cut:1900,n:3,scr:.02}),.5,n*2.4)),t}],mTaiko:[3,()=>{let t=a(1.3);return e(t,P(s(50,56),.2),1.2),e(t,d(g(.005),[[84,.1,1],[133,.07,.7],[210,.04,.5]],.4),.9),e(t,w(g(.004),1500),.8),t}],mTick:[3,()=>e(e(a(.25),d(g(.001),[[s(700,800),.012,1],[1650,.009,.7],[2600,.006,.4]])),w(g(.003),2600),.3)],mStac:[3,()=>Q([55,110],.34,{att:.012,rel:.24,cut:t=>2300*j(-t*7)+300,scr:.08,n:4})],mBrass:[2,()=>{let o=a(2.2);for(let n of[55,82.4,110,116.5])for(let r=0;r<2;r++){let c=k(),l=n*(1+s(-.004,.004));for(let f=0;f<o.length;f++)c+=l/44100,c-=a0(c),o[f]+=(c*2-1)*.3}return S(w(o,n=>260+1900*O(1,n/.25)*j(-n*1.1),1.1),[[0,0],[.09,1],[.9,.6],[2.2,0]])}],mTrem:[2,()=>Q([440,466.2,622.3,659.3],7,{att:1.6,rel:1.6,cut:3e3,trem:.75,scr:.05,n:2})],mPad:[3,()=>{let t=[[55,82.4,98],[51.9,77.8,116.5],[58.3,87.3,103.8]][s(0,3)|0];return Q(t,13,{att:4.5,rel:5,cut:o=>300+260*m(T*o/13),n:3,scr:.012})}],mPiano:[3,()=>w(d(g(.0016),[1,2.002,3.01,4.03,5.07,6.12,7.2].map((o,n)=>[110*o,1.5/(1+n*.5),1/(1+n*.8)]).concat([[110*1.004,1.3,.7]]),4.5),1700)],mScrape:[3,()=>{let o=C(2.5),n=t0(3.4,r=>90+110*o(r),.04,o);return S(d(n,[[520,.1,1],[770,.12,1],[1240,.1,.8],[1990,.07,.6]],.6),[[0,0],[1.4,1],[2.4,.8],[3.4+.6,0]])}]};function g0(){return[0,1].map(()=>{let o=M(2.3),n=w(o,l=>5200*j(-l*2.6)+420),r=a(2.3);e(r,B(n,l=>j(-l*3.1)*O(1,l/.02)*.5));let c=.006;for(let l=0;l<14;l++)e(r,w(g(5e-4),5e3-l*250),s(.5,1)*(k()<.5?-1:1)*j(-c*9)*2.2,c),c+=s(.004,.014);return r})}function d0(){return[0,1].map(()=>{let n=M(12.5),r=C(.8),c=e(w(n,150),B(q(n,340,1.2),r),.16),l=a(11),f=1.5*44100|0;for(let u=0;u<l.length;u++)l[u]=u<f?c[u]*Math.sqrt(u/f)+c[l.length+u]*Math.sqrt(1-u/f):c[u];return b(l,.12)})}var l0=(t,o)=>postMessage({k:t,a:o},o.map(n=>n.buffer));l0("room",g0());l0("tone",d0());var p0=["step","click","doorO","doorC","doorOM","doorCM","mPad","mPiano","ding","inhS","exhS","inhH","exhH","scare"];for(let t of[...p0,...Object.keys(c0).filter(o=>!p0.includes(o))]){let[o,n]=c0[t];l0(t,Array.from({length:o},()=>b(n())))}postMessage({end:1});})();
`;var{sin:rT,cos:oT,exp:aT,PI:m1,random:cT,tanh:lT,min:hT,max:uT,abs:fT,floor:dT,tan:pT}=Math,mT=m1*2;var at,mi,yr,ws,dm=.8,pm=.7,rl=0;var mm,Gi={},gm={},lm={},yt=(n,e)=>n+Math.random()*(e-n),xm=n=>{let e=gm[n];if(!e)return null;let t=Math.random()*e.length|0;return e.length>1&&t===lm[n]&&(t=(t+1)%e.length),lm[n]=t,e[t]},Ce={occl:()=>0,ready:!1,log:null},g1=n=>{let e=44100/at.sampleRate,t=new Float32Array(n.length/e|0);for(let i=0;i<t.length;i++){let s=i*e,r=s|0;t[i]=n[r]+((n[r+1]||0)-n[r])*(s-r)}return t},_m=n=>{if(!(!at||!Gi[n])){if(n==="room"&&(Gi[n]=Gi[n].map(g1)),n==="room"||n==="tone"){let e=at.createBuffer(2,Gi[n][0].length,n==="room"?at.sampleRate:44100);if(Gi[n].forEach((t,i)=>e.copyToChannel(t,i)),n==="room")yr.buffer=e;else{let t=at.createBufferSource(),i=at.createGain();t.buffer=e,t.loop=!0,i.gain.value=.16,t.connect(i).connect(mi),t.start(),mm=i}}else gm[n]=Gi[n].map(e=>{let t=at.createBuffer(1,e.length,44100);return t.copyToChannel(e,0),t});delete Gi[n]}};{let n=new Worker(URL.createObjectURL(new Blob([cm],{type:"text/javascript"})));n.onmessage=e=>{if(e.data.end){Ce.ready=!0,n.terminate();return}Gi[e.data.k]=e.data.a,_m(e.data.k)}}Ce.init=()=>{if(at){at.resume();return}at=new AudioContext,mi=at.createGain(),mi.gain.value=dm;let n=at.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=6,n.attack.value=.004,mi.connect(n).connect(at.destination),yr=at.createConvolver();let e=at.createGain();e.gain.value=.85,yr.connect(e).connect(mi),ws=at.createGain(),ws.gain.value=pm*2.3,ws.connect(mi);let t=at.createGain();t.gain.value=.35,ws.connect(t).connect(yr),Object.keys(Gi).forEach(_m)};Ce.volume=n=>{dm=n,mi&&(mi.gain.value=n)};Ce.music=n=>{pm=n,ws&&(ws.gain.value=n*2.3)};Ce.ctx=()=>at;Ce.out=()=>mi;Ce.rev=()=>yr;Ce.voiceOut=n=>vm(n,.5);Ce.listener=(n,e,t,i,s,r)=>{if(!at)return;let o=at.listener;o.positionX?(o.positionX.value=n,o.positionY.value=e,o.positionZ.value=t,o.forwardX.value=i,o.forwardY.value=s,o.forwardZ.value=r,o.upY.value=1):(o.setPosition(n,e,t),o.setOrientation(i,s,r,0,1,0))};function vm(n,e=.4){let t=at.createGain(),i=at.createGain();if(i.connect(yr),!n)return t.connect(mi),i.gain.value=e,t.connect(i),t.kill=()=>{t.disconnect(),i.disconnect()},t;let s=at.createPanner(),r=at.createBiquadFilter(),o=Ce.occl(n.x,n.z),a=o?.75:1;s.panningModel=rl<14?"HRTF":"equalpower",s.distanceModel="inverse",s.refDistance=1.6,s.rolloffFactor=1.25,s.positionX.value=n.x,s.positionY.value=n.y??1.2,s.positionZ.value=n.z,r.frequency.value=o?620:15e3;let c=at.createGain();return c.gain.value=a,t.connect(r).connect(c).connect(s).connect(mi),i.gain.value=e*(o?.9:.6),s.connect(i),t.kill=()=>{for(let l of[t,r,c,s,i])l.disconnect()},t}var x1={step:.42,soft:.16,wet:.4,doorO:.6,doorC:.75,doorOM:.55,doorCM:.75,slam:1.7,inhS:.13,exhS:.11,inhH:.24,exhH:.25,heart:.7,click:.16,pick:.22,locker:.7,glass:.9,flare:.5,candle:.4,valve:.55,steam:.7,insert:.7,zap:.5,bang:1.1,groan:.7,drip:.5,whisper:.35,heal:.35,burn:.55,lisClick:.9,lisHunt:1.5,doll:.8,dollhum:.5,crawl:.7,crawlRasp:.8,crawlHunt:1.3,moth:.8,mothHunt:1,ordBreath:.9,ordHunt:1.5,ostep:1.4,scare:1.7,sting:.6,power:.8,lift:.6,ding:.35,win:.5};function On(n,e,t=1,i=0,s=yt(.95,1.05),r){let o=xm(n);if(!o||rl>34)return 0;let a=vm(e,r??(e?.55:.22)),c=at.createBufferSource();return rl++,a.gain.value=t*(x1[n]??.5),c.buffer=o,c.playbackRate.value=s,c.connect(a),c.start(at.currentTime+i),c.onended=()=>{rl--,a.kill()},o.duration/s}var hm=(n,e,t,i=0)=>{e<.2?On("soft",n,t,i,yt(.93,1.07),n?.3:.1):On("step",n,t*(.35+e),i,yt(.93,1.07),n?.5:.16),Ce.wet&&On("wet",n,t*(.3+e),i,yt(.9,1.1))},xu=(n,e,t)=>(i,s,r)=>On(r===2?e:n,i,s,0,yt(...t||[.94,1.05])),_1={step:(n,e,t)=>hm(n,t,e),door:(n,e,t)=>On((t&1?"doorO":"doorC")+(t&2?"M":""),n,e,0,yt(.94,1.06)),listener:xu("lisClick","lisHunt"),crawler:(n,e,t)=>{if(t===2)return On("crawlHunt",n,e);On("crawl",n,e),Math.random()<.45&&On("crawlRasp",n,e,.3)},moth:xu("moth","mothHunt",[.96,1.04]),orderly:xu("ordBreath","ordHunt",[.95,1.03]),mimstep:(n,e)=>{for(let t=0,i=0;t<5+Math.random()*5;t++)hm(n,.55,e,i),i+=yt(.4,.5)},mimclick:(n,e)=>{for(let t=0;t<3;t++)On("click",n,e*1.6,t*yt(.3,.6))},breath:(n,e,t)=>On((t&1?"inh":"exh")+(t&2?"H":"S"),n,e,0,yt(.94,1.07),.08),heart:(n,e,t)=>On("heart",n,t,0,1,0)};Ce.play=(n,e,t=1,i=1)=>{!at||at.state!=="running"||(Ce.log?.push(n),(_1[n]||((s,r)=>On(n,s,r)))(e,t,i))};var vu={listener:{bpm:138,dr:"x..x..x.x..x..xx",st:"0.00.1.00.0.3.1.",br:1},crawler:{bpm:172,dr:"x.x.xx..x.x.x.xx",st:"0010006000100081",br:1.06},orderly:{bpm:104,dr:"x...x...x...x.xx",st:"0...0.1.0...3...",br:.94,heavy:1},moth:{bpm:92,dr:"x.......x..x....",st:"0..1..0..6..0...",br:1.12,eerie:1},alarm:{bpm:150,dr:"x..xx..xx..xx.xx",st:"0000330011006655",br:1}},et={on:0,hold:0,I:0,th:vu.listener,step:0,next:0,pad:0,pno:6,trem:0,scr:5,pulse:0,state:"ticho"};Ce.M=et;function Fn(n,e,t=0,i=0,s=0){let r=xm(n);if(!r)return;let o=at.createBufferSource(),a=at.createGain(),c=at.createStereoPanner();return o.buffer=r,o.playbackRate.value=2**(t/12),a.gain.value=e,c.pan.value=s,o.connect(a).connect(c).connect(ws),o.start(Math.max(at.currentTime,i)),o.onended=()=>c.disconnect(),a}function um(n,e){let t=at.currentTime;for(let i of n)i?.gain.setTargetAtTime(0,t,e);n.length=0}var vr=[];function v1(n,e,t,i){let s=at.currentTime;i.play&&(t>.14||i.alarm)?et.hold=3.2:et.hold-=n,i.play||(et.hold=0);let o=et.hold>0;if(et.I+=((o?Math.max(i.alarm?.62:.3,Math.min(1,t*1.25)):0)-et.I)*Math.min(1,n*1.6),o){let c=t>.14&&vu[i.who]||(i.alarm?vu.alarm:et.th);et.on?et.step%16===0&&(et.th=c):(et.on=1,et.th=c,et.step=0,et.next=s+.05,et.trem=.8,um(vr,.5),Fn("mBrass",.55,0,s),Fn("mTaiko",.8,-2,s))}else et.on&&(et.on=0,um(vr,1.2),Fn("mTaiko",.5,-5,s),et.pad=1.5,et.pno=5);if(et.state=o?t>.14?"honi\u010Dka "+i.who:"\xFAt\u011Bk":e>.4&&i.play?"nap\u011Bt\xED":"bloud\u011Bn\xED",o){et.next<s-.3&&(et.next=s);let c=et.th,l=60/c.bpm/4;for(;et.next<s+.16;){let u=et.step%16,d=et.step/16|0,p=et.next+yt(0,.006),g=et.I;c.dr[u]==="x"&&(g>.42||u%8===0)&&Fn("mTaiko",(u%8?.3:.5)*(.55+g*.7),u%8?yt(2,4):c.heavy?-4:0,p,yt(-.2,.2)),!c.eerie&&g>.45&&u%2&&Fn("mTick",.13*g,yt(-1,2),p,u%4===1?-.5:.5);let x=c.st[u];x!=="."&&Fn("mStac",(u%4?.2:.29)*(.5+g*.7),+x+(d%8>5?1:0)+(c.eerie?6:0),p,-.15),u===0&&d%(c.heavy?1:2)===0&&d&&g>.5&&Fn("mBrass",.3*g,[0,1,0,3][d%4],p),c.eerie&&u===4&&Fn("mScrape",.22*g,yt(-3,5),p,yt(-.7,.7)),et.step++,et.next+=l}}let a=o?et.I:i.play?Math.max(0,(e-.32)/.68):0;if((et.trem-=n)<0&&(a>.06?(vr.push(Fn("mTrem",.05+.15*a,o?[0,1,3][Math.random()*3|0]:-12,s,yt(-.4,.4))),et.trem=o?4.6:5.4):et.trem=.4),!o){if((et.pad-=n)<0&&(vr.push(Fn("mPad",i.menu?.3:.22,0,s,yt(-.25,.25))),vr.length>4&&vr.shift(),et.pad=yt(8,11.5)),(et.pno-=n)<0){let c=[0,1,3,7,8,12,13][Math.random()*7|0];Fn("mPiano",yt(.14,.26),c,s,yt(-.5,.5)),Math.random()<.4&&Fn("mPiano",.13,c+[1,6,-1][Math.random()*3|0],s+yt(.35,.9),yt(-.5,.5)),et.pno=yt(6,15)}a>.12&&((et.pulse-=n)<0&&(Fn("mTaiko",.2+.25*a,-7,s),et.pulse=2.2-a),(et.scr-=n)<0&&(Fn("mScrape",.1+.16*a,yt(-6,3),s,yt(-.8,.8)),et.scr=yt(6,12)))}}var fm=6;Ce.update=(n,e,t,i,s={})=>{if(!(!at||at.state!=="running")&&(mm?.gain.setTargetAtTime(.16+e*.1,at.currentTime,.6),v1(n,e,t,s),(fm-=n)<0)){fm=yt(6,16);let r=yt(0,6.28),o=yt(7,16),a=Math.random(),c={x:i.x+Math.cos(r)*o,y:2,z:i.z+Math.sin(r)*o};if(a<.4){let l=1+Math.random()*3|0;for(let u=0;u<l;u++)On("drip",c,1,u*yt(.8,1.3))}else On(a<.62?"bang":a<.85?"groan":"whisper",c)}};var cn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),yu=n=>n[Math.random()*n.length|0],Su={listener:{n:"Nasloucha\u010D",s:"Slep\xFD. Sly\u0161\xED kroky, dve\u0159e i sklo.",d:"Nevid\xED t\u011B ani ve sv\u011Btle, ale sly\u0161\xED ka\u017Ed\xFD krok i tv\u016Fj hlas. Pl\xED\u017E se (C) a odl\xE1kej ho hozenou lahv\xED (Q)."},doll:{n:"Sestra Porcel\xE1n",s:"H\xFDbe se, jen kdy\u017E se nikdo ned\xEDv\xE1.",d:"Dokud vid\xED\u0161 aspo\u0148 kousek z n\xED, ani se nehne. P\u0159ibli\u017Euje se za z\xE1dy, za rohem a v \xFApln\xE9 tm\u011B. Zav\u0159en\xE9 dve\u0159e ji na chv\xEDli zdr\u017E\xED."},crawler:{n:"Plazivec",s:"Lov\xED ve tm\u011B ze stropu. Sv\u011Btlo ho p\xE1l\xED.",d:"Dr\u017E\xED se na strop\u011B a \u010Dek\xE1, a\u017E zhasne\u0161 nebo odvr\xE1t\xED\u0161 baterku. Zaost\u0159en\xFD ku\u017Eel (prav\xE9 tla\u010D\xEDtko) ho za\u017Eene."},moth:{n:"M\u016Fra",s:"P\u0159itahuje ji sv\u011Btlo. Projde zd\xED.",d:"Let\xED za rozsv\xEDcenou baterkou a zhas\xEDn\xE1 lampy. Zhasni (F) a po\u010Dkej, nebo ji odl\xE1kej sv\u011Btlic\xED (G)."},orderly:{n:"Sanit\xE1\u0159",s:"Hl\xEDdkuje s lucernou. Vid\xED t\u011B.",d:"Obch\xE1z\xED odd\u011Blen\xED s lucernou. Se zapnutou baterkou t\u011B vid\xED zdaleka. Schovej se do sk\u0159\xEDn\u011B, ale ne p\u0159ed jeho o\u010Dima."}},Mu=class{constructor(e,t){Object.assign(this,{id:e,type:t.type,x:t.x,z:t.z,yaw:0,st:0,up:0,t:0,cool:0,burn:0,path:null,pk:-1,rp:0,wait:Math.random()*3,goal:null,seen:0,last:null,agg:0,home:{x:t.x,z:t.z}})}},ol=class{constructor(e,t,i){this.L=e,this.api=t,this.k=i,this.noises=[],this.time=0,this.ms=e.spawns.map((s,r)=>new Mu(r,s)),this.open=[];for(let s=0;s<e.g.length;s++)(e.g[s]===1||e.g[s]===2)&&!e.blocked[s]&&this.open.push({x:(s%e.N+.5)*2.2,z:((s/e.N|0)+.5)*2.2});this.alarm=!1}noise(e,t,i){this.noises.push({x:e,z:t,r:i*(this.L.mod==="flood"?1.35:1)})}roam(e,t){let i=t?this.open.filter(r=>cn(r,t)<14&&cn(r,t)>5):this.open;return yu(i.length?i:this.open)}farFrom(e,t){let i=this.open.filter(s=>cn(s,e)>t);return yu(i.length?i:this.open)}face(e,t,i,s,r=7){let o=Math.atan2(t-e.x,i-e.z)-e.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),e.yaw+=o*Math.min(1,s*r)}walk(e,t,i,s){let r=this.L;if(!t)return!0;e.rp-=s;let o=Zn(r,t.x,t.z);if(!e.path||o!==e.pk&&e.rp<0||e.rp<-3){let c=Qp(r,e.x,e.z,t.x,t.z);if(e.path=c,e.pi=1,e.pk=o,e.rp=.35,!c)return!0}let a=i*this.k*s;for(;a>0;){let c,l;if(e.pi>=e.path.length){if(r.blocked[o]||o!==e.pk)return!0;c=t.x,l=t.z}else{let x=e.path[e.pi];c=(x%r.N+.5)*2.2,l=((x/r.N|0)+.5)*2.2;let f=r.doorAt[x];if(f>=0&&!r.doors[f].open){if(e.type==="crawler"&&e.st<2)return e.path=null,!0;if(e.type==="doll"){let h=Math.hypot(c-e.x,l-e.z)<1.5;if(this.dollDoor(e,f,h,s),h)return!1}else e.dw=(e.dw||0)+s;if(e.type!=="doll"&&Math.hypot(c-e.x,l-e.z)<1.5){if(e.dw<(e.st===2?.25:.7))return!1;this.api.door(f,1,e.st===2),e.dw=0}}}let u=c-e.x,d=l-e.z,p=Math.hypot(u,d);if(p<.05){if(e.pi>=e.path.length)return!0;e.pi++;continue}let g=Math.min(a,p);e.x+=u/p*g,e.z+=d/p*g,a-=g,this.face(e,c+u,l+d,s,9)}return!1}hit(e,t){this.api.hit(t,e),e.cool=7,e.st=3,e.agg=0,e.last=null,e.path=null,e.goal=this.farFrom(t,16)}retreat(e,t,i){(this.go(e,e.goal,t,i)||e.cool<=0)&&(e.st=0,e.goal=null,e.wait=2)}watched(e,t,i,s){let r=this.ps||[];return r.some(o=>pr(this.L,o,r,this.api.glow,e,t,i,s))}go(e,t,i,s){if(e.type!=="doll")return this.walk(e,t,i,s);let{x:r,z:o,yaw:a,path:c,pi:l}=e,u=this.walk(e,t,i,s);return(e.x!==r||e.z!==o)&&this.watched(e.x,e.z,.75,e.yaw)?(e.x=r,e.z=o,e.yaw=a,e.path===c&&(e.pi=l),!1):u}dollDoor(e,t,i,s){let r=this.L.doors[t];if(e.dd!==t||!i||(this.ps||[]).some(o=>o.st!=="dead"&&Qc(this.L,o,r.wx,r.wz,.5))){e.dd=t,e.dw=0;return}e.dw||this.api.ev("door",e),e.dw+=s,e.dw>4&&(this.api.door(t,1,!1),e.dw=0)}update(e,t,i){this.time+=e,this.ps=t;let s=this.L,r=t.filter(c=>c.st==="ok"),o=r.filter(c=>c.hid<0);for(let c of o)c.n>.5&&this.noise(c.x,c.z,c.n);for(let c of r)c.hid>=0&&c.n>.5&&this.noise(c.x,c.z,c.n);let a=this.time<14&&!this.alarm;for(let c of this.ms){if(c.cool-=e,c.t+=e,c.stun>0){c.stun-=e;continue}if(!a){if(c.type==="doll"&&(c.sn=this.watched(c.x,c.z,.42,c.yaw))&&c.st===3){c.cool<=0&&(c.st=0,c.goal=null);continue}if(c.st===3){this.retreat(c,c.type==="moth"?3:4.6,e);continue}this.alarm&&!c.al&&(c.al=1,c.goal={x:s.elev.x+(Math.random()-.5)*2,z:s.elev.z+2.2*2},c.path=null),this[c.type](c,e,o,i,r)}}this.noises.length=0}wander(e,t,i,s,r=3){if(e.wait>0){e.wait-=i;return}e.goal||(e.goal=this.roam(e,s)),this.go(e,e.goal,t,i)&&(e.goal=null,e.path=null,e.wait=Math.random()*r)}mimic(e){let t=e.filter(s=>s.st==="ok"),i=[];for(let s of this.ms)if(!(s.st===2||s.st===3))for(let r of t){let o=cn(s,r);if(!(o<4.5||o>15))for(let a of e)a!==r&&cn(r,a)>7&&i.push([s.id,a.id])}return i.length?yu(i):null}near(e,t){let i=null,s=1e9;for(let r of t){let o=cn(r,e);o<s&&(s=o,i=r)}return[i,s]}listener(e,t,i){let s=null,r=0;for(let c of this.noises){let l=cn(c,e),u=tn(Lo(this),e.x,e.z,c.x,c.z)?1:.72,d=c.r*u-l;d>r&&(r=d,s=c)}s&&(e.last={x:s.x,z:s.z},cn(s,e)<6.5||e.st===2?(e.st!==2&&(e.t=0),e.st=2,e.heard=2.6):e.st<1&&(e.st=1),e.goal=null,e.wait=0),e.st===2?(e.heard-=t,e.t>.45&&this.go(e,e.last,4.3,t)&&e.heard<0&&(e.st=1,e.wait=3,e.last=null)):e.st===1?e.last?this.go(e,e.last,2.2,t)&&(e.last=null,e.wait=3.5):(e.wait-=t)<0&&(e.st=0):this.wander(e,1.15,t,null,5);let[o,a]=this.near(e,i);o&&e.cool<0&&a<(e.st===2?1.25:.85)&&tn(Lo(this),e.x,e.z,o.x,o.z)&&this.hit(e,o)}doll(e,t,i,s,r){let o=e.sn,[a,c]=this.near(e,i);if(!e.wake){o&&c<15?(e.wake=1,e.agg=0,this.api.ev("doll",e)):o||this.wander(e,.9,t,a&&Math.random()<.5?a:null,8);return}if(o){e.st=4,e.held=(e.held||0)+t;return}if(!a){e.st=0;return}if(e.st=2,e.agg+=t,e.agg>38){e.wake=0,e.st=3,e.cool=14,e.goal=this.farFrom(a,18),e.path=null;return}if(c<1.15&&e.cool<0&&tn(Lo(this),e.x,e.z,a.x,a.z)){this.hit(e,a),e.wake=0;return}c>.95&&this.go(e,a,c>9?3.1:3.7,t);let l=e.yaw;this.face(e,a.x,a.z,t,20),this.watched(e.x,e.z,.42,e.yaw)&&(e.yaw=l)}crawler(e,t,i,s){let r=Lo(this),[o,a]=this.near(e,i),c=0;for(let p of i){if(!p.fl)continue;let g=cn(p,e);if(g>(p.foc?15:10))continue;((e.x-p.x)*-Math.sin(p.yaw)+(e.z-p.z)*-Math.cos(p.yaw))/(g||1)>(p.foc?.95:.9)&&tn(r,p.x,p.z,e.x,e.z)&&(c+=(p.foc?2.8:.8)*(p.bp||1))}for(let p of s)cn(p,e)<4.5&&tn(r,p.x,p.z,e.x,e.z)&&(c+=2);if(e.burn=Math.max(0,e.burn+(c?c*t:-t*.4)),e.hot=c>0,e.burn>1.15){e.burn=0,e.st=3,e.cool=13,e.up=1,e.goal=this.farFrom(o||e,14),e.path=null,this.api.ev("flee",e);return}if(!o){e.up=1,e.st=0,this.wander(e,1.6,t);return}let l=!o.fl&&!this.api.lit(o.x,o.z),u=o.fl&&((e.x-o.x)*-Math.sin(o.yaw)+(e.z-o.z)*-Math.cos(o.yaw))/(a||1)>.75,d=tn(r,e.x,e.z,o.x,o.z);if(e.st===2){e.up=0,e.t>.5&&this.go(e,o,4.75,t),this.face(e,o.x,o.z,t),a<1.2&&e.cool<0&&d?this.hit(e,o):e.t>9&&(e.st=3,e.cool=8,e.goal=this.farFrom(o,12),e.path=null);return}if(e.up=1,e.st=a<13?1:0,a<12&&(e.agg+=t*(l?1.6:u?-.7:.32)*(this.api.lit(o.x,o.z)?.3:1)),e.agg=Math.max(0,e.agg),e.agg>6&&a<9&&d&&e.cool<0&&!u){e.st=2,e.t=0,e.agg=0,e.path=null,this.api.ev("lunge",e);return}a>7?this.go(e,o,2.5,t)&&(e.path=null,this.wander(e,1.8,t,o,1)):a<4||u?((!e.goal||cn(e.goal,o)<5)&&(e.goal=this.roam(e,o),e.path=null),this.go(e,e.goal,2.7,t)&&(e.goal=null)):this.face(e,o.x,o.z,t)}moth(e,t,i,s){let r=null,o=0;for(let c of s){let l=34-cn(c,e);l>o&&(o=l,r=c)}for(let c of i)if(c.fl){let l=19+(c.foc?6:0)-cn(c,e);l>o&&(o=l,r=c)}if(r?(e.memo=1.6,e.tg={x:r.x,z:r.z,id:r.id,p:r.st?r:null},e.st=2):e.memo>0?e.memo-=t:(e.st=0,e.tg=null),e.tg){let c=cn(e.tg,e);this.face(e,e.tg.x,e.tg.z,t,3);let l=(c>8?2.3:1.75)*this.k*t;c>.9&&(e.x+=(e.tg.x-e.x)/c*l,e.z+=(e.tg.z-e.z)/c*l),r&&e.tg.p&&c<1.35&&e.cool<0&&this.hit(e,e.tg.p);return}(!e.goal||cn(e,e.goal)<.6)&&(e.goal=this.roam(e)),this.face(e,e.goal.x,e.goal.z,t,1.5);let a=cn(e,e.goal)||1;e.x+=(e.goal.x-e.x)/a*.85*t,e.z+=(e.goal.z-e.z)/a*.85*t}orderly(e,t,i,s,r){let o=Lo(this),a=null,c=1e9;for(let l of r){let u=cn(l,e),d=((l.x-e.x)*Math.sin(e.yaw)+(l.z-e.z)*Math.cos(e.yaw))/(u||1);if(l.hid>=0)continue;let p=l.fl||this.api.lit(l.x,l.z),g=(p?17:l.cr?3:6)*(e.st===2?1.35:1);u>g||d<.45&&u>1.6||u<c&&tn(o,e.x,e.z,l.x,l.z)&&(a=l,c=u)}if(a)if(e.seen=Math.min(1,e.seen+t*(e.st===2?9:c<5?3:1.3)),e.last={x:a.x,z:a.z,id:a.id},e.tgId=a.id,e.seen>=1)e.st!==2&&(e.t=0,this.api.ev("spot",e)),e.st=2,e.lost=0;else{e.st<1&&(e.st=1),this.face(e,a.x,a.z,t,4);return}else e.seen=Math.max(0,e.seen-t*.4);if(e.st===2){e.lost+=t;let l=r.find(u=>u.id===e.tgId);if(l&&l.hid>=0&&e.lost<1.3&&!e.catch&&(e.catch=l.id),e.catch){let u=r.find(d=>d.id===e.catch);if(!u||u.hid<0)e.catch=0;else{let d=o.lockers[u.hid],p={x:d.x+d.fx*.9,z:d.z+d.fz*.9};(this.go(e,p,3.6,t)||cn(e,p)<.9)&&(e.catch=0,this.hit(e,u));return}}e.t>.5&&(this.go(e,e.last,3.95,t)||e.lost>6)&&e.lost>1.2&&(e.st=1,e.wait=5,e.goal=null),a&&c<1.4&&e.cool<0&&this.hit(e,a);return}if(e.st===1){e.wait-=t,e.yaw+=Math.sin(e.t*1.4)*t*1.5,e.wait<0&&(e.st=0,e.goal=e.last?this.roam(e,e.last):null,e.last=null,e.path=null);return}this.wander(e,1.55,t,null,2)}pack(){return this.ms.map(e=>[e.id,+e.x.toFixed(2),+e.z.toFixed(2),+e.yaw.toFixed(2),e.st,e.up,e.hot?1:0])}unpack(e){for(let[t,i,s,r,o,a]of e){let c=this.ms[t];c&&Object.assign(c,{x:i,z:s,yaw:r,st:o===4?2:o,up:a,path:null,wake:o===4||o===2?1:0,goal:null}),c&&c.st===3&&(c.goal=this.farFrom(c,10),c.cool=6),c&&c.st===2&&(c.last={x:i,z:s})}}},Lo=n=>n.L;var bu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return M1(e).buffer}};function M1(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function wu(n){return new Tu(n).unpack()}function Au(n){let e=new Eu,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Tu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Eu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new bu,this._textEncoder=new TextEncoder}};var Mm=!0,Sm=!0;function Mr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ii(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Do("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=u=>{let d=t(u);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function bm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Mm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Tm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Sm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Do(){if(typeof window=="object"){if(Mm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Sr(n,e){Sm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Em(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Mr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Mr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Mr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Mr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function ym(n){return Object.prototype.toString.call(n)==="[object Object]"}function Ru(n){return ym(n)?Object.keys(n).reduce(function(e,t){let i=ym(n[t]),s=i?Ru(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Cu(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Cu(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Cu(n,n.get(s),t)})}))}function Pu(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Cu(n,a,s)})}),s}var ll={};ea(ll,{fixNegotiationNeeded:()=>Fu,shimAddTrackRemoveTrack:()=>Uu,shimAddTrackRemoveTrackWithNative:()=>Am,shimGetSendersWithDtmf:()=>Du,shimGetUserMedia:()=>al,shimMediaStream:()=>Iu,shimOnTrack:()=>Lu,shimPeerConnection:()=>cl,shimSenderReceiverGetStats:()=>Nu});var wm=Do;function al(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof a[l]=="object"?a[l]:{ideal:a[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let d=function(p,g){return p?p+g.charAt(0).toUpperCase()+g.slice(1):g==="deviceId"?"sourceId":g};if(u.ideal!==void 0){c.optional=c.optional||[];let p={};typeof u.ideal=="number"?(p[d("min",l)]=u.ideal,c.optional.push(p),p={},p[d("max",l)]=u.ideal,c.optional.push(p)):(p[d("",l)]=u.ideal,c.optional.push(p))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=u.exact):["min","max"].forEach(p=>{u[p]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(p,l)]=u[p])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(u,d,p){d in u&&!(p in u)&&(u[p]=u[d],delete u[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return t.mediaDevices.enumerateDevices().then(p=>{p=p.filter(x=>x.kind==="videoinput");let g=p.find(x=>d.some(f=>x.label.toLowerCase().includes(f)));return!g&&p.length&&d.includes("back")&&(g=p[p.length-1]),g&&(a.video.deviceId=l.exact?{exact:g.deviceId}:{ideal:g.deviceId}),a.video=i(a.video),wm("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return wm("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,u=>{t.webkitGetUserMedia(u,c,d=>{l&&l(r(d))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function Iu(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Lu(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ii(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Du(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Nu(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Pu(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ii(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Pu(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Am(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Uu(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Am(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(d=>this._reverseStreams[d.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(d=>{if(this.getSenders().find(g=>g.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let d=new n.MediaStream(u.getTracks());this._streams[u.id]=d,this._reverseStreams[d.id]=u,u=d}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let p=[].slice.call(arguments,1);if(p.length!==1||!p[0].getTracks().find(f=>f===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[d.id];if(x)x.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let f=new n.MediaStream([u]);this._streams[d.id]=f,this._reverseStreams[f.id]=d,this.addStream(f)}return this.getSenders().find(f=>f.track===u)};function r(l,u){let d=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(p=>{let g=l._reverseStreams[p],x=l._streams[g.id];d=d.replace(new RegExp(x.id,"g"),g.id)}),new RTCSessionDescription({type:u.type,sdp:d})}function o(l,u){let d=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(p=>{let g=l._reverseStreams[p],x=l._streams[g.id];d=d.replace(new RegExp(g.id,"g"),x.id)}),new RTCSessionDescription({type:u.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],d={[l](){let p=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[x=>{let f=r(this,x);p[0].apply(null,[f])},x=>{p[1]&&p[1].apply(null,x)},arguments[2]]):u.apply(this,arguments).then(x=>r(this,x))}};n.RTCPeerConnection.prototype[l]=d[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let p;Object.keys(this._streams).forEach(g=>{this._streams[g].getTracks().find(f=>u.track===f)&&(p=this._streams[g])}),p&&(p.getTracks().length===1?this.removeStream(this._reverseStreams[p.id]):p.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function cl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Fu(n,e){e.version>102||Ii(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var fl={};ea(fl,{shimAddTransceiver:()=>Vu,shimCreateAnswer:()=>qu,shimCreateOffer:()=>Xu,shimGetDisplayMedia:()=>Cm,shimGetParameters:()=>Wu,shimGetStats:()=>ku,shimGetUserMedia:()=>hl,shimOnTrack:()=>Ou,shimPeerConnection:()=>ul,shimRTCDataChannel:()=>Gu,shimReceiverGetStats:()=>zu,shimRemoveStream:()=>Hu,shimSenderGetStats:()=>Bu});function hl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Sr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Cm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Ou(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ul(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function ku(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,d)=>{c.set(d,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(o,a)}}function Bu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function zu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ii(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Hu(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Sr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Gu(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Vu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Wu(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Xu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function qu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var dl={};ea(dl,{shimAudioContext:()=>ef,shimCallbacksAPI:()=>ju,shimConstraints:()=>Rm,shimCreateOfferLegacy:()=>Qu,shimGetUserMedia:()=>Zu,shimLocalStreamsAPI:()=>Yu,shimRTCIceServerUrls:()=>Ju,shimRemoteStreamsAPI:()=>$u,shimTrackEventTransceiver:()=>Ku});function Yu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function $u(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function ju(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,u){let d=arguments.length>=2?arguments[2]:arguments[0],p=t.apply(this,[d]);return u?(p.then(l,u),Promise.resolve()):p},e.createAnswer=function(l,u){let d=arguments.length>=2?arguments[2]:arguments[0],p=i.apply(this,[d]);return u?(p.then(l,u),Promise.resolve()):p};let a=function(c,l,u){let d=s.apply(this,[c]);return u?(d.then(l,u),Promise.resolve()):d};e.setLocalDescription=a,a=function(c,l,u){let d=r.apply(this,[c]);return u?(d.then(l,u),Promise.resolve()):d},e.setRemoteDescription=a,a=function(c,l,u){let d=o.apply(this,[c]);return u?(d.then(l,u),Promise.resolve()):d},e.addIceCandidate=a}function Zu(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Rm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Rm(n){return n&&n.video!==void 0?Object.assign({},n,{video:Ru(n.video)}):n}function Ju(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Sr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Ku(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Qu(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function ef(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var sf={};ea(sf,{removeExtmapAllowMixed:()=>gl,shimAddIceCandidateNullOrEmpty:()=>Oo,shimConnectionState:()=>ml,shimMaxMessageSize:()=>Uo,shimParameterlessSetLocalDescription:()=>ko,shimRTCIceCandidate:()=>No,shimRTCIceCandidateRelayProtocol:()=>pl,shimSendThrowTypeError:()=>Fo});var br=Yf(nf());function No(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=br.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ii(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function pl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ii(n,"icecandidate",e=>{if(e.candidate){let t=br.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Uo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=br.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let u=br.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=br.default.matchPrefix(a.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),u=r(arguments[0],c),d;l===0&&u===0?d=Number.POSITIVE_INFINITY:l===0||u===0?d=Math.max(l,u):d=Math.min(l,u);let p={};Object.defineProperty(p,"maxMessageSize",{get(){return d}}),this._sctp=p}return o.apply(this,arguments)}}function Fo(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ii(n,"datachannel",s=>(t(s.channel,s.target),s))}function ml(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function gl(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Oo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ko(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var S1=Yf(nf());function Pm({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Do,i=Em(n),s={browserDetails:i,commonShim:sf,extractVersion:Mr,disableLog:bm,disableWarnings:Tm,sdp:S1};switch(i.browser){case"chrome":if(!ll||!cl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=ll,Oo(n,i),ko(n,i),al(n,i),Iu(n,i),cl(n,i),Lu(n,i),Uu(n,i),Du(n,i),Nu(n,i),Fu(n,i),No(n,i),pl(n,i),ml(n,i),Uo(n,i),Fo(n,i),gl(n,i);break;case"firefox":if(!fl||!ul||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=fl,Oo(n,i),ko(n,i),hl(n,i),ul(n,i),ku(n,i),Ou(n,i),Hu(n,i),Bu(n,i),zu(n,i),Gu(n,i),Vu(n,i),Wu(n,i),Xu(n,i),qu(n,i),No(n,i),ml(n,i),Uo(n,i),Fo(n,i);break;case"safari":if(!dl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=dl,Oo(n,i),ko(n,i),Ju(n,i),Qu(n,i),ju(n,i),Yu(n,i),$u(n,i),Ku(n,i),Zu(n,i),ef(n,i),No(n,i),pl(n,i),Uo(n,i),Fo(n,i),gl(n,i);break;default:t("Unsupported browser!");break}return s}var b1=Pm({window:typeof window>"u"?void 0:window}),rf=b1;function Cs(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var _l=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function T1(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var of=rf.default||rf,Bo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return of.browserDetails.browser}getVersion(){return of.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=of.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},E1=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Lm=()=>Math.random().toString(36).slice(2),Im={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},af=class extends _l{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Im,this.browser=Bo.getBrowser(),this.browserVersion=Bo.getVersion(),this.pack=Au,this.unpack=wu,this.supports=(function(){let t={browser:Bo.isBrowserSupported(),webRTC:Bo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Im),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Bo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=E1,this.randomToken=Lm}},kn=new af,w1="PeerJS: ";var cf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[w1,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Fe=new cf,mf={},A1=Object.prototype.hasOwnProperty,Ln="~";function Ho(){}Object.create&&(Ho.prototype=Object.create(null),new Ho().__proto__||(Ln=!1));function C1(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Dm(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new C1(t,i||n,s),o=Ln?Ln+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function xl(n,e){--n._eventsCount===0?n._events=new Ho:delete n._events[e]}function An(){this._events=new Ho,this._eventsCount=0}An.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)A1.call(t,i)&&e.push(Ln?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};An.prototype.listeners=function(e){var t=Ln?Ln+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};An.prototype.listenerCount=function(e){var t=Ln?Ln+e:e,i=this._events[t];return i?i.fn?1:i.length:0};An.prototype.emit=function(e,t,i,s,r,o){var a=Ln?Ln+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,u,d;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(d=1,u=new Array(l-1);d<l;d++)u[d-1]=arguments[d];c.fn.apply(c.context,u)}else{var p=c.length,g;for(d=0;d<p;d++)switch(c[d].once&&this.removeListener(e,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,t);break;case 3:c[d].fn.call(c[d].context,t,i);break;case 4:c[d].fn.call(c[d].context,t,i,s);break;default:if(!u)for(g=1,u=new Array(l-1);g<l;g++)u[g-1]=arguments[g];c[d].fn.apply(c[d].context,u)}}return!0};An.prototype.on=function(e,t,i){return Dm(this,e,t,i,!1)};An.prototype.once=function(e,t,i){return Dm(this,e,t,i,!0)};An.prototype.removeListener=function(e,t,i,s){var r=Ln?Ln+e:e;if(!this._events[r])return this;if(!t)return xl(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&xl(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:xl(this,r)}return this};An.prototype.removeAllListeners=function(e){var t;return e?(t=Ln?Ln+e:e,this._events[t]&&xl(this,t)):(this._events=new Ho,this._eventsCount=0),this};An.prototype.off=An.prototype.removeListener;An.prototype.addListener=An.prototype.on;An.prefixed=Ln;An.EventEmitter=An;mf=An;var Rs={};Cs(Rs,"ConnectionType",()=>rs);Cs(Rs,"PeerErrorType",()=>Yt);Cs(Rs,"BaseConnectionErrorType",()=>lf);Cs(Rs,"DataConnectionErrorType",()=>gf);Cs(Rs,"SerializationType",()=>Tl);Cs(Rs,"SocketEventType",()=>ss);Cs(Rs,"ServerMessageType",()=>wn);var rs=(function(n){return n.Data="data",n.Media="media",n})({}),Yt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),lf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),gf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Tl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ss=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),wn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Nm="1.5.5",hf=class extends mf.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Nm),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Fe.log("Server message received:",r)}catch{Fe.log("Invalid server message",s.data);return}this.emit(ss.Message,r)},this._socket.onclose=s=>{this._disconnected||(Fe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ss.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Fe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Fe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:wn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ss.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},vl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===rs.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Fe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Fe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Fe.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:wn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Fe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(lf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Fe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(lf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Fe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Fe.log("Listening for data channel"),e.ondatachannel=o=>{Fe.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Fe.log("Listening for remote stream"),e.ontrack=o=>{Fe.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===rs.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Fe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Fe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Fe.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===rs.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:wn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Yt.WebRTC,s),Fe.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Yt.WebRTC,i),Fe.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Fe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Fe.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:wn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Yt.WebRTC,s),Fe.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Yt.WebRTC,i),Fe.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Fe.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Fe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Yt.WebRTC,o),Fe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Fe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Fe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Yt.WebRTC,t),Fe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Fe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Fe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Fe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},yl=class extends mf.EventEmitter{emitError(e,t){Fe.error("Error:",t),this.emit("error",new uf(`${e}`,t))}},uf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Ml=class extends yl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Sl=class n extends Ml{static#e=this.ID_PREFIX="mc_";get type(){return rs.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+kn.randomToken(),this._negotiator=new vl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Fe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Fe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Fe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case wn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case wn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Fe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Fe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},ff=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Nm),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Fe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==kn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===kn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Fe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},bl=class n extends Ml{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return rs.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Lm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new vl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Fe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Fe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Fe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(gf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case wn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case wn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Fe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Go=class extends bl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>bl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Fe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},zo=class extends Go{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new _l,this.serialization=Tl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=wu(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=T1(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Au(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Fe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},df=class extends Go{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Tl.None}},pf=class extends Go{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=kn.chunkedMTU){this.emitError(gf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Tl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Vo=class n extends yl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:df,json:pf,binary:zo,"binary-utf8":zo,default:zo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:kn.CLOUD_HOST,port:kn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:kn.randomToken(),config:kn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==kn.CLOUD_HOST?this._options.secure=kn.isSecure():this._options.host==kn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Fe.setLogFunction(this._options.logFunction),Fe.logLevel=this._options.debug||0,this._api=new ff(t),this._socket=this._createServerConnection(),!kn.supports.audioVideo&&!kn.supports.data){this._delayedAbort(Yt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!kn.validateId(i)){this._delayedAbort(Yt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Yt.ServerError,s))}_createServerConnection(){let e=new hf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ss.Message,t=>{this._handleMessage(t)}),e.on(ss.Error,t=>{this._abort(Yt.SocketError,t)}),e.on(ss.Disconnected,()=>{this.disconnected||(this.emitError(Yt.Network,"Lost connection to server."),this.disconnect())}),e.on(ss.Close,()=>{this.disconnected||this._abort(Yt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case wn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case wn.Error:this._abort(Yt.ServerError,i.msg);break;case wn.IdTaken:this._abort(Yt.UnavailableID,`ID "${this.id}" is taken`);break;case wn.InvalidKey:this._abort(Yt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case wn.Leave:Fe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case wn.Expire:this.emitError(Yt.PeerUnavailable,`Could not connect to peer ${s}`);break;case wn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Fe.warn(`Offer received for existing Connection ID:${r}`)),i.type===rs.Media){let c=new Sl(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===rs.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Fe.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){Fe.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Fe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Fe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Fe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Yt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Fe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Sl(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Fe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Fe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Fe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Fe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Fe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Fe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Yt.ServerError,t))}};var vf="oddeleni0-",Um=4,Fm="ABCDEFGHJKLMNPRSTUVXYZ",Tr=n=>String(n??"").slice(0,14)||"Hr\xE1\u010D",R1=()=>Array.from(crypto.getRandomValues(new Uint32Array(5)),n=>Fm[n%Fm.length]).join(""),ie={peer:null,door:null,id:null,host:null,code:"",name:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map,on:{},stream:()=>null},xf={"peer-unavailable":"M\xEDstnost s t\xEDmhle k\xF3dem neexistuje.",network:"Nejde se spojit se seznamovac\xEDm serverem. Zkontroluj internet.","browser-incompatible":"Prohl\xED\u017Ee\u010D neum\xED WebRTC.","server-error":"Seznamovac\xED server neodpov\xEDd\xE1, zkus to za chv\xEDli."},yf=n=>new Promise((e,t)=>{let i=n?new Vo(n):new Vo,s=setTimeout(()=>{i.destroy(),t({type:"network"})},12e3);i.once("open",()=>{clearTimeout(s),e(i)}),i.once("error",r=>{clearTimeout(s),i.destroy(),t(r)})}),Wo=(n,e)=>{let t=ie.conns.get(n);if(t?.open)try{return t.send(e),!0}catch{}return!1};ie.send=n=>{for(let e of n.to?[n.to]:ie.order)e!==ie.id&&!Wo(e,n)&&e!==ie.host&&ie.id!==ie.host&&Wo(ie.host,{s:"via",to:e,m:n})};var Xo=()=>ie.host===ie.id;function El(n,e){ie.conns.set(e,n),ie.last.set(e,performance.now()),n.on("data",t=>{!t||typeof t!="object"||(ie.last.set(e,performance.now()),P1(e,t))}),n.on("close",()=>Mf(e,n)),n.on("error",()=>{})}function P1(n,e){if(e.s!=="ping"){if(e.s==="bye"){let t=ie.conns.get(n);Mf(n,t),t?.close();return}if(e.s==="via"){Xo()&&ie.order.includes(n)&&ie.order.includes(e.to)&&e.m&&typeof e.m=="object"&&Wo(e.to,{s:"rel",f:n,m:e.m});return}if(e.s==="rel"){n===ie.host&&ie.order.includes(e.f)&&e.m&&!e.m.s&&ie.on.msg({...e.m,f:e.f});return}if(e.s==="peer"){if(n===ie.host&&!ie.order.includes(e.id)){ie.order.push(e.id),ie.names[e.id]=Tr(e.name),ie.on.peer(e.id,ie.names[e.id]);let t=ie.wait.get(e.id);t&&(ie.wait.delete(e.id),km(t))}return}if(e.s==="left"){n===ie.host&&_f(e.id);return}!e.s&&ie.order.includes(n)&&ie.on.msg({...e,f:n})}}function Mf(n,e){e&&ie.conns.get(n)!==e||(ie.conns.delete(n),ie.order.includes(n)&&(Xo()?(_f(n),ie.send({s:"left",id:n})):n===ie.host&&_f(n)))}function _f(n){if(!ie.order.includes(n)||n===ie.id)return;ie.order=ie.order.filter(i=>i!==n);let e=ie.conns.get(n);ie.conns.delete(n),e?.close(),ie.calls.get(n)?.close(),ie.calls.delete(n),n===ie.host&&(ie.host=ie.order[0],Xo()&&I1(ie.code)),ie.on.left(n,ie.host)}async function I1(n){for(let e=0;e<8&&ie.peer&&ie.code===n&&Xo();e++){await new Promise(t=>setTimeout(t,2500+e*1500));try{let t=await yf(vf+n);if(ie.code!==n||!ie.peer){t.destroy();return}ie.door=t,Om(t);return}catch{}}}function Om(n){n.on("connection",e=>e.on("open",()=>{let t=e.metadata||{};if(t.join){if(!Xo()||ie.order.length>=Um){e.send({s:"err",msg:ie.order.length>=Um?"M\xEDstnost je pln\xE1.":"M\xEDstnost u\u017E neexistuje."}),setTimeout(()=>e.close(),600);return}let i=e.peer;if(ie.order.includes(i))return e.close();let s=Tr(t.name);El(e,i),e.send({s:"joined",host:ie.id,peers:ie.order.map(r=>({id:r,name:ie.names[r]}))}),ie.send({s:"peer",id:i,name:s}),ie.order.push(i),ie.names[i]=s,ie.on.peer(i,s)}else ie.conns.has(e.peer)||El(e,e.peer)})),n.on("call",e=>ie.order.includes(e.peer)?km(e):ie.wait.set(e.peer,e))}function km(n){ie.calls.set(n.peer,n),n.on("stream",e=>ie.on.voice(n.peer,e)),n.localStream||n.answer(ie.stream())}function Bm(n){ie.peer=n,ie.id=n.id,Om(n),n.on("disconnected",()=>setTimeout(()=>{ie.peer===n&&!n.destroyed&&n.reconnect()},3e3)),n.on("error",e=>console.warn("peer",e.type))}ie.create=async n=>{ie.close();for(let e=0;;e++){let t=R1();try{let i=await yf(vf+t);Bm(i),Object.assign(ie,{code:t,host:i.id,order:[i.id],names:{[i.id]:Tr(n)}});return}catch(i){if(i.type!=="unavailable-id"||e>4)throw xf[i.type]||"M\xEDstnost se nepoda\u0159ilo zalo\u017Eit."}}};ie.join=async(n,e)=>{ie.close();let t;try{t=await yf()}catch(i){throw xf[i.type]||"Spojen\xED selhalo."}Bm(t);try{await new Promise((i,s)=>{let r=t.connect(vf+n,{reliable:!0,serialization:"json",metadata:{join:1,name:Tr(e)}}),o=setTimeout(()=>s("Nepoda\u0159ilo se spojit nap\u0159\xEDmo. N\u011Bkter\xFD z router\u016F to nejsp\xED\u0161 blokuje, zkuste jinou s\xED\u0165."),15e3);t.on("error",a=>{a.type==="peer-unavailable"&&s(xf[a.type])}),r.once("data",a=>{if(clearTimeout(o),a.s!=="joined")return s(a.msg?String(a.msg):"Spojen\xED selhalo.");Object.assign(ie,{code:n,host:a.host,order:[...a.peers.map(c=>c.id),t.id],names:{[t.id]:Tr(e)}}),a.peers.forEach(c=>ie.names[c.id]=Tr(c.name)),El(r,a.host);for(let c of a.peers)if(c.id!==a.host){let l=t.connect(c.id,{reliable:!0,serialization:"json",metadata:{}});l.on("open",()=>El(l,c.id))}i()})})}catch(i){throw ie.close(),i}};ie.callAll=()=>{for(let n of ie.order)if(n!==ie.id&&!ie.calls.has(n)){let e=ie.peer.call(n,ie.stream());e&&(ie.calls.set(n,e),e.on("stream",t=>ie.on.voice(n,t)))}};ie.bye=()=>{for(let n of ie.conns.keys())Wo(n,{s:"bye"})};ie.close=()=>{ie.bye();let n=ie.peer,e=ie.door;Object.assign(ie,{peer:null,door:null,id:null,host:null,code:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map}),n?.destroy(),e?.destroy()};ie.tick=()=>{if(!ie.peer)return;let n=performance.now();for(let[e]of ie.conns)if(Wo(e,{s:"ping"}),n-(ie.last.get(e)||n)>9e3){let t=ie.conns.get(e);Mf(e,t),t?.close()}};var bf=16,zm=1.8,Hm=10,$t,Sf,Al,qo,Er,wl,Gm,Kn=new Map,Be={state:"none",level:0,on:!0,vol:1,record:!1},L1="registerProcessor('cap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})";Be.setup=()=>{$t||(Ce.init(),$t=Ce.ctx(),Sf=$t.createMediaStreamDestination(),qo=$t.createGain(),qo.connect(Sf),Gm=$t.audioWorklet?.addModule(URL.createObjectURL(new Blob([L1],{type:"text/javascript"}))).then(()=>!0,()=>!1)||Promise.resolve(!1))};Be.stream=()=>(Be.setup(),Sf.stream);Be.enable=async()=>{if(Be.setup(),Al)return!0;try{let n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});Al=n;let e=$t.createMediaStreamSource(n);return Er=$t.createAnalyser(),Er.fftSize=1024,wl=new Float32Array(1024),e.connect(qo),e.connect(Er),Be.state="ok",!0}catch{return Be.state=navigator.mediaDevices?"denied":"insecure",!1}};Be.stopMic=()=>{Al?.getTracks().forEach(n=>n.stop()),Al=null,Er=null,Be.state="none",Be.level=0};Be.attach=async(n,e)=>{Be.setup(),Be.detach(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=$t.createMediaStreamSource(e),s=$t.createGain(),r=$t.createBiquadFilter(),o=$t.createPanner(),a=$t.createGain();o.panningModel="HRTF",o.rolloffFactor=0,s.gain.value=0,a.gain.value=.22,r.frequency.value=15e3,i.connect(r).connect(s).connect(o).connect(Ce.out()),o.connect(a).connect(Ce.rev());let c={el:t,s:i,g:s,l:r,p:o,w:a,rms:0,clips:[],cur:null,pre:[],quiet:0,ok:!0};if(Kn.set(n,c),await Gm&&Kn.get(n)===c){let l=new AudioWorkletNode($t,"cap",{numberOfOutputs:0});l.port.onmessage=u=>D1(c,u.data),i.connect(l),c.n=l}};Be.detach=n=>{let e=Kn.get(n);if(e){Kn.delete(n),e.el.srcObject=null;for(let t of["s","g","l","p","w","n"])e[t]?.disconnect()}};Be.clear=()=>{for(let n of[...Kn.keys()])Be.detach(n)};function D1(n,e){let t=0;for(let r of e)t+=r*r;n.rms=Math.sqrt(t/e.length);let i=e.length/$t.sampleRate,s=n.rms>.012;if(!Be.record||!n.ok){n.cur=null,n.pre=[],n.ok||(n.clips=[]);return}if(!n.cur){n.pre.push(e),n.pre.length>3&&n.pre.shift(),s&&(n.cur=n.pre,n.pre=[],n.loud=i,n.quiet=0);return}if(n.cur.push(e),s?(n.loud+=i,n.quiet=0):n.quiet+=i,n.quiet>.4||n.cur.length*i>3.2){if(n.loud>.35){let r=n.cur.length*e.length,o=$t.createBuffer(1,r,$t.sampleRate),a=o.getChannelData(0),c=.01;n.cur.forEach((d,p)=>a.set(d,p*e.length));for(let d of a)c=Math.max(c,Math.abs(d));let l=Math.min(6,.6/c),u=$t.sampleRate*.03|0;for(let d=0;d<r;d++)a[d]*=l*Math.min(1,d/u,(r-d)/u);n.clips.length<Hm?n.clips.push(o):n.clips[Math.random()*Hm|0]=o}n.cur=null}}var N1=n=>Math.pow(Math.max(0,Math.min(1,1-(n-zm)/(bf-zm))),1.7);Be.place=(n,e,t,i,s)=>{let r=Kn.get(n);if(!r)return;let o=$t.currentTime,a=e?Math.hypot(e.x-t.x,e.z-t.z):0,c=s?0:e?N1(a)*(i?.5:1):.85;r.gain=c*Be.vol,r.g.gain.setTargetAtTime(r.gain,o,.07),r.l.frequency.setTargetAtTime(i&&e?850:15e3,o,.09);let l=e&&a>.4?e:{x:t.x+t.fx,y:t.y,z:t.z+t.fz};r.p.positionX.value=l.x,r.p.positionY.value=l.y??1.5,r.p.positionZ.value=l.z};Be.allow=(n,e)=>{let t=Kn.get(n);t&&(t.ok=e)};Be.talking=n=>{let e=Kn.get(n);return!!e&&e.rms>.012&&e.gain>.02};Be.gain=n=>Kn.get(n)?.gain;Be.node=n=>Kn.get(n)?.g.gain.value;Be.clips=n=>Kn.get(n)?.clips.length||0;Be.mimic=(n,e)=>{let t=Kn.get(n)?.clips;if(!t?.length)return!1;let i=t[Math.random()*t.length|0],s=$t.createBufferSource(),r=Ce.voiceOut(e);return s.buffer=i,s.playbackRate.value=.9+Math.random()*.1,r.gain.value=1.5*Be.vol,s.connect(r),s.start(),s.onended=()=>setTimeout(()=>r.kill(),1500),!0};Be.tick=n=>{if(qo&&qo.gain.setTargetAtTime(n?1:0,$t.currentTime,.02),!Er||!n){Be.level=0;return}Er.getFloatTimeDomainData(wl);let e=0;for(let i of wl)e+=i*i;let t=Math.sqrt(e/wl.length);Be.level=Math.max(t,Be.level*.9)};var lt=n=>document.querySelector(n),Ll=location.search.includes("debug"),jm=5,gn=(n,e,t)=>Math.max(e,Math.min(t,n)),At=(n,e,t)=>n+(e-n)*t,KT=Math.PI*2,Zo=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),$o=["Den 1. Pacienti z nult\xE9ho odd\u011Blen\xED nesp\xED. Pr\xFD \u010Dekaj\xED, a\u017E zhasneme.","Prim\xE1\u0159 nechal zazd\xEDt okna. \u201ENa sv\u011Btlo si zvykli moc rychle.\u201C","Nasloucha\u010Dovi jsme vzali o\u010Di. Od t\xE9 doby sly\u0161\xED i to, co si jen mysl\xEDm.","Sestra Al\u017Eb\u011Bta st\xE1la r\xE1no u m\xE9 postele. Porcel\xE1n na jej\xEDch rukou byl tepl\xFD.","Ve strop\u011B n\u011Bco \u0161kr\xE1be. \xDAdr\u017Eb\xE1\u0159 tam vlezl v \xFAter\xFD. \u0160kr\xE1be to d\xE1l.","Nesvi\u0165te na m\u016Fry. Nesvi\u0165te na m\u016Fry. NESVI\u0164TE.","Sanit\xE1\u0159 Hrub\xFD nem\xE1 v dokumentaci datum n\xE1stupu. Ani datum \xFAmrt\xED.","V\xFDtah jezd\xED jen dol\u016F. Nahoru jede teprve z p\xE1t\xE9ho patra. Kdo to navrhl?","Po\u010D\xEDtal jsem dve\u0159e. Dvakr\xE1t. Dnes je jich o t\u0159i v\xEDc ne\u017E v\u010Dera.","Chodby se p\u0159es noc p\u0159eskl\xE1d\xE1vaj\xED. Mapu kreslete v\u017Edycky znovu.","Sv\xED\u010Dky nejsou pro bohy. Sv\xED\u010Dky jsou, aby se vid\u011Blo, kdo stoj\xED za v\xE1mi.","Pokud tohle \u010Dtete, jste nov\xFD pacient. V\xEDtejte na odd\u011Blen\xED 0."],U1=[["bat","Lep\u0161\xED \u010Dl\xE1nky","Baterka vydr\u017E\xED o 40 % d\xE9le."],["sta","Druh\xFD dech","O 40 % v\xEDc v\xFDdr\u017Ee p\u0159i b\u011Bhu."],["quiet","M\u011Bkk\xE9 podr\xE1\u017Eky","Kroky jsou o 35 % ti\u0161\u0161\xED."],["hp","Morfium","O jeden \u017Eivot v\xEDc a pln\xE9 uzdraven\xED."],["burn","Halogen","Sv\u011Btlo p\xE1l\xED Plazivce dvakr\xE1t tolik."],["flare","Krabice sv\u011Btlic","T\u0159i sv\u011Btlice nav\xEDc."],["bottle","Pr\xE1zdn\xE9 lahve","\u010Cty\u0159i lahve nav\xEDc."],["fast","Adrenalin","Pohyb o 7 % rychlej\u0161\xED."],["hands","Zru\u010Dnost","V\u0161echny \u010Dinnosti trvaj\xED polovi\u010Dn\xED dobu."],["eyes","Ko\u010Di\u010D\xED o\u010Di","Ve tm\u011B vid\xED\u0161 o n\u011Bco v\xEDc."]],F1={none:"",blackout:"V\xFDpadek: nesv\xEDt\xED jedin\xE1 lampa.",fog:"Mlha: sv\u011Btlo dos\xE1hne sotva p\xE1r metr\u016F.",flood:"Zatopeno: kroky ve vod\u011B je sly\u0161et d\xE1l.",red:"Nouzov\xE9 osv\u011Btlen\xED: v\u0161echno je rud\xE9."},O1={fuse:["Najdi pojistky a zapoj je do rozvad\u011B\u010De","pojistky"],valve:["Otev\u0159i parn\xED ventily","ventily"],candle:["Zapal ritu\xE1ln\xED sv\xEDce","sv\xEDce"]},k1={fuse:"pojistku",battery:"baterie",medkit:"l\xE9k\xE1rni\u010Dku",flare:"sv\u011Btlici",bottle:"lahev",file:"spis pacienta"},B1=["#5a2a1e","#1f3d4f","#3f4a22","#4a3a55"],Re=Object.assign({best:0,night:1,wins:0,runs:0,notes:0,name:"",sens:1,bright:1,vol:.8,q:"auto",maxF:0,mic:"open",vv:1,mim:!0,mus:.7},(()=>{try{return JSON.parse(localStorage.oddeleni0||"{}")}catch{return{}}})()),Is=()=>{try{localStorage.oddeleni0=JSON.stringify(Re)}catch{}};{let n="lights_fragment_begin",e=Qe[n],t=e.indexOf("RE_Direct("),i=e.indexOf(";",t)+1;Qe[n]=e.slice(0,t)+"{ vec3 sp0 = reflectedLight.directSpecular; "+e.slice(t,i)+" if ( UNROLLED_LOOP_INDEX < 2 ) reflectedLight.directSpecular = sp0; }"+e.slice(i)}var pn=new sl(lt("#c")),ln=new Gr,He=new hn(72,innerWidth/innerHeight,.04,60);He.rotation.order="YXZ";ln.add(He);ln.background=new We(0);var y=window.__g={mode:"load",players:new Map,me:null,host:!0,L:null,W:null,dir:null,mon:[],flares:[],t:0,night:1,floor:1,score:0,bank:0,done:0,alarm:!1,ready:new Set,perks:{},solo:!0,keys:{},fear:0,chase:0,scene:ln,cam:He,pipe:pn},Zm,Tf,Jm=new so(5926016,1709584,.1);ln.add(Jm);var Af=(n,e)=>{let t=new ao(16777215,0,26,.5,.6,2);return t.castShadow=n,t.shadow.mapSize.set(e,e),t.shadow.bias=-.0012,t.shadow.normalBias=.018,t.shadow.camera.near=.12,t.shadow.radius=2.2,ln.add(t,t.target),t},kt=Af(!0,1024),Dl=Array.from({length:4},()=>{let n=Af(!0,512);return n.angle=1.2,n.distance=9,n.penumbra=.8,n.lamp=null,n.k=0,n}),jo=[],z1=Array.from({length:5},()=>{let n=new co(16777215,0,8,2);return ln.add(n),n}),[Qn,Yo,os,H1,G1]=z1,ei=new Zt;{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,40,64);t.addColorStop(0,"#3a3d42"),t.addColorStop(.3,"#8a8f96"),t.addColorStop(.42,"#2a2c30"),t.addColorStop(1,"#08090a"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=ei.mat=new no({matcap:new xs(n)}),s=(o,a,c,l)=>{let u=new dt(new Ot(o,a,c,20),i);u.rotation.x=Math.PI/2,u.position.z=l,ei.add(u)};s(.017,.017,.16,0),s(.027,.019,.045,-.1),s(.028,.028,.02,-.13);for(let o=0;o<5;o++)s(.0185,.0185,.006,-.03+o*.02);let r=new dt(new Qr(.024,20),new Sn({color:0,side:2}));r.position.z=-.141,ei.add(r),ei.lens=r,He.add(ei)}var V1=(()=>{let e=new Float32Array(2100);for(let r=0;r<700*3;r++)e[r]=Math.random()*9;let t=new Nt;t.setAttribute("position",new un(e,3));let i=new Xt({transparent:!0,depthWrite:!1,blending:ys,uniforms:{t:{value:0},c:{value:new z},o:{value:new z},d:{value:new z},I:{value:0},co:{value:.9}},vertexShader:"uniform float t,I,co; uniform vec3 c,o,d; varying float a; void main(){vec3 p=position+vec3(sin(t*.21+position.y*3.)*.4+t*.03,sin(t*.17+position.x*5.)*.3-t*.02,cos(t*.19+position.z*4.)*.4); p=mod(p-c,9.)-4.5+c; vec3 q=p-o; float l=length(q); a=I*smoothstep(co,mix(co,1.,.6),dot(q/l,d))/(1.+l*l*.7)*smoothstep(.35,.9,l); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(5.5/-v.z,1.,4.5);}",fragmentShader:"varying float a; void main(){float r=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.94,.82)*a*smoothstep(.5,.1,r),1.);}"}),s=new jr(t,i);return s.frustumCulled=!1,ln.add(s),s})(),tt={id:1,code:"",send(n){y.solo||ie.send(n)},all(n){tt.send(n),r0(n,tt.id)},act(n){n.t="act",y.host?n0(n,tt.id):tt.send({...n,to:ie.host})}};async function W1(n){Be.setup(),ie.stream=Be.stream,Re.mic!=="off"&&await Be.enable();let e=Re.name||"Hr\xE1\u010D";n?await ie.join(n,e):await ie.create(e),tt.id=ie.id,tt.code=ie.code,y.solo=!1,y.host=ie.host===ie.id,[...y.players.values()].forEach(Rf),y.players.clear();for(let t of ie.order)Cf(t,ie.names[t],t===ie.id);ie.callAll()}ie.on.voice=(n,e)=>Be.attach(n,e);ie.on.peer=(n,e)=>{Cf(n,e),y.host&&(tt.send({t:"lobby",night:y.night,to:n}),(y.mode==="play"||y.mode==="between")&&tt.send({...X1(),to:n})),Ls(e+" se p\u0159ipojil"),y.mode==="lobby"&&Ul()};ie.on.msg=n=>{y.solo||(n.t==="act"?y.host&&n0(n,n.f):(n.t==="p"||n.t==="rev"||n.f===ie.host)&&r0(n,n.f))};ie.on.left=(n,e)=>{let t=y.players.get(n);t&&(Ls(t.name+" ode\u0161el"),Rf(t)),Be.detach(n),y.ready.delete(n),e===tt.id&&!y.host&&(y.host=!0,y.mode==="play"&&(Qm(),y.dir.unpack(y.mon.map(i=>[i.id,i.tx,i.tz,i.yaw,i.st,i.up])),y.dir.time=99,Ls("Te\u010F hostuje\u0161 hru ty"))),y.mode==="lobby"&&Ul(),y.host&&i0(),y.mode==="over"&&Uf()};var X1=()=>({t:"snap",st:y.startEv,door:y.L.doors.map(n=>+n.open),item:y.L.items.filter(n=>n.taken).map(n=>n.i),node:y.L.nodes.filter(n=>n.done).map(n=>n.i),done:y.done,bank:y.bank,alarm:y.alarm,score:y.score});function Cf(n,e,t){let i={id:n,name:e,me:t,x:0,z:0,yaw:0,pitch:0,fl:!1,foc:!1,cr:!1,mv:0,n:0,hp:3,st:"ok",hid:-1,bp:1,inv:0,idx:0,tx:0,tz:0,tyaw:0,sd:0,sp:0},s=[...y.players.values()].map(r=>r.idx);for(;s.includes(i.idx);)i.idx++;if(y.players.set(n,i),t)y.me=Object.assign(i,{bat:100,sta:100,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,vy:0,h:1.62,bob:0,bleed:0});else{i.m=Po("human",B1[i.idx%4]),ln.add(i.m);let r=new dt(new Ot(.02,.016,.16,12),new qt({color:1513498,roughness:.4})),o=new dt(new di(.018,10,8),new Sn);if(r.position.set(-.06,-.1,.03),r.rotation.x=-1.4,o.position.y=-.08,r.add(o),i.len=o,i.m.b.haR.add(r),i.torch=r,i.tag=du(e,"#c9c6b8",.5),i.tag.position.y=2.05,i.m.add(i.tag),!jo.find(a=>!a.owner)){let a=Af(!0,512);a.angle=.5,a.color.set(16773336),jo.push(a)}i.l=jo.find(a=>!a.owner),i.l.owner=i,i.l.visible=!0}return Km(),i}function Rf(n){n.m&&ln.remove(n.m),n.l&&(n.l.owner=null,n.l.visible=!1),y.players.delete(n.id),Km()}var Km=()=>{let n=jo.filter(e=>e.owner).length>=2?3:4;Dl.forEach((e,t)=>e.visible=t<n)};function Qm(){y.dir=new ol(y.L,{door:(n,e,t)=>tt.all({t:"door",i:n,o:e,bang:t}),hit:Y1,lit:$1,glow:Pl,ev:(n,e)=>tt.all({t:"mev",k:n,i:e.id})},1+.035*(y.floor-1)+.06*(y.night-1)),y.dir.alarm=y.alarm}function q1(){y.W?.dispose(),y.mon.forEach(n=>{ln.remove(n.m),n.m.children[0].skeleton.dispose()}),y.flares.forEach(n=>ln.remove(n.o)),y.mon=[],y.flares=[],y.shards=[],y.dir=null,Dl.forEach(n=>{n.lamp=null,n.k=0,n.intensity=0})}function e0(n,e,t){q1();let i=y.L=Jp(n,e,t);y.W=sm(i,Zm),ln.add(y.W.group),y.seen=new Uint8Array(i.N*i.N),y.mon=i.spawns.map((s,r)=>{let o=Po(s.type);return o.seed=r*7,o.position.set(s.x,0,s.z),ln.add(o),{id:r,type:s.type,m:o,x:s.x,z:s.z,tx:s.x,tz:s.z,yaw:0,ty:0,st:0,up:0,y:0,snd:Math.random()*6,stp:0}})}function Vm(n,e){n={...n,seed:n.seed|0,run:n.run|0,floor:gn(n.floor|0,1,jm),night:gn(n.night|0,1,5)},y.startEv=n,y.floor=n.floor,y.night=n.night,n.reset&&(y.score=0,y.perks={},Object.assign(y.me,{hp:3,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,bat:100}),Re.runs++,Is()),y.done=0,y.bank=0,y.alarm=!1,y.lift=0,y.ready.clear(),y.time=0,y.over=!1,y.stats={files:0},e0(n.seed,n.floor,n.night);let t=y.me,i=y.L.elev;[...y.players.values()].forEach(r=>{r.st="ok",r.hid=-1,r.inv=0}),t.hp<=0&&(t.hp=1);let s=t.idx;Object.assign(t,{x:i.x+(s%2?.5:-.5)*(y.players.size>1),z:i.z+(s>1?.5:-.3),yaw:Math.PI,pitch:0,fl:!0,sta:100,hid:-1,bat:Math.max(t.bat,55)}),t.tx=t.x,y.host&&Qm(),Jo("play"),Ce.wet=y.L.mod==="flood",e||(Ce.play("ding"),Ce.play("bang",null,.5)),hM(),Df()}var Pf=n=>{let e=new Date,t=n?To(e.getFullYear()*400+e.getMonth()*31+e.getDate(),77):Math.random()*2**31|0;y.run=t,tt.all({t:"start",seed:To(t,1),run:t,floor:1,night:y.night,reset:1})},t0=()=>tt.all({t:"start",seed:To(y.startEv.run,y.floor+1),run:y.startEv.run,floor:y.floor+1,night:y.night});function n0(n,e){let t=y.players.get(e),i=y.L;if(t){if(n.a==="ready")return y.ready.add(e),i0();if(y.mode==="play"){if(n.a==="door"){let s=i.doors[n.i];if(!s)return;tt.all({t:"door",i:n.i,o:s.open?0:1}),y.dir.noise(s.wx,s.wz,t.cr?4:8.5)}if(n.a==="item"&&i.items[n.i]&&!i.items[n.i].taken&&tt.all({t:"item",i:n.i,by:e}),n.a==="node"){let s=i.nodes[n.i];if(!s||s.done||y.alarm)return;if(s.type==="panel"){if(!y.bank)return;tt.all({t:"node",i:n.i,k:y.bank,by:e})}else tt.all({t:"node",i:n.i,k:1,by:e});y.dir.noise(s.x,s.z,s.type==="candle"?5:15),y.done>=i.need&&(tt.all({t:"power"}),y.dir.alarm=!0)}n.a==="throw"&&tt.all({t:"throw",k:n.k,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz}),n.a==="noise"&&y.dir.noise(n.x,n.z,Math.min(n.r,16)),n.a==="rev"&&tt.all({t:"rev",id:n.id,by:e})}}}function i0(){y.mode==="between"&&y.host&&[...y.players.keys()].every(n=>y.ready.has(n))&&t0()}function Y1(n,e){n.inv>y.t||(n.inv=y.t+3.5,tt.all({t:"hit",id:n.id,k:e.type}))}var Pl=(n,e)=>{let t=(i,s)=>Math.hypot(i.x-n,i.z-e)<s;return y.L.lamps.some(i=>(i.on||y.alarm||i.elev||i.flick>.8)&&!(i.dead>y.t)&&t(i,11))||y.flares.some(i=>t(i,12))||y.L.nodes.some(i=>i.done&&i.type==="candle"&&t(i,10))||y.mon.some(i=>i.type==="orderly"&&t(i,10))},s0=n=>{if(n.dead>y.t)return .02;if(y.alarm&&!n.elev)return .35+.65*Math.pow(Math.sin(y.t*2.6+n.x*.1)*.5+.5,2);if(!n.on)return n.flick>.8&&Math.sin(y.t*.7+n.ph)>.86&&Math.sin(y.t*47+n.ph)>.3?.5:0;if(!n.flick)return 1;let e=Math.sin(Math.floor(y.t*21+n.ph)*91.7)*4371.3,t=e-Math.floor(e);return Math.sin(y.t*.9+n.ph)*Math.sin(y.t*2.3+n.ph*2)>.75-n.flick*.7&&t<.6?.12:1};function $1(n,e){for(let t of y.L.lamps)if(Math.hypot(t.x-n,t.z-e)<4.2&&(y.alarm||t.on)&&!(t.dead>y.t)&&tn(y.L,n,e,t.x,t.z))return!0;for(let t of y.L.nodes)if(t.done&&t.type==="candle"&&Math.hypot(t.x-n,t.z-e)<3.5)return!0;for(let t of y.flares)if(Math.hypot(t.x-n,t.z-e)<4.5)return!0;return!1}function r0(n,e){let t=y.L,i=y.me,s=y.players.get(e);switch(n.t){case"p":s&&!s.me&&(Object.assign(s,{tx:+n.x||0,tz:+n.z||0,tyaw:+n.y||0,va:gn(+n.va||1.1,.3,3.14),tp:+n.p||0,fl:!!(n.fg&1),foc:!!(n.fg&2),cr:!!(n.fg&4),mv:+n.mv||0,n:+n.n||0,hp:+n.hp||0,st:["ok","down","dead"].includes(n.st)?n.st:"ok",hid:Number.isInteger(n.hid)&&y.L?.lockers[n.hid]?n.hid:-1,bp:+n.bp||1}),Be.allow(e,!(n.fg&8)),Math.hypot(s.x-n.x,s.z-n.z)>4&&(s.x=n.x,s.z=n.z));break;case"lobby":y.night=gn(n.night|0,1,5),y.mode==="lobby"&&Ul();break;case"start":Vm(n);break;case"snap":Vm({...n.st,reset:1},!0),n.door.forEach((r,o)=>y.L.doors[o].open=!!r),n.item.forEach(r=>{y.L.items[r].taken=!0,y.W.items[r].visible=!1}),n.node.forEach(r=>{y.L.nodes[r].done=!0}),y.done=n.done,y.bank=n.bank,y.alarm=n.alarm,y.score=+n.score||0,Wm();break;case"m":if(!y.host)for(let[r,o,a,c,l,u,d]of n.a){let p=y.mon[r];p&&(p.tx=o,p.tz=a,p.ty=c,p.st=l,p.up=u,p.hot=d)}break;case"door":{let r=t.doors[n.i];r.open=!!n.o,Ce.play(n.bang?"slam":"door",{x:r.wx,z:r.wz},1,(n.o?1:0)|(r.metal?2:0));break}case"item":{let r=t.items[n.i];r.taken=!0,y.W.items[n.i].visible=!1,Ce.play("pick",r,.8),r.type==="fuse"&&(y.bank++,Ls(`Pojistka (${y.done+y.bank}/${t.need})`)),r.type==="file"&&(y.score+=40,y.stats.files++),n.by===tt.id&&j1(r.type);break}case"node":{let r=t.nodes[n.i];y.done+=n.k,y.score+=25*n.k*y.floor,r.type==="panel"?(y.bank=0,r.done=y.done>=t.need):r.done=!0,Ce.play({panel:"insert",valve:"steam",candle:"candle"}[r.type],r,1.2),Wm(),y.done<t.need&&Ls(`${y.done} z ${t.need}`);break}case"power":y.alarm=!0,clearTimeout(y.bt),Ce.play("power"),Ce.play("sting"),Di("V\xFDtah m\xE1 proud. Sly\u0161ely to i ony. B\u011B\u017E k v\xFDtahu!",6);break;case"throw":{let r=pu(n.k);ln.add(r),y.flares&&(n.k==="flare"?y.flares:y.shards||=[]).push({o:r,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,t:0,id:"f"+Math.random()}),n.k==="flare"&&Ce.play("flare",n);break}case"mev":{let r=y.mon[n.i];if(!r)break;Ce.play(n.k==="doll"?"dollhum":r.type,r,1.6,2),n.k==="spot"&&i.st==="ok"&&Math.hypot(r.x-i.x,r.z-i.z)<12&&Ce.play("sting",null,.8);break}case"mim":{let r=y.mon[n.i];if(!r||n.who===tt.id)break;let o={x:r.x,y:r.y>.5?2.5:1.5,z:r.z};r.spoke=y.t,n.v&&Be.mimic(n.who,o)||Ce.play(n.v2<.75?"mimstep":"mimclick",{...o,y:.2},.9);break}case"hit":n.id===tt.id?Z1(n.k):Ce.play("scare",y.players.get(n.id),.5);break;case"rev":n.id===tt.id&&i.st==="down"&&(i.st="ok",i.hp=1,Ce.play("heal"),Di("Jsi zp\xE1tky na nohou.",2)),n.by===tt.id&&(y.score+=30);break;case"end":y.score=+n.score||0,Q1();break;case"over":eM(+n.score||0);break}}function Wm(){y.L.nodes.forEach((n,e)=>{let t=y.W.nodes[e];t.slots?.forEach((i,s)=>i.visible=s<y.done),t.fl?.forEach(i=>i.visible=n.done)})}function j1(n){let e=y.me;if(n==="battery"&&(e.spare++,e.bat<40&&If()),n==="medkit"&&(e.hp<e.maxHp?o0():e.med++),n==="flare"&&e.flare++,n==="bottle"&&e.bottle++,n==="file"){let t=$o[Re.notes%$o.length];Re.notes<$o.length&&(Re.notes++,Is()),Di("\u201E"+t.replace(/[„“]/g,"")+"\u201C",7)}}var If=()=>{let n=y.me;n.spare>0&&n.bat<95&&(n.spare--,n.bat=Math.min(100,n.bat+55),Ce.play("click"))},o0=()=>{y.me.hp=Math.min(y.me.maxHp,y.me.hp+1),Ce.play("heal")};function Z1(n){let e=y.me;e.st==="ok"&&(e.hid=-1,e.hp--,y.hurt=1,e.boost=4,Ce.play("scare"),K1(n),e.hp<=0&&(y.players.size===1&&e.adren>0?(e.adren--,e.hp=1,e.black=3.2,e.safe=!0,Di("Posledn\xED d\xE1vka adrenalinu. P\u0159\xED\u0161t\u011B u\u017E se neprobere\u0161.",5)):(e.st="down",e.bleed=50,e.fl=!1,y.players.size>1&&Di("Jsi na zemi. Spoluhr\xE1\u010D t\u011B m\u016F\u017Ee zvednout.",5))))}var J1={};function K1(n){let e=J1[n]||=Po(n);e.scare=!0,e.visible=!0,e.stand=0,ln.add(e),y.scare={s:e,t:0,k:n}}function Q1(){let n=y.floor>=jm;if(Re.best=Math.max(Re.best,y.score),Re.maxF=Math.max(Re.maxF,y.floor),Ce.play("lift"),n){Re.wins++,Re.night=Math.max(Re.night,Math.min(5,y.night+1)),Is(),Ce.play("win"),Jo("over"),y.won=!0,Uf();return}Is(),Jo("between"),pM()}function eM(n){y.score=n,y.won=!1,Re.best=Math.max(Re.best,n),Re.maxF=Math.max(Re.maxF,y.floor-1),Is(),setTimeout(()=>{y.mode==="play"&&y.over&&(Jo("over"),Uf())},2600),y.over=!0}var rn=y.keys,Lf=()=>y.mode==="play"&&!y.paused;addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||(y.mode==="play"&&(["Tab","Space","AltLeft"].includes(n.code)||n.ctrlKey&&!n.shiftKey&&n.code!=="KeyR")&&n.preventDefault(),n.repeat)||(rn[n.code]=!0,!Lf()))return;let e=y.me;if((n.code==="Tab"||n.code==="KeyM")&&(y.map=!y.map,lt("#map").classList.toggle("hide",!y.map)),e.st==="ok"&&(n.code==="KeyF"&&e.hid<0&&(e.bat>0&&(e.fl=!e.fl),Ce.play("click")),n.code==="KeyR"&&If(),n.code==="KeyV"&&!y.solo&&Re.mic==="open"&&(Be.on=!Be.on,Ls(Be.on?"Mikrofon zapnut\xFD":"Mikrofon ztlumen\xFD")),n.code==="KeyH"&&e.med&&e.hp<e.maxHp&&(e.med--,o0()),n.code==="KeyC"&&(e.ct=!e.ct),n.code==="KeyG"&&e.flare>0&&Xm("flare"),n.code==="KeyQ"&&e.bottle>0&&Xm("bottle"),n.code==="KeyE"&&e.hid>=0)){let t=y.L.lockers[e.hid];e.hid=-1,e.x=t.x+t.fx*.75,e.z=t.z+t.fz*.75,e.eh=-1,Ce.play("locker",e),y.swal=!0}});addEventListener("keyup",n=>{rn[n.code]=!1,n.code==="KeyE"&&(y.swal=!1)});addEventListener("blur",()=>{for(let n in rn)rn[n]=!1});function Xm(n){let e=y.me;e[n]--;let t=new z(0,0,-1).applyEuler(He.rotation),i=n==="flare"?6:10;tt.act({a:"throw",k:n,x:He.position.x+t.x*.3,y:He.position.y-.1,z:He.position.z+t.z*.3,vx:t.x*i,vy:t.y*i+1.8,vz:t.z*i})}addEventListener("mousemove",n=>{if(!Lf()||!(document.pointerLockElement||y.noLock&&n.buttons&1))return;let e=y.me,t=.0021*Re.sens*(e.foc?.6:1),i=gn(n.movementX,-250,250),s=gn(n.movementY,-250,250);e.yaw-=i*t,e.pitch=gn(e.pitch-s*t,-1.45,1.45)});addEventListener("mousedown",n=>{n.button===2&&(y.rmb=!0),n.target.id==="c"&&Lf()&&!document.pointerLockElement&&Df()});addEventListener("mouseup",n=>{n.button===2&&(y.rmb=!1)});addEventListener("contextmenu",n=>n.preventDefault());function Df(){if(Ce.init(),Ll){y.noLock=!0;return}try{lt("#c").requestPointerLock()?.catch(()=>{})}catch{}}document.addEventListener("pointerlockerror",()=>{y.noLock=!0});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?(y.noLock=!1,y.menuOpen&&(y.menuOpen=!1,y.paused=!1,ti(""))):y.mode==="play"&&d0()});addEventListener("pagehide",()=>ie.bye());addEventListener("beforeunload",n=>{y.mode==="play"&&!Ll&&n.preventDefault()});var Li=new z,Wn=new z;function tM(){let n=y.me,e=y.L;if(n.st!=="ok"||n.hid>=0)return null;let t=null,i=.72,s=cs("hands")?.5:1,r=(o,a,c,l,u,d,p,g)=>{Li.set(o,a,c).sub(He.position);let x=Li.length();if(x>l)return;let f=Li.normalize().dot(Wn)+(x<.8?.15:0)-x*.02;f>i&&tn(e,n.x,n.z,o-(o-n.x)*.22,c-(c-n.z)*.22)&&(i=f,t={txt:u,hold:d*s,fn:p,key:g})};for(let o of e.doors){let a=o.open,c=a?o.wx+(o.axis===0?.3:-.45):o.wx,l=a?o.wz+(o.axis===0?.4:.3):o.wz;if(Li.set(c,1.2,l).sub(He.position),Li.length()>2.1)continue;let d=Li.normalize().dot(Wn)-.05;d>i&&(i=d,t={txt:a?"Zav\u0159\xEDt":"Otev\u0159\xEDt",hold:0,fn:()=>tt.act({a:"door",i:o.i}),key:"d"+o.i})}for(let o of e.items)o.taken||r(o.x,o.y+.05,o.z,2.3,"Vz\xEDt "+k1[o.type],0,()=>tt.act({a:"item",i:o.i}),"i"+o.i);for(let o of e.nodes)o.done||(o.type==="panel"?r(o.x,1.4,o.z,2.2,y.bank?"Zapojit pojistky":"Chyb\xED pojistky",y.bank?2:-1,()=>tt.act({a:"node",i:o.i}),"n"+o.i):r(o.x,o.y,o.z,2.3,o.type==="valve"?"Oto\u010Dit ventilem (hlu\u010Dn\xE9)":"Zap\xE1lit sv\xEDce",o.type==="valve"?3.5:2,()=>tt.act({a:"node",i:o.i}),"n"+o.i));e.lockers.forEach((o,a)=>{[...y.players.values()].some(c=>c.hid===a)||r(o.x+o.fx*.25,1.2,o.z+o.fz*.25,1.9,"Schovat se",0,()=>{n.hid=a,n.fl=!1,n.x=o.x,n.z=o.z,n.yaw=Math.atan2(-o.fx,-o.fz),n.pitch=0,y.swal=!0,Ce.play("locker",o)},"l"+a)});for(let o of y.players.values())!o.me&&o.st==="down"&&r(o.x,.4,o.z,2.5,"Zvednout: "+o.name,4,()=>tt.act({a:"rev",id:o.id}),"p"+o.id);return t}var cs=n=>y.perks[n]||0;function nM(n){let e=y.me,t=y.L;if(y.hurt=Math.max(0,(y.hurt||0)-n*.45),e.boost>0&&(e.boost-=n),e.black>0){e.black-=n,e.mv=0,e.n=0;return}if(e.st==="down"){e.n=0,e.mv=0,e.h=At(e.h,.35,n*4),y.players.size>1&&(e.bleed-=n)<0&&(e.st="dead",Di("Zem\u0159el jsi. Pokud ostatn\xED dojedou v\xFDtahem, v dal\u0161\xEDm pat\u0159e se vr\xE1t\xED\u0161.",6));return}if(e.st==="dead"){e.n=0,e.mv=0;return}if(e.hid>=0){e.n=0,e.mv=0,e.h=1.55,e.sta=Math.min(100,e.sta+n*14);let A=t.lockers[e.hid],S=Math.atan2(-A.fx,-A.fz);e.yaw=S+gn(Zo(S,e.yaw),-.6,.6),e.pitch=gn(e.pitch,-.4,.4);return}let i=(rn.KeyD||rn.ArrowRight?1:0)-(rn.KeyA||rn.ArrowLeft?1:0),s=(rn.KeyS||rn.ArrowDown?1:0)-(rn.KeyW||rn.ArrowUp?1:0),r=Math.hypot(i,s);r&&(i/=r,s/=r),e.cr=!!(rn.Space||e.ct);let o=(rn.ShiftLeft||rn.ShiftRight)&&r&&!e.cr&&s<=.1;e.sta<=0&&(e.tired=!0),e.sta>25&&(e.tired=!1);let a=o&&!e.tired;e.sta=gn(e.sta+n*(a?-(e.boost>0?4:15)/(1+.4*cs("sta")):r?9:15),0,100);let c=(e.cr?1.3:a?4.5:2.4)*(1+.07*cs("fast"))*(e.boost>0?1.18:1)*(y.useP>0?.3:1),l=Math.sin(e.yaw),u=Math.cos(e.yaw),d=(i*u+s*l)*c,p=(-i*l+s*u)*c,g=Math.min(1,n*11);e.vx=At(e.vx||0,r?d:0,g),e.vz=At(e.vz||0,r?p:0,g);let x=e.x,f=e.z;e.x+=e.vx*n,e.z+=e.vz*n,Kp(t,e,.29);let h=Math.hypot(e.x-x,e.z-f);e.spd=h/n,e.mv=e.spd<.3?0:a?2:1,e.n=e.mv===0?0:(e.cr?.9:a?11.5:4.4)*Math.pow(.65,cs("quiet")),e.h=At(e.h,e.cr?.95:1.62,Math.min(1,n*9)),e.sd+=h;let m=e.cr?.95:a?1.45:1.05;e.sd>m&&(e.sd=0,Ce.play("step",null,1,e.cr?.12:a?.75:.38)),e.bob+=h*Math.PI/m,e.foc=!!y.rmb&&e.fl,e.fl&&(e.bat-=n*(e.foc?1.25:.42)/(1+.4*cs("bat")),e.bat<=0&&(e.bat=0,e.spare?If():(e.fl=!1,Ce.play("click"),Ls("Baterka je vybit\xE1")))),e.bp=1+cs("burn");let v=y.use=tM();if(rn.KeyE&&v&&!y.swal&&v.hold>=0)if(v.hold===0)v.fn(),y.swal=!0;else{if(y.useK!==v.key&&(y.useK=v.key,y.useP=0),y.useP+=n,v.key[0]==="n"&&t.nodes[+v.key.slice(1)].type==="valve"){let A=t.nodes[+v.key.slice(1)];y.W.nodes[A.i].wheel.rotation.z-=n*3,(y.vt=(y.vt||0)-n)<0&&(y.vt=.7,Ce.play("valve",A),tt.act({a:"noise",x:A.x,z:A.z,r:9}))}y.useP>=v.hold&&(v.fn(),y.useP=0,y.swal=!0)}else y.useP=0,y.useK=""}function iM(n){let e=y.L,t=y.me;y.time+=n,t.va=Math.min(3.14,em(He.aspect,He.fov+3,t.pitch)+(t.st==="down"?.5:0));for(let r of y.players.values())if(!r.me){let o=Math.min(1,n*11),a=r.x,c=r.z;r.x=At(r.x,r.tx,o),r.z=At(r.z,r.tz,o),r.yaw+=Zo(r.yaw,r.tyaw||0)*o,r.pitch=At(r.pitch,r.tp||0,o),r.sp=Math.hypot(r.x-a,r.z-c)/n,r.sd+=r.sp*n,r.sd>(r.mv===2?1.45:1.05)&&(r.sd=0,Ce.play("step",{x:r.x,y:.1,z:r.z},1,r.cr?.12:r.mv===2?1:.5))}for(let r of y.W.doors){let o=r.D.open?1:0;r.D.ajar=r.a>.02,r.a!==o&&(r.a=o>r.a?Math.min(1,r.a+n*2.2):Math.max(0,r.a-n*2.8),r.piv.rotation.y=r.b0+1.75*(r.a*r.a*(3-2*r.a)))}let i=(r,o)=>{if(r.rest)return!1;r.vy-=9.8*n;let a=Math.hypot(r.vx,r.vz),c=!1;return a>.05&&(Ts(e,r.x,r.z,r.vx/a,r.vz/a,a*n+.06)<a*n+.05?(s(r.x+Math.sign(r.vx)*.12,r.z)?r.vx*=-o:r.vz*=-o,c=!0):(r.x+=r.vx*n,r.z+=r.vz*n)),r.y+=r.vy*n,r.y>2.9-.05&&(r.vy=-Math.abs(r.vy)*.3),r.y<.025&&(r.y=.025,c=!0,r.vy=-r.vy*.3,r.vx*=.6,r.vz*=.6,Math.abs(r.vy)<.4&&Math.hypot(r.vx,r.vz)<.4&&(r.rest=!0)),r.o.position.set(r.x,r.y,r.z),r.rest||(r.o.rotation.x+=n*9),c},s=(r,o)=>e.g[Zn(e,r,o)]===0;if(y.flares=y.flares.filter(r=>(i(r,.4),r.t+=n,r.t>28?(ln.remove(r.o),!1):!0)),y.shards=(y.shards||[]).filter(r=>(r.t+=n,i(r,.3)||r.t>6?(Ce.play("glass",r,1.4),ln.remove(r.o),y.host&&y.dir.noise(r.x,r.z,17),!1):!0)),y.host&&!y.over){let r=[...y.players.values()];if(r.forEach(c=>{c.me&&c.black>0}),t.safe){t.safe=!1;for(let c of y.dir.ms)if(Math.hypot(c.x-t.x,c.z-t.z)<12){if(c.type==="doll"&&r.some(u=>!u.me&&pr(e,u,r,Pl,c.x,c.z,.42,c.yaw)))continue;let l=y.dir.farFrom(t,14);for(let u=0;u<12&&c.type==="doll"&&r.some(d=>pr(e,d,r,Pl,l.x,l.z,.75,c.yaw));u++)l=y.dir.farFrom(t,14);c.x=l.x,c.z=l.z,c.path=null,c.st=0}}y.dir.update(n,r,y.flares);for(let c of y.dir.ms){let l=y.mon[c.id];l.tx=c.x,l.tz=c.z,l.ty=c.yaw,l.st=c.st,l.up=c.up,l.hot=c.hot}if((y.nt=(y.nt||0)-n)<0&&(y.nt=1/13,y.solo||tt.send({t:"m",a:y.dir.pack()})),!y.solo&&y.time>25&&(y.mt=(y.mt??12)-n)<0){let c=y.dir.mimic(r);y.mt=c?18+Math.random()*32:3,c&&tt.all({t:"mim",i:c[0],who:c[1],v:Math.random()<.75?1:0,v2:Math.random()})}let o=r.filter(c=>c.st==="ok"),a=()=>Math.round(y.score);!o.length&&!(t.black>0)&&(y.over=!0,tt.all({t:"over",score:a()})),y.alarm&&o.length&&o.every(c=>e.g[Zn(e,c.x,c.z)]===4)?(y.lift+=n,y.lift>2&&(y.over=!0,tt.all({t:"end",score:Math.round(y.score+(100*y.floor+Math.max(0,420-y.time)/3)*(1+.25*(y.night-1)))}))):y.lift=0}!y.solo&&(y.pt=(y.pt||0)-n)<0&&(y.pt=1/16,tt.send({t:"p",x:+t.x.toFixed(2),z:+t.z.toFixed(2),y:+t.yaw.toFixed(3),va:+t.va.toFixed(2),p:+t.pitch.toFixed(2),fg:(t.fl?1:0)|(t.foc?2:0)|(t.cr?4:0)|(Re.mim?0:8),mv:t.mv,n:+t.n.toFixed(1),hp:t.hp,st:t.st,hid:t.hid,bp:t.bp}))}var a0=()=>{let n=y.me;return n.st!=="dead"?n:[...y.players.values()].find(e=>e.st==="ok")||n};function sM(n){let e=y.L,t=a0(),i=0,s=0;y.moths=[];for(let r of y.mon){let o=r.x,a=r.z,c=r.type==="doll",l=c&&y.host?1:Math.min(1,n*(y.host?30:12)),u=Math.hypot(r.tx-r.x,r.tz-r.z),d=c?[...y.players.values()]:null,p=c?{x:t.x,z:t.z,yaw:t.yaw,va:y.me.va,st:"ok",hid:t.hid,fl:t.fl,me:!0}:null,g=(S,R,b,_)=>pr(e,p,d,Pl,S,R,b,_),x=c&&u<2.5&&(g(r.x,r.z,.42,r.yaw)||u>.02&&g(At(r.x,r.tx,l),At(r.z,r.tz,l),.42,r.yaw));x||(u>5?(r.x=r.tx,r.z=r.tz):(r.x=At(r.x,r.tx,l),r.z=At(r.z,r.tz,l))),x||(r.yaw+=Zo(r.yaw,r.ty)*l);let f=n?Math.min(7,Math.hypot(r.x-o,r.z-a)/n):0,h=Math.hypot(r.x-t.x,r.z-t.z),m=h<24;r.y=At(r.y,r.up?1:0,Math.min(1,n*5));let v=r.m;v.near=h<3.5,m&&Io(v,n,y.t,f,r.st),v.visible=m&&h<28,v.position.set(r.x,r.y*(2.9-.02),r.z),v.rotation.set(0,r.yaw,0),r.y>.01&&(v.rotation.z=r.y*Math.PI),r.type==="moth"&&y.moths.push(r);let A=r.st===2||r.type==="doll"&&r.st===4?1:.55;if(i=Math.max(i,A*gn(1-h/13,0,1)),r.st===2&&r.type!=="doll"&&h<16){let S=1-h/18;S>s&&(s=S,y.who=r.type)}h<26&&(r.stp+=f*n,r.type==="orderly"&&r.stp>.95?(r.stp=0,Ce.play("ostep",{x:r.x,y:.1,z:r.z})):r.type==="listener"&&r.stp>1.1?(r.stp=0,Ce.play("step",{x:r.x,y:.1,z:r.z},.9,.7)):r.type==="doll"&&r.stp>.85&&(r.stp=0,Ce.play("doll",r,.8)),(r.snd-=n)<0&&r.type!=="doll"&&(r.snd=r.st===2?1.6+Math.random():r.type==="moth"?1.7:2.5+Math.random()*5,Ce.play(r.type,{x:r.x,y:r.y>.5?2.6:1.5,z:r.z},.75,r.st)),r.hot&&(r.bt=(r.bt||0)-n)<0&&(r.bt=.22,Ce.play("burn",r)))}for(let r of e.lamps)for(let o of y.moths)!r.elev&&Math.hypot(r.x-o.x,r.z-o.z)<5.5&&(!(r.dead>y.t)&&s0(r)>.3&&Ce.play("zap",r,.8),r.dead=y.t+2.5);if(y.fear=At(y.fear,y.mode==="play"?i:0,n*2),y.chase=At(y.chase,s,n*2.5),(y.hb=(y.hb||0)-n)<0){let r=Math.max(y.fear,y.me?.hp===1&&y.mode==="play"?.45:0);y.hb=1.15-r*.65,r>.18&&Ce.play("heart",null,r)}rM(n)}function rM(n){let e=y.me;if(!e||y.mode!=="play"||e.st==="dead")return;let t=gn((72-e.sta)/60,0,1),i=e.st==="down"?.75:y.fear>.5||e.hid>=0?.3:0;e.ex=t>(e.ex||0)?At(e.ex||0,t,Math.min(1,n*1.5)):Math.max(0,(e.ex||0)-n*.11);let s=Math.max(e.ex,i);if((e.brT=(e.brT||0)-n)>0||s<.16)return;e.brI=!e.brI;let r=s>.42;Ce.play("breath",null,r?.45+s*.65:.5+s*1.2,(e.brI?1:0)|(r?2:0)),e.brT=(r?(e.brI?.56:.74)*At(1.35,.92,(s-.42)/.58):e.brI?1.35:2.1)*(.94+Math.random()*.12)}var as={y:0,p:0},sn=new z,Ef=new z;function oM(n){let e=y.t,t=y.L,i=pn.fog.material.uniforms,s=pn.fin.material.uniforms,r=y.me,o=y.mode==="play"||y.mode==="between",a=o?a0():null;s.hurt.value=(y.hurt||0)*.9,s.fear.value=y.fear,s.gray.value=r&&o?r.st!=="ok"?.8:r.hp===1?.35:0:0,s.exp.value=1.15*Re.bright,s.lock.value=At(s.lock.value,r?.hid>=0&&o?1:0,Math.min(1,n*14));let c=y.mode==="between"?1:r?.black>0&&o?gn(r.black,0,1):y.over&&r?.st!=="ok"?1:0;if(s.fade.value=At(s.fade.value,c,Math.min(1,n*(c?2:1.2))),a)if(a.me&&a.st!=="dead"){let M=Math.sin(a.bob)*.032*(a.cr?.6:1),C=Math.cos(a.bob*.5)*.02,D=a.hid>=0?t.lockers[a.hid]:null;He.position.set((D?D.x+D.fx*.2:a.x)+Math.cos(a.yaw)*C,a.h+M,(D?D.z+D.fz*.2:a.z)-Math.sin(a.yaw)*C),He.rotation.set(a.pitch+Math.sin(e*.9)*.003,a.yaw,C*.18+(a.st==="down"?.7:0)+Math.sin(e*37)*.012*(y.hurt||0))}else He.position.set(a.x,1.62,a.z),He.rotation.set(a.pitch,a.yaw,0);else if(y.menuCam){let M=y.menuCam;He.position.set(M.x+Math.sin(e*.23)*.12,1.5+Math.sin(e*.31)*.04,M.z+Math.cos(e*.19)*.1),He.rotation.set(0,M.yaw+Math.sin(e*.17)*.05,0)}let l=72+(r?.mv===2&&o?5:0)-(r?.foc&&o?9:0)-y.fear*3;He.fov=At(He.fov,l,Math.min(1,n*6)),He.updateProjectionMatrix(),He.updateMatrixWorld(),Wn.set(0,0,-1).applyQuaternion(He.quaternion),Ef.set(1,0,0).applyQuaternion(He.quaternion),as.y+=Zo(as.y,He.rotation.y)*Math.min(1,n*11),as.p=At(as.p,He.rotation.x,Math.min(1,n*11));let u=r?Math.cos((r.bob||0)*.5)*.02:0;sn.set(0,0,-1).applyEuler(new Hn(as.p+Math.sin(e*1.3)*.008-.02,as.y+u+Math.sin(e*.8)*.008,0,"YXZ"));let d=a&&a.fl&&a.st==="ok"||!a&&y.menuCam?.fl,p=1;for(let M of y.moths||[])a&&(p=Math.min(p,Math.hypot(M.x-a.x,M.z-a.z)/7));let g=d?1:0;if(d&&(p<1||r&&a?.me&&r.bat<14)){let M=Math.sin(Math.floor(e*24)*78.2)*4375;M-Math.floor(M)<.35&&(g=.18)}let x=a?.foc?1:0;y.fz=At(y.fz||0,x,Math.min(1,n*8));let f=g*At(150,430,y.fz)*gn(Math.pow((y.bd||3)/5,1.85),.004,1)*(a?.me&&r.bat<30?.5+r.bat/60:1);kt.angle=At(.62,.24,y.fz),kt.intensity=f,kt.distance=32,kt.color.setRGB(1,.93,.8),kt.position.copy(He.position).addScaledVector(Ef,.2),kt.position.y-=.16,kt.target.position.copy(kt.position).add(sn),kt.target.updateMatrixWorld(),ei.visible=!!a?.me&&a.st==="ok"&&a.hid<0,ei.scale.setScalar(.72),ei.position.set(.19,-.2+u*.3,-.42),ei.rotation.set(as.p-He.rotation.x+.03,Zo(He.rotation.y,as.y)+.05,0),ei.lens.material.color.setScalar(g*9),ei.mat.color.setScalar(.04+g*.1);{let M=Math.hypot(sn.x,sn.z)||1e-4,C=Ts(t,kt.position.x,kt.position.z,sn.x/M,sn.z/M,14)/M;sn.y<0?C=Math.min(C,kt.position.y/-sn.y):sn.y>0&&(C=Math.min(C,(2.9-kt.position.y)/sn.y));for(let P of[-.4,.4]){let I=Math.cos(P),N=Math.sin(P),O=sn.x*I-sn.z*N,V=sn.x*N+sn.z*I;C=Math.min(C,Ts(t,kt.position.x,kt.position.z,O/M,V/M,14)*1.7+.15)}for(let P of[...y.mon,...y.players.values()])if(!P.me){let I=P.x-He.position.x,N=P.z-He.position.z,O=Math.hypot(I,N);O<C&&(I*sn.x+N*sn.z)/(O*M+1e-4)>.93&&(C=Math.max(.4,O-.3))}y.bd=At(y.bd||2,C,Math.min(1,n*14));let D=Math.max(.2,y.bd*.62);Qn.position.copy(kt.position).addScaledVector(sn,D),Qn.position.y=gn(Qn.position.y,.3,2.9-.3),Qn.color.setRGB(1,.86,.68),Qn.decay=1,Qn.intensity=g*.62*gn(y.bd/1.6,.12,1),Qn.distance=8}let h=0,m=0,v=(M,C,D,P,I,N)=>{h>=Pi||(i.sP.value[h].set(M.x,M.y,M.z,N),i.sD.value[h].set(C.x,C.y,C.z,Math.cos(D)),i.sC.value[h++].set(P[0]*I,P[1]*I,P[2]*I))},A=(M,C,D,P,I)=>{m>=is||I<=0||(i.pP.value[m].set(M,C,D,1),i.pC.value[m++].set(P[0]*I,P[1]*I,P[2]*I))};g>0&&v(kt.position,sn,kt.angle,[1,.92,.78],g*At(1,3.2,y.fz),14);for(let M of jo){let C=M.owner;if(!C)continue;let D=C.m;D.visible=C.hid<0&&C.st!=="dead"&&C!==a&&o,D.position.set(C.x,0,C.z),D.rotation.y=C.yaw+Math.PI,D.cr=C.cr,D.dn=C.st==="down",D.pitch=C.pitch,D.visible&&(Io(D,n,e,C.sp,0),C.tag.quaternion.copy(D.quaternion).invert().multiply(He.quaternion),C.tag.position.y=C.st==="down"?.8:2.02-(C.cr?.4:0));let P=C.fl&&C.st==="ok"&&C.hid<0&&C!==a&&o;if(C.len.material.color.setScalar(P?14:.05),M.intensity=P?C.foc?260:85:0,M.angle=C.foc?.24:.55,P){let I=aM.set(-Math.sin(C.yaw)*Math.cos(C.pitch),Math.sin(C.pitch),-Math.cos(C.yaw)*Math.cos(C.pitch));C.torch.getWorldPosition(M.position),M.position.addScaledVector(I,.14),M.target.position.copy(M.position).add(I),M.target.updateMatrixWorld();let N=Math.hypot(I.x,I.z)||1e-4;v(M.position,I,M.angle,[1,.92,.78],C.foc?8:4.5,Math.min(12,Ts(t,M.position.x,M.position.z,I.x/N,I.z/N,12)/N))}}for(;h<Pi;h++)i.sP.value[h].w=0;let S=[];t.lamps.forEach((M,C)=>{let D=M.b=s0(M),P=y.alarm&&!M.elev?[1,.1,.05]:M.col,I=D*6;qm.setRGB(P[0]*I+.02,P[1]*I+.02,P[2]*I+.02),y.W.tube.setColorAt(C,qm);let N=M.x-He.position.x,O=M.z-He.position.z,V=Math.hypot(N,O);if((M.on||y.alarm||D>.1)&&V<24){let H=tn(t,He.position.x,He.position.z,M.x,M.z);M.v=At(M.v||0,H?1:0,Math.min(1,n*6)),S.push([V-(H?9:0)-(N*Wn.x+O*Wn.z>0?3:0),M,P])}else M.v=0}),y.W.tube.instanceColor.needsUpdate=!0,S.sort((M,C)=>M[0]-C[0]);let R=Dl.filter(M=>M.visible),b=S.slice(0,R.length).map(M=>M[1]);for(let M of R)M.lamp&&!b.includes(M.lamp)&&(M.k-=n*5,M.k<=0&&(M.lamp=null,M.k=0));for(let M of b)if(!R.some(C=>C.lamp===M)){let C=R.find(D=>!D.lamp);C&&(C.lamp=M,C.position.set(M.x,M.y-.06,M.z),C.target.position.set(M.x,0,M.z),C.target.updateMatrixWorld())}for(let M of R){let C=M.lamp;if(!C){M.intensity=0;continue}b.includes(C)&&(M.k=Math.min(1,M.k+n*5));let D=y.alarm&&!C.elev?[1,.1,.05]:C.col;M.color.setRGB(...D),M.intensity=C.b*M.k*(D[1]<.3?19:15)}for(let[,M,C]of S.slice(0,5))A(M.x,M.y-.12,M.z,C,M.b*M.v*.55);{let M=S[0]?.[1];M&&M.v>.01?(Yo.position.set(M.x,2.9-.5,M.z),Yo.color.setRGB(...S[0][2]),Yo.intensity=M.b*M.v*1.1,Yo.distance=5):Yo.intensity=0}os.intensity=0;for(let M of y.mon)if(M.type==="orderly"&&M.m.visible){M.m.lantern.getWorldPosition(os.position);let C=tn(t,He.position.x,He.position.z,M.x,M.z),D=.85+Math.sin(e*11)*.08+Math.sin(e*17.3)*.07;os.color.setRGB(1,.42,.13),os.intensity=5.5*D,os.distance=9,M.lv=At(M.lv||0,C?1:0,n*6),A(os.position.x,os.position.y,os.position.z,[1,.36,.09],.8*D*M.lv)}let _=[...y.flares.map(M=>[M,[1,.16,.07],11*(M.t>25?(28-M.t)/3:1),.06]),...t.nodes.filter(M=>M.done&&M.type==="candle").map(M=>[{x:M.x,y:.5,z:M.z},[1,.52,.16],3.6,.1])].map(M=>[Math.hypot(M[0].x-He.position.x,M[0].z-He.position.z),...M]).sort((M,C)=>M[0]-C[0]);for([H1,G1].forEach((M,C)=>{let D=_[C];if(!D||D[0]>22){M.intensity=0;return}let P=D[3]*(.82+Math.random()*.22+Math.sin(e*13+C)*.06);M.position.set(D[1].x,D[1].y+.14,D[1].z),M.color.setRGB(...D[2]),M.intensity=P,M.distance=10,tn(t,He.position.x,He.position.z,D[1].x,D[1].z)&&A(D[1].x,D[1].y+.1,D[1].z,D[2],P*D[4]*1.6)});m<is;m++)i.pP.value[m].w=0;if(y.scare){let M=y.scare,C=M.s;if(M.t+=n,M.t>.95)C.visible=!1,y.scare=null;else{Io(C,n,e*3,0,2),C.position.set(0,0,0),C.rotation.set(0,He.rotation.y+Math.sin(e*60)*.05,0),C.updateMatrixWorld(!0),C.b.head.localToWorld(Li.set(0,.1,.05));let D=.95-.47*Math.min(1,M.t*5),P=.02;C.position.set(He.position.x+Wn.x*D-Li.x+(Math.random()-.5)*P,He.position.y+Wn.y*D-Li.y+(Math.random()-.5)*P,He.position.z+Wn.z*D-Li.z),Qn.position.copy(He.position).addScaledVector(Ef,.25),Qn.position.y+=.1,Qn.intensity=.55*(.4+Math.random()),Qn.distance=4,Qn.color.setRGB(1,.7,.55),kt.intensity*=.06,ei.visible=!1}}Jm.intensity=(.14+.16*cs("eyes"))*(y.mode==="menu"?1.2:1),i.dens.value=t.mod==="fog"?.085:.026;let T=V1.material.uniforms;T.t.value=e,T.c.value.copy(He.position),T.o.value.copy(kt.position),T.d.value.copy(sn),T.I.value=g*.55*(1+y.fz*2),T.co.value=Math.cos(kt.angle),y.W.water&&y.W.water.material.normalMap.offset.set(e*.012,Math.sin(e*.3)*.02+e*.008),Ce.listener(He.position.x,He.position.y,He.position.z,Wn.x,Wn.y,Wn.z),Ce.update(n,y.fear,y.mode==="play"?y.chase:0,He.position,{play:y.mode==="play"&&!y.over,alarm:y.alarm,who:y.who,menu:y.mode==="menu"||y.mode==="lobby"}),pn.render(ln,He,e,n)}var aM=new z,qm=new We;Ce.occl=(n,e)=>y.L?!tn(y.L,He.position.x,He.position.z,n,e):0;var Il=performance.now(),Cl=0,wf=0,Ym=0,Rl={x:0,y:0,z:0,fx:0,fz:0},c0=()=>{if(y.solo)return;let n=Re.mic==="ptt"?!!rn.KeyV:Re.mic==="open"&&Be.on;Be.tick(n),Be.vol=Re.vv;let e=y.mode==="play"&&y.L,t=y.me?.st!=="dead";Be.record=!!e,Object.assign(Rl,{x:He.position.x,y:He.position.y,z:He.position.z,fx:Wn.x,fz:Wn.z});for(let i of y.players.values())i.me||Be.place(i.id,e&&!(i.st==="dead"&&!t)?{x:i.x,y:i.st==="down"?.4:1.6,z:i.z}:null,Rl,e&&!tn(y.L,Rl.x,Rl.z,i.x,i.z),e&&i.st==="dead"&&t)},l0=n=>{if(y.t+=n,c0(),y.mode==="play"&&!(y.paused&&y.solo))nM(n),!y.solo&&Be.level>.018&&y.me.st==="ok"&&(y.me.n=Math.max(y.me.n,gn(3+Be.level*55,0,13))),iM(n),y.mode==="play"&&sM(n);else if(y.mode==="menu"&&y.L)for(let e of y.mon)e.m.near=!1,Io(e.m,n,y.t,0,e.st)};function h0(n){requestAnimationFrame(h0);let e=(n-Il)/1e3;if(Il=n,!y.L||e<=0)return;let t=Math.min(e,.05),i=Math.min(e,.25);for(;i>1e-4;){let s=Math.min(i,.05);l0(s),i-=s}if(y.mode!=="load"&&oM(t),Re.q==="auto"&&(e<.3&&(Cl+=e,wf++),Cl>1.5)){let s=Cl/wf;s>1/38&&pn.scale>.5?(pn.scale=Math.max(.5,pn.scale-.12),pn.resize()):s<1/58&&pn.scale<1&&(y.up=(y.up||0)+1)>4&&(y.up=0,pn.scale=Math.min(1,pn.scale+.06),pn.resize()),y.fps=1/s,Cl=wf=0}(Ym-=t)<0&&(Ym=.1,cM())}{let n=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),50)"]))),e=0;n.onmessage=()=>{if(++e%40===0&&ie.tick(),document.hidden&&!y.solo&&y.mode!=="play"&&c0(),document.hidden&&y.mode==="play"&&!y.solo){let t=performance.now(),i=Math.min(1,(t-Il)/1e3);for(Il=t;i>.001;)l0(Math.min(i,.05)),i-=.05}}}addEventListener("resize",()=>{He.aspect=innerWidth/innerHeight,pn.resize()});var u0=()=>{pn.q=Re.q==="low"?0:1,pn.scale={low:.6,med:.8,high:1,auto:1}[Re.q],Dl.forEach(n=>n.castShadow=Re.q!=="low"),pn.resize()},$m;function Di(n,e=3){let t=lt("#msg");t.textContent=n,t.style.opacity=1,clearTimeout($m),$m=setTimeout(()=>t.style.opacity=0,e*1e3)}var Ls=n=>Di(n,2.2),Vi=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Ps=(n,e)=>{n._h!==e&&(n._h=e,n.innerHTML=e)};function cM(){if(y.mode!=="play")return;let n=y.me,e=y.L,t=O1[e.obj],i=Zn(e,n.x,n.z),s=i%e.N,r=i/e.N|0;for(let l=-3;l<=3;l++)for(let u=-3;u<=3;u++){let d=s+u,p=r+l;d>=0&&p>=0&&d<e.N&&p<e.N&&e.g[p*e.N+d]&&(Math.abs(u)+Math.abs(l)<2||tn(e,n.x,n.z,(d+.5)*2.2,(p+.5)*2.2))&&(y.seen[p*e.N+d]=1)}let o=e.g[i]===4,a=y.alarm&&o&&[...y.players.values()].some(l=>l.st==="ok"&&e.g[Zn(e,l.x,l.z)]!==4);Ps(lt("#obj"),y.alarm?`<b>${a?"\u010Cekej na ostatn\xED":o?"V\xFDtah se rozj\xED\u017Ed\xED\u2026":"Vra\u0165 se k v\xFDtahu"}</b><span class="small">Patro \u2212${y.floor}</span>`:`<b>${t[0]}</b><span class="small">${y.done} z ${e.need}${y.bank?` \xB7 nese\u0161 ${y.bank}`:""} \xB7 patro \u2212${y.floor} \xB7 ${Math.round(y.score)} b.</span>`),Ps(lt("#hp"),Array.from({length:n.maxHp},(l,u)=>`<i class="${u<n.hp?"":"o"}"></i>`).join("")),lt("#bat").style.width=n.bat+"%",lt("#bat").style.background=n.bat<20?"var(--red)":"",lt("#sta").style.width=n.sta+"%",Ps(lt("#inv"),[["R","baterie",n.spare],["G","sv\u011Btlice",n.flare],["Q","lahve",n.bottle],["H","l\xE9k\xE1rni\u010Dka",n.med]].filter(l=>l[2]).map(l=>`<div>${l[1]} <b>${l[2]}</b> <kbd>${l[0]}</kbd></div>`).join(""));let c=y.use;if(Ps(lt("#use"),y.scare?"":!document.pointerLockElement&&!Ll&&!y.menuOpen?"Klikni do okna pro ovl\xE1d\xE1n\xED my\u0161\xED":n.hid>=0?'<kbd class="k">E</kbd> Vyl\xE9zt':c&&n.st==="ok"?`${c.hold>=0?'<kbd class="k">E</kbd> ':""}${c.hold>0?"Dr\u017E: ":""}${Vi(c.txt)}${y.useP>0?`<div class="bar"><i style="width:${y.useP/c.hold*100}%"></i></div>`:""}`:n.st==="down"?`Vykrv\xE1c\xED\u0161 za ${Math.ceil(n.bleed)} s`:""),Ps(lt("#mates"),[...y.players.values()].filter(l=>!l.me).map(l=>`<div>${Be.talking(l.id)?'<span style="color:var(--acc)">\u25CF</span> ':""}${Vi(l.name)} <span class="small">${l.st==="ok"?l.hp+" \u2665":l.st==="down"?'<span style="color:#ff7a60">na zemi!</span>':"mrtev"}</span></div>`).join("")),y.map&&lM(),y.solo)Ps(lt("#mic"),"");else{let l=Be.level>.018;lt("#mic").classList.toggle("t",l),Ps(lt("#mic"),Be.state!=="ok"?"Bez mikrofonu":Re.mic==="ptt"?l?"Mluv\xED\u0161":"V: mluvit":Be.on?l?"Mluv\xED\u0161":"Mikrofon (V)":"Ztlumeno (V)")}}function lM(){let n=lt("#map"),e=n.getContext("2d"),t=y.L,i=680/t.N,s=r=>20+r/2.2*i;e.fillStyle="#b9ad8c",e.fillRect(0,0,720,720),e.fillStyle="rgba(90,60,30,.12)";for(let r=0;r<9;r++)e.beginPath(),e.arc(r*263%720,r*181%720,60+r*9,0,7),e.fill();for(let r=0;r<t.N;r++)for(let o=0;o<t.N;o++){let a=r*t.N+o;if(!y.seen[a])continue;let c=t.g[a];e.fillStyle=c===3?"#7a4a2a":c===4?"#2f6b46":c===2?"#d8cda9":"#e6dcbb",e.fillRect(20+o*i,20+r*i,i+.5,i+.5),e.strokeStyle="#2c2417",e.lineWidth=2,e.beginPath(),[[1,0,1,0,1,1],[0,1,0,1,1,1],[-1,0,0,0,0,1],[0,-1,0,0,1,0]].forEach(([l,u,d,p,g,x])=>{t.g[(r+u)*t.N+o+l]||(e.moveTo(20+(o+d)*i,20+(r+p)*i),e.lineTo(20+(o+g)*i,20+(r+x)*i))}),e.stroke()}e.font="600 15px Bahnschrift,sans-serif",e.textAlign="center";for(let r of t.nodes)y.seen[Zn(t,r.x,r.z)]&&(e.fillStyle=r.done?"#6d6246":"#a01c10",e.beginPath(),e.arc(s(r.x),s(r.z),7,0,7),e.fill());e.fillStyle="#1d4a30",e.fillText("v\xFDtah",s(t.elev.x),s(t.elev.z)-i*.7);for(let r of y.players.values())r.st!=="dead"&&(e.save(),e.translate(s(r.x),s(r.z)),e.rotate(-r.yaw),e.fillStyle=r.me?"#111":r.st==="down"?"#c01":"#2a4f7a",e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.fill(),e.restore())}function Jo(n){y.mode=n,y.paused=!1,y.menuOpen=!1,y.map=!1,lt("#map").classList.add("hide"),lt("#hud").classList.toggle("hide",n!=="play"),n==="play"?ti(""):document.pointerLockElement&&document.exitPointerLock()}var ti=n=>{lt("#ui").innerHTML=n},mn=(n,e)=>{let t=lt("#"+n);t&&(t.onclick=()=>{Ce.init(),e()})};function hM(){let n=y.L,e=[...new Set(n.spawns.map(t=>t.type))];Di(`Patro \u2212${y.floor}. ${F1[n.mod]}`,5),clearTimeout(y.bt),y.bt=setTimeout(()=>y.mode==="play"&&Di("N\u011Bco tu je: "+e.map(t=>Su[t].n).join(", "),5),5200),setTimeout(()=>{y.mode==="play"&&y.floor===1&&Re.runs<4&&Di("WASD pohyb \xB7 Shift b\u011Bh \xB7 C/mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 Tab mapa",6)},11e3)}function uM(){y.menuCam=null;for(let n=0;n<6;n++){e0(Math.random()*1e9|0,2,1);let e=y.L,t=null;for(let r of e.lamps){let o=Zn(e,r.x,r.z);if(e.g[o]===2)for(let[a,c]of[[1,0],[0,1],[-1,0],[0,-1]]){let l=Ts(e,r.x,r.z,a,c,16);(!t||l>t.d)&&(t={d:l,l:r,dx:a,dz:c})}}if(!t||t.d<9&&n<5)continue;e.lamps.forEach(r=>{r!==t.l&&(r.on=r.on&&Math.random()<.6)}),Object.assign(t.l,{on:!0,flick:.45,col:[.8,.92,1]});let i=Math.min(6.5,t.d-.7);y.menuCam={x:t.l.x+t.dx*i,z:t.l.z+t.dz*i,yaw:Math.atan2(t.dx,t.dz)+.28};let s=Math.random()*y.mon.length|0;y.mon.forEach((r,o)=>{r.m.visible=o===s,o===s&&(r.x=t.l.x-t.dx*.3,r.z=t.l.z-t.dz*.3,r.up=0,r.m.position.set(r.x,0,r.z),r.m.rotation.y=Math.atan2(t.dx,t.dz))});return}}function Nl(n=""){ie.close(),Be.clear(),Be.stopMic(),[...y.players.values()].forEach(Rf),y.me=null,y.solo=!0,y.host=!0,tt.id=1,y.night=Math.min(y.night,Re.night),Jo("menu"),y.alarm=!1,uM(),Nf(n)}function Nf(n=""){let e=new URLSearchParams(location.search).get("r")||"",t=Array.from({length:Re.night},(o,a)=>`<option value="${a+1}" ${y.night===a+1?"selected":""}>Noc ${a+1}</option>`).join("");ti(`<div class="scr"><h1>Odd\u011Blen\xED <b>0</b></h1><p class="lead">P\u011Bt pater pod zem\xED. V ka\u017Ed\xE9m obnov v\xFDtah a doje\u010F n\xED\u017E. Z p\xE1t\xE9ho jede kone\u010Dn\u011B nahoru. Chodby jsou poka\u017Ed\xE9 jin\xE9 a ony \u010Dekaj\xED ve tm\u011B.</p><div class="menu"><input id="nm" maxlength="14" placeholder="Tvoje jm\xE9no" value="${Vi(Re.name)}"><button class="pri" id="solo">Hr\xE1t s\xE1m</button><button id="mk">Zalo\u017Eit co-op (2\u20134 hr\xE1\u010Di)</button><div class="row"><input id="code" maxlength="5" placeholder="K\xF3d m\xEDstnosti" value="${Vi(e)}" style="text-transform:uppercase"><button id="jn">P\u0159ipojit</button></div><div class="row"><button id="day" style="flex:1">Denn\xED v\xFDzva</button><select id="ni" title="Obt\xED\u017Enost">${t}</select></div><div class="row"><button id="how">Jak hr\xE1t a p\u0159\xED\u0161ery</button><button id="set">Nastaven\xED</button></div><div class="err">${Vi(n)}</div><div class="small">Rekord ${Re.best} b. \xB7 nejhloub\u011Bji patro \u2212${Re.maxF} \xB7 \xFAt\u011Bky ${Re.wins} \xB7 spisy ${Re.notes}/${$o.length}</div></div></div>`);let i=()=>{Re.name=lt("#nm").value.trim(),Is()};lt("#ni").onchange=o=>{y.night=+o.target.value};let s=o=>{i(),y.players.clear(),tt.id=1,Cf(1,Re.name||"Hr\xE1\u010D",!0),y.solo=!0,y.host=!0,Pf(o)};mn("solo",()=>s()),mn("day",()=>s(!0)),mn("how",dM),mn("set",()=>f0(Nf));let r=o=>{i(),!y.busy&&(y.busy=!0,lt(".err").textContent="P\u0159ipojuji\u2026 Prohl\xED\u017Ee\u010D se m\u016F\u017Ee zeptat na mikrofon.",W1(o).then(()=>{y.busy=!1,y.mode==="menu"&&(y.mode="lobby",Ul())},a=>{y.busy=!1,Be.stopMic();let c=lt(".err");c&&(c.textContent=typeof a=="string"?a:"Spojen\xED selhalo.")}))};mn("mk",()=>r()),mn("jn",()=>{let o=lt("#code").value.trim().toUpperCase();o.length===5?r(o):lt(".err").textContent="K\xF3d m\xE1 p\u011Bt p\xEDsmen."})}var fM=()=>Re.mic==="off"?"Mikrofon je vypnut\xFD v nastaven\xED.":Be.state==="ok"?"Mikrofon funguje. Ostatn\xED t\u011B usly\u0161\xED jen zbl\xEDzka, p\u0159\xED\u0161ery taky.":Be.state==="insecure"?"Mikrofon funguje jen na adrese s https.":"Mikrofon nen\xED povolen\xFD. Hr\xE1t m\u016F\u017Ee\u0161, ale ostatn\xED t\u011B neusly\u0161\xED.";function Ul(){let n=location.protocol!=="file:",e=n?location.origin+location.pathname+"?r="+tt.code:"";ti(`<div class="scr"><h2>M\xEDstnost ${Vi(tt.code)}</h2><p class="lead">${n?`Po\u0161li spoluhr\xE1\u010D\u016Fm odkaz:<br><span style="color:#fff;user-select:text">${Vi(e)}</span>`:"Po\u0161li spoluhr\xE1\u010D\u016Fm tenhle k\xF3d. Zadaj\xED ho v menu hry."}</p><div class="menu">${n?'<button id="cp">Zkop\xEDrovat odkaz</button>':""}${[...y.players.values()].map(t=>`<div>${Vi(t.name)}${t.me?' <span class="small">(ty)</span>':""}</div>`).join("")}<div class="small">Noc ${y.night} \xB7 ${y.players.size}/4 hr\xE1\u010D\u016F</div><div class="small">${fM()}</div>${y.host?'<button class="pri" id="go">Sjet dol\u016F</button>':'<div class="small">\u010Cek\xE1 se, a\u017E hostitel spust\xED hru.</div>'}<button id="bk">Odej\xEDt</button></div></div>`),mn("cp",()=>navigator.clipboard?.writeText(e).then(()=>{lt("#cp").textContent="Zkop\xEDrov\xE1no"},()=>{})),mn("go",()=>Pf()),mn("bk",()=>Nl())}function dM(){ti(`<div class="scr full" style="justify-content:flex-start"><h2>Jak p\u0159e\u017E\xEDt</h2><p style="max-width:75ch">Spl\u0148 \xFAkol patra (pojistky, ventily nebo sv\xEDce). V\xFDtah dostane proud, spust\xED se poplach a v\u0161echno se rozb\u011Bhne za tebou. Vra\u0165 se do v\xFDtahu, vyber si vylep\u0161en\xED a je\u010F n\xED\u017E. Po p\xE1t\xE9m pat\u0159e vyv\xE1zne\u0161 a odemkne se t\u011B\u017E\u0161\xED noc. Spisy p\u0159id\xE1vaj\xED body.</p><p class="small" style="margin-top:12px">WASD pohyb \xB7 Shift b\u011Bh \xB7 C nebo mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 prav\xE9 tla\u010D\xEDtko zaost\u0159it \xB7 E pou\u017E\xEDt \xB7 R baterie \xB7 G sv\u011Btlice \xB7 Q lahev \xB7 H l\xE9k\xE1rni\u010Dka \xB7 V mikrofon \xB7 Tab mapa</p><p style="max-width:75ch;margin-top:12px">V co-opu se sly\u0161\xEDte jen zhruba na ${bf} metr\u016F a p\u0159es ze\u010F tlumen\u011B. Mluven\xED l\xE1k\xE1 Nasloucha\u010De. P\u0159\xED\u0161ery si pamatuj\xED va\u0161e hlasy a kroky a ob\u010Das jimi zavolaj\xED na n\u011Bkoho jin\xE9ho, tak\u017Ee ne ka\u017Ed\xFD hlas za rohem pat\u0159\xED \u010Dlov\u011Bku.</p><div class="grid">${Object.values(Su).map(n=>`<div class="card"><b>${n.n}</b><div>${n.s}</div><div class="small" style="margin-top:6px">${n.d}</div></div>`).join("")}</div>${Re.notes?`<h2>Nalezen\xE9 spisy</h2><div style="max-width:75ch">${$o.slice(0,Re.notes).map(n=>`<p class="small">${n}</p>`).join("")}</div>`:""}<div style="margin-top:14px"><button id="bk">Zp\u011Bt</button></div></div>`),mn("bk",()=>Nf())}function f0(n){ti(`<div class="scr full"><h2>Nastaven\xED</h2><div class="menu"><label>Citlivost my\u0161i<input id="s1" type="range" min=".2" max="3" step=".05" value="${Re.sens}" style="width:100%"></label><label>Jas<input id="s2" type="range" min=".6" max="2.2" step=".05" value="${Re.bright}" style="width:100%"></label><label>Hlasitost<input id="s3" type="range" min="0" max="1" step=".02" value="${Re.vol}" style="width:100%"></label><label>Hudba<input id="s8" type="range" min="0" max="1.4" step=".02" value="${Re.mus}" style="width:100%"></label><label>Hlasitost spoluhr\xE1\u010D\u016F<input id="s5" type="range" min="0" max="2" step=".05" value="${Re.vv}" style="width:100%"></label><label>Mikrofon v co-opu <select id="s6">${[["open","St\xE1le zapnut\xFD (V ztlum\xED)"],["ptt","Mluvit p\u0159i dr\u017Een\xED V"],["off","Vypnut\xFD"]].map(e=>`<option value="${e[0]}" ${Re.mic===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><label><input id="s7" type="checkbox" ${Re.mim?"checked":""}> P\u0159\xED\u0161ery sm\xED napodobovat m\u016Fj hlas</label><label>Kvalita obrazu <select id="s4">${[["auto","Automatick\xE1"],["low","N\xEDzk\xE1"],["med","St\u0159edn\xED"],["high","Vysok\xE1"]].map(e=>`<option value="${e[0]}" ${Re.q===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><button id="bk">Zp\u011Bt</button></div></div>`),lt("#s1").oninput=e=>Re.sens=+e.target.value,lt("#s2").oninput=e=>Re.bright=+e.target.value,lt("#s3").oninput=e=>{Re.vol=+e.target.value,Ce.volume(Re.vol)},lt("#s8").oninput=e=>{Re.mus=+e.target.value,Ce.music(Re.mus)},lt("#s5").oninput=e=>Re.vv=+e.target.value,lt("#s7").onchange=e=>Re.mim=e.target.checked,lt("#s6").onchange=e=>{Re.mic=e.target.value,Re.mic==="off"?Be.stopMic():y.solo||Be.enable()},lt("#s4").onchange=e=>{Re.q=e.target.value,u0()},mn("bk",()=>{Is(),n()})}function d0(){y.menuOpen=!0,y.paused=y.solo;for(let n in rn)rn[n]=!1;ti(`<div class="scr"><h2>${y.solo?"Pauza":"Hra b\u011B\u017E\xED d\xE1l"}</h2><div class="menu"><button class="pri" id="re">Pokra\u010Dovat</button><button id="set">Nastaven\xED</button><button id="bk">Opustit hru</button></div></div>`),mn("re",()=>{y.menuOpen=!1,y.paused=!1,ti(""),Df()}),mn("set",()=>f0(d0)),mn("bk",()=>Nl())}function pM(){let n=U1.slice(),e=[];for(;e.length<3;)e.push(...n.splice(Math.random()*n.length|0,1));let t=Math.floor(y.time);ti(`<div class="scr full"><h2>Patro \u2212${y.floor} m\xE1\u0161 za sebou</h2><p class="small">\u010Cas ${t/60|0}:${String(t%60).padStart(2,"0")} \xB7 spisy ${y.stats.files}/2 \xB7 celkem ${y.score} b.</p><p style="margin-top:14px">Vyber si jedno vylep\u0161en\xED na cestu dol\u016F:</p><div class="grid">${e.map((i,s)=>`<button class="card" id="p${s}"><b>${i[1]}</b>${i[2]}</button>`).join("")}</div><div class="small" id="wt"></div></div>`),e.forEach((i,s)=>mn("p"+s,()=>{document.querySelectorAll("button.card").forEach(a=>a.disabled=!0),lt("#p"+s).classList.add("sel");let r=i[0],o=y.me;y.perks[r]=cs(r)+1,r==="hp"&&(o.maxHp++,o.hp=o.maxHp),r==="flare"&&(o.flare+=3),r==="bottle"&&(o.bottle+=4),y.players.size>1&&(lt("#wt").textContent="\u010Cek\xE1 se na ostatn\xED\u2026"),tt.act({a:"ready"})}))}function Uf(){ti(`<div class="scr full"><h2 style="font-size:52px;color:${y.won?"var(--ink)":"var(--red)"}">${y.won?"Vyjeli jste nahoru":"Z\u016Fst\xE1v\xE1\u0161 na odd\u011Blen\xED"}</h2><p class="lead">${y.won?y.night<5?`Venku sv\xEDt\xE1. Odemkla se Noc ${y.night+1}. Je hor\u0161\xED.`:"Venku sv\xEDt\xE1. P\u0159e\u017Eil jsi i nejt\u011B\u017E\u0161\xED noc.":"Dve\u0159e v\xFDtahu se zav\u0159ely bez tebe."}</p><table><tr><td>Sk\xF3re</td><td>${y.score}</td></tr><tr><td>Rekord</td><td>${Re.best}</td></tr><tr><td>Patro</td><td>\u2212${y.floor}</td></tr><tr><td>Noc</td><td>${y.night}</td></tr></table><div class="menu" style="margin-top:22px">${y.host?'<button class="pri" id="ag">Zkusit znovu</button>':'<div class="small">\u010Cek\xE1 se na hostitele.</div>'}<button id="bk">Hlavn\xED menu</button></div></div>`),mn("ag",()=>Pf()),mn("bk",()=>Nl())}(async()=>{let n=e=>ti(`<div class="scr full"><h1>Odd\u011Blen\xED <b>0</b></h1><div class="bar" style="width:min(340px,80vw);margin-top:26px"><i style="width:${e*100}%"></i></div><p class="small" style="margin-top:8px">P\u0159ipravuji odd\u011Blen\xED\u2026</p></div>`);try{Tf=await nm(t=>n(t*.6),Math.min(8,pn.r.capabilities.getMaxAnisotropy())),Zm=im(Tf),kt.map=Tf.cookie;let e=["listener","doll","crawler","moth","orderly","human"];for(let t=0;t<e.length;t++)n(.6+t*.065),await new Promise(i=>setTimeout(i)),mu(e[t]);Ce.volume(Re.vol),Ce.music(Re.mus),u0(),Nl(),requestAnimationFrame(h0)}catch(e){console.error(e),ti(`<div class="scr full"><h2>Hru se nepoda\u0159ilo spustit</h2><p class="lead">${Vi(e.message)}. Hra pot\u0159ebuje prohl\xED\u017Ee\u010D s WebGL 2 (Chrome, Edge, Firefox) a zapnutou hardwarovou akceleraci.</p></div>`)}})();Ll&&Object.assign(window,{__next:t0,__rtc:ie,__voice:Be,__los:tn,__make:Po,__save:Re,__audio:Ce});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
