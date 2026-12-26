(()=>{var hg=Object.create;var xh=Object.defineProperty;var ug=Object.getOwnPropertyDescriptor;var fg=Object.getOwnPropertyNames;var dg=Object.getPrototypeOf,pg=Object.prototype.hasOwnProperty;var mg=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ca=(n,e)=>{for(var t in e)xh(n,t,{get:e[t],enumerable:!0})},gg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of fg(e))!pg.call(n,s)&&s!==t&&xh(n,s,{get:()=>e[s],enumerable:!(i=ug(e,s))||i.enumerable});return n};var Cd=(n,e,t)=>(t=n!=null?hg(dg(n)):{},gg(e||!n||!n.__esModule?xh(t,"default",{value:n,enumerable:!0}):t,n));var Uf=mg((TT,zf)=>{"use strict";var ue={};ue.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ue.localCName=ue.generateIdentifier();ue.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ue.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ue.getDescription=function(n){let e=ue.splitSections(n);return e&&e[0]};ue.getMediaSections=function(n){let e=ue.splitSections(n);return e.shift(),e};ue.matchPrefix=function(n,e){return ue.splitLines(n).filter(t=>t.indexOf(e)===0)};ue.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ue.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ue.parseIceOptions=function(n){return n.substring(14).split(" ")};ue.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ue.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ue.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ue.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ue.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ue.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ue.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ue.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ue.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ue.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ue.getMid=function(n){let e=ue.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ue.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ue.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ue.matchPrefix(n+e,"a=fingerprint:").map(ue.parseFingerprint)}};ue.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ue.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ue.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ue.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ue.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ue.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ue.getCryptoParameters=function(n,e){return ue.matchPrefix(n+e,"a=crypto:").map(ue.parseCryptoLine)};ue.getIceParameters=function(n,e){let t=ue.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ue.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ue.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ue.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ue.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=ue.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let l=ue.parseRtpMap(a),c=ue.matchPrefix(n,"a=fmtp:"+o+" ");switch(l.parameters=c.length?ue.parseFmtp(c[0]):{},l.rtcpFeedback=ue.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(ue.parseRtcpFb),e.codecs.push(l),l.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(l.name.toUpperCase());break;default:break}}}ue.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(ue.parseExtmap(r))});let s=ue.matchPrefix(n,"a=rtcp-fb:* ").map(ue.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(l=>l.type===o.type&&l.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};ue.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ue.writeRtpMap(s),t+=ue.writeFmtp(s),t+=ue.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ue.writeExtmap(s)}),t};ue.parseRtpEncodingParameters=function(n){let e=[],t=ue.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ue.matchPrefix(n,"a=ssrc:").map(h=>ue.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,l=ue.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(p=>parseInt(p,10)));l.length>0&&l[0].length>1&&l[0][0]===o&&(a=l[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let c=ue.matchPrefix(n,"b=");return c.length&&(c[0].indexOf("b=TIAS:")===0?c=parseInt(c[0].substring(7),10):c[0].indexOf("b=AS:")===0?c=parseInt(c[0].substring(5),10)*1e3*.95-2e3*8:c=void 0,e.forEach(h=>{h.maxBitrate=c})),e};ue.parseRtcpParameters=function(n){let e={},t=ue.matchPrefix(n,"a=ssrc:").map(r=>ue.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ue.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=ue.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};ue.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ue.parseMsid=function(n){let e,t=ue.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ue.matchPrefix(n,"a=ssrc:").map(s=>ue.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ue.parseSctpDescription=function(n){let e=ue.parseMLine(n),t=ue.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=ue.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=ue.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};ue.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ue.generateSessionId=function(){return Math.random().toString().substr(2,22)};ue.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=ue.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ue.getDirection=function(n,e){let t=ue.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ue.getDirection(e):"sendrecv"};ue.getKind=function(n){return ue.splitLines(n)[0].split(" ")[0].substring(2)};ue.isRejected=function(n){return n.split(" ",2)[1]==="0"};ue.parseMLine=function(n){let t=ue.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ue.parseOLine=function(n){let t=ue.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ue.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ue.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof zf=="object"&&(zf.exports=ue)});var up=0,eu=1,fp=2;var zs=1,dp=2,kr=3,ps=0,Un=1,Bn=2,Us=0,Nr=1,Fs=2,tu=3,nu=4,pp=5;var Os=100,mp=101,gp=102,xp=103,yp=104,vp=200,_p=201,bp=202,Mp=203,iu=204,su=205,Sp=206,wp=207,Tp=208,Ep=209,Ap=210,Rp=211,Cp=212,Pp=213,Ip=214,al=0,ll=1,cl=2,yr=3,hl=4,ul=5,fl=6,dl=7,ru=0,Lp=1,Dp=2,ni=0,ou=1,au=2,lu=3,cu=4,hu=5,uu=6,fu=7,Wh="attached",kp="detached",du=300,Ji=301,ms=302,Bo=303,Ho=304,vr=1e3,Ri=1001,pl=1002,Zt=1003,zl=1004;var pu=1005;var un=1006,Np=1007;var ki=1008;var Hn=1009,mu=1010,gu=1011,zr=1012,Ul=1013,_i=1014,In=1015,wn=1016,Fl=1017,Ol=1018,Bs=1020,xu=35902,yu=35899,vu=1021,_u=1022,ii=1023,Pi=1026,Ni=1027,Bl=1028,Hl=1029,gs=1030,Vl=1031;var Gl=1033,Vo=33776,Go=33777,Wo=33778,Xo=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,jl=36196,$l=37492,Zl=37496,Jl=37488,Kl=37489,qo=37490,Ql=37491,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,yc=36284,Yo=36285,vc=36286;var po=2300,ml=2301,rl=2302,Xh=2303,qh=2400,Yh=2401,jh=2402;var zp=3200;var jo=0,Up=1,Ki="",vn="srgb",mo="srgb-linear",go="linear",Pt="srgb";var ol=7680;var Fp=519,Op=512,Bp=513,Hp=514,bu=515,Vp=516,Gp=517,Mu=518,Su=519,Wp=35044;var wu="300 es",Qn=2e3,_r=2001;function xg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var yg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yg.Float16Array=Float16Array);function vg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xp(){let n=xo("canvas");return n.style.display="block",n}var Pd={},br=null;function Tu(...n){let e="THREE."+n.shift();br?br("log",e,...n):console.log(e,...n)}function qp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=qp(n);let e="THREE."+n.shift();if(br)br("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=qp(n);let e="THREE."+n.shift();if(br)br("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ci(...n){let e=n.join(" ");e in Pd||(Pd[e]=!0,je(...n))}function Yp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var jp={[al]:al,[cl]:fl,[hl]:hl,[yr]:ul,[ll]:ll,[fl]:cl,[dl]:dl,[ul]:yr},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yh=Math.PI/180,yo=180/Math.PI;function Ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function _g(n,e){return(n%e+e)%e}function vh(n,e,t){return(1-t)*n+t*e}function _c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Eu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Eu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],m=r[o+1],x=r[o+2],g=r[o+3];if(u!==g||l!==p||c!==m||h!==x){let f=l*p+c*m+h*x+u*g;f<0&&(p=-p,m=-m,x=-x,g=-g,f=-f);let y=1-a;if(f<.9995){let M=Math.acos(f),P=Math.sin(M);y=Math.sin(y*M)/P,a=Math.sin(a*M)/P,l=l*y+p*a,c=c*y+m*a,h=h*y+x*a,u=u*y+g*a}else{l=l*y+p*a,c=c*y+m*a,h=h*y+x*a,u=u*y+g*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*m-c*p,e[t+1]=l*x+h*p+c*u-a*m,e[t+2]=c*x+h*m+a*p-l*u,e[t+3]=h*x-a*u-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*m*x,this._y=c*m*u-p*h*x,this._z=c*h*x+p*m*u,this._w=c*h*u-p*m*x;break;case"YXZ":this._x=p*h*u+c*m*x,this._y=c*m*u-p*h*x,this._z=c*h*x-p*m*u,this._w=c*h*u+p*m*x;break;case"ZXY":this._x=p*h*u-c*m*x,this._y=c*m*u+p*h*x,this._z=c*h*x+p*m*u,this._w=c*h*u-p*m*x;break;case"ZYX":this._x=p*h*u-c*m*x,this._y=c*m*u+p*h*x,this._z=c*h*x-p*m*u,this._w=c*h*u+p*m*x;break;case"YZX":this._x=p*h*u+c*m*x,this._y=c*m*u+p*h*x,this._z=c*h*x-p*m*u,this._w=c*h*u-p*m*x;break;case"XZY":this._x=p*h*u-c*m*x,this._y=c*m*u-p*h*x,this._z=c*h*x+p*m*u,this._w=c*h*u+p*m*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=i+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new H,Id=new ei,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],m=i[5],x=i[8],g=s[0],f=s[3],y=s[6],M=s[1],P=s[4],R=s[7],E=s[2],A=s[5],d=s[8];return r[0]=o*g+a*M+l*E,r[3]=o*f+a*P+l*A,r[6]=o*y+a*R+l*d,r[1]=c*g+h*M+u*E,r[4]=c*f+h*P+u*A,r[7]=c*y+h*R+u*d,r[2]=p*g+m*M+x*E,r[5]=p*f+m*P+x*A,r[8]=p*y+m*R+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,m=c*r-o*l,x=t*u+i*p+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=p*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=m*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bh.makeScale(e,t)),this}rotate(e){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bh.makeRotation(-e)),this}translate(e,t){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bh=new et,Ld=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){let n={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mo]:{primaries:e,whitePoint:i,transfer:go,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var bt=Sg();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=xo("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wg=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Tg=0,Sh=new H,zn=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=un,o=ki,a=ii,l=Hn,c=n.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ur(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=du;zn.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],x=l[9],g=l[2],f=l[6],y=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(x-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,R=(m+1)/2,E=(y+1)/2,A=(h+p)/4,d=(u+g)/4,b=(x+f)/4;return P>R&&P>E?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=A/i,r=d/i):R>E?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=A/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=d/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((f-x)*(f-x)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(f-x)/M,this.y=(u-g)/M,this.z=(p-h)/M,this.w=Math.acos((c+m+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vo=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,p,m,x,g,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,p,m,x,g,f)}set(e,t,i,s,r,o,a,l,c,h,u,p,m,x,g,f){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=p,y[3]=m,y[7]=x,y[11]=g,y[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,m=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+x*c,t[5]=p-g*c,t[9]=-a*l,t[2]=g-p*c,t[6]=x+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,m=l*u,x=c*h,g=c*u;t[0]=p+g*a,t[4]=x*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=g+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,m=l*u,x=c*h,g=c*u;t[0]=p-g*a,t[4]=-o*u,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=g-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,m=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-m,t[8]=p*c+g,t[1]=l*u,t[5]=g*c+p,t[9]=m*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-p*u,t[8]=x*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+x,t[10]=p-g*u}else if(e.order==="XZY"){let p=o*l,m=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+g,t[5]=o*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=a*h,t[10]=g*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Ag)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),os.crossVectors(i,Wn),os.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),os.crossVectors(i,Wn)),os.normalize(),Pa.crossVectors(Wn,os),s[0]=os.x,s[4]=Pa.x,s[8]=Wn.x,s[1]=os.y,s[5]=Pa.y,s[9]=Wn.y,s[2]=os.z,s[6]=Pa.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],m=i[13],x=i[2],g=i[6],f=i[10],y=i[14],M=i[3],P=i[7],R=i[11],E=i[15],A=s[0],d=s[4],b=s[8],_=s[12],v=s[1],w=s[5],S=s[9],C=s[13],D=s[2],k=s[6],U=s[10],F=s[14],W=s[3],G=s[7],j=s[11],X=s[15];return r[0]=o*A+a*v+l*D+c*W,r[4]=o*d+a*w+l*k+c*G,r[8]=o*b+a*S+l*U+c*j,r[12]=o*_+a*C+l*F+c*X,r[1]=h*A+u*v+p*D+m*W,r[5]=h*d+u*w+p*k+m*G,r[9]=h*b+u*S+p*U+m*j,r[13]=h*_+u*C+p*F+m*X,r[2]=x*A+g*v+f*D+y*W,r[6]=x*d+g*w+f*k+y*G,r[10]=x*b+g*S+f*U+y*j,r[14]=x*_+g*C+f*F+y*X,r[3]=M*A+P*v+R*D+E*W,r[7]=M*d+P*w+R*k+E*G,r[11]=M*b+P*S+R*U+E*j,r[15]=M*_+P*C+R*F+E*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],m=e[14],x=e[3],g=e[7],f=e[11],y=e[15],M=l*m-c*p,P=a*m-c*u,R=a*p-l*u,E=o*m-c*h,A=o*p-l*h,d=o*u-a*h;return t*(g*M-f*P+y*R)-i*(x*M-f*E+y*A)+s*(x*P-g*E+y*d)-r*(x*R-g*A+f*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],m=e[11],x=e[12],g=e[13],f=e[14],y=e[15],M=t*a-i*o,P=t*l-s*o,R=t*c-r*o,E=i*l-s*a,A=i*c-r*a,d=s*c-r*l,b=h*g-u*x,_=h*f-p*x,v=h*y-m*x,w=u*f-p*g,S=u*y-m*g,C=p*y-m*f,D=M*C-P*S+R*w+E*v-A*_+d*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*C-l*S+c*w)*k,e[1]=(s*S-i*C-r*w)*k,e[2]=(g*d-f*A+y*E)*k,e[3]=(p*A-u*d-m*E)*k,e[4]=(l*v-o*C-c*_)*k,e[5]=(t*C-s*v+r*_)*k,e[6]=(f*R-x*d-y*P)*k,e[7]=(h*d-p*R+m*P)*k,e[8]=(o*S-a*v+c*b)*k,e[9]=(i*v-t*S-r*b)*k,e[10]=(x*A-g*R+y*M)*k,e[11]=(u*R-h*A-m*M)*k,e[12]=(a*_-o*w-l*b)*k,e[13]=(t*w-i*_+s*b)*k,e[14]=(g*P-x*E-f*M)*k,e[15]=(h*E-u*P+p*M)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,m=r*h,x=r*u,g=o*h,f=o*u,y=a*u,M=l*c,P=l*h,R=l*u,E=i.x,A=i.y,d=i.z;return s[0]=(1-(g+y))*E,s[1]=(m+R)*E,s[2]=(x-P)*E,s[3]=0,s[4]=(m-R)*A,s[5]=(1-(p+y))*A,s[6]=(f+M)*A,s[7]=0,s[8]=(x+P)*d,s[9]=(f-M)*d,s[10]=(1-(p+g))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=sr.set(s[0],s[1],s[2]).length(),a=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===Qn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===_r)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===Qn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===_r)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sr=new H,fi=new ot,Eg=new H(0,0,0),Ag=new H(1,1,1),os=new H,Pa=new H,Wn=new H,kd=new ot,Nd=new ei,qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,zd=new H,rr=new ei,Wi=new ot,Ia=new H,ro=new H,Cg=new H,Pg=new ei,Ud=new H(1,0,0),Fd=new H(0,1,0),Od=new H(0,0,1),Bd={type:"added"},Ig={type:"removed"},or={type:"childadded",child:null},wh={type:"childremoved",child:null},Th=!0,Eh=!0,_n=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new qn,i=new ei,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new et}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Th,this.matrixWorldAutoUpdate=Eh,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Ud,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ud,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ia.copy(e):Ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(ro,Ia,this.up):Wi.lookAt(Ia,ro,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Wi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bd),or.child=e,this.dispatchEvent(or),or.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ig),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bd),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh=e}};_n.DEFAULT_UP=new H(0,1,0);var kt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),y=this._getHandJoint(c,g);f!==null&&(y.matrix.fromArray(f.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=f.radius),y.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,x=.005;c.inputState.pinching&&p>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=_g(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ah(o,r,e+1/3),this.g=Ah(o,r,e),this.b=Ah(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return bt.workingToColorSpace(Pn.copy(this),e),Math.round(ft(Pn.r*255,0,255))*65536+Math.round(ft(Pn.g*255,0,255))*256+Math.round(ft(Pn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=vn){bt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,s=Pn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Ps),di.s===0&&(di.h=Ps.h),Ps.s===0&&(Ps.h=di.h);let i=vh(di.h,Ps.h,t),s=vh(di.s,Ps.s,t),r=vh(di.l,Ps.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ge;Ge.NAMES=$p;var bo=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new H,Xi=new H,Rh=new H,qi=new H,ar=new H,lr=new H,Hd=new H,Ch=new H,Ph=new H,Ih=new H,Lh=new dt,Dh=new dt,kh=new dt,Mo=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Xi.subVectors(i,t),Rh.subVectors(e,t);let o=pi.dot(pi),a=pi.dot(Xi),l=pi.dot(Rh),c=Xi.dot(Xi),h=Xi.dot(Rh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(c*l-a*h)*p,x=(o*h-a*l)*p;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),kh.setScalar(0),Lh.fromBufferAttribute(e,t),Dh.fromBufferAttribute(e,i),kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Xi.subVectors(e,t),pi.cross(Xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),pi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,i),lr.subVectors(r,i),Ch.subVectors(e,i);let l=ar.dot(Ch),c=lr.dot(Ch);if(l<=0&&c<=0)return t.copy(i);Ph.subVectors(e,s);let h=ar.dot(Ph),u=lr.dot(Ph);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(ar,o);Ih.subVectors(e,r);let m=ar.dot(Ih),x=lr.dot(Ih);if(x>=0&&m<=x)return t.copy(r);let g=m*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(lr,a);let f=h*x-m*u;if(f<=0&&u-h>=0&&m-x>=0)return Hd.subVectors(r,s),a=(u-h)/(u-h+(m-x)),t.copy(s).addScaledVector(Hd,a);let y=1/(f+g+p);return o=g*y,a=p*y,t.copy(i).addScaledVector(ar,o).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oo),Da.subVectors(this.max,oo),cr.subVectors(e.a,oo),hr.subVectors(e.b,oo),ur.subVectors(e.c,oo),!Nh(Dg,cr,hr,ur,Da)))return!1;as.subVectors(hr,cr),ls.subVectors(ur,hr),Is.subVectors(cr,ur);let t=[0,-as.z,as.y,0,-ls.z,ls.y,0,-Is.z,Is.y,as.z,0,-as.x,ls.z,0,-ls.x,Is.z,0,-Is.x,-as.y,as.x,0,-ls.y,ls.x,0,-Is.y,Is.x,0];return Nh(t,cr,hr,ur,Da)?(ka.crossVectors(as,ls),t=[ka.x,ka.y,ka.z],Nh(t,cr,hr,ur,Da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new H,new H,new H,new H,new H,new H,new H,new H],mi=new H,La=new xi,cr=new H,hr=new H,ur=new H,as=new H,ls=new H,Is=new H,oo=new H,Da=new H,ka=new H,Ls=new H,Dg=[1,0,0,0,1,0,0,0,1];function Nh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ls.fromArray(n,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sn=new H,Na=new Ie,kg=0,en=class extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wp,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?Eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mg(e,this.array)}};var wr=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tr=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ng=new xi,ao=new H,zh=new H,yi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ng.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(zh)),this.expandByPoint(ao.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zg=0,Kn=new ot,Uh=new _n,fr=new H,Xn=new xi,lo=new xi,Ei=new H,za=new H,Ua=new H,Nt=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xg(e)?Tr:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,Xn.min),Ua.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(za.addVectors(Xn.min,lo.min),Ua.addVectors(Xn.max,lo.max),Xn.expandByPoint(za),Xn.expandByPoint(Ua)):(Xn.expandByPoint(lo.min),Xn.expandByPoint(lo.max))}Xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ei.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ei));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ei.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),Ei.add(fr)),s=Math.max(s,i.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let _=0;_<i.count;_++)a[_]=new H,l[_]=new H;let h=new H,u=new H,p=new H,m=new Ie,x=new Ie,g=new Ie,f=new H,y=new H;function M(_,v,w){c[_]=c[v]=c[w]=1,h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),p.fromBufferAttribute(i,w),m.fromBufferAttribute(r,_),x.fromBufferAttribute(r,v),g.fromBufferAttribute(r,w),u.sub(h),p.sub(h),x.sub(m),g.sub(m);let S=1/(x.x*g.y-g.x*x.y);isFinite(S)&&(f.copy(u).multiplyScalar(g.y).addScaledVector(p,-x.y).multiplyScalar(S),y.copy(p).multiplyScalar(x.x).addScaledVector(u,-g.x).multiplyScalar(S),a[_].add(f),a[v].add(f),a[w].add(f),l[_].add(y),l[v].add(y),l[w].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let _=0,v=P.length;_<v;++_){let w=P[_],S=w.start,C=w.count;for(let D=S,k=Math.min(e.count,S+C);D<k;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let R=new H,E=new H,A=new H,d=new H;function b(_){A.fromBufferAttribute(s,_),d.copy(A);let v=a[_];R.copy(v),R.sub(A.multiplyScalar(A.dot(v))).normalize(),R.lengthSq()===0&&(Math.abs(d.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(d,R).normalize()),E.crossVectors(d,v);let S=E.dot(l[_])<0?-1:1;o.setXYZW(_,R.x,R.y,R.z,S)}for(let _=0,v=i.count;_<v;++_)c[_]&&b(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let p=0,m=e.count;p<m;p+=3){let x=e.getX(p+0),g=e.getX(p+1),f=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,f),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),m=0,x=0;for(let g=0,f=l.length;g<f;g++){a.isInterleavedBufferAttribute?m=l[g]*a.data.stride+a.offset:m=l[g]*h;for(let y=0;y<h;y++)p[x++]=c[m++]}return new en(p,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],m=e(p,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fh=new H,Ug=new H,Fg=new et,gi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fh.subVectors(i,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Og=0,Li=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Nr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ji=new H,Oh=new H,Fa=new H,Oa=new H,Er=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oh.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),h=Math.abs(1-o*o),u,p,m,x;if(h>0)if(u=o*l-a,p=o*a-l,x=r*h,u>=0)if(p>=-x)if(p<=x){let g=1/h;u*=g,p*=g,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(Fa,p),m}intersectSphere(e,t){if(e.radius<0)return null;ji.subVectors(e.center,this.origin);let i=ji.dot(this.direction),s=ji.dot(ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,p=e.y-o.y,m=e.z-o.z,x=t.x-o.x,g=t.y-o.y,f=t.z-o.z,y=i.x-o.x,M=i.y-o.y,P=i.z-o.z,R=Math.abs(l),E=Math.abs(c),A=Math.abs(h),d,b,_,v,w,S,C,D,k,U,F,W;if(R>=E&&R>=A?(_=l,S=u,k=x,W=y,l>=0?(d=c,b=h,v=p,w=m,C=g,D=f,U=M,F=P):(d=h,b=c,v=m,w=p,C=f,D=g,U=P,F=M)):E>=A?(_=c,S=p,k=g,W=M,c>=0?(d=h,b=l,v=m,w=u,C=f,D=x,U=P,F=y):(d=l,b=h,v=u,w=m,C=x,D=f,U=y,F=P)):(_=h,S=m,k=f,W=P,h>=0?(d=l,b=c,v=u,w=p,C=x,D=g,U=y,F=M):(d=c,b=l,v=p,w=u,C=g,D=x,U=M,F=y)),_===0)return null;let G=d/_,j=b/_,X=1/_,re=v-G*S,he=w-j*S,K=C-G*k,me=D-j*k,fe=U-G*W,Te=F-j*W,de=fe*me-Te*K,qe=re*Te-he*fe,At=K*he-me*re;if(s){if(de<0||qe<0||At<0)return null}else if((de<0||qe<0||At<0)&&(de>0||qe>0||At>0))return null;let We=de+qe+At;if(We===0)return null;let xt=X*(de*S+qe*k+At*W);return(We>0?xt<0:xt>0)?null:this.at(xt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vd=new ot,Ds=new Er,Ba=new yi,Gd=new H,Ha=new H,Va=new H,Ga=new H,Wd=new H,Xd=new H,qd=new H,Wa=new Ie,Xa=new Ie,qa=new Ie,Bh=new dt,Ya=new dt,Yd=new H,ja=new H,Mt=class extends _n{constructor(e=new Nt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Bh.fromBufferAttribute(o[c],t),a?Ya.addScaledVector(Bh,u):Ya.addScaledVector(Bh.sub(i),u))}i.add(Ya)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Ba.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Ba,Gd)===null||Ds.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let f=p[x],y=o[f.materialIndex],M=Math.max(f.start,m.start),P=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let R=M,E=P;R<E;R+=3){let A=a.getX(R),d=a.getX(R+1),b=a.getX(R+2);s=$a(this,y,e,i,c,h,u,A,d,b),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let f=x,y=g;f<y;f+=3){let M=a.getX(f),P=a.getX(f+1),R=a.getX(f+2);s=$a(this,o,e,i,c,h,u,M,P,R),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let f=p[x],y=o[f.materialIndex],M=Math.max(f.start,m.start),P=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let R=M,E=P;R<E;R+=3){let A=R,d=R+1,b=R+2;s=$a(this,y,e,i,c,h,u,A,d,b),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let f=x,y=g;f<y;f+=3){let M=f,P=f+1,R=f+2;s=$a(this,o,e,i,c,h,u,M,P,R),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Bg(n,e,t,i,s,r,o,a){let l;if(e.side===Un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ps,a),l===null)return null;ja.copy(a),ja.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ja);return c<t.near||c>t.far?null:{distance:c,point:ja.clone(),object:n}}function $a(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ha),n.getVertexAttribute("position",l,Va),n.getVertexAttribute("position",c,Ga);let h=Bg(n,e,t,i,Ha,Va,Ga,Yd);if(h){let u=new H;Mo.getBarycoord(Yd,Ha,Va,Ga,u),s&&(n.getVertexAttribute("uv",a,Wa),n.getVertexAttribute("uv",l,Xa),n.getVertexAttribute("uv",c,qa),h.uv=new Ie().addScaledVector(Wa,u.x).addScaledVector(Xa,u.y).addScaledVector(qa,u.z)),r&&(n.getVertexAttribute("uv1",a,Wa),n.getVertexAttribute("uv1",l,Xa),n.getVertexAttribute("uv1",c,qa),h.uv1=new Ie().addScaledVector(Wa,u.x).addScaledVector(Xa,u.y).addScaledVector(qa,u.z)),o&&(n.getVertexAttribute("normal",a,Wd),n.getVertexAttribute("normal",l,Xd),n.getVertexAttribute("normal",c,qd),h.normal=new H().addScaledVector(Wd,u.x).addScaledVector(Xd,u.y).addScaledVector(qd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new H,materialIndex:0};Mo.getNormal(Ha,Va,Ga,p.normal),h.face=p,h.barycoord=u}return h}var co=new dt,jd=new dt,$d=new dt,Zd=new dt,ho=new dt,Za=new H,Hh=new yi,Jd=new ot,Vh=new Er,So=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hh.copy(this.boundingSphere),Hh.applyMatrix4(s),e.ray.intersectsSphere(Hh)!==!1&&(Jd.copy(s).invert(),Vh.copy(e.ray).applyMatrix4(Jd),!(this.boundingBox!==null&&Vh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vh)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(ho.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,ho),i.x=ho.x,i.y=ho.y,i.z=ho.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;jd.fromBufferAttribute(s.attributes.skinIndex,e),$d.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(co.copy(t),t.set(0,0,0,0)):(co.set(t.x,t.y,t.z,1),t.set(0,0,0)),co.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=$d.getComponent(r);if(o!==0){let a=jd.getComponent(r);Zd.copy(co).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(Zd,o)}}return t.isVector4&&(t.w=co.w),t.applyMatrix4(this.bindMatrixInverse)}},Ar=class extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}},Di=class extends zn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Zt,h=Zt,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kd=new ot,Hg=new ot,wo=class n{constructor(e=[],t=[]){this.uuid=Ur(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ot;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Hg;Kd.multiplyMatrices(a,t[r]),Kd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Di(t,e,e,ii,In);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(je("Skeleton: No bone found with UUID:",r),o=new Ar),this.bones.push(o),this.boneInverses.push(new ot().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Rr=class extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new ot,Qd=new ot,Ja=[],ep=new xi,Vg=new ot,uo=new Mt,fo=new yi,Zi=class extends Mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),ep.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(ep)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,dr),fo.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,dr),Qd.multiplyMatrices(i,dr),uo.matrixWorld=Qd,uo.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,Bl,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new yi,Gg=new Ie(.5,.5),Ka=new H,hs=class{constructor(e=new gi,t=new gi,i=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],m=r[7],x=r[8],g=r[9],f=r[10],y=r[11],M=r[12],P=r[13],R=r[14],E=r[15];if(s[0].setComponents(c-o,m-h,y-x,E-M).normalize(),s[1].setComponents(c+o,m+h,y+x,E+M).normalize(),s[2].setComponents(c+a,m+u,y+g,E+P).normalize(),s[3].setComponents(c-a,m-u,y-g,E-P).normalize(),i)s[4].setComponents(l,p,f,R).normalize(),s[5].setComponents(c-l,m-p,y-f,E-R).normalize();else if(s[4].setComponents(c-l,m-p,y-f,E-R).normalize(),t===Qn)s[5].setComponents(c+l,m+p,y+f,E+R).normalize();else if(t===_r)s[5].setComponents(l,p,f,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Gg.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new ot,vl=class n{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new hs),i[s].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var _l=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new ot,$h=new Er,Qa=new yi,el=new H,To=class extends _n{constructor(e=new Nt,t=new _l){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;np.copy(s).invert(),$h.copy(e.ray).applyMatrix4(np);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let x=p,g=m;x<g;x++){let f=c.getX(x);el.fromBufferAttribute(u,f),ip(el,f,l,s,e,t,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,g=m;x<g;x++)el.fromBufferAttribute(u,x),ip(el,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ip(n,e,t,i,s,r,o){let a=$h.distanceSqToPoint(n);if(a<t){let l=new H;$h.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Eo=class extends zn{constructor(e=[],t=Ji,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ns=class extends zn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends zn{constructor(e,t,i=_i,s,r,o,a=Zt,l=Zt,c,h=Pi,u=1){if(h!==Pi&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends vi{constructor(e,t=_i,i=Ji,s,r,o=Zt,a=Zt,l,c=Pi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ro=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wt=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,m=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function x(g,f,y,M,P,R,E,A,d,b,_){let v=R/d,w=E/b,S=R/2,C=E/2,D=A/2,k=d+1,U=b+1,F=0,W=0,G=new H;for(let j=0;j<U;j++){let X=j*w-C;for(let re=0;re<k;re++){let he=re*v-S;G[g]=he*M,G[f]=X*P,G[y]=D,c.push(G.x,G.y,G.z),G[g]=0,G[f]=0,G[y]=A>0?1:-1,h.push(G.x,G.y,G.z),u.push(re/d),u.push(1-j/b),F+=1}}for(let j=0;j<b;j++)for(let X=0;X<d;X++){let re=p+X+k*j,he=p+X+k*(j+1),K=p+(X+1)+k*(j+1),me=p+(X+1)+k*j;l.push(re,he,me),l.push(he,K,me),W+=6}a.addGroup(m,W,_),m+=W,p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Co=class n extends Nt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,p=t,m=2*u+p,x=i*2+r,g=s+1,f=new H,y=new H;for(let M=0;M<=x;M++){let P=0,R=0,E=0,A=0;if(M<=i){let _=M/i,v=_*Math.PI/2;R=-h-e*Math.cos(v),E=e*Math.sin(v),A=-e*Math.cos(v),P=_*u}else if(M<=i+r){let _=(M-i)/r;R=-h+_*t,E=e,A=0,P=u+_*p}else{let _=(M-i-r)/i,v=_*Math.PI/2;R=h+e*Math.sin(v),E=e*Math.cos(v),A=e*Math.sin(v),P=u+p+_*u}let d=Math.max(0,Math.min(1,P/m)),b=0;M===0?b=-.5/s:M===x&&(b=.5/s);for(let _=0;_<=s;_++){let v=_/s,w=v*Math.PI*2,S=Math.sin(w),C=Math.cos(w);y.x=-E*C,y.y=R,y.z=E*S,a.push(y.x,y.y,y.z),f.set(-E*C,A,E*S),f.normalize(),l.push(f.x,f.y,f.z),c.push(v+b,d)}if(M>0){let _=(M-1)*g;for(let v=0;v<s;v++){let w=_+v,S=_+v+1,C=M*g+v,D=M*g+v+1;o.push(w,S,C),o.push(S,D,C)}}}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Po=class n extends Nt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new H,h=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let m=i+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],m=[],x=0,g=[],f=i/2,y=0;M(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(p,3)),this.setAttribute("uv",new tt(m,2));function M(){let R=new H,E=new H,A=0,d=(t-e)/i;for(let b=0;b<=r;b++){let _=[],v=b/r,w=v*(t-e)+e;for(let S=0;S<=s;S++){let C=S/s,D=C*l+a,k=Math.sin(D),U=Math.cos(D);E.x=w*k,E.y=-v*i+f,E.z=w*U,u.push(E.x,E.y,E.z),R.set(k,d,U).normalize(),p.push(R.x,R.y,R.z),m.push(C,1-v),_.push(x++)}g.push(_)}for(let b=0;b<s;b++)for(let _=0;_<r;_++){let v=g[_][b],w=g[_+1][b],S=g[_+1][b+1],C=g[_][b+1];(e>0||_!==0)&&(h.push(v,w,C),A+=3),(t>0||_!==r-1)&&(h.push(w,S,C),A+=3)}c.addGroup(y,A,0),y+=A}function P(R){let E=x,A=new Ie,d=new H,b=0,_=R===!0?e:t,v=R===!0?1:-1;for(let S=1;S<=s;S++)u.push(0,f*v,0),p.push(0,v,0),m.push(.5,.5),x++;let w=x;for(let S=0;S<=s;S++){let D=S/s*l+a,k=Math.cos(D),U=Math.sin(D);d.x=_*U,d.y=f*v,d.z=_*k,u.push(d.x,d.y,d.z),p.push(0,v,0),A.x=k*.5+.5,A.y=U*.5*v+.5,m.push(A.x,A.y),x++}for(let S=0;S<s;S++){let C=E+S,D=w+S;R===!0?h.push(D,D+1,C):h.push(D+1,D,C),b+=3}c.addGroup(y,b,R===!0?1:2),y+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cr=class n extends It{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bl=class n extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let P=new H,R=new H,E=new H;for(let A=0;A<t.length;A+=3)m(t[A+0],P),m(t[A+1],R),m(t[A+2],E),l(P,R,E,M)}function l(M,P,R,E){let A=E+1,d=[];for(let b=0;b<=A;b++){d[b]=[];let _=M.clone().lerp(R,b/A),v=P.clone().lerp(R,b/A),w=A-b;for(let S=0;S<=w;S++)S===0&&b===A?d[b][S]=_:d[b][S]=_.clone().lerp(v,S/w)}for(let b=0;b<A;b++)for(let _=0;_<2*(A-b)-1;_++){let v=Math.floor(_/2);_%2===0?(p(d[b][v+1]),p(d[b+1][v]),p(d[b][v])):(p(d[b][v+1]),p(d[b+1][v+1]),p(d[b+1][v]))}}function c(M){let P=new H;for(let R=0;R<r.length;R+=3)P.x=r[R+0],P.y=r[R+1],P.z=r[R+2],P.normalize().multiplyScalar(M),r[R+0]=P.x,r[R+1]=P.y,r[R+2]=P.z}function h(){let M=new H;for(let P=0;P<r.length;P+=3){M.x=r[P+0],M.y=r[P+1],M.z=r[P+2];let R=f(M)/2/Math.PI+.5,E=y(M)/Math.PI+.5;o.push(R,1-E)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let P=o[M+0],R=o[M+2],E=o[M+4],A=Math.max(P,R,E),d=Math.min(P,R,E);A>.9&&d<.1&&(P<.2&&(o[M+0]+=1),R<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function m(M,P){let R=M*3;P.x=e[R+0],P.y=e[R+1],P.z=e[R+2]}function x(){let M=new H,P=new H,R=new H,E=new H,A=new Ie,d=new Ie,b=new Ie;for(let _=0,v=0;_<r.length;_+=9,v+=6){M.set(r[_+0],r[_+1],r[_+2]),P.set(r[_+3],r[_+4],r[_+5]),R.set(r[_+6],r[_+7],r[_+8]),A.set(o[v+0],o[v+1]),d.set(o[v+2],o[v+3]),b.set(o[v+4],o[v+5]),E.copy(M).add(P).add(R).divideScalar(3);let w=f(E);g(A,v+0,M,w),g(d,v+2,P,w),g(b,v+4,R,w)}}function g(M,P,R,E){E<0&&M.x===1&&(o[P]=M.x-1),R.x===0&&R.z===0&&(o[P]=E/2/Math.PI+.5)}function f(M){return Math.atan2(M.z,-M.x)}function y(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Io=class n extends bl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pr=class n extends Nt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new H,p=new Ie,m=new H,x=new H,g=new H,f=0,y=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:f=e[M+1].x-e[M].x,y=e[M+1].y-e[M].y,m.x=y*1,m.y=-f,m.z=y*0,g.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:f=e[M+1].x-e[M].x,y=e[M+1].y-e[M].y,m.x=y*1,m.y=-f,m.z=y*0,x.copy(m),m.x+=g.x,m.y+=g.y,m.z+=g.z,m.normalize(),l.push(m.x,m.y,m.z),g.copy(x)}for(let M=0;M<=t;M++){let P=i+M*h*s,R=Math.sin(P),E=Math.cos(P);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*R,u.y=e[A].y,u.z=e[A].x*E,o.push(u.x,u.y,u.z),p.x=M/t,p.y=A/(e.length-1),a.push(p.x,p.y);let d=l[3*A+0]*R,b=l[3*A+1],_=l[3*A+0]*E;c.push(d,b,_)}}for(let M=0;M<t;M++)for(let P=0;P<e.length-1;P++){let R=P+M*e.length,E=R,A=R+e.length,d=R+e.length+1,b=R+1;r.push(E,A,b),r.push(d,b,A)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ti=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,p=t/l,m=[],x=[],g=[],f=[];for(let y=0;y<h;y++){let M=y*p-o;for(let P=0;P<c;P++){let R=P*u-r;x.push(R,-M,0),g.push(0,0,1),f.push(P/a),f.push(1-y/l)}}for(let y=0;y<l;y++)for(let M=0;M<a;M++){let P=M+c*y,R=M+c*(y+1),E=M+1+c*(y+1),A=M+1+c*y;m.push(P,R,A),m.push(R,E,A)}this.setIndex(m),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lo=class n extends Nt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,p=(t-e)/s,m=new H,x=new Ie;for(let g=0;g<=s;g++){for(let f=0;f<=i;f++){let y=r+f/i*o;m.x=u*Math.cos(y),m.y=u*Math.sin(y),l.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,h.push(x.x,x.y)}u+=p}for(let g=0;g<s;g++){let f=g*(i+1);for(let y=0;y<i;y++){let M=y+f,P=M,R=M+i+1,E=M+i+2,A=M+1;a.push(P,R,A),a.push(R,E,A)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xt=class n extends Nt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,p=new H,m=[],x=[],g=[],f=[];for(let y=0;y<=i;y++){let M=[],P=y/i,R=o+P*a,E=e*Math.cos(R),A=Math.sqrt(e*e-E*E),d=0;y===0&&o===0?d=.5/t:y===i&&l===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let _=b/t,v=s+_*r;u.x=-A*Math.cos(v),u.y=E,u.z=A*Math.sin(v),x.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),f.push(_+d,1-P),M.push(c++)}h.push(M)}for(let y=0;y<i;y++)for(let M=0;M<t;M++){let P=h[y][M+1],R=h[y][M],E=h[y+1][M],A=h[y+1][M+1];(y!==0||o>0)&&m.push(P,R,A),(y!==i-1||l<Math.PI)&&m.push(R,E,A)}this.setIndex(m),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sn=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new H,m=new H,x=new H;for(let g=0;g<=i;g++){let f=o+g/i*a;for(let y=0;y<=s;y++){let M=y/s*r;m.x=(e+t*Math.cos(f))*Math.cos(M),m.y=(e+t*Math.cos(f))*Math.sin(M),m.z=t*Math.sin(f),c.push(m.x,m.y,m.z),p.x=e*Math.cos(M),p.y=e*Math.sin(M),x.subVectors(m,p).normalize(),h.push(x.x,x.y,x.z),u.push(y/s),u.push(g/i)}}for(let g=1;g<=i;g++)for(let f=1;f<=s;f++){let y=(s+1)*g+f-1,M=(s+1)*(g-1)+f-1,P=(s+1)*(g-1)+f,R=(s+1)*g+f;l.push(y,M,R),l.push(M,P,R)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(sp(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(sp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Ln(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let s in i)e[s]=i[s]}return e}function sp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Au(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var $o={clone:Hs,merge:Ln},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sl=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Do=class extends Li{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ge(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jo,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function pr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var us=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends us{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-i;break;case jh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*i-t;break;case jh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,x=(i-t)/(s-t),g=x*x,f=g*x,y=-p*f+2*p*g-p*x,M=(1+p)*f+(-1.5-2*p)*g+(-.5+p)*x+1,P=(-1-m)*f+(1.5+m)*g+.5*x,R=m*f-m*g;for(let E=0;E!==a;++E)r[E]=y*o[h+E]+M*o[c+E]+P*o[l+E]+R*o[u+E];return r}},El=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Al=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends us{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(i-t)/(s-t),g=1-x;for(let f=0;f!==a;++f)r[f]=o[c+f]*g+o[l+f]*x;return r}let p=a*2,m=e-1;for(let x=0;x!==a;++x){let g=o[c+x],f=o[l+x],y=m*p+x*2,M=u[y],P=u[y+1],R=e*p+x*2,E=h[R],A=h[R+1],d=jg(i,t,M,E,s);r[x]=Zp(d,g,P,A,f)}return r}};function Zp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Yg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jg(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Zp(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Yg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),tl(e.settings)&&(i.settings={inTangents:pr(e.settings.inTangents,Array),outTangents:pr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case po:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;tl(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;tl(this.settings)&&(op(this.settings.inTangents,e),op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,p=u-i,m=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[p+x]||g!==t[m+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let m=0;m!==i;++m)t[p+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=ml;var fs=class extends Yn{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=po;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Cl.prototype.ValueTypeName="color";var Pl=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Pl.prototype.ValueTypeName="number";var Il=class extends us{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ei.slerpFlat(r,0,o,c-a,o,c,l);return r}},ko=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Yn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=po;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let m=c[u],x=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jp=new Dl,kl=class{constructor(e){this.manager=e!==void 0?e:Jp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},No=class extends Ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new ot,ap=new H,lp=new H,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(ap),lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new H,il=new ei,Ai=new H,Uo=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(nl,il,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new H,cp=new Ie,hp=new Ie,Mn=class extends Uo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,cp,hp),t.subVectors(hp,cp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zh=class extends zo{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=yo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fo=class extends Ir{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jh=class extends zo{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Oo=class extends Ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Lr=class extends Uo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var mr=-90,gr=1,Dr=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new Mn(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new Mn(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new Mn(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new Mn(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Nl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ru="\\[\\]\\.:\\/",$g=new RegExp("["+Ru+"]","g"),Cu="[^"+Ru+"]",Zg="[^"+Ru.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",Cu),Kg=/(WCOD+)?/.source.replace("WCOD",Zg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cu),e1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cu),t1=new RegExp("^"+Jg+Kg+Qg+e1+"$"),n1=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],Kh=class{constructor(e,t,i){let s=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=t1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(i)||sl.includes(t.objectIndex)||sl.includes(s)||sl.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Kh;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vM=new Float32Array(1);var Qh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Pu(n,e,t,i){let s=i1(i);switch(t){case vu:return n*e;case Bl:return n*e/s.components*s.byteLength;case Hl:return n*e/s.components*s.byteLength;case gs:return n*e*2/s.components*s.byteLength;case Vl:return n*e*2/s.components*s.byteLength;case _u:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Gl:return n*e*4/s.components*s.byteLength;case Vo:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(e,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(e,8)/2;case jl:case $l:case Jl:case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zl:case qo:case Ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xc:case yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yo:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i1(n){switch(n){case Hn:case mu:return{byteLength:1,components:1};case zr:case gu:case wn:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case _i:case Ul:case In:return{byteLength:4,components:1};case xu:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function v0(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u1(n){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,p=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,u);else{p.sort(s);let m=0;for(let x=1;x<p.length;x++){let g=p[m],f=p[x];f.start<=g.start+g.count+1?g.count=Math.max(g.count,f.start+f.count-g.start):(++m,p[m]=f)}p.length=m+1;for(let x=0,g=p.length;x<g;x++){let f=p[x];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,E1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,z1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",V1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ix=`#ifdef USE_ANISOTROPY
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`uniform sampler2D dfgLUT;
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bx=`#if defined( USE_POINTS_UV )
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
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform float backgroundBlurriness;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,vy=`#define DISTANCE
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
}`,_y=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Cy=`#define MATCAP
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
}`,Py=`#define MATCAP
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
}`,Iy=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,Fy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:f1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:x1,aomap_fragment:y1,aomap_pars_fragment:v1,batching_pars_vertex:_1,batching_vertex:b1,begin_vertex:M1,beginnormal_vertex:S1,bsdfs:w1,iridescence_fragment:T1,bumpmap_pars_fragment:E1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:R1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:P1,color_fragment:I1,color_pars_fragment:L1,color_pars_vertex:D1,color_vertex:k1,common:N1,defaultnormal_vertex:z1,displacementmap_pars_vertex:U1,displacementmap_vertex:F1,emissivemap_fragment:O1,emissivemap_pars_fragment:B1,colorspace_fragment:H1,colorspace_pars_fragment:V1,envmap_fragment:G1,envmap_common_pars_fragment:W1,envmap_pars_fragment:X1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:ix,envmap_vertex:Y1,fog_vertex:j1,fog_pars_vertex:$1,fog_fragment:Z1,fog_pars_fragment:J1,gradientmap_pars_fragment:K1,lightmap_pars_fragment:Q1,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:fx,lightprobes_pars_fragment:dx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:xx,map_fragment:yx,map_pars_fragment:vx,map_particle_fragment:_x,map_particle_pars_fragment:bx,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:Sx,morphinstance_vertex:wx,morphcolor_vertex:Tx,morphnormal_vertex:Ex,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Px,normal_pars_fragment:Ix,normal_pars_vertex:Lx,normal_vertex:Dx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:jx,shadowmap_vertex:$x,shadowmask_pars_fragment:Zx,skinbase_vertex:Jx,skinning_pars_vertex:Kx,skinning_vertex:Qx,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:hy,background_vert:uy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:yy,distance_vert:vy,distance_frag:_y,equirect_vert:by,equirect_frag:My,linedashed_vert:Sy,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ey,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Py,meshnormal_vert:Iy,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:ky,meshphysical_vert:Ny,meshphysical_frag:zy,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:By,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},Ko=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wt(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Us});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=un),new Dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Mt(new Wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ji||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(n,e,t){return new Ko(n,{minFilter:ki,generateMipmaps:e,type:wn,colorSpace:mo,depthBuffer:t})}function Or(n,e,t){return new on({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Un,blending:Us,depthTest:!1,depthWrite:!1})}function Kp(n){return Or(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(n){return Or(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xy=256,e0=256,qy=512,Du=class{constructor(e){this._cubeMapGenerator=new Sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(_c(6/r),16),Xy),a=Math.min(2*o,e0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=wc(o,!1,!1),i.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yy());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ji||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_c(s),e0),qy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yy(){return Or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ui={basic:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Ln([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Ln([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ge(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Ln([Re.points,Re.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Ln([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Ln([Re.common,Re.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Ln([Re.sprite,Re.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Ln([Re.common,Re.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Ln([Re.lights,Re.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ui.physical={uniforms:Ln([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var bc={r:0,b:0,g:0},jy=new ot,_0=new et;_0.set(-1,0,0,0,1,0,0,0,1);function $y(n,e,t,i,s,r){let o=new Ge(0),a=s===!0?0:1,l,c,h=null,u=0,p=null,m=new WeakMap,x=null;function g(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let d=A.mapping;(d===Ji||d===ms||d===Bo||d===Ho)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=f(E):A=e.get(A)}return A}function f(E){let A=E.background,d=m.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(E,d));let b=E.backgroundBlurriness;if(d.texture!==A||d.version!==A.pmremVersion||d.blurriness!==b){let _=A.image;if(!(_&&(A.isCubeTexture===!0?_.length===6&&_.includes(void 0)===!1:_.height>0)))return null;x===null&&(x=new Du(n)),d.renderTarget=x.fromTexture(A,b,d.renderTarget),d.texture!==A&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),A.addEventListener("dispose",d.onTextureDispose),d.texture=A),d.version=A.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function y(E){let A=!1,d=g(E);d===null?P(o,a):d&&d.isColor&&(P(d,1),A=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,A){let d=g(A);d&&d.isCubeTexture?(c===void 0&&(c=new Mt(new Wt(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Hs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(A.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_0),c.material.toneMapped=bt.getTransfer(d.colorSpace)!==Pt,(h!==d||u!==d.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=d,u=d.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Mt(new ti(2,2),new on({name:"BackgroundMaterial",uniforms:Hs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=bt.getTransfer(d.colorSpace)!==Pt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||u!==d.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=d,u=d.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function P(E,A){E.getRGB(bc,Au(n)),t.buffers.color.setClear(bc.r,bc.g,bc.b,A,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(E,A=1){o.set(E),a=A,P(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,P(o,a)},render:y,addToRenderList:M,dispose:R}}function Zy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(w,S,C,D,k){let U=!1,F=u(w,D,C,S);r!==F&&(r=F,c(r.object)),U=m(w,D,C,k),U&&x(w,D,C,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,R(w,S,C,D),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,S,C,D){let k=D.wireframe===!0,U=i[S.id];U===void 0&&(U={},i[S.id]=U);let F=w.isInstancedMesh===!0?w.id:0,W=U[F];W===void 0&&(W={},U[F]=W);let G=W[C.id];G===void 0&&(G={},W[C.id]=G);let j=G[k];return j===void 0&&(j=p(l()),G[k]=j),j}function p(w){let S=[],C=[],D=[];for(let k=0;k<t;k++)S[k]=0,C[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:C,attributeDivisors:D,object:w,attributes:{},index:null}}function m(w,S,C,D){let k=r.attributes,U=S.attributes,F=0,W=C.getAttributes();for(let G in W)if(W[G].location>=0){let X=k[G],re=U[G];if(re===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(re=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(re=w.instanceColor)),X===void 0||X.attribute!==re||re&&X.data!==re.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function x(w,S,C,D){let k={},U=S.attributes,F=0,W=C.getAttributes();for(let G in W)if(W[G].location>=0){let X=U[G];X===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(X=w.instanceColor));let re={};re.attribute=X,X&&X.data&&(re.data=X.data),k[G]=re,F++}r.attributes=k,r.attributesNum=F,r.index=D}function g(){let w=r.newAttributes;for(let S=0,C=w.length;S<C;S++)w[S]=0}function f(w){y(w,0)}function y(w,S){let C=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;C[w]=1,D[w]===0&&(n.enableVertexAttribArray(w),D[w]=1),k[w]!==S&&(n.vertexAttribDivisor(w,S),k[w]=S)}function M(){let w=r.newAttributes,S=r.enabledAttributes;for(let C=0,D=S.length;C<D;C++)S[C]!==w[C]&&(n.disableVertexAttribArray(C),S[C]=0)}function P(w,S,C,D,k,U,F){F===!0?n.vertexAttribIPointer(w,S,C,k,U):n.vertexAttribPointer(w,S,C,D,k,U)}function R(w,S,C,D){g();let k=D.attributes,U=C.getAttributes(),F=S.defaultAttributeValues;for(let W in U){let G=U[W];if(G.location>=0){let j=k[W];if(j===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){let X=j.normalized,re=j.itemSize,he=e.get(j);if(he===void 0)continue;let K=he.buffer,me=he.type,fe=he.bytesPerElement,Te=me===n.INT||me===n.UNSIGNED_INT||j.gpuType===Ul;if(j.isInterleavedBufferAttribute){let de=j.data,qe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,At=j.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let We=0;We<G.locationSize;We++)y(G.location+We,de.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let We=0;We<G.locationSize;We++)f(G.location+We);n.bindBuffer(n.ARRAY_BUFFER,K);for(let We=0;We<G.locationSize;We++)P(G.location+We,re/G.locationSize,me,X,qe*fe,(At+re/G.locationSize*We)*fe,Te)}else{if(j.isInstancedBufferAttribute){for(let de=0;de<G.locationSize;de++)y(G.location+de,j.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let de=0;de<G.locationSize;de++)f(G.location+de);n.bindBuffer(n.ARRAY_BUFFER,K);for(let de=0;de<G.locationSize;de++)P(G.location+de,re/G.locationSize,me,X,re*fe,re/G.locationSize*de*fe,Te)}}else if(F!==void 0){let X=F[W];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(G.location,X);break;case 3:n.vertexAttrib3fv(G.location,X);break;case 4:n.vertexAttrib4fv(G.location,X);break;default:n.vertexAttrib1fv(G.location,X)}}}}M()}function E(){_();for(let w in i){let S=i[w];for(let C in S){let D=S[C];for(let k in D){let U=D[k];for(let F in U)h(U[F].object),delete U[F];delete D[k]}}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let S=i[w.id];for(let C in S){let D=S[C];for(let k in D){let U=D[k];for(let F in U)h(U[F].object),delete U[F];delete D[k]}}delete i[w.id]}function d(w){for(let S in i){let C=i[S];for(let D in C){let k=C[D];if(k[w.id]===void 0)continue;let U=k[w.id];for(let F in U)h(U[F].object),delete U[F];delete k[w.id]}}}function b(w){for(let S in i){let C=i[S],D=w.isInstancedMesh===!0?w.id:0,k=C[D];if(k!==void 0){for(let U in k){let F=k[U];for(let W in F)h(F[W].object),delete F[W];delete k[U]}delete C[D],Object.keys(C).length===0&&delete i[S]}}}function _(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:_,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:g,enableAttribute:f,disableUnusedAttributes:M}}function Jy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ky(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==ii&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let b=d===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Hn&&d!==In&&!b&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:f,maxAttributes:y,maxVertexUniforms:M,maxVaryings:P,maxFragmentUniforms:R,maxSamples:E,samples:A}}function Qy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new gi,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||i!==0||s;return s=p,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,m){let x=u.clippingPlanes,g=u.clipIntersection,f=u.clipShadows,y=n.get(u);if(!s||x===null||x.length===0||r&&!f)r?h(null):c();else{let M=r?0:i,P=M*4,R=y.clippingState||null;l.value=R,R=h(x,p,P,m);for(let E=0;E!==P;++E)R[E]=t[E];y.clippingState=R,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,m,x){let g=u!==null?u.length:0,f=null;if(g!==0){if(f=l.value,x!==!0||f===null){let y=m+g*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<y)&&(f=new Float32Array(y));for(let P=0,R=m;P!==g;++P,R+=4)o.copy(u[P]).applyMatrix4(M,a),o.normal.toArray(f,R),f[R+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,f}}var t0=256,ev=3,tv=20,b0=256,M0=16,nv=3,iv=new H,sv=new Ge,Tc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=iv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(sv));let f=new Dr(i,s,h);return f.position.copy(a),f.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=x,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t0,_c(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===ms?this._setSize(e.image.length===0?t0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=wc(e,!1,!1),i=Math.log2(e)-ev;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rv(),this._integrationMaterial=ov());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/M0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-nv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(b0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=av());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function rv(){return Or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b0}u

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
	`)}function ov(){return Or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function av(){return Or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tv}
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
	`)}function lv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?o(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===Bo||m===Ho)if(e.has(p)){let x=e.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let g=new Ko(x.height);return g.fromEquirectangularTexture(n,p),e.set(p,g),p.addEventListener("dispose",c),a(g.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,x=m===Bo||m===Ho,g=m===Ji||m===ms;if(x||g){let f=t.get(p),y=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return i===null&&(i=new Tc(n)),f=x?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{let M=p.image;return x&&M&&M.height>0||g&&M&&l(M)?(i===null&&(i=new Tc(n)),f=x?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",h),f.texture):null}}}return p}function a(p,m){return m===Bo?p.mapping=Ji:m===Ho&&(p.mapping=ms),p}function l(p){let m=0,x=6;for(let g=0;g<x;g++)p[g]!==void 0&&m++;return m===x}function c(p){let m=p.target;m.removeEventListener("dispose",c);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(p){let m=p.target;m.removeEventListener("dispose",h);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function cv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ci("WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let g=r.get(x);g&&(e.remove(g),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(x){let g=x.attributes;for(let f in g)e.update(g[f],n.ARRAY_BUFFER)}function u(x){let g=x.index,f=x.attributes.position,y=0;if(f===void 0)return;let M=g!==null?g.count:f.count-1,P=f.count>=65535?Tr:wr,R=new P(Math.ceil(M/3)*6,1),E=R.array;if(g!==null){let d=g.array;y=g.version;for(let b=0,_=0;b<M;b+=3){let v=d[b+0],w=d[b+1],S=d[b+2];E[_++]=v,E[_++]=w,E[_++]=w,E[_++]=S,E[_++]=S,E[_++]=v}}else{y=f.version;for(let d=0,b=0;d<M;d+=3){let _=d+0,v=d+1,w=d+2;E[b++]=_,E[b++]=v,E[b++]=v,E[b++]=w,E[b++]=w,E[b++]=_}}R.version=y;let A=r.get(x);A&&e.remove(A),r.set(x,R)}function p(x){let g=r.get(x);if(g){let f=x.index;f!==null&&g.version<f.version&&u(x)}else u(x);return r.get(x)}function m(){for(let x in s){let g=s[x].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:p,dispose:m}}function uv(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*o),t.update(p,i,1)}function c(u,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,u*o,m),t.update(p,i,m))}function h(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function dv(n,e,t){let i=new WeakMap,s=new dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let _=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],P=0;m===!0&&(P=1),x===!0&&(P=2),g===!0&&(P=3);let R=a.attributes.position.count*P,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let A=new Float32Array(R*E*4*u),d=new vo(A,R,E,u);d.type=In,d.needsUpdate=!0;let b=P*4;for(let v=0;v<u;v++){let w=f[v],S=y[v],C=M[v],D=R*E*4*v;for(let k=0;k<w.count;k++){let U=k*b;m===!0&&(s.fromBufferAttribute(w,k),A[D+U+0]=s.x,A[D+U+1]=s.y,A[D+U+2]=s.z,A[D+U+3]=0),x===!0&&(s.fromBufferAttribute(S,k),A[D+U+4]=s.x,A[D+U+5]=s.y,A[D+U+6]=s.z,A[D+U+7]=0),g===!0&&(s.fromBufferAttribute(C,k),A[D+U+8]=s.x,A[D+U+9]=s.y,A[D+U+10]=s.z,A[D+U+11]=C.itemSize===4?s.w:1)}}p={count:u,texture:d,size:new Ie(R,E)},i.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function pv(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=e.get(c,u);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var mv={[ou]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[lu]:"CINEON_TONE_MAPPING",[cu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function gv(n,e,t,i,s,r){let o=new rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Nt;h.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tt([0,2,0,0,2,0],2));let u=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Mt(h,u),m=new Lr(-1,1,1,-1,0,1),x=null,g=null,f=!1,y,M=null,P=[],R=!1,E=performance.now();this.setSize=function(A,d){o.setSize(A,d),a!==null&&a.setSize(A,d),l!==null&&l.setSize(A,d);for(let b=0;b<P.length;b++){let _=P[b];_.setSize&&_.setSize(A,d)}},this.setEffects=function(A){P=A,R=P.length>0&&P[0].isRenderPass===!0;let d=o.width,b=o.height;P.length>0&&a===null&&(a=new rn(d,b,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(d,b,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&P.some(v=>v.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&c===null&&(c=new vi(d,b),r===!0&&(c.format=Ni,c.type=Bs)),o.dispose(),o.depthTexture=_?c:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let v=0;v<P.length;v++){let w=P[v];w.setSize&&w.setSize(d,b),_&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(A,d){if(f||A.toneMapping===ni&&P.length===0)return!1;if(M=d,d!==null){let b=d.width,_=d.height;(o.width!==b||o.height!==_)&&this.setSize(b,_)}return R===!1&&A.setRenderTarget(o),y=A.toneMapping,A.toneMapping=ni,!0},this.hasRenderPass=function(){return R},this.end=function(A){A.toneMapping=y,f=!0;let d=performance.now(),b=(d-E)/1e3;E=d;let _=o,v=a;for(let w=0;w<P.length;w++){let S=P[w];S.enabled!==!1&&(S.render(A,v,_,b),S.needsSwap!==!1&&(_=v,v=v===a?l:a))}if(x!==A.outputColorSpace||g!==A.toneMapping){x=A.outputColorSpace,g=A.toneMapping,u.defines={},bt.getTransfer(x)===Pt&&(u.defines.SRGB_TRANSFER="");let w=mv[g];w&&(u.defines[w]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(M),A.render(p,m),M=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var S0=new zn,w0=new vi(1,1),T0=new Ao(1),E0=new vo,A0=new yl,R0=new Eo,n0=[],i0=[],s0=new Float32Array(16),r0=new Float32Array(9),o0=new Float32Array(4);function Br(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=n0[s];if(r===void 0&&(r=new Float32Array(s),n0[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),pn(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),pn(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),pn(t,e)}}function bv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;o0.set(i),n.uniformMatrix2fv(this.addr,!1,o0),pn(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;r0.set(i),n.uniformMatrix3fv(this.addr,!1,r0),pn(t,i)}}function Sv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,i))return;s0.set(i),n.uniformMatrix4fv(this.addr,!1,s0),pn(t,i)}}function wv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),pn(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),pn(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),pn(t,e)}}function Rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),pn(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),pn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),pn(t,e)}}function Rc(n){return n.version===0&&(n.compareFunction=Su,n.needsUpdate=!0),n}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rc(w0):r=S0,t.setTexture2D(e||r,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||A0,s)}function kv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rc(T0):r=R0,t.setTextureCube(e||r,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||E0,s)}function zv(n){switch(n){case 5126:return xv;case 35664:return yv;case 35665:return vv;case 35666:return _v;case 35674:return bv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Ev;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Pv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Nv}}function Uv(n,e){n.uniform1fv(this.addr,e)}function Fv(n,e){let t=Br(e,this.size,2);n.uniform2fv(this.addr,t)}function Ov(n,e){let t=Br(e,this.size,3);n.uniform3fv(this.addr,t)}function Bv(n,e){let t=Br(e,this.size,4);n.uniform4fv(this.addr,t)}function Hv(n,e){let t=Br(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vv(n,e){let t=Br(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gv(n,e){let t=Br(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wv(n,e){n.uniform1iv(this.addr,e)}function Xv(n,e){n.uniform2iv(this.addr,e)}function qv(n,e){n.uniform3iv(this.addr,e)}function Yv(n,e){n.uniform4iv(this.addr,e)}function jv(n,e){n.uniform1uiv(this.addr,e)}function $v(n,e){n.uniform2uiv(this.addr,e)}function Zv(n,e){n.uniform3uiv(this.addr,e)}function Jv(n,e){n.uniform4uiv(this.addr,e)}function Kv(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rc(w0):o=S0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Qv(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||A0,r[o])}function e_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rc(T0):o=R0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function t_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||E0,r[o])}function n_(n){switch(n){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return qv;case 35669:case 35673:return Yv;case 5125:return jv;case 36294:return $v;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}var ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}},Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n_(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Iu=/(\w+)(\])?(\[|\.)?/g;function a0(n,e){n.seq.push(e),n.map[e.id]=e}function i_(n,e,t){let i=n.name,s=i.length;for(Iu.lastIndex=0;;){let r=Iu.exec(i),o=Iu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){a0(t,c===void 0?new ku(a,n,e):new Nu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new zu(a),a0(t,u)),t=u}}}var Fr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);i_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function l0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var s_=37297,r_=0;function o_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var c0=new et;function a_(n){bt._getMatrix(c0,bt.workingColorSpace,n);let e=`mat3( ${c0.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case go:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function h0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+o_(n.getShaderSource(e),a)}else return r}function l_(n,e){let t=a_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c_={[ou]:"Linear",[au]:"Reinhard",[lu]:"Cineon",[cu]:"ACESFilmic",[uu]:"AgX",[fu]:"Neutral",[hu]:"Custom"};function h_(n,e){let t=c_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new H;function u_(){bt.getLuminanceCoefficients(Mc);let n=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function d_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Jo(n){return n!==""}function u0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function f0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(m_,g_)}function g_(n,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uu(t)}var x_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(n){return n.replace(x_,y_)}function y_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function p0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var v_={[zs]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function __(n){return v_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[ms]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S_={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Lp]:"ENVMAP_BLENDING_MIX",[Dp]:"ENVMAP_BLENDING_ADD"};function w_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S_[n.combine]||"ENVMAP_BLENDING_NONE"}function T_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=__(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M_(t),u=w_(t),p=f_(t),m=d_(r),x=s.createProgram(),g,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Jo).join(`
`),f.length>0&&(f+=`
`)):(g=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),f=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?nt.tonemapping_pars_fragment:"",t.toneMapping!==ni?h_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,l_("linearToOutputTexel",t.outputColorSpace),u_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),o=Uu(o),o=u0(o,t),o=f0(o,t),a=Uu(a),a=u0(a,t),a=f0(a,t),o=d0(o),a=d0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=y+g+o,P=y+f+a,R=l0(s,s.VERTEX_SHADER,M),E=l0(s,s.FRAGMENT_SHADER,P);s.attachShader(x,R),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(v){if(n.debug.checkShaderErrors){let w=s.getProgramInfoLog(x)||"",S=s.getShaderInfoLog(R)||"",C=s.getShaderInfoLog(E)||"",D=w.trim(),k=S.trim(),U=C.trim(),F=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,E);else{let G=h0(s,R,"vertex"),j=h0(s,E,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+D+`
`+G+`
`+j)}else D!==""?je("WebGLProgram: Program Info Log:",D):(k===""||U==="")&&(W=!1);W&&(v.diagnostics={runnable:F,programLog:D,vertexShader:{log:k,prefix:g},fragmentShader:{log:U,prefix:f}})}s.deleteShader(R),s.deleteShader(E),d=new Fr(s,x),b=p_(s,x)}let d;this.getUniforms=function(){return d===void 0&&A(this),d};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,s_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var E_=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ou(e),t.set(e,i)),i}},Ou=class{constructor(e){this.id=E_++,this.code=e,this.usedTimes=0}};function A_(n){return n===gs||n===qo||n===Yo}function R_(n,e,t,i,s,r){let o=new _o,a=new Fu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,b,_,v,w,S){let C=v.fog,D=w.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?v.environment:null,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=e.get(d.envMap||k,U),W=p[d.type],G=i.precision;d.precision!==null&&(G=i.getMaxPrecision(d.precision),G!==d.precision&&je("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=j!==void 0?j.length:0,re=0;D.morphAttributes.position!==void 0&&(re=1),D.morphAttributes.normal!==void 0&&(re=2),D.morphAttributes.color!==void 0&&(re=3);let he,K,me,fe;if(W){let Ae=Ui[W];he=Ae.vertexShader,K=Ae.fragmentShader}else{he=d.vertexShader,K=d.fragmentShader;let Ae=a.getVertexShaderStage(d),at=a.getFragmentShaderStage(d);a.update(d,Ae,at),me=Ae.id,fe=at.id}let Te=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),qe=w.isInstancedMesh===!0,At=w.isBatchedMesh===!0,We=!!d.map,xt=!!d.matcap,Ut=!!F,lt=Ut&&F.isPMREMTexture===!0,z=!!d.aoMap,Z=!!d.lightMap,ie=!!d.bumpMap&&d.wireframe===!1,pe=!!d.normalMap,Fe=!!d.displacementMap,_e=!!d.emissiveMap,Le=!!d.metalnessMap,wt=!!d.roughnessMap,Dt=d.anisotropy>0,B=d.clearcoat>0,Ft=d.diffuseRoughness>0,yt=d.dispersion>0,vt=d.retroreflectivity>0,ge=d.iridescence>0,$t=d.sheen>0,Ye=d.transmission>0,Ke=Dt&&!!d.anisotropyMap,N=B&&!!d.clearcoatMap,I=B&&!!d.clearcoatNormalMap,q=B&&!!d.clearcoatRoughnessMap,oe=Ft&&!!d.diffuseRoughnessMap,se=ge&&!!d.iridescenceMap,ye=ge&&!!d.iridescenceThicknessMap,be=$t&&!!d.sheenColorMap,ee=$t&&!!d.sheenRoughnessMap,ne=!!d.specularMap,ve=!!d.specularColorMap,De=!!d.specularIntensityMap,O=Ye&&!!d.transmissionMap,Q=Ye&&!!d.thicknessMap,ae=!!d.gradientMap,xe=!!d.alphaMap,we=d.alphaTest>0,Ee=!!d.alphaHash,$e=!!d.extensions,le=ni;d.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(le=n.toneMapping);let rt=lt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ve={shaderID:W,shaderType:d.type,shaderName:d.name,vertexShader:he,fragmentShader:K,defines:d.defines,customVertexShaderID:me,customFragmentShaderID:fe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:At,batchingColor:At&&w._colorsTexture!==null,instancing:qe,instancingColor:qe&&w.instanceColor!==null,instancingMorph:qe&&w.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:We,matcap:xt,envMap:Ut,envMapMode:Ut&&F.mapping,envMapPMREM:lt,envMapMaxLod:lt?rt.length-1:null,envMapSize:lt?rt[0].width:null,aoMap:z,lightMap:Z,bumpMap:ie,normalMap:pe,displacementMap:Fe,emissiveMap:_e,normalMapObjectSpace:pe&&d.normalMapType===Up,normalMapTangentSpace:pe&&d.normalMapType===jo,packedNormalMap:pe&&d.normalMapType===jo&&A_(d.normalMap.format),metalnessMap:Le,roughnessMap:wt,anisotropy:Dt,anisotropyMap:Ke,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:I,clearcoatRoughnessMap:q,diffuseRoughness:Ft,diffuseRoughnessMap:oe,dispersion:yt,retroreflection:vt,iridescence:ge,iridescenceMap:se,iridescenceThicknessMap:ye,sheen:$t,sheenColorMap:be,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:ve,specularIntensityMap:De,transmission:Ye,transmissionMap:O,thicknessMap:Q,gradientMap:ae,opaque:d.transparent===!1&&d.blending===Nr&&d.alphaToCoverage===!1,alphaMap:xe,alphaTest:we,alphaHash:Ee,combine:d.combine,mapUv:We&&m(d.map.channel),aoMapUv:z&&m(d.aoMap.channel),lightMapUv:Z&&m(d.lightMap.channel),bumpMapUv:ie&&m(d.bumpMap.channel),normalMapUv:pe&&m(d.normalMap.channel),displacementMapUv:Fe&&m(d.displacementMap.channel),emissiveMapUv:_e&&m(d.emissiveMap.channel),metalnessMapUv:Le&&m(d.metalnessMap.channel),roughnessMapUv:wt&&m(d.roughnessMap.channel),anisotropyMapUv:Ke&&m(d.anisotropyMap.channel),clearcoatMapUv:N&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:I&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:se&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:ee&&m(d.sheenRoughnessMap.channel),specularMapUv:ne&&m(d.specularMap.channel),specularColorMapUv:ve&&m(d.specularColorMap.channel),specularIntensityMapUv:De&&m(d.specularIntensityMap.channel),transmissionMapUv:O&&m(d.transmissionMap.channel),thicknessMapUv:Q&&m(d.thicknessMap.channel),alphaMapUv:xe&&m(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pe||Dt),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!D.attributes.uv&&(We||xe),fog:!!C,useFog:d.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&pe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:re,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:S.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&_.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:We&&d.map.isVideoTexture===!0&&bt.getTransfer(d.map.colorSpace)===Pt,decodeVideoTextureEmissive:_e&&d.emissiveMap.isVideoTexture===!0&&bt.getTransfer(d.emissiveMap.colorSpace)===Pt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Bn,flipSided:d.side===Un,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:$e&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&d.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function g(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let _ in d.defines)b.push(_),b.push(d.defines[_]);return d.isRawShaderMaterial===!1&&(f(b,d),y(b,d)),b.push(d.customProgramCacheKey),b.join()}function f(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function y(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function M(d){let b=p[d.type],_;if(b){let v=Ui[b];_=$o.clone(v.uniforms)}else _=d.uniforms;return _}function P(d,b){let _=h.get(b);return _!==void 0?++_.usedTimes:(_=new T_(n,b,d,s),c.push(_),h.set(b,_)),_}function R(d){if(--d.usedTimes===0){let b=c.indexOf(d);c[b]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){a.remove(d)}function A(){a.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:A}}function C_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function P_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function m0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function g0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,x,g,f,y){let M=n[e];return M===void 0?(M={id:p.id,object:p,geometry:m,material:x,materialVariant:o(p),groupOrder:g,renderOrder:p.renderOrder,z:f,group:y},n[e]=M):(M.id=p.id,M.object=p,M.geometry=m,M.material=x,M.materialVariant=o(p),M.groupOrder=g,M.renderOrder=p.renderOrder,M.z=f,M.group=y),e++,M}function l(p,m,x,g,f,y,M){M.reversedDepth===!0&&(f=-f);let P=a(p,m,x,g,f,y);x.transmission>0?i.push(P):x.transparent===!0?s.push(P):t.push(P)}function c(p,m,x,g,f,y){let M=a(p,m,x,g,f,y);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(p,m){t.length>1&&t.sort(p||P_),i.length>1&&i.sort(m||m0),s.length>1&&s.sort(m||m0)}function u(){for(let p=e,m=n.length;p<m;p++){let x=n[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function I_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new g0,n.set(i,[o])):s>=r.length?(o=new g0,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function L_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Ge};break;case"SpotLight":t={position:new H,direction:new H,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function D_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var k_=0;function N_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z_(n){let e=new L_,t=D_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new ot,o=new ot;function a(c){let h=0,u=0,p=0,m=0,x=0,g=0,f=0,y=0,M=0,P=0,R=0,E=0,A=0,d=0,b=0,_=0;c.sort(N_);for(let w=0,S=c.length;w<S;w++){let C=c[w],D=C.color,k=C.intensity,U=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===gs?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*k,u+=D.g*k,p+=D.b*k;else if(C.isSunLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=t.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[x]=j,i.sunShadowMap[x]=F;let X=G.getViewportCount();for(let re=0;re<X;re++)i.sunShadowMatrix[g+re]=G.getMatrix(re),i.sunShadowCascade[g+re]=G._cascadeData[re];g+=X,x++}i.sun[m]=W,m++}else if(C.isDirectionalLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,j=t.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=F,i.directionalShadowMatrix[f]=C.shadow.matrix,E++}i.directional[f]=W,f++}else if(C.isSpotLight){let W=e.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(D).multiplyScalar(k),W.distance=U,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[M]=W;let G=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,G.updateMatrices(C),C.castShadow&&_++),i.spotLightMatrix[M]=G.matrix,C.castShadow){let j=t.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=F,d++}M++}else if(C.isRectAreaLight){let W=e.get(C);W.color.copy(D).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[P]=W,P++}else if(C.isPointLight){let W=e.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let G=C.shadow,j=t.get(C);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,i.pointShadow[y]=j,i.pointShadowMap[y]=F,i.pointShadowMatrix[y]=C.shadow.matrix,A++}i.point[y]=W,y++}else if(C.isHemisphereLight){let W=e.get(C);W.skyColor.copy(C.color).multiplyScalar(k),W.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[R]=W,R++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let v=i.hash;(v.sunLength!==m||v.directionalLength!==f||v.pointLength!==y||v.spotLength!==M||v.rectAreaLength!==P||v.hemiLength!==R||v.numSunShadows!==x||v.numDirectionalShadows!==E||v.numPointShadows!==A||v.numSpotShadows!==d||v.numSpotMaps!==b)&&(i.sun.length=m,i.directional.length=f,i.spot.length=M,i.rectArea.length=P,i.point.length=y,i.hemi.length=R,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+b-_,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=_,v.sunLength=m,v.directionalLength=f,v.pointLength=y,v.spotLength=M,v.rectAreaLength=P,v.hemiLength=R,v.numSunShadows=x,v.numDirectionalShadows=E,v.numPointShadows=A,v.numSpotShadows=d,v.numSpotMaps=b,i.version=k_++)}function l(c,h){let u=0,p=0,m=0,x=0,g=0,f=0,y=h.matrixWorldInverse;for(let M=0,P=c.length;M<P;M++){let R=c[M];if(R.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(y),u++}else if(R.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(y),p++}else if(R.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(y),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(y),x++}else if(R.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(y),o.identity(),r.copy(R.matrixWorld),r.premultiply(y),o.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(R.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(y),m++}else if(R.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(y),f++}}}return{setup:a,setupView:l,state:i}}function x0(n){let e=new z_(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function U_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new x0(n),e.set(s,[a])):r>=o.length?(a=new x0(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`,B_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],H_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],y0=new ot,Zo=new H,Lu=new H;function V_(n,e,t){let i=new hs,s=new Ie,r=new Ie,o=new dt,a=new Sl,l=new wl,c={},h=t.maxTextureSize,u={[ps]:Un,[Un]:ps,[Bn]:Bn},p=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let x=new Nt;x.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Mt(x,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let y=this.type;this.render=function(A,d,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===dp&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let _=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Us),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let C=y!==this.type;C&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=A.length;D<k;D++){let U=A[D],F=U.shadow;if(F===void 0){je("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();s.multiply(W),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,F.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===kr){if(U.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new rn(s.x,s.y,{format:gs,type:wn,minFilter:un,magFilter:un,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new vi(s.x,s.y,In),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Pi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Zt,F.map.depthTexture.magFilter=Zt}else U.isPointLight?(F.map=new Ko(s.x),F.map.depthTexture=new Ao(s.x,_i)):(F.map=new rn(s.x,s.y),F.map.depthTexture=new vi(s.x,s.y,_i)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Pi,this.type===zs?(F.map.depthTexture.compareFunction=G?Mu:bu,F.map.depthTexture.minFilter=un,F.map.depthTexture.magFilter=un):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Zt,F.map.depthTexture.magFilter=Zt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let j=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,b);let X=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let re=0;re<j;re++){let he=F.getCamera(re);if(U.isPointLight){let K=F.camera,me=F.matrix,fe=U.distance||K.far;fe!==K.far&&(K.far=fe,K.updateProjectionMatrix()),Zo.setFromMatrixPosition(U.matrixWorld),K.position.copy(Zo),Lu.copy(K.position),Lu.add(B_[re]),K.up.copy(H_[re]),K.lookAt(Lu),K.updateMatrixWorld(),me.makeTranslation(-Zo.x,-Zo.y,-Zo.z),y0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),F._frustum.setFromProjectionMatrix(y0,K.coordinateSystem,K.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,re),n.clear();else{re===0&&(n.setRenderTarget(F.map),n.clear());let K=F.getViewport(re);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),S.viewport(o)}i=F.getFrustum(re),R(d,b,he,U,X,this.type)}F.isPointLightShadow!==!0&&this.type===kr&&M(F,b),F.needsUpdate=!1}y=this.type,f.needsUpdate=!1,n.setRenderTarget(_,v,w)};function M(A,d){let b=e.update(g);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new rn(s.x,s.y,{format:gs,type:wn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(d,null,b,p,g,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(d,null,b,m,g,null)}function P(A,d,b,_){let v=null,w=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)v=w;else if(v=b.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let S=v.uuid,C=d.uuid,D=c[S];D===void 0&&(D={},c[S]=D);let k=D[C];k===void 0&&(k=v.clone(),D[C]=k,d.addEventListener("dispose",E)),v=k}if(v.visible=d.visible,v.wireframe=d.wireframe,_===kr?v.side=d.shadowSide!==null?d.shadowSide:d.side:v.side=d.shadowSide!==null?d.shadowSide:u[d.side],v.alphaMap=d.alphaMap,v.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,v.map=d.map,v.clipShadows=d.clipShadows,v.clippingPlanes=d.clippingPlanes,v.clipIntersection=d.clipIntersection,v.displacementMap=d.displacementMap,v.displacementScale=d.displacementScale,v.displacementBias=d.displacementBias,v.wireframeLinewidth=d.wireframeLinewidth,v.linewidth=d.linewidth,b.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let S=n.properties.get(v);S.light=b}return v}function R(A,d,b,_,v,w){if(A.visible===!1)return;if(A.layers.test(v)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===kr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let D=e.update(A),k=A.material;if(Array.isArray(k)){let U=D.groups;for(let F=0,W=U.length;F<W;F++){let G=U[F],j=k[G.materialIndex];if(j&&j.visible){let X=P(A,j,_,w);A.onBeforeShadow(n,A,d,b,D,X,G),n.renderBufferDirect(b,null,D,X,A,G),A.onAfterShadow(n,A,d,b,D,X,G)}}}else if(k.visible){let U=P(A,k,_,w);A.onBeforeShadow(n,A,d,b,D,U,null),n.renderBufferDirect(b,null,D,U,A,null),A.onAfterShadow(n,A,d,b,D,U,null)}}let C=A.children;for(let D=0,k=C.length;D<k;D++)R(C[D],d,b,_,v,w)}function E(A){A.target.removeEventListener("dispose",E);for(let b in c){let _=c[b],v=A.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}function G_(n,e){function t(){let O=!1,Q=new dt,ae=null,xe=new dt(0,0,0,0);return{setMask:function(we){ae!==we&&!O&&(n.colorMask(we,we,we,we),ae=we)},setLocked:function(we){O=we},setClear:function(we,Ee,$e,le,rt){rt===!0&&(we*=le,Ee*=le,$e*=le),Q.set(we,Ee,$e,le),xe.equals(Q)===!1&&(n.clearColor(we,Ee,$e,le),xe.copy(Q))},reset:function(){O=!1,ae=null,xe.set(-1,0,0,0)}}}function i(){let O=!1,Q=!1,ae=null,xe=null,we=null;return{setReversed:function(Ee){if(Q!==Ee){let $e=e.get("EXT_clip_control");Ee?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Q=Ee;let le=we;we=null,this.setClear(le)}},getReversed:function(){return Q},setTest:function(Ee){Ee?de(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!O&&(n.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(Q&&(Ee=jp[Ee]),xe!==Ee){switch(Ee){case al:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case fl:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){we!==Ee&&(we=Ee,Q&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){O=!1,ae=null,xe=null,we=null,Q=!1}}}function s(){let O=!1,Q=null,ae=null,xe=null,we=null,Ee=null,$e=null,le=null,rt=null;return{setTest:function(Ve){O||(Ve?de(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ve){Q!==Ve&&!O&&(n.stencilMask(Ve),Q=Ve)},setFunc:function(Ve,Ae,at){(ae!==Ve||xe!==Ae||we!==at)&&(n.stencilFunc(Ve,Ae,at),ae=Ve,xe=Ae,we=at)},setOp:function(Ve,Ae,at){(Ee!==Ve||$e!==Ae||le!==at)&&(n.stencilOp(Ve,Ae,at),Ee=Ve,$e=Ae,le=at)},setLocked:function(Ve){O=Ve},setClear:function(Ve){rt!==Ve&&(n.clearStencil(Ve),rt=Ve)},reset:function(){O=!1,Q=null,ae=null,xe=null,we=null,Ee=null,$e=null,le=null,rt=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},u={},p={},m=new WeakMap,x=[],g=null,f=!1,y=null,M=null,P=null,R=null,E=null,A=null,d=null,b=new Ge(0,0,0),_=0,v=!1,w=null,S=null,C=null,D=null,k=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=W>=2);let j=null,X={},re=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),K=new dt().fromArray(re),me=new dt().fromArray(he);function fe(O,Q,ae,xe){let we=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(O,Ee),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<ae;$e++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Q+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Ee}let Te={};Te[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(yr),pe(!1),Fe(eu),de(n.CULL_FACE),Z(Us);function de(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function qe(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function At(O,Q){return O===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===Q&&p[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),p[n.DRAW_FRAMEBUFFER]=Q,p[n.READ_FRAMEBUFFER]=Q,!0):p[O]===Q?!1:(n.bindFramebuffer(O,Q),p[O]=Q,!0)}function We(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),p[O]||null}function xt(O,Q){let ae=x,xe=!1;if(O){ae=m.get(Q),ae===void 0&&(ae=[],m.set(Q,ae));let we=O.textures;if(ae.length!==we.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,$e=we.length;Ee<$e;Ee++)ae[Ee]=n.COLOR_ATTACHMENT0+Ee;ae.length=we.length,xe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ae)}function Ut(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let lt={[Os]:n.FUNC_ADD,[mp]:n.FUNC_SUBTRACT,[gp]:n.FUNC_REVERSE_SUBTRACT};lt[xp]=n.MIN,lt[yp]=n.MAX;let z={[vp]:n.ZERO,[_p]:n.ONE,[bp]:n.SRC_COLOR,[iu]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[Sp]:n.DST_ALPHA,[Mp]:n.ONE_MINUS_SRC_COLOR,[su]:n.ONE_MINUS_SRC_ALPHA,[Ep]:n.ONE_MINUS_DST_COLOR,[wp]:n.ONE_MINUS_DST_ALPHA,[Rp]:n.CONSTANT_COLOR,[Cp]:n.ONE_MINUS_CONSTANT_COLOR,[Pp]:n.CONSTANT_ALPHA,[Ip]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(O,Q,ae,xe,we,Ee,$e,le,rt,Ve){if(O===Us){f===!0&&(qe(n.BLEND),f=!1);return}if(f===!1&&(de(n.BLEND),f=!0),O!==pp){if(O!==y||Ve!==v){if((M!==Os||E!==Os)&&(n.blendEquation(n.FUNC_ADD),M=Os,E=Os),Ve)switch(O){case Nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFunc(n.ONE,n.ONE);break;case tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",O);break}else switch(O){case Nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case tu:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",O);break}P=null,R=null,A=null,d=null,b.set(0,0,0),_=0,y=O,v=Ve}return}we=we||Q,Ee=Ee||ae,$e=$e||xe,(Q!==M||we!==E)&&(n.blendEquationSeparate(lt[Q],lt[we]),M=Q,E=we),(ae!==P||xe!==R||Ee!==A||$e!==d)&&(n.blendFuncSeparate(z[ae],z[xe],z[Ee],z[$e]),P=ae,R=xe,A=Ee,d=$e),(le.equals(b)===!1||rt!==_)&&(n.blendColor(le.r,le.g,le.b,rt),b.copy(le),_=rt),y=O,v=!1}function ie(O,Q){O.side===Bn?qe(n.CULL_FACE):de(n.CULL_FACE);let ae=O.side===Un;Q&&(ae=!ae),pe(ae),O.blending===Nr&&O.transparent===!1?Z(Us):Z(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let xe=O.stencilWrite;a.setTest(xe),xe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){w!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),w=O)}function Fe(O){O!==up?(de(n.CULL_FACE),O!==S&&(O===eu?n.cullFace(n.BACK):O===fp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),S=O}function _e(O){O!==C&&(F&&n.lineWidth(O),C=O)}function Le(O,Q,ae){O?(de(n.POLYGON_OFFSET_FILL),(D!==Q||k!==ae)&&(D=Q,k=ae,o.getReversed()&&(Q=-Q,ae=-ae),n.polygonOffset(Q,ae))):qe(n.POLYGON_OFFSET_FILL)}function wt(O){O?de(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Dt(O){O===void 0&&(O=n.TEXTURE0+U-1),j!==O&&(n.activeTexture(O),j=O)}function B(O,Q,ae){ae===void 0&&(j===null?ae=n.TEXTURE0+U-1:ae=j);let xe=X[ae];xe===void 0&&(xe={type:void 0,texture:void 0},X[ae]=xe),(xe.type!==O||xe.texture!==Q)&&(j!==ae&&(n.activeTexture(ae),j=ae),n.bindTexture(O,Q||Te[O]),xe.type=O,xe.texture=Q)}function Ft(){let O=X[j];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function yt(){try{n.compressedTexImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function ge(){try{n.texSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function $t(){try{n.texSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function N(){try{n.texStorage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function I(){try{n.texStorage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function q(){try{n.texImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function oe(){try{n.texImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function se(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function ye(O,Q){u[O]!==Q&&(n.pixelStorei(O,Q),u[O]=Q)}function be(O){K.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function ee(O){me.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function ne(O,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let xe=ae.get(O);xe===void 0&&(xe=n.getUniformBlockIndex(Q,O.name),n.uniformBlockBinding(Q,xe,xe),ae.set(O,xe))}function ve(O,Q,ae){let we=c.get(Q).get(O);l[we]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,ae),l[we]=ae)}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,X={},p={},l={},m=new WeakMap,x=[],g=null,f=!1,y=null,M=null,P=null,R=null,E=null,A=null,d=null,b=new Ge(0,0,0),_=0,v=!1,w=null,S=null,C=null,D=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:qe,bindFramebuffer:At,getBoundFramebuffer:We,drawBuffers:xt,useProgram:Ut,setBlending:Z,setMaterial:ie,setFlipSided:pe,setCullFace:Fe,setLineWidth:_e,setPolygonOffset:Le,setScissorTest:wt,activeTexture:Dt,bindTexture:B,unbindTexture:Ft,compressedTexImage2D:yt,compressedTexImage3D:vt,texImage2D:q,texImage3D:oe,pixelStorei:ye,getParameter:se,updateUBOMapping:ne,uniformBlockBinding:ve,texStorage2D:N,texStorage3D:I,texSubImage2D:ge,texSubImage3D:$t,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ke,scissor:be,viewport:ee,reset:De}}function W_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u=new Set,p,m=new WeakMap,x=new Set,g=new FinalizationRegistry(N=>x.delete(N)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,I){return f?new OffscreenCanvas(N,I):xo("canvas")}function M(N,I,q){let oe=1,se=Ke(N);if((se.width>q||se.height>q)&&(oe=q/Math.max(se.width,se.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ye=Math.floor(oe*se.width),be=Math.floor(oe*se.height);p===void 0&&(p=y(ye,be));let ee=I?y(ye,be):p;return ee.width=ye,ee.height=be,ee.getContext("2d").drawImage(N,0,0,ye,be),je("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ye+"x"+be+")."),ee}else return"data"in N&&je("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function P(N){return N.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function R(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(N,I,q,oe,se,ye=!1){if(N!==null){if(n[N]!==void 0)return n[N];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let be;oe&&(be=e.get("EXT_texture_norm16"),be||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=I;if(I===n.RED&&(q===n.FLOAT&&(ee=n.R32F),q===n.HALF_FLOAT&&(ee=n.R16F),q===n.UNSIGNED_BYTE&&(ee=n.R8),q===n.UNSIGNED_SHORT&&be&&(ee=be.R16_EXT),q===n.SHORT&&be&&(ee=be.R16_SNORM_EXT)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.R8UI),q===n.UNSIGNED_SHORT&&(ee=n.R16UI),q===n.UNSIGNED_INT&&(ee=n.R32UI),q===n.BYTE&&(ee=n.R8I),q===n.SHORT&&(ee=n.R16I),q===n.INT&&(ee=n.R32I)),I===n.RG&&(q===n.FLOAT&&(ee=n.RG32F),q===n.HALF_FLOAT&&(ee=n.RG16F),q===n.UNSIGNED_BYTE&&(ee=n.RG8),q===n.UNSIGNED_SHORT&&be&&(ee=be.RG16_EXT),q===n.SHORT&&be&&(ee=be.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RG8UI),q===n.UNSIGNED_SHORT&&(ee=n.RG16UI),q===n.UNSIGNED_INT&&(ee=n.RG32UI),q===n.BYTE&&(ee=n.RG8I),q===n.SHORT&&(ee=n.RG16I),q===n.INT&&(ee=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),q===n.UNSIGNED_INT&&(ee=n.RGB32UI),q===n.BYTE&&(ee=n.RGB8I),q===n.SHORT&&(ee=n.RGB16I),q===n.INT&&(ee=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),q===n.UNSIGNED_INT&&(ee=n.RGBA32UI),q===n.BYTE&&(ee=n.RGBA8I),q===n.SHORT&&(ee=n.RGBA16I),q===n.INT&&(ee=n.RGBA32I)),I===n.RGB&&(q===n.UNSIGNED_SHORT&&be&&(ee=be.RGB16_EXT),q===n.SHORT&&be&&(ee=be.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),I===n.RGBA){let ne=ye?go:bt.getTransfer(se);q===n.FLOAT&&(ee=n.RGBA32F),q===n.HALF_FLOAT&&(ee=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ee=ne===Pt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&be&&(ee=be.RGBA16_EXT),q===n.SHORT&&be&&(ee=be.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function d(N,I){let q;return N?I===null||I===_i||I===Bs?q=n.DEPTH24_STENCIL8:I===In?q=n.DEPTH32F_STENCIL8:I===zr&&(q=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===_i||I===Bs?q=n.DEPTH_COMPONENT24:I===In?q=n.DEPTH_COMPONENT32F:I===zr&&(q=n.DEPTH_COMPONENT16),q}function b(N,I){return P(N)===!0||N.isFramebufferTexture&&N.minFilter!==Zt&&N.minFilter!==un?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function _(N){let I=new WeakRef(N);i.get(N).__ref=I,x.add(I),g.register(N,I,I)}function v(N){let I=i.get(N).__ref;I!==void 0&&(x.delete(I),g.unregister(I))}function w(N){C(N.target)}function S(N){D(N.target)}function C(N){N.removeEventListener("dispose",w),v(N),U(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function D(N){N.removeEventListener("dispose",S),v(N),W(N)}function k(){for(let N of x){let I=N.deref();I!==void 0&&(I.isRenderTarget===!0?D(I):C(I))}x.clear(),u.clear()}function U(N){let I=i.get(N);if(I.__webglInit===void 0)return;let q=N.source,oe=m.get(q);if(oe){let se=oe[I.__cacheKey];se.usedTimes--,se.usedTimes===0&&F(N),Object.keys(oe).length===0&&m.delete(q)}i.remove(N)}function F(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let q=N.source,oe=m.get(q);delete oe[I.__cacheKey],o.memory.textures--}function W(N){let I=i.get(N);I.__depthDisposeCallback&&I.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&C(q),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(I.__webglFramebuffer[se]))for(let ye=0;ye<I.__webglFramebuffer[se].length;ye++)n.deleteFramebuffer(I.__webglFramebuffer[se][ye]);else n.deleteFramebuffer(I.__webglFramebuffer[se]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[se])}else{if(Array.isArray(I.__webglFramebuffer))for(let se=0;se<I.__webglFramebuffer.length;se++)n.deleteFramebuffer(I.__webglFramebuffer[se]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let se=0;se<I.__webglColorRenderbuffer.length;se++)I.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[se]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let oe=N.textures;for(let se=0,ye=oe.length;se<ye;se++){let be=i.get(oe[se]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(oe[se])}i.remove(N)}let G=0;function j(){G=0}function X(){return G}function re(N){G=N}function he(){let N=G;return N>=s.maxTextures&&je("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function K(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.mipmapsAutoUpdate),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function me(N,I){let q=i.get(N);if(N.isVideoTexture&&$t(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let oe=N.image;if(oe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(q,N,I);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function fe(N,I){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){Z(q,N,I);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function Te(N,I){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){Z(q,N,I);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function de(N,I){let q=i.get(N);if(N.version>0&&q.__version!==N.version){ie(q,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let qe={[vr]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[pl]:n.MIRRORED_REPEAT},At={[Zt]:n.NEAREST,[zl]:n.NEAREST_MIPMAP_NEAREST,[pu]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Np]:n.LINEAR_MIPMAP_NEAREST,[ki]:n.LINEAR_MIPMAP_LINEAR},We={[Op]:n.NEVER,[Su]:n.ALWAYS,[Bp]:n.LESS,[bu]:n.LEQUAL,[Hp]:n.EQUAL,[Mu]:n.GEQUAL,[Vp]:n.GREATER,[Gp]:n.NOTEQUAL};function xt(N,I){let q=I.magFilter,oe=I.minFilter;if(I.type===In&&I.format!==Pi&&I.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((q!==Zt||oe!==Zt&&oe!==zl)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Zt,oe=oe!==Zt&&oe!==un&&I.mipmaps.length>0?zl:Zt),n.texParameteri(N,n.TEXTURE_WRAP_S,qe[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,qe[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,qe[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,At[q]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,At[oe]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,We[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Zt||I.minFilter!==pu&&I.minFilter!==ki||I.type===In&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Ut(N,I){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",w),_(I));let oe=I.source,se=m.get(oe);se===void 0&&(se={},m.set(oe,se));let ye=K(I);if(ye!==N.__cacheKey){se[ye]===void 0&&(se[ye]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),se[ye].usedTimes++;let be=se[N.__cacheKey];be!==void 0&&(se[N.__cacheKey].usedTimes--,be.usedTimes===0&&F(I)),N.__cacheKey=ye,N.__webglTexture=se[ye].texture}return q}function lt(N,I,q){return Math.floor(Math.floor(N/q)/I)}function z(N,I,q,oe){let ye=N.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,q,oe,I.data);else{ye.sort((De,O)=>De.start-O.start);let be=0;for(let De=1;De<ye.length;De++){let O=ye[be],Q=ye[De],ae=O.start+O.count,xe=lt(Q.start,I.width,4),we=lt(O.start,I.width,4);Q.start<=ae+1&&xe===we&&lt(Q.start+Q.count-1,I.width,4)===xe?O.count=Math.max(O.count,Q.start+Q.count-O.start):(++be,ye[be]=Q)}ye.length=be+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let De=0,O=ye.length;De<O;De++){let Q=ye[De],ae=Math.floor(Q.start/4),xe=Math.ceil(Q.count/4),we=ae%I.width,Ee=Math.floor(ae/I.width),$e=xe,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,we,Ee,$e,le,q,oe,I.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Z(N,I,q){let oe=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(oe=n.TEXTURE_3D);let se=Ut(N,I),ye=I.source;t.bindTexture(oe,N.__webglTexture,n.TEXTURE0+q);let be=i.get(ye);if(ye.version!==be.__version||se===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let le=bt.getPrimaries(bt.workingColorSpace),rt=I.colorSpace===Ki?null:bt.getPrimaries(I.colorSpace),Ve=I.colorSpace===Ki||le===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let ne=M(I.image,!1,s.maxTextureSize);ne=Ye(I,ne);let ve=r.convert(I.format,I.colorSpace),De=r.convert(I.type),O=A(I.internalFormat,ve,De,I.normalized,I.colorSpace,I.isVideoTexture);xt(oe,I);let Q,ae=I.mipmaps,xe=I.isVideoTexture!==!0,we=be.__version===void 0||se===!0,Ee=ye.dataReady,$e=b(I,ne);if(I.isDepthTexture)O=d(I.format===Ni,I.type),we&&(xe?t.texStorage2D(n.TEXTURE_2D,1,O,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,O,ne.width,ne.height,0,ve,De,null));else if(I.isDataTexture)if(ae.length>0){xe&&we&&t.texStorage2D(n.TEXTURE_2D,$e,O,ae[0].width,ae[0].height);for(let le=0,rt=ae.length;le<rt;le++)Q=ae[le],xe?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,ve,De,Q.data):t.texImage2D(n.TEXTURE_2D,le,O,Q.width,Q.height,0,ve,De,Q.data);I.generateMipmaps=!1}else xe?(we&&t.texStorage2D(n.TEXTURE_2D,$e,O,ne.width,ne.height),Ee&&z(I,ne,ve,De)):t.texImage2D(n.TEXTURE_2D,0,O,ne.width,ne.height,0,ve,De,ne.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){xe&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,O,ae[0].width,ae[0].height,ne.depth);for(let le=0,rt=ae.length;le<rt;le++)if(Q=ae[le],I.format!==ii)if(ve!==null)if(xe){if(Ee)if(I.layerUpdates.size>0){let Ve=Pu(Q.width,Q.height,I.format,I.type);for(let Ae of I.layerUpdates){let at=Q.data.subarray(Ae*Ve/Q.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ae,Q.width,Q.height,1,ve,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,ne.depth,ve,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,O,Q.width,Q.height,ne.depth,0,Q.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,ne.depth,ve,De,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,O,Q.width,Q.height,ne.depth,0,ve,De,Q.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{xe&&we&&t.texStorage2D(n.TEXTURE_2D,$e,O,ae[0].width,ae[0].height);for(let le=0,rt=ae.length;le<rt;le++)Q=ae[le],I.format!==ii?ve!==null?xe?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,ve,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,le,O,Q.width,Q.height,0,Q.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,ve,De,Q.data):t.texImage2D(n.TEXTURE_2D,le,O,Q.width,Q.height,0,ve,De,Q.data)}else if(I.isDataArrayTexture)if(xe){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,O,ne.width,ne.height,ne.depth),Ee)if(I.layerUpdates.size>0){let le=Pu(ne.width,ne.height,I.format,I.type);for(let rt of I.layerUpdates){let Ve=ne.data.subarray(rt*le/ne.data.BYTES_PER_ELEMENT,(rt+1)*le/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,ne.width,ne.height,1,ve,De,Ve)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,De,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,ne.width,ne.height,ne.depth,0,ve,De,ne.data);else if(I.isData3DTexture)xe?(we&&t.texStorage3D(n.TEXTURE_3D,$e,O,ne.width,ne.height,ne.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,De,ne.data)):t.texImage3D(n.TEXTURE_3D,0,O,ne.width,ne.height,ne.depth,0,ve,De,ne.data);else if(I.isFramebufferTexture){if(we)if(xe)t.texStorage2D(n.TEXTURE_2D,$e,O,ne.width,ne.height);else{let le=ne.width,rt=ne.height;for(let Ve=0;Ve<$e;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,O,le,rt,0,ve,De,null),le>>=1,rt>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==le){le.appendChild(ne),u.add(I),le.onpaint=at=>{let nn=at.changedElements;for(let hi of u)nn.includes(hi.image)&&(hi.needsUpdate=!0)},le.requestPaint();return}let rt;try{rt=le.getElementImageDefaultSize(ne)}catch(at){if(at.name!=="InvalidStateError")throw at;le.requestPaint();return}let Ve=Math.ceil(rt.width),Ae=Math.ceil(rt.height);if(Ve===0||Ae===0)return;(we||N.__width!==Ve||N.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Ve,N.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:Ve,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(xe&&we){let le=Ke(ae[0]);t.texStorage2D(n.TEXTURE_2D,$e,O,le.width,le.height)}for(let le=0,rt=ae.length;le<rt;le++)Q=ae[le],xe?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve,De,Q):t.texImage2D(n.TEXTURE_2D,le,O,ve,De,Q);I.generateMipmaps=!1}else if(xe){if(we){let le=Ke(ne);t.texStorage2D(n.TEXTURE_2D,$e,O,le.width,le.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,De,ne)}else t.texImage2D(n.TEXTURE_2D,0,O,ve,De,ne);P(I)&&I.mipmapsAutoUpdate===!0&&R(oe),be.__version=ye.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function ie(N,I,q){if(I.image.length!==6)return;let oe=Ut(N,I),se=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+q);let ye=i.get(se);if(se.version!==ye.__version||oe===!0){t.activeTexture(n.TEXTURE0+q);let be=bt.getPrimaries(bt.workingColorSpace),ee=I.colorSpace===Ki?null:bt.getPrimaries(I.colorSpace),ne=I.colorSpace===Ki||be===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ve=I.isCompressedTexture||I.image[0].isCompressedTexture,De=I.image[0]&&I.image[0].isDataTexture,O=[];for(let Ae=0;Ae<6;Ae++)!ve&&!De?O[Ae]=M(I.image[Ae],!0,s.maxCubemapSize):O[Ae]=De?I.image[Ae].image:I.image[Ae],O[Ae]=Ye(I,O[Ae]);let Q=O[0],ae=r.convert(I.format,I.colorSpace),xe=r.convert(I.type),we=A(I.internalFormat,ae,xe,I.normalized,I.colorSpace),Ee=I.isVideoTexture!==!0,$e=ye.__version===void 0||oe===!0,le=se.dataReady,rt=b(I,Q);xt(n.TEXTURE_CUBE_MAP,I);let Ve;if(I.isDepthTexture){if(we=d(I.format===Ni,I.type),$e)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,Q.width,Q.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,Q.width,Q.height,0,ae,xe,null)}else if(ve){Ee&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,we,Q.width,Q.height);for(let Ae=0;Ae<6;Ae++){Ve=O[Ae].mipmaps;for(let at=0;at<Ve.length;at++){let nn=Ve[at];I.format!==ii?ae!==null?Ee?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,nn.width,nn.height,ae,nn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,we,nn.width,nn.height,0,nn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,nn.width,nn.height,ae,xe,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,we,nn.width,nn.height,0,ae,xe,nn.data)}}}else{if(Ve=I.mipmaps,Ee&&$e){Ve.length>0&&rt++;let Ae=Ke(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,rt,we,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(De){Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,O[Ae].width,O[Ae].height,ae,xe,O[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,O[Ae].width,O[Ae].height,0,ae,xe,O[Ae].data);for(let at=0;at<Ve.length;at++){let hi=Ve[at].image[Ae].image;Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,hi.width,hi.height,ae,xe,hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,we,hi.width,hi.height,0,ae,xe,hi.data)}}else{Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae,xe,O[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,we,ae,xe,O[Ae]);for(let at=0;at<Ve.length;at++){let nn=Ve[at];Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,ae,xe,nn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,we,ae,xe,nn.image[Ae])}}}P(I)&&I.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),ye.__version=se.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function pe(N,I,q,oe,se,ye){let be=r.convert(q.format,q.colorSpace),ee=r.convert(q.type),ne=A(q.internalFormat,be,ee,q.normalized,q.colorSpace),ve=i.get(I),De=i.get(q);if(De.__renderTarget=I,!ve.__hasExternalTextures){let O=Math.max(1,I.width>>ye),Q=Math.max(1,I.height>>ye);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ye,ne,O,Q,I.depth,0,be,ee,null):t.texImage2D(se,ye,ne,O,Q,0,be,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ge(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,De.__webglTexture,0,vt(I)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,De.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(N,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let oe=I.depthTexture,se=oe&&oe.isDepthTexture?oe.type:null,ye=d(I.stencilBuffer,se),be=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(I),ye,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(I),ye,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ye,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,N)}else{let oe=I.textures;for(let se=0;se<oe.length;se++){let ye=oe[se],be=r.convert(ye.format,ye.colorSpace),ee=r.convert(ye.type),ne=A(ye.internalFormat,be,ee,ye.normalized,ye.colorSpace);ge(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(I),ne,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(I),ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(N,I,q){let oe=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(I.depthTexture);se.__renderTarget=I;let ye=oe?I.depthTexture.image[0]:I.depthTexture.image;(!se.__webglTexture||ye.width!==I.width||ye.height!==I.height)&&(ye.width=I.width,ye.height=I.height,I.depthTexture.needsUpdate=!0),oe?de(I.depthTexture,0):me(I.depthTexture,0);let be=se.__webglTexture,ee=vt(I),ne=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ve=I.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Pi)ge(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ne,be,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ne,be,0);else if(I.depthTexture.format===Ni)ge(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ne,be,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ne,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(N){let I=i.get(N),q=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let oe=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),oe){let se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,oe.removeEventListener("dispose",se)};oe.addEventListener("dispose",se),I.__depthDisposeCallback=se}I.__boundDepthTexture=oe}if(N.depthTexture&&!I.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)_e(I.__webglFramebuffer[oe],N,oe);else N.texture.mipmaps.length>0?_e(I.__webglFramebuffer[0],N,0):_e(I.__webglFramebuffer,N,0);else if(q){I.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[oe]),I.__webglDepthbuffer[oe]===void 0)I.__webglDepthbuffer[oe]=n.createRenderbuffer(),Fe(I.__webglDepthbuffer[oe],N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=I.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ye)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Fe(I.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(N,I,q){let oe=i.get(N);I!==void 0&&pe(oe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Le(N)}function Dt(N){let I=N.texture,q=i.get(N),oe=i.get(I);N.addEventListener("dispose",S),_(N);let se=N.textures,ye=N.isWebGLCubeRenderTarget===!0,be=se.length>1;if(be||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=I.version,o.memory.textures++),ye){q.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(I.mipmaps.length>0){q.__webglFramebuffer[ee]=[];for(let ne=0;ne<I.mipmaps.length;ne++)q.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else q.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(I.mipmaps.length>0){q.__webglFramebuffer=[];for(let ee=0;ee<I.mipmaps.length;ee++)q.__webglFramebuffer[ee]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(be)for(let ee=0,ne=se.length;ee<ne;ee++){let ve=i.get(se[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ge(N)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let ne=se[ee];q.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ee]);let ve=r.convert(ne.format,ne.colorSpace),De=r.convert(ne.type),O=A(ne.internalFormat,ve,De,ne.normalized,ne.colorSpace,N.isXRRenderTarget===!0),Q=vt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,O,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,q.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),xt(n.TEXTURE_CUBE_MAP,I);for(let ee=0;ee<6;ee++)if(I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)pe(q.__webglFramebuffer[ee][ne],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else pe(q.__webglFramebuffer[ee],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);P(I)?R(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ee=0,ne=se.length;ee<ne;ee++){let ve=se[ee],De=i.get(ve),O=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,De.__webglTexture),xt(O,ve),pe(q.__webglFramebuffer,N,ve,n.COLOR_ATTACHMENT0+ee,O,0),P(ve)&&R(O)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ee=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),xt(ee,I),I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)pe(q.__webglFramebuffer[ne],N,I,n.COLOR_ATTACHMENT0,ee,ne);else pe(q.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,ee,0);P(I)?R(ee):I.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Le(N)}function B(N){let I=N.textures;for(let q=0,oe=I.length;q<oe;q++){let se=I[q];if(P(se)&&se.mipmapsAutoUpdate===!0){let ye=E(N),be=i.get(se).__webglTexture;t.bindTexture(ye,be),R(ye),t.unbindTexture()}}}let Ft=[];function yt(N){if(N.samples>0){if(ge(N)===!1){let I=N.textures,q=N.width,oe=N.height,se=n.COLOR_BUFFER_BIT,ye=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(N),ee=I.length>1;if(ee)for(let ve=0;ve<I.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<I.length;ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let De=i.get(I[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,q,oe,0,0,q,oe,se,n.NEAREST),l===!0&&(Ft.length=0,Ft.push(n.COLOR_ATTACHMENT0+ve),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ft.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<I.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let De=i.get(I[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function vt(N){return Math.min(s.maxSamples,N.samples)}function ge(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function $t(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function Ye(N,I){let q=N.colorSpace,oe=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==mo&&q!==Ki&&(bt.getTransfer(q)===Pt?(oe!==ii||se!==Hn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",q)),I}function Ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=j,this.getTextureUnits=X,this.setTextureUnits=re,this.setTexture2D=me,this.setTexture2DArray=fe,this.setTexture3D=Te,this.setTextureCube=de,this.rebindTextures=wt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge,this.dispose=k}function X_(n,e){function t(i,s=Ki){let r,o=bt.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===zr)return n.UNSIGNED_SHORT;if(i===Ul)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===wn)return n.HALF_FLOAT;if(i===vu)return n.ALPHA;if(i===_u)return n.RGB;if(i===ii)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Bl)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Vo||i===Go||i===Wo||i===Xo)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===$l||i===Zl||i===Jl||i===Kl||i===qo||i===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===$l)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qo)return r.COMPRESSED_RG11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ec)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pc||i===mc||i===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===pc)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===yc||i===Yo||i===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ro(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new on({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends Ii{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,x=null,g=typeof XRWebGLBinding<"u",f=new Bu,y={},M=t.getContextAttributes(),P=null,R=null,E=[],A=[],d=new Ie,b=null,_=null,v=new Mn;v.viewport=new dt;let w=new Mn;w.viewport=new dt;let S=[v,w],C=new Nl,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let me=E[K];return me===void 0&&(me=new Sr,E[K]=me),me.getTargetRaySpace()},this.getControllerGrip=function(K){let me=E[K];return me===void 0&&(me=new Sr,E[K]=me),me.getGripSpace()},this.getHand=function(K){let me=E[K];return me===void 0&&(me=new Sr,E[K]=me),me.getHandSpace()};function U(K){let me=A.indexOf(K.inputSource);if(me===-1)return;let fe=E[me];fe!==void 0&&(fe.update(K.inputSource,K.frame,c||o),fe.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let K=0;K<E.length;K++){let me=A[K];me!==null&&(A[K]=null,E[K].disconnect(me))}D=null,k=null,f.reset();for(let K in y)delete y[K];if(e.setRenderTarget(P),m=null,p=null,u=null,s=null,R=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),_!==null){let K=_.camera;K.fov=_.fov,K.zoom=_.zoom,K.updateProjectionMatrix(),_=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Te=null,de=null;M.depth&&(de=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?Ni:Pi,Te=M.stencil?Bs:_i);let qe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(qe),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),R=new rn(p.textureWidth,p.textureHeight,{format:ii,type:Hn,depthTexture:new vi(p.textureWidth,p.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new rn(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(K){for(let me=0;me<K.removed.length;me++){let fe=K.removed[me],Te=A.indexOf(fe);Te>=0&&(A[Te]=null,E[Te].disconnect(fe))}for(let me=0;me<K.added.length;me++){let fe=K.added[me],Te=A.indexOf(fe);if(Te===-1){for(let qe=0;qe<E.length;qe++)if(qe>=A.length){A.push(fe),Te=qe;break}else if(A[qe]===null){A[qe]=fe,Te=qe;break}if(Te===-1)break}let de=E[Te];de&&de.connect(fe)}}function G(K,me){me===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(me.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let me=K.near,fe=K.far;f.texture!==null&&(f.depthNear>0&&(me=f.depthNear),f.depthFar>0&&(fe=f.depthFar)),C.near=w.near=v.near=me,C.far=w.far=v.far=fe,(D!==C.near||k!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,k=C.far),C.layers.mask=K.layers.mask|6,v.layers.mask=C.layers.mask&-5,w.layers.mask=C.layers.mask&-3;let Te=K.parent,de=C.cameras;G(C,Te);for(let qe=0;qe<de.length;qe++)G(de[qe],Te);C.projectionMatrix.copy(v.projectionMatrix),C.projectionMatrixInverse.copy(v.projectionMatrixInverse),_===null&&K.isPerspectiveCamera&&(_={camera:K,fov:K.fov,zoom:K.zoom}),j(K,C,Te)};function j(K,me,fe){fe===null?K.matrix.copy(me.matrixWorld):(K.matrix.copy(fe.matrixWorld),K.matrix.invert(),K.matrix.multiply(me.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(me.projectionMatrix),K.projectionMatrixInverse.copy(me.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=yo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(C)},this.getCameraTexture=function(K){return y[K]};let X=null;function re(K,me){if(h=me.getViewerPose(c||o),x=me,h!==null){let fe=h.views;m!==null&&(e.setRenderTargetFramebuffer(R,m.framebuffer),e.setRenderTarget(R));let Te=!1;fe.length!==C.cameras.length&&(C.cameras.length=0,Te=!0);for(let We=0;We<fe.length;We++){let xt=fe[We],Ut=null;if(m!==null)Ut=m.getViewport(xt);else{let z=u.getViewSubImage(p,xt);Ut=z.viewport,We===0&&(e.setRenderTargetTextures(R,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(R))}let lt=S[We];lt===void 0&&(lt=new Mn,lt.layers.enable(We),lt.viewport=new dt,S[We]=lt),lt.matrix.fromArray(xt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(xt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),We===0&&(C.matrix.copy(lt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Te===!0&&C.cameras.push(lt)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let We=u.getDepthInformation(fe[0]);We&&We.isValid&&We.texture&&f.init(We,s.renderState)}if(de&&de.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let We=0;We<fe.length;We++){let xt=fe[We].camera;if(xt){let Ut=y[xt];Ut||(Ut=new Ro,y[xt]=Ut);let lt=u.getCameraImage(xt);Ut.sourceTexture=lt}}}}for(let fe=0;fe<E.length;fe++){let Te=A[fe],de=E[fe];Te!==null&&de!==void 0&&de.update(Te,me,c||o)}X&&X(K,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),x=null}let he=new v0;he.setAnimationLoop(re),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},j_=new ot,C0=new et;C0.set(-1,0,0,0,1,0,0,0,1);function $_(n,e){function t(f,y){f.matrixAutoUpdate===!0&&f.updateMatrix(),y.value.copy(f.matrix)}function i(f,y){y.color.getRGB(f.fogColor.value,Au(n)),y.isFog?(f.fogNear.value=y.near,f.fogFar.value=y.far):y.isFogExp2&&(f.fogDensity.value=y.density)}function s(f,y,M,P,R){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(f,y):y.isMeshLambertMaterial?(r(f,y),y.envMap&&(f.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(f,y),u(f,y)):y.isMeshPhongMaterial?(r(f,y),h(f,y),y.envMap&&(f.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(f,y),p(f,y),y.isMeshPhysicalMaterial&&m(f,y,R)):y.isMeshMatcapMaterial?(r(f,y),x(f,y)):y.isMeshDepthMaterial?r(f,y):y.isMeshDistanceMaterial?(r(f,y),g(f,y)):y.isMeshNormalMaterial?r(f,y):y.isLineBasicMaterial?(o(f,y),y.isLineDashedMaterial&&a(f,y)):y.isPointsMaterial?l(f,y,M,P):y.isSpriteMaterial?c(f,y):y.isShadowMaterial?(f.color.value.copy(y.color),f.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(f,y){f.opacity.value=y.opacity,y.color&&f.diffuse.value.copy(y.color),y.emissive&&f.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(f.map.value=y.map,t(y.map,f.mapTransform)),y.alphaMap&&(f.alphaMap.value=y.alphaMap,t(y.alphaMap,f.alphaMapTransform)),y.bumpMap&&(f.bumpMap.value=y.bumpMap,t(y.bumpMap,f.bumpMapTransform),f.bumpScale.value=y.bumpScale,y.side===Un&&(f.bumpScale.value*=-1)),y.normalMap&&(f.normalMap.value=y.normalMap,t(y.normalMap,f.normalMapTransform),f.normalScale.value.copy(y.normalScale),y.side===Un&&f.normalScale.value.negate()),y.displacementMap&&(f.displacementMap.value=y.displacementMap,t(y.displacementMap,f.displacementMapTransform),f.displacementScale.value=y.displacementScale,f.displacementBias.value=y.displacementBias),y.emissiveMap&&(f.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,f.emissiveMapTransform)),y.specularMap&&(f.specularMap.value=y.specularMap,t(y.specularMap,f.specularMapTransform)),y.alphaTest>0&&(f.alphaTest.value=y.alphaTest);let M=e.get(y),P=M.envMap,R=M.envMapRotation;P&&(f.envMap.value=P,f.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(R)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(C0),f.reflectivity.value=y.reflectivity,f.ior.value=y.ior,f.refractionRatio.value=y.refractionRatio),y.lightMap&&(f.lightMap.value=y.lightMap,f.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,f.lightMapTransform)),y.aoMap&&(f.aoMap.value=y.aoMap,f.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,f.aoMapTransform))}function o(f,y){f.diffuse.value.copy(y.color),f.opacity.value=y.opacity,y.map&&(f.map.value=y.map,t(y.map,f.mapTransform))}function a(f,y){f.dashSize.value=y.dashSize,f.totalSize.value=y.dashSize+y.gapSize,f.scale.value=y.scale}function l(f,y,M,P){f.diffuse.value.copy(y.color),f.opacity.value=y.opacity,f.size.value=y.size*M,f.scale.value=P*.5,y.map&&(f.map.value=y.map,t(y.map,f.uvTransform)),y.alphaMap&&(f.alphaMap.value=y.alphaMap,t(y.alphaMap,f.alphaMapTransform)),y.alphaTest>0&&(f.alphaTest.value=y.alphaTest)}function c(f,y){f.diffuse.value.copy(y.color),f.opacity.value=y.opacity,f.rotation.value=y.rotation,y.map&&(f.map.value=y.map,t(y.map,f.mapTransform)),y.alphaMap&&(f.alphaMap.value=y.alphaMap,t(y.alphaMap,f.alphaMapTransform)),y.alphaTest>0&&(f.alphaTest.value=y.alphaTest)}function h(f,y){f.specular.value.copy(y.specular),f.shininess.value=Math.max(y.shininess,1e-4)}function u(f,y){y.gradientMap&&(f.gradientMap.value=y.gradientMap)}function p(f,y){f.metalness.value=y.metalness,y.metalnessMap&&(f.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,f.metalnessMapTransform)),f.roughness.value=y.roughness,y.roughnessMap&&(f.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,f.roughnessMapTransform)),y.envMap&&(f.envMapIntensity.value=y.envMapIntensity)}function m(f,y,M){f.ior.value=y.ior,y.diffuseRoughness>0&&(f.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),y.sheen>0&&(f.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),f.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(f.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,f.sheenColorMapTransform)),y.sheenRoughnessMap&&(f.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,f.sheenRoughnessMapTransform))),y.clearcoat>0&&(f.clearcoat.value=y.clearcoat,f.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(f.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,f.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(f.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Un&&f.clearcoatNormalScale.value.negate())),y.dispersion>0&&(f.dispersion.value=y.dispersion),y.retroreflectivity>0&&(f.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(f.iridescence.value=y.iridescence,f.iridescenceIOR.value=y.iridescenceIOR,f.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(f.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,f.iridescenceMapTransform)),y.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),y.transmission>0&&(f.transmission.value=y.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),y.transmissionMap&&(f.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,f.transmissionMapTransform)),f.thickness.value=y.thickness,y.thicknessMap&&(f.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=y.attenuationDistance,f.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(f.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(f.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=y.specularIntensity,f.specularColor.value.copy(y.specularColor),y.specularColorMap&&(f.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,f.specularColorMapTransform)),y.specularIntensityMap&&(f.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,y){y.matcap&&(f.matcap.value=y.matcap)}function g(f,y){let M=e.get(y).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z_(n,e,t,i){let s={},r={};function o(M,P){let R=P.program;i.uniformBlockBinding(M,R,s[M.id])}function a(M,P){let R=s[M.id];R===void 0&&(x(M),R=l(M),s[M.id]=R,M.addEventListener("dispose",f));let E=P.program;i.updateUBOMapping(M,E);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let P=n.createBuffer(),R=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(M){let P=s[M.id],R=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let A=0,d=R.length;A<d;A++){let b=R[A];if(Array.isArray(b))for(let _=0,v=b.length;_<v;_++)h(b[_],A,_,E);else h(b,A,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,P,R,E){if(p(M,P,R,E)===!0){let A=M.__offset,d=M.value;if(Array.isArray(d)){let b=0;for(let _=0;_<d.length;_++){let v=d[_],w=g(v,!0);u(v,M.__data,b),b+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else u(d,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,M.__data)}}function u(M,P,R){typeof M=="number"||typeof M=="boolean"?P[R]=M:M.isMatrix3?(P[R]=M.elements[0],P[R+1]=M.elements[1],P[R+2]=M.elements[2],P[R+3]=0,P[R+4]=M.elements[3],P[R+5]=M.elements[4],P[R+6]=M.elements[5],P[R+7]=0,P[R+8]=M.elements[6],P[R+9]=M.elements[7],P[R+10]=M.elements[8],P[R+11]=0):ArrayBuffer.isView(M)?P.set(M.subarray(0,P.length-R),R):M.toArray(P,R)}function p(M,P,R,E){let A=M.value,d=P+"_"+R;if(Array.isArray(A)){E[d]===void 0&&(E[d]=[]);let b=E[d],_=!1;for(let v=0;v<A.length;v++)m(A[v],b,v)===!0&&(_=!0);return _}return m(A,E,d)}function m(M,P,R){if(P[R]===void 0)return typeof M=="number"||typeof M=="boolean"?P[R]=M:ArrayBuffer.isView(M)?P[R]=M.slice():P[R]=M.clone(),!0;{let E=P[R];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return P[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function x(M){let P=M.uniforms,R=0,E=16;for(let d=0,b=P.length;d<b;d++){let _=Array.isArray(P[d])?P[d]:[P[d]];for(let v=0,w=_.length;v<w;v++){let S=_[v],C=Array.isArray(S.value)?S.value:[S.value],D=Array.isArray(P[d])||Array.isArray(S.value),k=R;for(let F=0,W=C.length;F<W;F++){let G=C[F],j=g(G,D),X=R%E,re=X%j.boundary,he=X+re;R+=re,he!==0&&E-he<j.storage&&(R+=E-he),F===0&&(k=R),R+=j.storage}let U=S.type==="int"?Int32Array:S.type==="uint"?Uint32Array:Float32Array;S.__data=new U((R-k)/Float32Array.BYTES_PER_ELEMENT),S.__offset=k}}let A=R%E;return A>0&&(R+=E-A),M.__size=R,M.__cache={},this}function g(M,P){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):je("WebGLRenderer: Unsupported uniform value type.",M),P===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function f(M){let P=M.target;P.removeEventListener("dispose",f),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function y(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:y}}var J_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function K_(){return zi===null&&(zi=new Di(J_,16,16,gs,wn),zi.name="DFG_LUT",zi.minFilter=un,zi.magFilter=un,zi.wrapS=Ri,zi.wrapT=Ri,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Ec=class{constructor(e={}){let{canvas:t=Xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Hn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let g=m,f=new Set([Gl,Vl,Hl]),y=new Set([Hn,_i,zr,Bs,Fl,Ol]),M=new Uint32Array(4),P=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,d=[],b=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1,S=null,C=null,D=null,k=null;this._outputColorSpace=vn;let U=0,F=0,W=null,G=-1,j=null,X=new dt,re=new dt,he=null,K=new Ge(0),me=0,fe=t.width,Te=t.height,de=1,qe=null,At=null,We=new dt(0,0,fe,Te),xt=new dt(0,0,fe,Te),Ut=!1,lt=new hs,z=new vl,Z=!1,ie=!1,pe=new ot,Fe=new H,_e=new dt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function Dt(){return W===null?de:1}let B=i;function Ft(L,V){return t.getContext(L,V)}let yt,vt,ge,$t,Ye,Ke,N,I,q,oe,se,ye,be,ee,ne,ve,De,O,Q,ae,xe,we,Ee;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),B===null){let V="webgl2";if(B=Ft(V,L),B===null)throw Ft(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(L){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ze("WebGLRenderer: "+L.message),L}function $e(){yt=new cv(B),yt.init(),xe=new X_(B,yt),vt=new Ky(B,yt,e,xe),ge=new G_(B,yt),vt.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),C=B.createFramebuffer(),D=B.createFramebuffer(),k=B.createFramebuffer(),$t=new fv(B),Ye=new C_,Ke=new W_(B,yt,ge,Ye,vt,xe,$t),N=new lv(v),I=new u1(B),we=new Zy(B,I),q=new hv(B,I,$t,we),oe=new pv(B,q,I,we,$t),O=new dv(B,vt,Ke),ne=new Qy(Ye),se=new R_(v,N,yt,vt,we,ne),ye=new $_(v,Ye),be=new I_,ee=new U_(yt),De=new $y(v,N,ge,oe,x,l),ve=new V_(v,oe,vt),Ee=new Z_(B,$t,vt,ge),Q=new Jy(B,yt,$t),ae=new uv(B,yt,$t),$t.programs=se.programs,v.capabilities=vt,v.extensions=yt,v.properties=Ye,v.renderLists=be,v.shadowMap=ve,v.state=ge,v.info=$t}g!==Hn&&(_=new gv(g,t.width,t.height,a,s,r));let le=new Hu(v,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let L=yt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=yt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(L){L===void 0||L===de||(de=L,this.setSize(fe,Te,!1))},this.getSize=function(L){return L.set(fe,Te)},this.setSize=function(L,V,J=!0){if(le.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=L,Te=V,t.width=Math.floor(L*de),t.height=Math.floor(V*de),J===!0&&(t.style.width=L+"px",t.style.height=V+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(fe*de,Te*de).floor()},this.setDrawingBufferSize=function(L,V,J){fe=L,Te=V,de=J,t.width=Math.floor(L*J),t.height=Math.floor(V*J),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,L,V)},this.setEffects=function(L){if(g===Hn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let V=0;V<L.length;V++)if(L[V].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(X)},this.getViewport=function(L){return L.copy(We)},this.setViewport=function(L,V,J,Y){L.isVector4?We.set(L.x,L.y,L.z,L.w):We.set(L,V,J,Y),ge.viewport(X.copy(We).multiplyScalar(Dt()).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,V,J,Y){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,V,J,Y),ge.scissor(re.copy(xt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(L){ge.setScissorTest(Ut=L)},this.setOpaqueSort=function(L){qe=L},this.setTransparentSort=function(L){At=L},this.getClearColor=function(L){return L.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(L=!0,V=!0,J=!0){let Y=0;if(L){let $=!1;if(W!==null){let Me=W.texture.format;$=f.has(Me)}if($){let Me=W.texture.type,ke=y.has(Me),Se=De.getClearColor(),Ce=De.getClearAlpha(),Xe=Se.r,Qe=Se.g,_t=Se.b;ke?(M[0]=Xe,M[1]=Qe,M[2]=_t,M[3]=Ce,B.clearBufferuiv(B.COLOR,0,M)):(P[0]=Xe,P[1]=Qe,P[2]=_t,P[3]=Ce,B.clearBufferiv(B.COLOR,0,P))}else Y|=B.COLOR_BUFFER_BIT}V&&(Y|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),S=L},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),_!==null&&_.dispose(),De.dispose(),be.dispose(),ee.dispose(),Ke.dispose(),Ye.dispose(),N.dispose(),oe.dispose(),q.dispose(),we.dispose(),Ee.dispose(),se.dispose(),le.dispose(),le.removeEventListener("sessionstart",vd),le.removeEventListener("sessionend",_d),As.stop()};function rt(L){L.preventDefault(),Tu("WebGLRenderer: Context Lost."),w=!0}function Ve(){Tu("WebGLRenderer: Context Restored."),w=!1;let L=$t.autoReset,V=ve.enabled,J=ve.autoUpdate,Y=ve.needsUpdate,$=ve.type;$e(),$t.autoReset=L,ve.enabled=V,ve.autoUpdate=J,ve.needsUpdate=Y,ve.type=$}function Ae(L){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function at(L){let V=L.target;V.removeEventListener("dispose",at),nn(V)}function nn(L){hi(L),Ye.remove(L)}function hi(L){let V=Ye.get(L).programs;V!==void 0&&(V.forEach(function(J){se.releaseProgram(J)}),(L.isShaderMaterial||L.isNodeMaterial)&&se.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,J,Y,$,Me){V===null&&(V=Le);let ke=$.isMesh&&$.matrixWorld.determinantAffine()<0,Se=ag(L,V,J,Y,$);ge.setMaterial(Y,ke);let Ce=J.index,Xe=1;if(Y.wireframe===!0){if(Ce=q.getWireframeAttribute(J),Ce===void 0)return;Xe=2}let Qe=J.drawRange,_t=J.attributes.position,Oe=Qe.start*Xe,ct=(Qe.start+Qe.count)*Xe;Me!==null&&(Oe=Math.max(Oe,Me.start*Xe),ct=Math.min(ct,(Me.start+Me.count)*Xe)),Ce!==null?(Oe=Math.max(Oe,0),ct=Math.min(ct,Ce.count)):_t!=null&&(Oe=Math.max(Oe,0),ct=Math.min(ct,_t.count));let Kt=ct-Oe;if(Kt<0||Kt===1/0)return;we.setup($,Y,Se,J,Ce);let Gt,Ht=Q;if(Ce!==null&&(Gt=I.get(Ce),Ht=ae,Ht.setIndex(Gt)),$.isMesh)Y.wireframe===!0?(ge.setLineWidth(Y.wireframeLinewidth*Dt()),Ht.setMode(B.LINES)):Ht.setMode(B.TRIANGLES);else if($.isLine){let An=Y.linewidth;An===void 0&&(An=1),ge.setLineWidth(An*Dt()),$.isLineSegments?Ht.setMode(B.LINES):$.isLineLoop?Ht.setMode(B.LINE_LOOP):Ht.setMode(B.LINE_STRIP)}else $.isPoints?Ht.setMode(B.POINTS):$.isSprite&&Ht.setMode(B.TRIANGLES);if($.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let An=$._multiDrawStarts,Ne=$._multiDrawCounts,Nn=$._multiDrawCount,Rt=Ce?I.get(Ce).bytesPerElement:1,Rs=Ye.get(Y).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)Rs.setValue(B,"_gl_DrawID",Rn),Ht.render(An[Rn]/Rt,Ne[Rn])}else if($.isInstancedMesh)Ht.renderInstances(Oe,Kt,$.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ne=Math.min(J.instanceCount,An);Ht.renderInstances(Oe,Kt,Ne)}else Ht.render(Oe,Kt)};function yd(L,V,J,Y){S!==null&&L.isNodeMaterial&&S.setObject(Y,L),Z===!0&&ne.setState(L,J,!1),L.transparent===!0&&L.side===Bn&&L.forceSinglePass===!1?(L.side=Un,L.needsUpdate=!0,so(L,V,Y),L.side=ps,L.needsUpdate=!0,so(L,V,Y),L.side=Bn):so(L,V,Y)}this.compile=function(L,V,J=null){J===null&&(J=L),S!==null&&S.renderStart(L,V,J),A=ee.get(J),A.init(V),b.push(A),J.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),L!==J&&L.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(A.pushLight($),$.castShadow&&A.pushShadow($))}),A.setupLights(),S!==null&&S.updateLights(A.state.lightsArray),ie=this.localClippingEnabled,Z=ne.init(this.clippingPlanes,ie),Z===!0&&ne.setGlobalState(this.clippingPlanes,V),S!==null&&ve.render(A.state.shadowsArray,J,V);let Y=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Me=$.material;if(Me)if(Array.isArray(Me))for(let ke=0;ke<Me.length;ke++){let Se=Me[ke];yd(Se,J,V,$),Y.add(Se)}else yd(Me,J,V,$),Y.add(Me)}),A=b.pop(),S!==null&&S.renderEnd(),Y},this.compileAsync=function(L,V,J=null){let Y=this.compile(L,V,J);return new Promise($=>{function Me(){if(Y.forEach(function(ke){let Ce=Ye.get(ke).currentProgram;(Ce===void 0||Ce.isReady())&&Y.delete(ke)}),Y.size===0){$(L);return}setTimeout(Me,10)}yt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let mh=null;function rg(L){mh&&mh(L)}function vd(){As.stop()}function _d(){As.start()}let As=new v0;As.setAnimationLoop(rg),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(L){mh=L,le.setAnimationLoop(L),L===null?As.stop():As.start()},le.addEventListener("sessionstart",vd),le.addEventListener("sessionend",_d),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;S!==null&&S.renderStart(L,V);let J=le.enabled===!0&&le.isPresenting===!0,Y=_!==null&&(W===null||J)&&_.begin(v,W);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(V),V=le.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,V,W),A=ee.get(L,b.length),A.init(V),A.state.textureUnits=Ke.getTextureUnits(),b.push(A),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?z.setFromArrayCamera(V):lt.setFromProjectionMatrix(pe,Qn,V.reversedDepth),ie=this.localClippingEnabled,Z=ne.init(this.clippingPlanes,ie),E=be.get(L,d.length),E.init(),d.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let ke=v.xr.getDepthSensingMesh();ke!==null&&gh(ke,V,-1/0,v.sortObjects)}gh(L,V,0,v.sortObjects),E.finish(),S!==null&&S.updateLights(A.state.lightsArray),v.sortObjects===!0&&E.sort(qe,At),wt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,wt&&De.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),Z===!0&&ne.beginShadows();let $=A.state.shadowsArray;if(ve.render($,L,V),Z===!0&&ne.endShadows(),(Y&&_.hasRenderPass())===!1){let ke=E.opaque,Se=E.transmissive;if(A.setupLights(),V.isArrayCamera){let Ce=V.cameras;if(Se.length>0)for(let Xe=0,Qe=Ce.length;Xe<Qe;Xe++){let _t=Ce[Xe];Md(ke,Se,L,_t)}wt&&De.render(L);for(let Xe=0,Qe=Ce.length;Xe<Qe;Xe++){let _t=Ce[Xe];bd(E,L,_t,_t.viewport)}}else Se.length>0&&Md(ke,Se,L,V),wt&&De.render(L),bd(E,L,V)}W!==null&&F===0&&(Ke.updateMultisampleRenderTarget(W),Ke.updateRenderTargetMipmap(W)),Y&&_.end(v),L.isScene===!0&&L.onAfterRender(v,L,V),we.resetDefaultState(),G=-1,j=null,b.pop(),b.length>0?(A=b[b.length-1],Ke.setTextureUnits(A.state.textureUnits),Z===!0&&ne.setGlobalState(v.clippingPlanes,A.state.camera)):A=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,S!==null&&S.renderEnd()};function gh(L,V,J,Y){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)J=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLight)A.pushLight(L),L.castShadow&&A.pushShadow(L);else if(L.isSprite){let ke=V.isArrayCamera?z:lt;if(!L.frustumCulled||L.intersectsFrustum(ke)){Y&&_e.setFromMatrixPosition(L.matrixWorld).applyMatrix4(pe);let Se=oe.update(L),Ce=L.material;Ce.visible&&E.push(L,Se,Ce,J,_e.z,null,V)}}else if(L.isMesh||L.isLine||L.isPoints){let ke=V.isArrayCamera?z:lt;if(!L.frustumCulled||L.intersectsFrustum(ke)){let Se=oe.update(L),Ce=L.material;if(Y&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),_e.copy(L.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),_e.copy(Se.boundingSphere.center)),_e.applyMatrix4(L.matrixWorld).applyMatrix4(pe)),Array.isArray(Ce)){let Xe=Se.groups;for(let Qe=0,_t=Xe.length;Qe<_t;Qe++){let Oe=Xe[Qe],ct=Ce[Oe.materialIndex];ct&&ct.visible&&E.push(L,Se,ct,J,_e.z,Oe,V)}}else Ce.visible&&E.push(L,Se,Ce,J,_e.z,null,V)}}}let Me=L.children;for(let ke=0,Se=Me.length;ke<Se;ke++)gh(Me[ke],V,J,Y)}function bd(L,V,J,Y){let{opaque:$,transmissive:Me,transparent:ke}=L;A.setupLightsView(J),Z===!0&&ne.setGlobalState(v.clippingPlanes,J),Y&&ge.viewport(X.copy(Y)),$.length>0&&Aa($,V,J),Me.length>0&&Aa(Me,V,J),ke.length>0&&Aa(ke,V,J),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Md(L,V,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Y.id]===void 0){let Oe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Y.id]=new rn(1,1,{generateMipmaps:!0,type:Oe?wn:Hn,minFilter:ki,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Me=A.state.transmissionRenderTarget[Y.id],ke=Y.viewport||X;Me.setSize(ke.z*v.transmissionResolutionScale,ke.w*v.transmissionResolutionScale);let Se=v.getRenderTarget(),Ce=v.getActiveCubeFace(),Xe=v.getActiveMipmapLevel();v.setRenderTarget(Me),v.getClearColor(K),me=v.getClearAlpha(),me<1&&v.setClearColor(16777215,.5),v.clear(),wt&&De.render(J);let Qe=v.toneMapping;v.toneMapping=ni;let _t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),A.setupLightsView(Y),Z===!0&&ne.setGlobalState(v.clippingPlanes,Y),Aa(L,J,Y),Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let ct=0,Kt=V.length;ct<Kt;ct++){let Gt=V[ct],{object:Ht,geometry:An,material:Ne,group:Nn}=Gt;if(Ne.side===Bn&&Ht.layers.test(Y.layers)){let Rt=Ne.side;Ne.side=Un,Ne.needsUpdate=!0,Sd(Ht,J,Y,An,Ne,Nn),Ne.side=Rt,Ne.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ke.updateMultisampleRenderTarget(Me),Ke.updateRenderTargetMipmap(Me))}v.setRenderTarget(Se,Ce,Xe),v.setClearColor(K,me),_t!==void 0&&(Y.viewport=_t),v.toneMapping=Qe}function Aa(L,V,J){let Y=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Me=L.length;$<Me;$++){let ke=L[$],{object:Se,geometry:Ce,group:Xe}=ke,Qe=ke.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),Se.layers.test(J.layers)&&Sd(Se,V,J,Ce,Qe,Xe)}}function Sd(L,V,J,Y,$,Me){S!==null&&$.isNodeMaterial&&S.setObject(L,$),L.onBeforeRender(v,V,J,Y,$,Me),L.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(v,V,J,Y,L,Me),$.transparent===!0&&$.side===Bn&&$.forceSinglePass===!1?($.side=Un,$.needsUpdate=!0,v.renderBufferDirect(J,V,Y,$,L,Me),$.side=ps,$.needsUpdate=!0,v.renderBufferDirect(J,V,Y,$,L,Me),$.side=Bn):v.renderBufferDirect(J,V,Y,$,L,Me),L.onAfterRender(v,V,J,Y,$,Me)}function wd(L){let V=0;for(let J of L)J.texture!==null&&V++;return V}function so(L,V,J){V.isScene!==!0&&(V=Le);let Y=Ye.get(L),$=A.state.lights,Me=A.state.shadowsArray,ke=$.state.version,Se=se.getParameters(L,$.state,Me,V,J,A.state.lightProbeGridArray),Ce=se.getProgramCacheKey(Se),Xe=Y.programs;Y.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?V.environment:null,Y.fog=V.fog;let Qe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Y.envMap=N.get(L.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Xe===void 0&&(L.addEventListener("dispose",at),Xe=new Map,Y.programs=Xe,Y.programVariants=new Map);let _t=Xe.get(Ce);if(_t!==void 0){if(Y.currentProgram===_t&&Y.lightsStateVersion===ke)return Ed(L,Se),_t}else Se.uniforms=se.getUniforms(L),S!==null&&L.isNodeMaterial&&S.build(L,J,Se),L.onBeforeCompile(Se,v),_t=se.acquireProgram(Se,Ce),Xe.set(Ce,_t),Y.uniforms=Se.uniforms;let Oe=Y.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Oe.clippingPlanes=ne.uniform),Ed(L,Se),Y.needsLights=cg(L),Y.lightsStateVersion=ke,Y.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.sunLights.value=$.state.sun,Oe.sunLightShadows.value=$.state.sunShadow,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.sunShadowMatrix.value=$.state.sunShadowMatrix,Oe.sunShadowCascade.value=$.state.sunShadowCascade,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=wd(A.state.lightProbeGridArray),Y.currentProgram=_t,Y.uniformsList=null,_t}function og(L,V,J,Y,$){let Me=Ye.get(L),ke=Me.currentProgram.id+","+Y+","+$,Se=Me.programVariants.get(ke);return Se===void 0?(Se=so(L,V,J),Me.programVariants.set(ke,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=Y,Me.toneMapping=$),Se}function Td(L){if(L.uniformsList===null){let V=L.currentProgram.getUniforms();L.uniformsList=Fr.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function Ed(L,V){let J=Ye.get(L);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function ag(L,V,J,Y,$){V.isScene!==!0&&(V=Le),Ke.resetTextureUnits();let Me=V.fog,ke=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?V.environment:null,Se=W===null?v.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:bt.workingColorSpace,Ce=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Xe=N.get(Y.envMap||ke,Ce),Qe=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,_t=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!J.morphAttributes.position,ct=!!J.morphAttributes.normal,Kt=!!J.morphAttributes.color,Gt=ni;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Gt=v.toneMapping);let Ht=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Ht!==void 0?Ht.length:0,Ne=Ye.get(Y),Nn=A.state.lights;if(Z===!0&&(ie===!0||L!==j)){let Yt=L===j&&Y.id===G;ne.setState(Y,L,Yt)}let Rt=!1,Rs=!1;Y.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Nn.state.version||$.isBatchedMesh&&Ne.batching===!1||!$.isBatchedMesh&&Ne.batching===!0||$.isBatchedMesh&&Ne.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ne.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ne.instancing===!1||!$.isInstancedMesh&&Ne.instancing===!0||$.isSkinnedMesh&&Ne.skinning===!1||!$.isSkinnedMesh&&Ne.skinning===!0||$.isInstancedMesh&&Ne.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ne.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ne.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ne.instancingMorph===!1&&$.morphTexture!==null||Ne.envMap!==Xe||Y.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ne.numPlanes||Ne.numIntersection!==ne.numIntersection)||Ne.vertexAlphas!==Qe||Ne.vertexTangents!==_t||Ne.morphTargets!==Oe||Ne.morphNormals!==ct||Ne.morphColors!==Kt||Ne.morphTargetsCount!==An||Ne.numLightProbeGrids!==wd(A.state.lightProbeGridArray)?Rt=!0:(Ne.outputColorSpace!==Se||Ne.toneMapping!==Gt)&&(Rs=!0):(Rt=!0,Ne.__version=Y.version);let Rn=Ne.currentProgram;(Rt===!0||Rs===!0)&&(Rn=Rs===!0?og(Y,V,$,Se,Gt):so(Y,V,$),S&&Y.isNodeMaterial&&S.onUpdateProgram(Y,Rn,Ne));let Ra=!1,rs=!1,Cs=!1,Tt=Rn.getUniforms(),yn=Ne.uniforms;if(ge.useProgram(Rn.program)&&(Ra=!0,rs=!0,Cs=!0),Y.id!==G&&(G=Y.id,rs=!0),Ra||j!==L){ge.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Tt.setValue(B,"projectionMatrix",L.projectionMatrix),Tt.setValue(B,"viewMatrix",L.matrixWorldInverse);let hn=Tt.map.cameraPosition;hn!==void 0&&hn.setValue(B,Fe.setFromMatrixPosition(L.matrixWorld)),vt.logarithmicDepthBuffer&&Tt.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Tt.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),j!==L&&(j=L,rs=!0,Cs=!0)}if(Ne.needsLights&&(Nn.state.sunShadowMap.length>0&&Tt.setValue(B,"sunShadowMap",Nn.state.sunShadowMap,Ke),Nn.state.directionalShadowMap.length>0&&Tt.setValue(B,"directionalShadowMap",Nn.state.directionalShadowMap,Ke),Nn.state.spotShadowMap.length>0&&Tt.setValue(B,"spotShadowMap",Nn.state.spotShadowMap,Ke),Nn.state.pointShadowMap.length>0&&Tt.setValue(B,"pointShadowMap",Nn.state.pointShadowMap,Ke)),$.isSkinnedMesh){Tt.setOptional(B,$,"bindMatrix"),Tt.setOptional(B,$,"bindMatrixInverse");let Yt=$.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(B,"boneTexture",Yt.boneTexture,Ke))}$.isBatchedMesh&&(Tt.setOptional(B,$,"batchingTexture"),Tt.setValue(B,"batchingTexture",$._matricesTexture,Ke),Tt.setOptional(B,$,"batchingIdTexture"),Tt.setValue(B,"batchingIdTexture",$._indirectTexture,Ke),Tt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&Tt.setValue(B,"batchingColorTexture",$._colorsTexture,Ke));let ui=J.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&O.update($,J,Rn),(rs||Ne.receiveShadow!==$.receiveShadow)&&(Ne.receiveShadow=$.receiveShadow,Tt.setValue(B,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&V.environment!==null&&(yn.envMapIntensity.value=V.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=K_()),rs){if(Tt.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&lg(yn,Cs),Me&&Y.fog===!0&&ye.refreshFogUniforms(yn,Me),ye.refreshMaterialUniforms(yn,Y,de,Te,A.state.transmissionRenderTarget[L.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Yt=R,hn=0;for(let Ti of A.state.lightProbeGridArray)Ti.texture!==null&&(Yt.textures[hn]=Ti.texture,Yt.min[hn]=Ti.boundingBox.min,Yt.max[hn]=Ti.boundingBox.max,Yt.resolution[hn]=Ti.resolution,Yt.intensity[hn]=Ti.intensity,hn++);for(let Ti in Yt)Yt[Ti].length=hn;yn.probesSH.value=Yt.textures,yn.probesMin.value=Yt.min,yn.probesMax.value=Yt.max,yn.probesResolution.value=Yt.resolution,yn.probesIntensity.value=Yt.intensity}Fr.upload(B,Td(Ne),yn,Ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Fr.upload(B,Td(Ne),yn,Ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Tt.setValue(B,"center",$.center),Tt.setValue(B,"modelViewMatrix",$.modelViewMatrix),Tt.setValue(B,"normalMatrix",$.normalMatrix),Tt.setValue(B,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Yt=Y.uniformsGroups;for(let hn=0,Ti=Yt.length;hn<Ti;hn++){let Rd=Yt[hn];Ee.update(Rd,Rn),Ee.bind(Rd,Rn)}}return Rn}function lg(L,V){L.ambientLightColor.needsUpdate=V,L.sunLights.needsUpdate=V,L.sunLightShadows.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function cg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(L,V,J){let Y=Ye.get(L);Y.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ye.get(L.texture).__webglTexture=V,Ye.get(L.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,V){let J=Ye.get(L);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(L,V=0,J=0){W=L,U=V,F=J;let Y=null,$=!1,Me=!1;if(L){let Se=Ye.get(L);if(Se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),X.copy(L.viewport),re.copy(L.scissor),he=L.scissorTest,ge.viewport(X),ge.scissor(re),ge.setScissorTest(he),G=-1;return}else if(Se.__webglFramebuffer===void 0)Ke.setupRenderTarget(L);else if(Se.__hasExternalTextures)Ke.rebindTextures(L,Ye.get(L.texture).__webglTexture,Ye.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Qe=L.depthTexture;if(Se.__boundDepthTexture!==Qe){if(Qe!==null&&Ye.has(Qe)&&(L.width!==Qe.image.width||L.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(L)}}let Ce=L.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Xe=Ye.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xe[V])?Y=Xe[V][J]:Y=Xe[V],$=!0):L.samples>0&&Ke.useMultisampledRTT(L)===!1?Y=Ye.get(L).__webglMultisampledFramebuffer:Array.isArray(Xe)?Y=Xe[J]:Y=Xe,X.copy(L.viewport),re.copy(L.scissor),he=L.scissorTest}else X.copy(We).multiplyScalar(de).round(),re.copy(xt).multiplyScalar(de).round(),he=Ut;if(J!==0&&(Y=C),ge.bindFramebuffer(B.FRAMEBUFFER,Y)&&ge.drawBuffers(L,Y),ge.viewport(X),ge.scissor(re),ge.setScissorTest(he),$){let Se=Ye.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+V,Se.__webglTexture,J)}else if(Me){let Se=V;for(let Ce=0;Ce<L.textures.length;Ce++){let Xe=Ye.get(L.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,J,Se)}}else if(L!==null&&J!==0){let Se=Ye.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,J)}G=-1};function Ad(L){let V=Ye.get(L);return(V.__readFormat!==L.format||V.__readType!==L.type)&&(V.__readFormat=L.format,V.__readType=L.type,V.__formatReadable=vt.textureFormatReadable(L.format),V.__typeReadable=vt.textureTypeReadable(L.type)),V}this.readRenderTargetPixels=function(L,V,J,Y,$,Me,ke,Se=0){if(!(L&&L.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Ce=Ce[ke]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Xe=ge.getBoundFramebuffer(B.READ_FRAMEBUFFER);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Ce);try{let Qe=L.textures[Se],_t=Qe.format,Oe=Qe.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let ct=Ad(Qe);if(ct.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-Y&&J>=0&&J<=L.height-$&&B.readPixels(V,J,Y,$,xe.convert(_t),xe.convert(Oe),Me)}finally{ge.bindFramebuffer(B.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(L,V,J,Y,$,Me,ke,Se=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Ce=Ce[ke]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(V>=0&&V<=L.width-Y&&J>=0&&J<=L.height-$){let Xe=ge.getBoundFramebuffer(B.READ_FRAMEBUFFER);ge.bindFramebuffer(B.READ_FRAMEBUFFER,Ce);let Qe=L.textures[Se],_t=Qe.format,Oe=Qe.type;L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let ct=Ad(Qe);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.bufferData(B.PIXEL_PACK_BUFFER,Me.byteLength,B.STREAM_READ),B.readPixels(V,J,Y,$,xe.convert(_t),xe.convert(Oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(B.READ_FRAMEBUFFER,Xe);let Gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Yp(B,Gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Kt),B.deleteSync(Gt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,V=null,J=0){let Y=Math.pow(2,-J),$=Math.floor(L.image.width*Y),Me=Math.floor(L.image.height*Y),ke=V!==null?V.x:0,Se=V!==null?V.y:0;Ke.setTexture2D(L,0),ge.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,ke,Se,$,Me),ge.unbindTexture()},this.copyTextureToTexture=function(L,V,J=null,Y=null,$=0,Me=0){let ke,Se,Ce,Xe,Qe,_t,Oe,ct,Kt,Gt=L.isCompressedTexture?L.mipmaps[Me]:L.image;if(J!==null)ke=J.max.x-J.min.x,Se=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,Xe=J.min.x,Qe=J.min.y,_t=J.isBox3?J.min.z:0;else{let Tt=Math.pow(2,-$);ke=Math.floor(L.width*Tt),Se=Math.floor(L.height*Tt),L.isDataArrayTexture?Ce=Gt.depth:L.isData3DTexture?Ce=Math.floor(Gt.depth*Tt):Ce=1,Xe=0,Qe=0,_t=0}Y!==null?(Oe=Y.x,ct=Y.y,Kt=Y.z):(Oe=0,ct=0,Kt=0);let Ht=xe.convert(V.format),An=xe.convert(V.type),Ne;V.isData3DTexture?(Ke.setTexture3D(V,0),Ne=B.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ke.setTexture2DArray(V,0),Ne=B.TEXTURE_2D_ARRAY):(Ke.setTexture2D(V,0),Ne=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment);let Nn=ge.getParameter(B.UNPACK_ROW_LENGTH),Rt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),Rs=ge.getParameter(B.UNPACK_SKIP_PIXELS),Rn=ge.getParameter(B.UNPACK_SKIP_ROWS),Ra=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Gt.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Gt.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,_t);let rs=L.isDataArrayTexture||L.isData3DTexture,Cs=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){let Tt=Ye.get(L),yn=Ye.get(V),ui=Ye.get(Tt.__renderTarget),Yt=Ye.get(yn.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,ui.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let hn=0;hn<Ce;hn++)rs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(L).__webglTexture,$,_t+hn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(V).__webglTexture,Me,Kt+hn)),B.blitFramebuffer(Xe,Qe,Xe+ke,Qe+Se,Oe,ct,Oe+ke,ct+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||Ye.has(L)){let Tt=Ye.get(L),yn=Ye.get(V);ge.bindFramebuffer(B.READ_FRAMEBUFFER,D),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let ui=0;ui<Ce;ui++)rs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,$,_t+ui):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,$),Cs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yn.__webglTexture,Me,Kt+ui):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yn.__webglTexture,Me),$!==0?B.blitFramebuffer(Xe,Qe,Xe+ke,Qe+Se,Oe,ct,Oe+ke,ct+Se,B.COLOR_BUFFER_BIT,B.NEAREST):Cs?B.copyTexSubImage3D(Ne,Me,Oe,ct,Kt+ui,Xe,Qe,ke,Se):B.copyTexSubImage2D(Ne,Me,Oe,ct,Xe,Qe,ke,Se);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cs?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(Ne,Me,Oe,ct,Kt,ke,Se,Ce,Ht,An,Gt.data):V.isCompressedArrayTexture?B.compressedTexSubImage3D(Ne,Me,Oe,ct,Kt,Gt.width,Gt.height,Ce,Ht,Gt.data):B.texSubImage3D(Ne,Me,Oe,ct,Kt,ke,Se,Ce,Ht,An,Gt):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Me,Oe,ct,ke,Se,Ht,An,Gt.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Me,Oe,ct,Gt.width,Gt.height,Ht,Gt.data):B.texSubImage2D(B.TEXTURE_2D,Me,Oe,ct,ke,Se,Ht,An,Gt);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Nn),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Rs),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Rn),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,Ra),Me===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&B.generateMipmap(Ne),ge.unbindTexture()},this.initRenderTarget=function(L){Ye.get(L).__webglFramebuffer===void 0&&Ke.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ke.setTextureCube(L,0):L.isData3DTexture?Ke.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ke.setTexture2DArray(L,0):Ke.setTexture2D(L,0),ge.unbindTexture()},this.resetState=function(){U=0,F=0,W=null,ge.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var tn=[[1,0],[0,1],[-1,0],[0,-1]];function Fi(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Vs=(n,e)=>{let t=Math.imul(n^2654435769,2246822507)^Math.imul(e+1,3266489909);return t=Math.imul(t^t>>>15,668265263),(t^t>>>13)>>>0},Vu=class{constructor(){this.a=[]}push(e,t){let i=this.a,s=i.length;for(i.push([e,t]);s;){let r=s-1>>1;if(i[r][0]<=i[s][0])break;[i[r],i[s]]=[i[s],i[r]],s=r}}pop(){let e=this.a,t=e[0],i=e.pop();if(e.length){e[0]=i;let s=0;for(;;){let r=2*s+1;if(r>=e.length||(r+1<e.length&&e[r+1][0]<e[r][0]&&r++,e[s][0]<=e[r][0]))break;[e[r],e[s]]=[e[s],e[r]],s=r}}return t}get n(){return this.a.length}};function L0(n,e,t,i,s=0){let r=new Float32Array(n*n).fill(1e9),o=new Int32Array(n*n).fill(-1),a=new Vu,l=t%n,c=t/n|0;for(r[e]=0,a.push(0,e);a.n;){let[,h]=a.pop();if(h===t){let x=[h],g=h;for(;g!==e;)x.push(g=o[g]);return x.reverse()}let u=h%n,p=h/n|0,m=o[h]<0?0:h-o[h];for(let[x,g]of tn){let f=u+x,y=p+g;if(f<0||y<0||f>=n||y>=n)continue;let M=y*n+f,P=i(M,M===t);if(P<0)continue;let R=r[h]+P+(m&&M-h!==m?s:0);R<r[M]-1e-6&&(r[M]=R,o[M]=h,a.push(R+.5*(Math.abs(f-l)+Math.abs(y-c)),M))}}return null}var D0={bed:{w:.95,d:2},desk:{w:1.5,d:.75,h:.78},cabinet:{w:.95,d:.45},shelf:{w:1.8,d:.5},optable:{w:.8,d:2,h:.95},gurney:{w:.7,d:1.9,h:.8,side:1},sink:{w:.6,d:.5},tub:{w:1.7,d:.8},drawers:{w:2.15,d:.8},boxes:{w:1.1,d:.9},iv:{w:.4,d:.4,thin:1},wheelchair:{w:.7,d:.9,thin:1},generator:{w:2,d:1.1},barrel:{w:.65,d:.65},locker:{w:.8,d:.6},chair:{w:.5,d:.5,thin:1},panel:{w:1.1,d:.25,thin:1},machine:{w:1.9,d:1},tank:{w:1.3,d:1.3},workbench:{w:1.6,d:.75,h:.92},coal:{w:1.5,d:1.1},boiler:{w:1.3,d:1.2},rack:{w:1.8,d:.5},pumpu:{w:1.6,d:.8},sarc:{w:.95,d:2.1},pew:{w:1.6,d:.55},altar:{w:1.7,d:.8,h:1.02},ossuary:{w:1.8,d:.5},statue:{w:.75,d:.75}},Gs={hospic:{n:"Hospic",obj:"candle",metal:.4,lamp:[[.72,.9,1],[1,.72,.42]],fog:.026,bones:2,mid:"optable",lobby:["chair","chair","wheelchair","cabinet","locker"],corr:["locker","locker","gurney","chair","wheelchair","barrel","iv"],kit:{ward:["bed","bed","bed","iv","cabinet","locker","wheelchair","chair"],office:["desk","desk","cabinet","cabinet","chair","shelf","locker"],storage:["shelf","shelf","boxes","boxes","barrel","locker"],surgery:["cabinet","sink","iv","gurney","desk","locker"],bath:["sink","sink","tub","tub","locker"],morgue:["drawers","drawers","gurney","sink","cabinet","locker"],tech:["barrel","boxes","generator","locker","shelf"]}},sklep:{n:"Sklep",obj:"fuse",metal:.15,lamp:[[1,.66,.3],[1,.74,.42]],fog:.03,bones:5,mid:"boiler",lobby:["boxes","barrel","chair","rack","locker"],corr:["barrel","locker","locker","rack","chair","gurney","wheelchair"],kit:{ward:["rack","barrel","boxes","coal","chair","locker","rack"],office:["workbench","desk","cabinet","rack","boxes","chair"],storage:["coal","rack","boxes","barrel","shelf","locker"],surgery:["bed","chair","workbench","gurney","iv","cabinet","locker"],bath:["tub","sink","barrel","sink","locker"],morgue:["gurney","boiler","drawers","cabinet","coal","locker"],tech:["boiler","generator","boxes","coal","locker"]}},tovarna:{n:"Tov\xE1rna",obj:"valve",metal:.95,lamp:[[1,.58,.2],[1,.85,.6]],fog:.032,bones:2,mid:"machine",lobby:["locker","locker","boxes","chair","barrel"],corr:["locker","locker","barrel","barrel","tank","gurney","chair","wheelchair"],kit:{ward:["machine","machine","workbench","tank","locker","barrel","chair"],office:["desk","desk","cabinet","cabinet","chair","shelf","locker"],storage:["shelf","boxes","barrel","tank","boxes","locker"],surgery:["machine","workbench","workbench","tank","sink","cabinet","locker"],bath:["sink","sink","locker","tub","locker"],morgue:["gurney","workbench","shelf","cabinet","machine","locker"],tech:["generator","machine","barrel","tank","locker"]}},stoka:{n:"Stoka",obj:"pump",metal:.9,lamp:[[.62,1,.6],[.8,1,.75]],fog:.034,bones:6,mid:"tank",lobby:["boxes","barrel","locker","chair","pumpu"],corr:["barrel","barrel","locker","locker","pumpu","gurney","wheelchair"],kit:{ward:["bed","barrel","boxes","tank","bed","chair","locker"],office:["desk","shelf","cabinet","chair","workbench","locker"],storage:["boxes","barrel","shelf","boxes","coal","locker"],surgery:["pumpu","tank","workbench","sink","cabinet","locker"],bath:["tub","sink","sink","tub","locker"],morgue:["gurney","boxes","bed","barrel","drawers","locker"],tech:["generator","pumpu","tank","barrel","locker"]}},krypta:{n:"Krypta",obj:"coffin",metal:0,lamp:[[1,.5,.18],[.6,.72,1]],fog:.036,bones:16,mid:"sarc",lobby:["pew","pew","statue","ossuary","chair"],corr:["ossuary","ossuary","statue","pew","gurney","locker"],kit:{ward:["sarc","sarc","ossuary","statue","pew","chair"],office:["altar","pew","pew","cabinet","ossuary","desk","locker"],storage:["ossuary","ossuary","boxes","barrel","rack","locker"],surgery:["sarc","altar","statue","gurney","cabinet","pew"],bath:["sink","statue","sink","ossuary","pew","locker"],morgue:["sarc","gurney","ossuary","drawers","cabinet","statue"],tech:["generator","boxes","barrel","ossuary","locker"]}}},P0=["listener","doll","crawler","moth","orderly"],Gu=(n,e)=>{let t=Fi(Vs(n|0,4242)),i=Object.keys(Gs);for(let s=i.length-1;s>0;s--){let r=Math.floor(t()*(s+1));[i[s],i[r]]=[i[r],i[s]]}return i[(e-1)%i.length]};function k0(n,e,t,i=n){for(let s=0;s<40;s++){let r=Q_(Vs(n,s),e,t,Gu(i,e));if(r)return r}throw new Error("generator")}function Q_(n,e,t,i){let s=Gs[i],r=s.kit,o=Fi(n),a=(z,Z)=>z+Math.floor(o()*(Z-z+1)),l=z=>z[Math.floor(o()*z.length)],c=z=>{for(let Z=z.length-1;Z>0;Z--){let ie=Math.floor(o()*(Z+1));[z[Z],z[ie]]=[z[ie],z[Z]]}return z},h=27+Math.min(e,6)*3,u=new Uint8Array(h*h),p=new Uint8Array(h*h),m=new Int16Array(h*h).fill(-1),x=(z,Z)=>Z*h+z,g=[],f=7+e*2,y=(z,Z)=>{for(let ie=0;ie<90;ie++){let pe=a(3,h-4-z),Fe=a(3,h-4-Z);if(g.every(_e=>pe+z+3<=_e.x||_e.x+_e.w+3<=pe||Fe+Z+3<=_e.y||_e.y+_e.h+3<=Fe))return g.push({x:pe,y:Fe,w:z,h:Z,i:g.length,doors:[]}),1}};y(5,5);for(let z=0;z<f*3&&g.length<f;z++)y(a(3,6),a(3,6));if(g.length<6)return null;let M=g[0];for(let z of g)for(let Z=z.y-1;Z<=z.y+z.h;Z++)for(let ie=z.x-1;ie<=z.x+z.w;ie++){let pe=x(ie,Z);ie<z.x||Z<z.y||ie>=z.x+z.w||Z>=z.y+z.h?p[pe]=1:(u[pe]=1,m[pe]=z.i)}for(let z=0;z<5;z++)if(z!==2){let Z=x(M.x+z,M.y);u[Z]=0,p[Z]=1,m[Z]=-1}else u[x(M.x+z,M.y)]=4;let P={cx:M.x+2,cy:M.y,x:(M.x+2.5)*2.2,z:(M.y+.5)*2.2},R=z=>[z.x+z.w/2,z.y+z.h/2],E=(z,Z)=>{let[ie,pe]=R(z),[Fe,_e]=R(Z);return Math.abs(ie-Fe)+Math.abs(pe-_e)},A=[],d=[g[0]],b=g.slice(1);for(;b.length;){let z=null;for(let Z of d)for(let ie of b){let pe=E(Z,ie);(!z||pe<z[2])&&(z=[Z,ie,pe])}A.push(z),d.push(z[1]),b.splice(b.indexOf(z[1]),1)}for(let z of g)for(let Z of g)z.i<Z.i&&E(z,Z)<18&&o()<.5&&!A.some(ie=>ie[0]===z&&ie[1]===Z||ie[0]===Z&&ie[1]===z)&&A.push([z,Z]);let _=[],v=new Int16Array(h*h).fill(-1),w=(z,Z)=>{let[ie,pe]=R(z),[Fe,_e]=R(Z),Le=Math.abs(Fe-ie)>Math.abs(_e-pe)?Fe>ie?0:2:_e>pe?1:3;o()<.25&&(Le=a(0,3)),z.i===0&&Le===3&&(Le=l([0,1,2]));let wt=z.doors.find(ge=>ge.d===Le);if(wt&&(o()<.6||z.w<5&&z.h<5))return wt;let Dt=z.i===0&&Le!==1?2:1,B,Ft;Le===0||Le===2?(B=Le===0?z.x+z.w:z.x-1,Ft=z.y+a(Dt,z.h-2)):(Ft=Le===1?z.y+z.h:z.y-1,B=z.x+a(1,z.w-2));let yt=z.doors.find(ge=>Math.abs(ge.x-B)+Math.abs(ge.y-Ft)<2);if(yt)return yt;let vt={i:_.length,x:B,y:Ft,d:Le,axis:Le%2,open:o()<.3,ox:B+tn[Le][0],oy:Ft+tn[Le][1],wx:(B+.5)*2.2,wz:(Ft+.5)*2.2,metal:o()<s.metal};return u[x(B,Ft)]=3,v[x(B,Ft)]=vt.i,_.push(vt),z.doors.push(vt),vt};for(let[z,Z]of A){let ie=w(z,Z),pe=w(Z,z),Fe=L0(h,x(ie.ox,ie.oy),x(pe.ox,pe.oy),_e=>{let Le=_e%h,wt=_e/h|0;return Le<1||wt<1||Le>h-2||wt>h-2||p[_e]||u[_e]===1||u[_e]===4?-1:u[_e]===2?.55:1},.8);if(!Fe)return null;for(let _e of Fe)u[_e]=2}let S={N:h,g:u,rooms:g,doors:_,doorAt:v,roomAt:m,elev:P,seed:n,floor:e,night:t,props:[],cols:[],colAt:new Map,blocked:new Uint8Array(h*h),items:[],nodes:[],lamps:[],lockers:[],mov:[],decals:[],bones:[],theme:i},C=(z,Z)=>z>=0&&Z>=0&&z<h&&Z<h&&u[x(z,Z)]!==0;S.obj=s.obj,S.mod=i==="stoka"?"flood":e===1?"none":l(["none","blackout","fog","red","none"]);let D=g.slice(1).sort((z,Z)=>E(Z,M)-E(z,M));M.kind="lobby";let k=c(["ward","office","storage","surgery","bath","morgue"]);g.slice(1).forEach((z,Z)=>z.kind=Z<6?k[Z]:l(k)),D[0].kind="tech";let U=(z,Z,ie,pe)=>{let Fe={x0:z,z0:Z,x1:ie,z1:pe};S.cols.push(Fe);for(let _e=Math.floor(Z/2.2);_e<=Math.floor(pe/2.2);_e++)for(let Le=Math.floor(z/2.2);Le<=Math.floor(ie/2.2);Le++){let wt=x(Le,_e);S.colAt.has(wt)?S.colAt.get(wt).push(Fe):S.colAt.set(wt,[Fe])}};for(let z of _)z.axis===0?(U(z.wx-.14,z.wz-1.1,z.wx+.14,z.wz-.55),U(z.wx-.14,z.wz+.55,z.wx+.14,z.wz+1.1)):(U(z.wx-1.1,z.wz-.14,z.wx-.55,z.wz+.14),U(z.wx+.55,z.wz-.14,z.wx+1.1,z.wz+.14));let F=new Set(_.map(z=>x(z.x-tn[z.d][0],z.y-tn[z.d][1]))),W=new Set(F);W.add(x(P.cx,P.cy+1));let G=z=>{let Z=[];for(let Fe=z.y;Fe<z.y+z.h;Fe++)for(let _e=z.x;_e<z.x+z.w;_e++){let Le=x(_e,Fe);u[Le]!==0&&!S.blocked[Le]&&Z.push(Le)}let ie=new Set([Z[0]]),pe=[Z[0]];for(;pe.length;){let Fe=pe.pop();for(let _e of[1,-1,h,-h])m[Fe+_e]===z.i&&!S.blocked[Fe+_e]&&u[Fe+_e]!==0&&!ie.has(Fe+_e)&&(ie.add(Fe+_e),pe.push(Fe+_e))}return ie.size===Z.length},j=(z,Z,ie,pe,Fe,_e)=>{let Le=D0[z],wt=x(Z,ie);if(W.has(wt))return null;if(!Le.thin&&Fe&&(S.blocked[wt]=1,!G(Fe)))return S.blocked[wt]=0,null;let Dt=Le.w,B=Le.d,Ft,[yt,vt]=tn[pe];Ft=Math.atan2(-yt,-vt);let ge=_e?0:2.2/2-B/2-.04;Le.side&&!_e&&(ge=2.2/2-Dt/2-.05,Ft+=Math.PI/2,[Dt,B]=[B,Dt]);let $t=(Z+.5)*2.2+yt*ge,Ye=(ie+.5)*2.2+vt*ge,Ke=(yt?B:Dt)/2,N=(yt?Dt:B)/2,I={type:z,x:$t,z:Ye,ry:Ft,fx:-yt,fz:-vt,h:Le.h,s:a(0,1e6),r:Fe};return W.add(wt),S.props.push(I),I.i=S.props.length-1,N0[z]?(I.mv=!0,I.thin=Le.thin,z==="gurney"&&(I.body=Fi(I.s)()<.45),z==="chair"&&(I.tilt=Fi(I.s)()<.3),S.mov.push(I),Xu(I)):U($t-Ke,Ye-N,$t+Ke,Ye+N),z==="locker"&&I0(S,I),I},X=z=>{let Z=[];for(let ie=z.y;ie<z.y+z.h;ie++)for(let pe=z.x;pe<z.x+z.w;pe++)u[x(pe,ie)]===1&&tn.forEach(([Fe,_e],Le)=>{u[x(pe+Fe,ie+_e)]===0&&Z.push([pe,ie,Le])});return c(Z)},re=Math.min(2+Math.ceil(e/2)+(t>2?1:0),g.length-2),he=c(g.slice(2).filter(z=>z!==D[0])).slice(0,re-(S.obj==="fuse"?0:1));S.obj!=="fuse"&&he.push(D[0]);let K=S.obj==="fuse"?[D[0]]:he;for(let z of K){let Z=0;for(let[ie,pe,Fe]of X(z)){if(W.has(x(ie,pe)))continue;let[_e,Le]=tn[Fe],wt={candle:.35,coffin:.72,pump:.78}[S.obj]||.97;if(W.add(x(ie,pe)),S.nodes.push({i:S.nodes.length,type:S.obj==="fuse"?"panel":S.obj,x:(ie+.5)*2.2+_e*wt,z:(pe+.5)*2.2+Le*wt,y:{candle:.3,coffin:.5,pump:.95}[S.obj]||1.25,ry:Math.atan2(-_e,-Le),done:!1}),S.obj==="coffin"||S.obj==="pump"){let Dt=S.nodes.at(-1),B=S.obj==="coffin"?1:.55,Ft=S.obj==="coffin"?.36:.3,yt=_e?Ft:B,vt=_e?B:Ft;U(Dt.x-yt,Dt.z-vt,Dt.x+yt,Dt.z+vt)}Z=1;break}if(!Z)return null}S.need=S.obj==="fuse"?he.length:S.nodes.length;for(let z of g){if(z.kind==="lobby"){for(let[_e,Le,wt]of X(z).slice(0,5))j(l(s.lobby),_e,Le,wt,z);continue}(z.kind==="surgery"||z.kind==="morgue")&&z.w>3&&z.h>3&&j(s.mid,z.x+(z.w>>1),z.y+(z.h>>1),1,z,!0);let Z=X(z),ie=Math.min(3+(z.w*z.h>>2),11),pe=0,Fe=0;for(let[_e,Le,wt]of Z){if(pe>=ie)break;let Dt=l(r[z.kind]);Dt==="locker"&&Fe++&&(Dt=r[z.kind][0]),j(Dt,_e,Le,wt,z)&&pe++}}let me=[];for(let z=1;z<h-1;z++)for(let Z=1;Z<h-1;Z++)u[x(Z,z)]===2&&me.push([Z,z]);let fe=(z,Z)=>tn.some(([ie,pe])=>u[x(z+ie,Z+pe)]===3);for(let[z,Z]of me)if(o()<.13&&!fe(z,Z)){let ie=[0,1,2,3].filter(pe=>!C(z+tn[pe][0],Z+tn[pe][1]));ie.length&&j(l(s.corr),z,Z,l(ie),null)}if(!S.mov.some(z=>z.type==="gurney"))for(let[z,Z]of c(me.slice())){if(fe(z,Z))continue;let ie=[0,1,2,3].filter(pe=>!C(z+tn[pe][0],Z+tn[pe][1]));if(ie.length&&j("gurney",z,Z,l(ie),null))break}{let z=S.mov.filter(Z=>Z.type==="gurney");z.length&&!z.some(Z=>Z.body)&&(l(z).body=!0)}let Te=S.mod==="blackout"?0:Math.max(.2,.55-e*.05),de=(z,Z,ie)=>{let pe=S.mod==="red"||o()<.1;S.lamps.push({x:z,z:Z,y:2.9-.1,on:o()<Te,flick:o()<.5?o()*.9+.1:0,ph:o()*100,col:pe?[1,.12,.06]:s.lamp[ie&&o()<.5?1:0],ax:o()<.5})};for(let z of g)z.i&&de((z.x+z.w/2)*2.2,(z.y+z.h/2)*2.2,1);S.lamps.push({x:P.x,z:P.z,y:2.9-.1,on:!0,flick:.3,ph:3,col:[.75,1,.85],elev:!0}),de((M.x+2.5)*2.2,(M.y+3)*2.2,1),S.lamps.at(-1).on=!0;let qe=[];for(let[z,Z]of c(me.slice()))qe.every(ie=>Math.abs(ie[0]-z)+Math.abs(ie[1]-Z)>4)&&(qe.push([z,Z]),de((z+.5)*2.2,(Z+.5)*2.2,0));let At=z=>{let Z=S.props.filter(ie=>ie.r===z&&ie.h&&!ie.mv&&!ie.item&&!S.blocked[mn(S,ie.x+ie.fx*1.6,ie.z+ie.fz*1.6)]&&!Wu(S,ie.x+ie.fx*1.6,ie.z+ie.fz*1.6)).map(ie=>({x:ie.x,z:ie.z,y:ie.h,p:ie}));for(let ie=z.y;ie<z.y+z.h;ie++)for(let pe=z.x;pe<z.x+z.w;pe++){let Fe=x(pe,ie);u[Fe]===1&&!S.blocked[Fe]&&!W.has(Fe)&&Z.push({x:(pe+.25+o()*.5)*2.2,z:(ie+.25+o()*.5)*2.2,y:0,c:Fe})}return c(Z)},We=(z,Z)=>{let ie=At(Z);if(!ie.length)return!1;let pe=o()<.6&&ie.find(Fe=>Fe.p)||ie[0];return pe.p?pe.p.item=1:W.add(pe.c),S.items.push({i:S.items.length,type:z,x:pe.x,y:pe.y,z:pe.z,ry:o()*6,taken:!1}),!0};if(S.obj==="fuse"){for(let z of he)if(!We("fuse",z))return null}let xt=()=>l(g.slice(1));for(let[z,Z]of[["battery",4+e],["medkit",1+(o()<.5)],["flare",2+(e>2)],["bottle",3],["file",2]])for(let ie=0;ie<Z;ie++)We(z,xt());for(let z=0;z<14+e*7;z++){let[Z,ie]=o()<.5?l(me):(_e=>[a(_e.x,_e.x+_e.w-1),a(_e.y+(_e.i?0:1),_e.y+_e.h-1)])(l(g)),pe=[0,1,2,3].filter(_e=>!C(Z+tn[_e][0],ie+tn[_e][1])),Fe=pe.length&&o()<.45?l(pe):-1;S.decals.push({x:(Z+.5)*2.2,z:(ie+.5)*2.2,w:Fe,a:o()*6.28,s:.6+o()*1.3,k:a(0,3),oy:.8+o()*.9})}for(let z of S.props)["bed","desk","optable","tub","drawers","workbench","sarc"].includes(z.type)&&I0(S,z);for(let z=0;z<s.bones+a(0,2);z++){let[Z,ie]=o()<.4?l(me):(Le=>[a(Le.x,Le.x+Le.w-1),a(Le.y,Le.y+Le.h-1)])(l(g.slice(1))),pe=x(Z,ie),Fe=[0,1,2,3].filter(Le=>!C(Z+tn[Le][0],ie+tn[Le][1]));if(W.has(pe)||S.blocked[pe]||!Fe.length)continue;W.add(pe);let _e=l(Fe);S.bones.push({x:(Z+.5)*2.2+tn[_e][0]*.72,z:(ie+.5)*2.2+tn[_e][1]*.72,a:o()*6.28,s:a(0,1e6)})}let Ut=Math.min(1+e+(t>1?1:0),7),lt=c(P0.slice());S.spawns=[];for(let z=0;z<Ut;z++){let Z=D[z%Math.max(3,D.length>>1)]||D[0];S.spawns.push({type:z<5?lt[z]:l(P0),x:(Z.x+(Z.w>>1)+.5)*2.2,z:(Z.y+(Z.h>>1)+.5)*2.2})}for(let z=0;z<1+(e>2);z++){let Z=l(g.slice(1));S.spawns.push({type:"shy",x:(Z.x+(Z.w>>1)+.5)*2.2,z:(Z.y+(Z.h>>1)+.5)*2.2})}S.spawns.push({type:"guest",x:(D[0].x+(D[0].w>>1)+.5)*2.2,z:(D[0].y+(D[0].h>>1)+.5)*2.2});{let z=S.mov.filter(ie=>ie.type==="gurney"&&Cc(S,P.x,P.z,ie.x,ie.z)),Z=z.find(ie=>ie.body)||z[0];if(Z)Z.body=!0,Z.dead=S.spawns.length,S.spawns.push({type:"corpse",x:Z.x,z:Z.z,pi:Z.i});else return null}return S}var mn=(n,e,t)=>Math.floor(t/2.2)*n.N+Math.floor(e/2.2),Wu=(n,e,t)=>{let i=Math.floor(e/2.2),s=Math.floor(t/2.2);return i<0||s<0||i>=n.N||s>=n.N||n.g[s*n.N+i]===0};function Ws(n,e,t,i,s,r,o){let a=Math.floor(e/2.2),l=Math.floor(t/2.2),c=i>0?1:-1,h=s>0?1:-1,u=Math.abs(2.2/(i||1e-9)),p=Math.abs(2.2/(s||1e-9)),m=(i>0?(a+1)*2.2-e:e-a*2.2)/Math.abs(i||1e-9),x=(s>0?(l+1)*2.2-t:t-l*2.2)/Math.abs(s||1e-9),g=0;for(let f=0;f<90;f++){if(a<0||l<0||a>=n.N||l>=n.N||n.g[l*n.N+a]===0)return Math.min(g,r);let y=n.doorAt[l*n.N+a];if(y>=0){let M=n.doors[y],P=M.axis===0?(M.wx-e)/(i||1e-9):(M.wz-t)/(s||1e-9),R=Math.min(m,x);if(P>=g&&P<=R){let E=M.axis===0?t+s*P-M.wz:e+i*P-M.wx;if(!(M.open||o&&M.ajar)||Math.abs(E)>(o?.62:.55))return Math.min(P,r)}}if(m<x?(g=m,m+=u,a+=c):(g=x,x+=p,l+=h),g>r)return r}return r}function pt(n,e,t,i,s,r){let o=i-e,a=s-t,l=Math.hypot(o,a);return l<.01||Ws(n,e,t,o/l,a/l,l,r)>=l-.02}var N0={chair:[.25,.25],wheelchair:[.34,.42],gurney:[.33,.94]};function Xu(n){let[e,t]=N0[n.type],i=Math.abs(Math.cos(n.ry)),s=Math.abs(Math.sin(n.ry));n.hx=e*i+t*s,n.hz=e*s+t*i}function I0(n,e){let t=e.type==="workbench"?"desk":e.type,i=["optable","bed","sarc"].includes(t),s=(g,f)=>[e.x+g*Math.cos(e.ry)+f*Math.sin(e.ry),e.z-g*Math.sin(e.ry)+f*Math.cos(e.ry)],r=D0[e.type],o=(t==="optable"?.42:i?.5:r.d/2)+.4,a={locker:[0,.31,1.55,.6,.4],bed:[0,0,.24,1.2,.25],desk:[.18,-.12,.5,.9,.4],optable:[0,0,.5,1.4,.3],tub:[.5,0,.68,1.3,1.2],drawers:[0,.42,1.02,.5,.3],sarc:[0,0,.74,.7,.3]}[t],l=[[e.x+e.fx*o,e.z+e.fz*o]];i&&(l=[s(o,0),s(-o,0),s(0,1.4),s(0,-1.4)].sort((g,f)=>(f[0]-e.x)*e.fx+(f[1]-e.z)*e.fz-((g[0]-e.x)*e.fx+(g[1]-e.z)*e.fz)));let c=l.find(([g,f])=>{let y={x:g,z:f};return Oi(n,y,.29),Math.hypot(y.x-g,y.z-f)<.3&&pt(n,e.x,e.z,y.x,y.z)});if(!c)return;let[h,u]=s(a[0],a[1]),p=t==="tub"?e.ry+Math.PI/2:i?Math.atan2(e.x-c[0],e.z-c[1]):Math.atan2(-e.fx,-e.fz),m=t==="bed"?.3:t==="sarc"?.56:-.12,x=i?[(c[0]-e.x)*m,(c[1]-e.z)*m]:[0,0];e.hi=n.lockers.length,n.lockers.push({k:t,pi:e.i,x:e.x,z:e.z,fx:e.fx,fz:e.fz,ex:h+x[0],ey:a[2],ez:u+x[1],yaw:p,lim:a[3],pl:a[4],xx:c[0],xz:c[1]})}function Oi(n,e,t,i){for(let s=0;s<2;s++){let r=Math.floor(e.x/2.2),o=Math.floor(e.z/2.2),a=(l,c,h,u)=>{let p=Math.max(l,Math.min(h,e.x)),m=Math.max(c,Math.min(u,e.z)),x=e.x-p,g=e.z-m,f=Math.hypot(x,g);if(!(f>=t))if(f>1e-5)e.x=p+x/f*t,e.z=m+g/f*t;else{let y=[e.x-l,h-e.x,e.z-c,u-e.z],M=y.indexOf(Math.min(...y));M===0?e.x=l-t:M===1?e.x=h+t:M===2?e.z=c-t:e.z=u+t}};for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=r+c,u=o+l,p=u*n.N+h;if(h<0||u<0||h>=n.N||u>=n.N||n.g[p]===0){a(h*2.2,u*2.2,h*2.2+2.2,u*2.2+2.2);continue}if(!c&&!l)for(let x of n.mov)x!==i&&!x.off&&Math.abs(x.x-e.x)<1.6&&Math.abs(x.z-e.z)<1.6&&a(x.x-x.hx,x.z-x.hz,x.x+x.hx,x.z+x.hz);for(let x of n.colAt.get(p)||[])a(x.x0,x.z0,x.x1,x.z1);let m=n.doorAt[p];if(m>=0&&!n.doors[m].open){let x=n.doors[m];x.axis===0?a(x.wx-.06,x.wz-.55,x.wx+.06,x.wz+.55):a(x.wx-.55,x.wz-.06,x.wx+.55,x.wz+.06)}}}}function Cc(n,e,t,i,s){let r=mn(n,e,t),o=mn(n,i,s);return n.g[o]===0||n.g[r]===0?null:L0(n.N,r,o,(a,l)=>n.g[a]===0||n.blocked[a]&&!l?-1:n.g[a]===3?1.6:1)}var z0=(n,e,t)=>{let i=Math.tan(e*Math.PI/360);return Math.atan2(i*n,Math.cos(t)-i*Math.abs(Math.sin(t)))};function jn(n,e,t,i,s){let r=t-e.x,o=i-e.z,a=Math.hypot(r,o);if(a>30)return!1;if(a<.25)return!0;let l=-o/a,c=r/a,h=(e.va||1.1)+.06+.05/Math.max(a,.1);for(let u=-14;u<=14;u++){let p=u/14*s,m=r+l*p,x=o+c*p,g=Math.atan2(-m,-x)-e.yaw;if(g=Math.abs(Math.atan2(Math.sin(g),Math.cos(g))),g<h&&pt(n,e.x,e.z,e.x+m,e.z+x,!0))return!0}return!1}function Vr(n,e,t,i,s,r,o,a){if(e.st==="dead")return!1;let l=e.hid>=0&&n.lockers[e.hid],c=[l?{x:l.ex,z:l.ez,yaw:e.yaw,va:e.va}:e.ox||e.oz?{x:e.x+e.ox,z:e.z+e.oz,yaw:e.yaw,va:e.va}:e];!e.me&&!l&&e.tx!==void 0&&c.push({x:e.tx,z:e.tz,yaw:e.tyaw??e.yaw,va:e.va});let h=s+Math.sin(a)*.7,u=r+Math.cos(a)*.7;for(let p of c){if(!jn(n,p,s,r,o)&&!jn(n,p,h,u,.2))continue;if(Math.hypot(p.x-s,p.z-r)<8.5||e.fl||i?.(s,r)||i?.(p.x,p.z)||t.some(x=>x.fl&&x.st==="ok"&&Math.hypot(x.x-s,x.z-r)<22))return!0}return!1}function Pc(n,e,t,i,s=.3){for(let r of e){if(!r.fl||r.st!=="ok"||r.hid>=0)continue;let o=(r.foc?.24:.62)+.1,a=[{x:r.x+(r.ox||0),z:r.z+(r.oz||0),yaw:r.yaw,p:r.pitch||0}];!r.me&&r.tx!==void 0&&a.push({x:r.tx,z:r.tz,yaw:r.tyaw??r.yaw,p:r.tp||0});for(let l of a){let c=Math.hypot(l.x-t,l.z-i);if(!(c>22||l.p>o+.12||l.p<-Math.atan2(1.6,Math.max(c,.1))-o)&&jn(n,{...l,va:o-.06},t,i,s))return!0}}return!1}var $n=1024,U0=$n-1,Qo=(n,e,t)=>{let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1274126177)|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function Ic(n,e,t,i){let s=new Float32Array($n*$n),r=1,o=0;for(let a=0;a<e;a++,r*=.5){let l=n<<a;o+=r;let c=new Float32Array(l*l);for(let m=0;m<l*l;m++)c[m]=Qo(m%l,m/l|0,t+a);let h=new Int32Array($n),u=new Int32Array($n),p=new Float32Array($n);for(let m=0;m<$n;m++){let x=m/$n*l,g=x|0,f=x-g;h[m]=g,u[m]=(g+1)%l,p[m]=f*f*(3-2*f)}for(let m=0;m<$n;m++){let x=h[m]*l,g=u[m]*l,f=p[m];for(let y=0;y<$n;y++){let M=c[x+h[y]],P=c[x+u[y]],R=c[g+h[y]],E=c[g+u[y]],A=p[y],d=M+(P-M)*A,b=R+(E-R)*A,_=d+(b-d)*f;i&&(_=1-Math.abs(_*2-1)),s[m*$n+y]+=_*r}}}for(let a=0;a<s.length;a++)s[a]/=o;return s}var it=(n,e,t)=>(t=Math.max(0,Math.min(1,(t-n)/(e-n))),t*t*(3-2*t)),Ot=(n,e,t)=>n+(e-n)*t;async function F0(n,e){let t=async p=>{n(p),await new Promise(m=>setTimeout(m))};await t(.02);let i=Ic(4,7,1),s=Ic(8,6,40),r=Ic(64,3,80);await t(.15);let o=Ic(3,6,120,!0),a=(p,m,x)=>p[(x&U0)*$n+(m&U0)],l={},c=(p,m,x,g,f,y)=>{let M=m*m,P=new Uint8Array(M*4),R=new Uint8Array(M*4),E=new Uint8Array(M*4),A=new Float32Array(M),d={r:0,g:0,b:0,h:0,rough:.8,metal:0},b=$n/m;for(let S=0;S<m;S++)for(let C=0;C<m;C++){let D=S*m+C;d.metal=0,y(C/m,S/m,C*b,S*b,d),A[D]=d.h,P[D*4]=Math.max(0,Math.min(255,d.r)),P[D*4+1]=Math.max(0,Math.min(255,d.g)),P[D*4+2]=Math.max(0,Math.min(255,d.b)),P[D*4+3]=255,E[D*4+1]=Math.max(0,Math.min(1,d.rough))*255,E[D*4+2]=d.metal*255,E[D*4+3]=255}let _=m-1;for(let S=0;S<m;S++)for(let C=0;C<m;C++){let D=S*m+C,k=(A[S*m+(C+1&_)]-A[S*m+(C-1&_)])*f*m/512,U=(A[(S+1&_)*m+C]-A[(S-1&_)*m+C])*f*m/512,F=1/Math.hypot(k,U,1);R[D*4]=(-k*F*.5+.5)*255,R[D*4+1]=(-U*F*.5+.5)*255,R[D*4+2]=(F*.5+.5)*255,R[D*4+3]=255}let v=(S,C)=>{let D=new Di(S,m,m);return D.wrapS=D.wrapT=vr,D.magFilter=un,D.minFilter=ki,D.generateMipmaps=!0,D.anisotropy=e,C&&(D.colorSpace=vn),D.repeat.set(1/x,1/g),D.needsUpdate=!0,D},w=v(E);l[p]={map:v(P,!0),normalMap:v(R),roughnessMap:w,metalnessMap:w}},h=(p,m,x,g,f)=>{p.r=m*f,p.g=x*f,p.b=g*f},u=(p,m,x=38,g=30,f=20)=>{p.r=Ot(p.r,x,m),p.g=Ot(p.g,g,m),p.b=Ot(p.b,f,m)};await t(.25),c("paint",1024,4.4,2.9,3,(p,m,x,g,f)=>{let y=a(i,x,g),M=a(s,x,g),P=a(r,x,g),R=m<.43,E=Math.abs(m-.435)<.007,A=y*.62+M*.38+(m<.12?.06:0)+(m>.9?.05:0),d=it(.565,.58,A),b=it(.54,.565,A)*(1-d),_=it(.68,.7,A);if(E?h(f,40,44,38,.9+P*.3):R?h(f,74,96,82,.8+M*.4):h(f,164,158,136,.75+M*.4),d){let S=118+50*P;f.r=Ot(f.r,S,d),f.g=Ot(f.g,S*.94,d),f.b=Ot(f.b,S*.84,d)}if(_){let S=.7+P*.6;f.r=Ot(f.r,98*S,_),f.g=Ot(f.g,58*S,_),f.b=Ot(f.b,44*S,_)}f.h=P*.12+M*.1+(1-d)*.35+b*.3-_*.2,f.rough=Ot(R?.42:.66,.95,d)+(P-.5)*.2;let v=it(.52,.75,a(s,x*3,g>>4))*it(.2,1,m+(y-.5)),w=a(o,x,g)>.925?1:0;u(f,v*.55,58,40,22),u(f,it(.14,0,m+(M-.5)*.12)*.8+it(.9,1.02,m)*.5),w&&(u(f,.75,20,17,14),f.h-=.5),f.rough-=v*.15}),await t(.38),c("tile",1024,2.2,2.9,7,(p,m,x,g,f)=>{let P=p*14,R=m*19,E=P|0,A=R|0,d=P-E,b=R-A,_=Math.min(d,1-d,b,1-b),v=Qo(E,A,7),w=v>.955,S=a(s,x,g),C=a(r,x,g),D=a(i,x,g),k=it(.03,.055,_);w||k<.5?(h(f,92,88,78,.55+C*.6),f.h=C*.15-(w?.3:0),f.rough=.95):(h(f,176,182,170,.82+v*.16+(S-.5)*.25),f.h=.6*it(.03,.1,_)+(v-.5)*.12*d,f.rough=.14+S*.25,v>.8&&Math.abs(d-b+(C-.5)*.5)<.018&&(u(f,.8),f.h-=.3));let U=it(.5,.75,a(s,x*2,g>>3))*it(.45,.65,D);u(f,U*.75,66,44,20),u(f,it(.2,0,m+(S-.5)*.2)*.65),f.rough+=U*.4}),await t(.5),c("concrete",1024,3,3,5,(p,m,x,g,f)=>{let y=a(i,x,g),M=a(s,x,g),P=a(r,x,g),R=it(.52,.66,y),E=a(o,x,g)>.93;h(f,112,108,100,.55+M*.5+P*.25),f.h=P*.3+M*.5,f.rough=.92-R*.55,u(f,R*.55,24,24,22),E&&(u(f,.8,14,13,12),f.h-=.6),P>.74&&(f.h-=.3)}),await t(.55),c("brick",1024,2.4,2.4,7,(p,m,x,g,f)=>{let M=m*28,P=M|0,R=p*10+(P&1)*.5,E=Math.floor(R)%10,A=R-Math.floor(R),d=M-P,b=a(i,x,g),_=a(s,x,g),v=a(r,x,g),w=Math.min(Math.min(A,1-A)*2.8,Math.min(d,1-d)),S=it(.07,.17,w+(v-.5)*.12),C=Qo(E,P,21),D=it(.52,.68,b);if(S<.5)h(f,96,90,78,.5+v*.6),f.h=v*.2,f.rough=.97;else{let U=.55+C*.4+v*.35;h(f,124,66+C*14,48,U),f.h=.55+v*.22-(C>.93?.4:0),f.rough=.9}u(f,D*.6,26,24,20),f.rough-=D*.45;let k=it(.6,.72,_)*.5;f.r=Ot(f.r,150,k*.5),f.g=Ot(f.g,146,k*.5),f.b=Ot(f.b,134,k*.5)}),c("stone",1024,3.2,3.2,8,(p,m,x,g,f)=>{let M=m*7,P=M|0,R=p*5+P*.37%1,E=Math.floor(R)%5,A=R-Math.floor(R),d=M-P,b=a(i,x,g),_=a(s,x,g),v=a(r,x,g),w=Math.min(Math.min(A,1-A)*1.4,Math.min(d,1-d))+(_-.5)*.05,S=it(.015,.06,w),C=Qo(E,P,33),D=it(.55,.7,b)*it(.4,.6,_),k=a(o,x,g)>.94;h(f,118,114,106,(.42+C*.28+_*.4)*(.45+S*.55)),f.h=S*.7+_*.35+v*.14,f.rough=.93-it(.6,.75,_)*.35,u(f,D*.7,40,48,26),k&&(u(f,.7,16,15,13),f.h-=.4)}),c("tread",512,1,1,4,(p,m,x,g,f)=>{let M=p*8,P=m*8,R=M|0,E=P|0,A=M-R-.5,d=P-E-.5,b=R+E&1,_=b?A+d:A-d,v=b?A-d:A+d,w=it(.16,.1,Math.abs(_))*it(.62,.5,Math.abs(v)),S=a(i,x,g),C=a(s,x,g),D=a(r,x,g),k=it(.5,.6,S*.5+C*.5);h(f,108,110,110,.55+C*.35+w*.2),f.metal=.6,f.rough=.42+D*.2-w*.12,f.h=w;let U=.5+D*.7;f.r=Ot(f.r,92*U,k*.8),f.g=Ot(f.g,52*U,k*.8),f.b=Ot(f.b,28*U,k*.8),f.metal*=1-k*.8,f.rough=Ot(f.rough,.92,k*.8),u(f,it(.6,.75,S)*.7,14,12,9)}),await t(.6),c("floor",1024,2.2,2.2,5,(p,m,x,g,f)=>{let M=p*6,P=m*6,R=M|0,E=P|0,A=M-R,d=P-E,b=Math.min(A,1-A,d,1-d),_=Qo(R,E,3),v=a(i,x,g),w=a(s,x,g),S=a(r,x,g),C=R+E&1,D=it(.5,.6,v);_>.94?(h(f,70,62,52,.6+S*.7),f.rough=.95,f.h=S*.3-.4):(C?h(f,70,78,74,.7+w*.5):h(f,142,136,118,.7+w*.45),f.rough=.38+w*.35,f.h=.3*it(0,.025,b)+S*.06,b<.012&&u(f,.8,16,14,12)),u(f,it(.48,.75,w)*.7,30,25,18),u(f,D*.35,12,12,11),f.rough=Ot(f.rough,.13+S*.08,D),f.h*=1-D*.85}),await t(.7),c("ceil",512,2.2,2.2,5,(p,m,x,g,f)=>{let y=p*4%1,M=m*4%1,P=Math.min(y,1-y,M,1-M),R=a(i,x,g),E=a(s,x,g),A=a(r,x,g),d=it(.5,.6,R)*(1-it(.62,.75,R)*.5);h(f,128,124,110,.7+A*.4),f.h=(A>.62?-.4:0)+it(.02,.05,P)*.5,f.rough=.95,u(f,d*.7,62,42,20),P<.03&&(h(f,70,70,66,.8),f.rough=.5),E>.68&&(u(f,.85,10,9,8),f.h-=.4)}),c("metal",512,1.2,1.2,5,(p,m,x,g,f)=>{let y=a(i,x,g),M=a(s,x,g),P=a(r,x,g),R=it(.53,.57,y*.55+M*.45);if(h(f,122,134,128,.75+M*.3),f.rough=.36+P*.2,f.metal=.25,f.h=.4+P*.05,R){let E=.55+P*.9;f.r=Ot(f.r,104*E,R),f.g=Ot(f.g,54*E,R),f.b=Ot(f.b,26*E,R),f.h=Ot(f.h,P*.5,R),f.rough=Ot(f.rough,.95,R),f.metal*=1-R}}),await t(.8),c("steel",512,.9,.9,1,(p,m,x,g,f)=>{let y=a(r,x>>4,g*3),M=a(s,x,g);h(f,150,154,156,.7+y*.3),f.metal=.85,f.rough=.24+y*.2+it(.5,.7,M)*.35,f.h=y*.25,u(f,it(.55,.75,M)*.6,60,40,26)}),c("wood",512,1.1,2.1,5,(p,m,x,g,f)=>{let y=a(r,x*2,g>>3),M=a(i,x,g),P=a(s,x,g),R=Math.sin((p*9+M*5)*6.28)*.5+.5;h(f,96,70,46,.5+y*.5+R*.18),f.rough=.55+y*.3,f.h=y*.5;let E=it(.55,.58,P);if(E<1){let A=.8+M*.3;f.r=Ot(118*A,f.r,E),f.g=Ot(126*A,f.g,E),f.b=Ot(112*A,f.b,E),f.h=Ot(.7,f.h,E),f.rough=Ot(.5,.85,E)}u(f,it(.25,0,m)*.5)}),c("cloth",512,.9,.9,4,(p,m,x,g,f)=>{let y=a(i,x,g),M=a(s,x,g),P=a(r,x,g),R=(Math.sin(p*900)+Math.sin(m*900))*.06;h(f,156,148,126,.7+M*.35+R),f.h=M*1.2+R,f.rough=.97,u(f,it(.5,.66,y)*.75,74,48,26),u(f,it(.62,.7,M)*.7,52,14,9)}),await t(.9),l.blood=[0,1,2,3].map(p=>{let x=new Uint8Array(262144);for(let f=0;f<256;f++)for(let y=0;y<256;y++){let M=y/256*2-1,P=f/256*2-1,R=(f*256+y)*4,E=a(i,y*2+p*260,f*2+p*97),A=a(s,y*3+p*200,f*3),d=Math.hypot(M,P),b=it(.48,.56,E*.7+A*.45-d*.55+(p===3?0:.1));p>1&&(b=Math.max(b,it(.56,.62,a(s,y*3+p*70,f>>2))*it(.95,.3,Math.abs(M)+(P>0?P:-P*.6))*(P<.1?1:0))),b*=it(1,.8,d);let _=.6+A*.6;x[R]=72*_,x[R+1]=7*_,x[R+2]=5*_,x[R+3]=b*235}let g=new Di(x,256,256);return g.colorSpace=vn,g.magFilter=un,g.minFilter=ki,g.generateMipmaps=!0,g.needsUpdate=!0,g});{let m=new Uint8Array(262144);for(let g=0;g<256;g++)for(let f=0;f<256;f++){let y=Math.hypot(f/256*2-1,g/256*2-1),M=a(s,f*2,g*2),P=(Math.exp(-y*y*9)*.75+.3*it(1,.55,y)+.13*Math.exp(-((y-.62)**2)*220)+.07*Math.exp(-((y-.4)**2)*300))*(.82+M*.3)*it(1,.86,y),R=(g*256+f)*4;m[R]=Math.min(255,P*255),m[R+1]=Math.min(255,P*247),m[R+2]=Math.min(255,P*228),m[R+3]=255}let x=new Di(m,256,256);x.magFilter=x.minFilter=un,x.needsUpdate=!0,l.cookie=x}return await t(1),l}var ea=new H;function si(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ea.copy(e),ea[i]=0,ea.normalize();let c=.5*o/(o+a),h=1-ea.angleTo(n)/l;return Math.sign(ea[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ta=class n extends Wt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,x=u.length/6,g=new H,f=.5/o;for(let y=0,M=0;y<u.length;y+=3,M+=2)switch(l.fromArray(u,y),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),u[y+0]=h.x*Math.sign(l.x)+c.x*r,u[y+1]=h.y*Math.sign(l.y)+c.y*r,u[y+2]=h.z*Math.sign(l.z)+c.z*r,p[y+0]=c.x,p[y+1]=c.y,p[y+2]=c.z,Math.floor(y/x)){case 0:g.set(1,0,0),m[M+0]=si(g,c,"z","y",r,i),m[M+1]=1-si(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),m[M+0]=1-si(g,c,"z","y",r,i),m[M+1]=1-si(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),m[M+0]=1-si(g,c,"x","z",r,e),m[M+1]=si(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),m[M+0]=1-si(g,c,"x","z",r,e),m[M+1]=1-si(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),m[M+0]=1-si(g,c,"x","y",r,e),m[M+1]=1-si(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),m[M+0]=si(g,c,"x","y",r,e),m[M+1]=1-si(g,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var xs=new H,Et=(n=0,e=0,t=0,i=0,s=0,r=0)=>new ot().compose(new H(n,e,t),new ei().setFromEuler(new qn(i,s,r,"YXZ")),new H(1,1,1));function H0(n){let e={};for(let t of["paint","tile","concrete","floor","ceil","metal","steel","wood","cloth","brick","stone","tread"])e[t]=new zt({...n[t],roughness:1,metalness:1,vertexColors:!0});return e.cloth.side=Bn,e.dark=new zt({color:1381391,roughness:.7,vertexColors:!0}),e.plain=new zt({roughness:.55,vertexColors:!0}),e.blood=n.blood.map(t=>new zt({map:t,transparent:!0,roughness:.13,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),e}var vs=class{constructor(){this.b=new Map}buf(e,t,i){let s=e+"|"+Math.floor(t/15.4)+"|"+Math.floor(i/15.4),r=this.b.get(s);return r||this.b.set(s,r={mat:e,p:[],n:[],u:[],c:[]}),r}geo(e,t,i,s=[1,1,1],r){let o=t.index?t.toNonIndexed():t,a=o.attributes.position,l=o.attributes.normal,c=o.attributes.uv,h=new et().getNormalMatrix(i),u=i.elements,p=this.buf(e,r?r.x:u[12],r?r.z:u[14]);for(let m=0;m<a.count;m++)xs.fromBufferAttribute(a,m).applyMatrix4(i),p.p.push(xs.x,xs.y,xs.z),xs.fromBufferAttribute(l,m).applyMatrix3(h).normalize(),p.n.push(xs.x,xs.y,xs.z),p.u.push(c.getX(m),c.getY(m)),p.c.push(...s)}quad(e,t,i,s,r,o,a,l=[1,1,1]){let c=this.buf(e,t[0],t[2]);for(let[h,u]of[[t,0],[i,1],[s,2],[t,0],[s,2],[r,3]])c.p.push(...h),c.n.push(...o),c.u.push(...a[u]),c.c.push(...l)}build(e,t){for(let i of this.b.values()){let s=new Nt,r=(a,l)=>new tt(a,l);s.setAttribute("position",r(i.p,3)),s.setAttribute("normal",r(i.n,3)),s.setAttribute("uv",r(i.u,2)),s.setAttribute("color",r(i.c,3));let o=new Mt(s,t[i.mat]);o.castShadow=i.mat!=="floor",o.receiveShadow=!0,o.matrixAutoUpdate=!1,e.add(o)}}};function mt(n,e,t){let i=new Wt(n,e,t),s=i.attributes.uv,r=[[t,e],[t,e],[n,t],[n,t],[n,e],[n,e]];for(let o=0;o<24;o++){let[a,l]=r[o>>2];s.setXY(o,s.getX(o)*a+.13,s.getY(o)*l+.21)}return i}function eb(n,e,t,i){let s=new ta(n,e,t,3,i),r=s.attributes.uv,o=s.attributes.position;for(let a=0;a<r.count;a++)r.setXY(a,o.getX(a)+o.getY(a)*.5,o.getZ(a)+o.getY(a)*.5);return s}function ys(n,e,t,i=12,s=!1){let r=new It(n,e,t,i,1,s),o=r.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,o.getX(a)*n*6.28,o.getY(a)*t);return r}var na=[.34,.29,.2],O0=[.03,.025,.02];function qu(n,e){let t=(l,c,h,u,p=1,m=1,x=na)=>{let g=new Xt(u,14,10);g.scale(1,p,m),n("plain",g,l,c,h,0,0,0,x)},i=(l,c,h,u,p=.03,m=0)=>{let x=new It(.013,.013,u,7),g=Math.sin(h)*u/2,f=Math.cos(h)*u/2;n("plain",x,l,p,c,Math.PI/2+m,h,0,na);for(let y of[-1,1])t(l+g*y,p,c+f*y,.024,.9)},s=e()*6,r=Math.cos(s)*.16,o=Math.sin(s)*.16;Yu({g:(l,c,h,u,p,m,x,g)=>n(l,c,h,u,p,0,0,0,g)},r,.086,o,s);let a=3+e()*5|0;for(let l=0;l<a;l++)i((e()-.5)*.8,(e()-.5)*.6,e()*6.28,.24+e()*.2,.03+e()*.05);if(e()<.75){let l=e()*6;for(let c=0;c<6;c++)n("plain",new Sn(.12-Math.abs(c-2.5)*.01,.007,6,16,4.4),-r*2+Math.sin(l)*c*.055,.09,-o*2+Math.cos(l)*c*.055,0,l,2.2,na);n("plain",new It(.018,.018,.36,7),-r*2+Math.sin(l)*.14,.05,-o*2+Math.cos(l)*.14,Math.PI/2,l,0,na)}}var Yu=(n,e,t,i,s=0)=>{let r=(l,c,h,u,p,m=0)=>{m&&l.rotateX(m),l.translate(c,h,u),l.rotateY(s),n.g("plain",l,e,t,i,0,0,p)},o=(l,c,h,u)=>{let p=new Xt(l,14,10);return p.scale(c,h,u),p},a=na.map(l=>l*(.75+((e*91+t*37)%1+1)%1*.4));r(o(.09,.92,.95,1.2),0,.01,-.015,a),r(o(.062,.95,.9,.7),0,-.035,.06,a),r(o(.034,1.9,.5,.7),0,.012,.082,a);for(let l of[-1,1])r(o(.024,1.05,.95,.8),l*.033,-.013,.096,O0),r(o(.02,1,.6,1.3),l*.06,-.042,.062,a);r(o(.012,.9,1.5,.8),0,-.043,.103,O0),r(new Wt(.066,.02,.05),0,-.074,.072,a);for(let l=-3;l<4;l++)r(new Wt(.0075,.016,.006),l*.0095,-.078,.1-Math.abs(l)*.0035,[.42,.37,.26])},tb={cabL:["metal",n=>{n(mt(.455,1.8,.02),.2275,0,0,[.92,.95,.92]),n(mt(.02,.14,.03),.415,0,.02,[.3,.3,.3]);for(let e=0;e<4;e++)n(mt(.3,.008,.01),.23,.58+e*.04,.011,[.1,.1,.1])}],cabR:["metal",n=>{n(mt(.455,1.8,.02),-.2275,0,0,[.92,.95,.92]),n(mt(.02,.14,.03),-.415,0,.02,[.3,.3,.3])}],lock:["metal",n=>{n(mt(.76,1.92,.02),.38,0,0,[.7,.82,.85]);for(let e=0;e<6;e++)n(mt(.42,.014,.012),.38,.52+e*.045,.008,[.08,.08,.08]);n(mt(.03,.16,.04),.68,.02,.02,[.35,.35,.35]),n(mt(.14,.07,.005),.38,.4,.012,[.75,.72,.5])}],draw:["wood",n=>{n(mt(.38,.2,.02),0,0,0,[.8,.8,.8]),n(mt(.12,.015,.03),0,.02,.02,[.25,.25,.25]),n(mt(.35,.012,.44),0,-.08,-.22,[.5,.5,.5]);for(let e of[-1,1])n(mt(.012,.13,.44),e*.17,-.02,-.22,[.55,.55,.55])}],slab:["steel",n=>{n(mt(.63,.59,.04),0,0,0),n(mt(.2,.03,.05),0,.1,.045,[.6,.6,.6]),n(mt(.52,.03,.66),0,-.2,-.35,[.8,.8,.8])}]},nb=n=>n.type==="cabinet"?[["cabL",-.4625,.97,.225,-1.9],["cabR",.4625,.97,.225,1.9]]:n.type==="locker"?[["lock",-.38,1,.28,-1.75]]:n.type==="desk"?[0,1,2].map(e=>["draw",-.5,.16+e*.225,.35,0,.3]):n.type==="drawers"?[["slab",0,1.06,.365,0,.62]]:[],B0={bed(n,e){let{b:t,c:i}=n;for(let s of[-.42,.42]){for(let r of[-.93,.93])i("metal",.022,.022,r<0?1.05:.8,s,r<0?.52:.4,r);t("metal",.04,.05,1.86,s,.42,0)}for(let[s,r]of[[-.93,1.02],[.93,.78]]){i("metal",.02,.02,.84,0,r,s,0,Math.PI/2),i("metal",.014,.014,.84,0,r-.3,s,0,Math.PI/2);for(let o=-2;o<3;o++)i("metal",.01,.01,r-.42,o*.14,.42+(r-.42)/2,s)}n.r("cloth",.84,.17,1.8,.05,0,.54,0,0,0,(e()-.5)*.03),e()<.75&&n.r("cloth",.5,.12,.33,.055,(e()-.5)*.15,.68,-.7,0,(e()-.5)*.8),e()<.6&&(n.r("cloth",.9,.06,.8,.03,.03,.64,.35,0,.1,.04,[.55,.6,.58]),t("cloth",.02,.35,.7,.45,.47,.38,0,0,.1,[.55,.6,.58]))},desk(n,e){let{b:t}=n;t("wood",1.5,.05,.75,0,.755,0);for(let i of[-.7,-.3])t("wood",.02,.7,.68,i,.37,0);t("wood",.42,.7,.02,-.5,.37,-.33),t("wood",.42,.02,.68,-.5,.03,0),t("wood",.05,.73,.7,.7,.365,0),t("wood",1.2,.4,.03,.1,.5,-.32);for(let i=0;i<6;i++)t("plain",.2,.003,.28,-.5+e()*1.1,.783+i*.002,(e()-.5)*.4,0,e()*3,0,[.5,.47,.38]);e()<.6&&(t("dark",.4,.32,.36,.35,.95,-.1,0,-.3),t("steel",.33,.25,.01,.29,.96,.078,0,-.3,0,[.1,.12,.12]))},chair(n){let{b:e,c:t}=n;for(let i of[-.19,.19])for(let s of[-.19,.19])t("steel",.014,.014,s<0?.88:.45,i,s<0?.44:.22,s);n.r("wood",.44,.035,.42,.015,0,.46,0),e("wood",.42,.2,.02,0,.76,-.2,-.08)},cabinet(n,e){let{b:t}=n;for(let i of[-.465,.465])t("metal",.02,1.9,.43,i,.97,0);for(let i of[.03,1.91])t("metal",.95,.02,.43,0,i,0);t("metal",.95,1.9,.02,0,.97,-.205,0,0,0,[.6,.6,.6]);for(let i=1;i<4;i++){t("metal",.91,.015,.38,0,i*.47,-.01,0,0,0,[.7,.7,.7]);for(let s=0;s<3;s++)e()<.7&&(e()<.5?n.c("plain",.035,.035,.14,-.3+s*.28+e()*.1,i*.47+.08,-.04,0,0,e()<.5?[.2,.1,.04]:[.35,.36,.3]):t("wood",.16,.1+e()*.1,.2,-.3+s*.28,i*.47+.08,-.04,0,e()*.6,0,[.8,.7,.5]))}e()<.6&&t("wood",.4,.28,.32,(e()-.5)*.3,2.06,0,0,e()*.5)},shelf(n,e){let{b:t}=n;for(let i of[-.88,.88])for(let s of[-.22,.22])t("metal",.04,2,.04,i,1,s);for(let i=0;i<4;i++){let s=.2+i*.55;t("metal",1.76,.025,.46,0,s,0);let r=-.8;for(;r<.6;){let o=.12+e()*.35,a=.1+e()*.33;e()<.72&&(e()<.4?n.c("plain",o*.3,o*.3,a,r+o/2,s+a/2+.013,(e()-.5)*.15,0,0,e()<.5?[.16,.09,.03]:[.2,.28,.24]):t("wood",o,a,.3,r+o/2,s+a/2+.013,0,0,(e()-.5)*.3,0,[.9,.8,.6])),r+=o+.06}}},optable(n){let{b:e,c:t}=n;t("steel",.3,.34,.06,0,.03,0),t("steel",.09,.12,.8,0,.45,0),n.r("steel",.62,.06,1.95,.02,0,.87,0),n.r("cloth",.58,.08,1.9,.035,0,.92,0,0,0,0,[.35,.42,.38]);for(let i of[-.36,.36])e("cloth",.06,.015,.5,i,.86,-.2,.3);t("steel",.025,.025,.7,0,2.9-.35,0),t("steel",.42,.3,.12,0,2.15,0,.25);for(let i=0;i<6;i++)t("plain",.08,.08,.02,Math.cos(i*1.047)*.24,2.09-Math.sin(i*1.047)*.06,Math.sin(i*1.047)*.24,.25,0,[.6,.62,.55])},gurney(n,e){let{b:t,c:i}=n;for(let s of[-.3,.3])for(let r of[-.8,.8])i("steel",.016,.016,.68,s,.4,r),i("dark",.06,.06,.03,s,.06,r,0,Math.PI/2);t("steel",.64,.03,1.86,0,.72,0),n.r("cloth",.6,.08,1.8,.035,0,.77,0,0,0,0,[.5,.52,.5])},body(n){n.r("cloth",.44,.24,1,.11,0,.9,-.1),n.r("cloth",.2,.22,.26,.1,0,.9,-.72),n.r("cloth",.36,.17,.7,.08,0,.87,.6)},sink(n){let{b:e,c:t}=n;n.r("plain",.56,.2,.44,.06,0,.84,0,0,0,0,[.42,.42,.38]),e("dark",.42,.02,.3,0,.942,.02),t("steel",.012,.012,.24,0,1.05,-.16),t("steel",.012,.012,.16,0,1.16,-.09,Math.PI/2),t("steel",.025,.025,.74,0,.37,-.05),e("steel",.5,.6,.015,0,1.6,-.235,0,0,0,[.6,.65,.62])},tub(n,e){let{b:t}=n,i=[.4,.4,.36];n.r("plain",1.65,.1,.78,.04,0,.12,0,0,0,0,i);for(let s of[-.35,.35])n.r("plain",1.65,.52,.08,.035,0,.35,s,0,0,0,i);for(let s of[-.79,.79])n.r("plain",.08,.52,.76,.035,s,.35,0,0,0,0,i);t("dark",1.5,.01,.64,0,.42+e()*.1,0,0,0,0,e()<.5?[2.5,.25,.15]:[.8,.9,.7]),n.c("steel",.015,.015,.3,-.7,.75,0)},drawers(n,e){let{b:t}=n;for(let[i,s,r,o]of[[.76,2.1,-.7,1.05],[.76,2.1,.7,1.05],[.66,.73,0,.37],[.66,.73,0,1.74]])t("steel",i,s,.74,r,o,-.02,0,0,0,[.5,.52,.52]);t("dark",.66,.7,.02,0,1.05,-.38);for(let i=0;i<3;i++)for(let s=0;s<3;s++){if(i===1&&s===1)continue;let r=-.7+i*.7,o=.4+s*.66;e()<.14?(t("dark",.6,.56,.02,r,o,.352),t("steel",.52,.03,.5,r,o-.15,.55)):(t("steel",.63,.59,.04,r,o,.365),t("steel",.2,.03,.05,r,o+.1,.41),t("plain",.12,.07,.01,r,o-.12,.39,0,0,0,[.5,.47,.35]))}},boxes(n,e){for(let t=0;t<5;t++){let i=.35+e()*.25,s=.28+e()*.2;n.b("wood",i,s,i*.9,t<3?-.32+t*.32:(e()-.5)*.5,t<3?s/2:.4+s/2,(e()-.5)*.3,0,e()-.5,0,[1,.85,.6])}},iv(n){let{c:e}=n;for(let t=0;t<5;t++){let i=t*1.257;n.b("steel",.26,.02,.025,Math.cos(i)*.13,.05,Math.sin(i)*.13,0,-i)}e("steel",.012,.012,1.85,0,.95,0),e("steel",.008,.008,.34,0,1.86,0,0,Math.PI/2),n.r("plain",.13,.2,.04,.018,.13,1.7,0,0,0,0,[.35,.2,.14]),e("dark",.004,.004,1,.13,1.1,.02,.1)},wheelchair(n){let{b:e,c:t}=n;for(let i of[-.29,.29]){n.g("dark",new Sn(.29,.018,8,28),i,.3,-.08,0,Math.PI/2),n.g("steel",new Sn(.25,.008,6,24),i*1.1,.3,-.08,0,Math.PI/2);for(let s=0;s<6;s++)t("steel",.003,.003,.56,i,.3,-.08,s*Math.PI/6);t("dark",.08,.08,.03,i*.9,.08,.36,0,Math.PI/2),t("steel",.013,.013,.92,i*.85,.55,-.28),e("dark",.05,.03,.34,i*.9,.72,-.05),t("steel",.012,.012,.5,i*.85,.3,.3,-.3)}e("cloth",.48,.02,.44,0,.48,0,0,0,0,[.2,.2,.22]),e("cloth",.48,.42,.02,0,.76,-.27,-.05,0,0,[.2,.2,.22]);for(let i of[-.13,.13])e("steel",.14,.015,.2,i,.12,.44,.3)},generator(n){let{b:e,c:t}=n;e("metal",2,.14,1.05,0,.07,0),n.r("metal",1.2,.8,.8,.05,-.3,.6,0,0,0,0,[.55,.7,.5]),t("steel",.36,.36,.6,.6,.58,0,0,Math.PI/2);for(let i=0;i<7;i++)e("dark",.02,.5,.82,-.75+i*.14,.62,0);t("metal",.06,.06,1.7,-.6,1.75,-.2),t("steel",.12,.12,.5,-.6,1.3,-.2),e("metal",.4,.4,.3,.55,1.16,-.1)},barrel(n,e){let t=e()<.5?[.9,.5,.3]:[.5,.65,.75];n.c("metal",.29,.29,.88,0,.44,0,0,0,t,20);for(let i of[.02,.3,.6,.87])n.g("metal",new Sn(.292,.012,6,24),0,i,0,Math.PI/2)},locker(n){let{b:e}=n,t=[.7,.82,.85];e("metal",.03,2,.58,-.385,1,0,0,0,0,t),e("metal",.03,2,.58,.385,1,0,0,0,0,t),e("metal",.8,.03,.58,0,1.99,0,0,0,0,t),e("metal",.8,2,.02,0,1,-.28,0,0,0,t),e("cloth",.3,1,.06,-.12,1.25,-.12,0,0,.04,[.3,.32,.3])},machine(n){let{b:e,c:t}=n,i=[.5,.72,.6];e("metal",1.85,.12,.9,0,.06,0,0,0,0,[.4,.4,.4]),n.r("metal",.55,.95,.75,.04,-.6,.6,0,0,0,0,i),n.r("metal",1.25,.22,.5,.03,.25,.72,0,0,0,0,i);for(let s of[-.15,.75])e("metal",.2,.52,.5,s,.36,0,0,0,0,i);t("steel",.17,.17,.14,-.27,.98,0,0,Math.PI/2,[.8,.8,.8],24);for(let s=0;s<3;s++)e("dark",.05,.06,.06,-.18,.98+Math.sin(s*2.1)*.1,Math.cos(s*2.1)*.1);t("steel",.035,.035,.75,.18,.98,0,0,Math.PI/2),n.r("metal",.26,.3,.3,.03,.72,.97,0,0,0,0,i),t("steel",.05,.012,.14,.53,.98,0,0,Math.PI/2),n.g("steel",new Sn(.11,.012,6,24),.9,.97,0,0,Math.PI/2),e("steel",.16,.1,.3,.2,.88,.1),n.g("steel",new Sn(.07,.009,6,18),.2,.8,.31),t("metal",.2,.2,.35,-.6,1.25,-.1,0,Math.PI/2,[.35,.35,.35],18);for(let s=0;s<3;s++)t("plain",.018,.018,.02,-.72+s*.1,.85,.385,Math.PI/2,0,[[.5,.05,.03],[.1,.35,.1],[.5,.4,.05]][s])},tank(n){let{c:e,b:t}=n;e("metal",.55,.55,1.7,0,1.15,0,0,0,[.75,.72,.65],26);for(let i of[.42,1.15,1.88])n.g("metal",new Sn(.555,.018,6,32),0,i,0,Math.PI/2);{let i=new Xt(.55,22,8,0,6.3,0,1.57);i.scale(1,.35,1),n.g("metal",i,0,2,0)}for(let i=0;i<4;i++){let s=i*1.571+.78;e("metal",.035,.035,.4,Math.cos(s)*.42,.18,Math.sin(s)*.42)}e("steel",.05,.05,.8,0,2.55,0),e("plain",.09,.09,.03,0,1.45,.57,Math.PI/2,0,[.25,.24,.2],20),t("dark",.008,.07,.01,.01,1.47,.59,0,0,.7),e("steel",.03,.03,.2,.15,.7,.6,Math.PI/2),n.g("steel",new Sn(.06,.009,6,16),.15,.7,.7)},workbench(n,e){let{b:t,c:i}=n;t("wood",1.6,.07,.72,0,.88,0,0,0,0,[.75,.7,.6]);for(let s of[-.72,.72])for(let r of[-.28,.28])t("wood",.09,.85,.09,s,.43,r,0,0,0,[.65,.6,.5]);t("wood",1.4,.03,.5,0,.18,-.08,0,0,0,[.6,.55,.45]),t("metal",.14,.16,.22,.55,.99,.22,0,0,0,[.35,.45,.5]),t("metal",.18,.06,.08,.55,1.06,.36,0,0,0,[.35,.45,.5]),i("steel",.01,.01,.22,.55,.98,.42,0,Math.PI/2),t("wood",1.5,.75,.02,0,1.5,-.34,0,0,0,[.5,.45,.4]);for(let s=0;s<6;s++)if(e()<.8){let r=-.6+s*.23,o=.16+e()*.2;t("steel",.02+e()*.03,o,.015,r,1.62,-.32),t("dark",.035,.1,.025,r,1.62-o/2-.04,-.32)}for(let s=0;s<4;s++)t("steel",.03,.02,.14+e()*.12,-.55+e()*.8,.925,(e()-.5)*.4,0,e()*3)},coal(n,e){for(let t=0;t<46;t++){let i=e()*6.28,s=Math.sqrt(e())*.62,r=Math.max(0,.62-s*.85),o=.07+e()*.13,a=new Io(o,0);a.rotateY(e()*6),a.rotateX(e()*6),n.g("dark",a,Math.cos(i)*s*1.1,r*e()+o*.5,Math.sin(i)*s*.8)}n.b("metal",.26,.02,.3,.55,.32,.35,.5,.4),n.c("wood",.016,.016,1.05,.62,.72,.08,-.62)},boiler(n){let{b:e,c:t}=n;t("metal",.56,.6,1.75,0,.95,0,0,0,[.38,.3,.26],24);for(let i of[.2,.8,1.5])n.g("metal",new Sn(.6,.025,6,30),0,i,0,Math.PI/2);e("metal",.5,.42,.12,0,.55,.56,0,0,0,[.25,.22,.2]);for(let i=0;i<5;i++)e("dark",.04,.26,.02,-.14+i*.07,.55,.63);e("steel",.03,.12,.05,.2,.56,.64),t("metal",.17,.17,1.1,0,2.35,-.15,0,0,[.3,.25,.22],16);for(let i of[-.75,.75])t("steel",.05,.05,1.7,i*.8,1.7,-.25);t("plain",.08,.08,.03,.25,1.35,.56,Math.PI/2,0,[.25,.23,.18],18)},rack(n,e){let{b:t}=n;for(let i of[-.88,0,.88])t("wood",.05,1.9,.42,i,.95,0,0,0,0,[.55,.48,.4]);for(let i=0;i<6;i++){let s=.12+i*.33;t("wood",1.78,.03,.42,0,s,0,0,0,0,[.55,.48,.4]);for(let r=0;r<10;r++){if(e()<.35)continue;let o=-.79+r*.175;n.c("plain",.038,.038,.22,o,s+.055,-.05,Math.PI/2,0,e()<.7?[.03,.07,.035]:[.12,.05,.02]),n.c("plain",.015,.015,.1,o,s+.055,.11,Math.PI/2,0,[.05,.06,.04])}}},pumpu(n){let{b:e,c:t}=n;e("metal",1.55,.12,.7,0,.06,0,0,0,0,[.4,.42,.4]),t("metal",.28,.28,.7,-.35,.5,0,0,Math.PI/2,[.35,.5,.6],22);for(let i=0;i<6;i++)n.g("metal",new Sn(.285,.012,5,24),-.6+i*.1,.5,0,0,Math.PI/2);t("metal",.34,.34,.22,.35,.5,0,Math.PI/2,0,[.5,.35,.25],24),t("metal",.1,.1,2.1,.35,1.75,-.05,0,0,[.5,.4,.35],14),t("metal",.13,.13,.05,.35,.9,-.05,0,0,[.5,.4,.35],14),t("metal",.1,.1,.5,.62,.4,.1,0,Math.PI/2,[.5,.4,.35],14),n.r("metal",.22,.26,.16,.02,-.35,.88,0,0,0,0,[.5,.5,.45])},sarc(n,e){let{b:t}=n,i=[.95,.95,.95];t("stone",.94,.14,2.1,0,.07,0,0,0,0,[.7,.7,.7]);for(let r of[-.38,.38])t("stone",.12,.62,1.96,r,.44,0,0,0,0,i);for(let r of[-.92,.92])t("stone",.66,.62,.12,0,.44,r,0,0,0,i);t("dark",.64,.02,1.74,0,.16,0);let s=(e()-.5)*.18;t("stone",.92,.12,2.06,s,.83,.02,0,(e()-.5)*.12,0,[.85,.85,.85]),t("stone",.1,.03,1.1,s,.9,0,0,0,0,[1.2,1.2,1.2]),t("stone",.5,.03,.1,s,.9,-.3,0,0,0,[1.2,1.2,1.2])},pew(n){let{b:e}=n,t=[.5,.42,.34];e("wood",1.55,.05,.4,0,.46,.02,0,0,0,t),e("wood",1.55,.5,.04,0,.78,-.2,-.1,0,0,t);for(let i of[-.76,.76])e("wood",.06,.98,.1,i,.49,-.2,0,0,0,t),e("wood",.06,.62,.42,i,.31,.02,0,0,0,t)},altar(n,e){let{b:t,c:i}=n;t("stone",1.6,.92,.68,0,.46,0,0,0,0,[.8,.8,.8]),t("stone",1.7,.09,.78,0,.965,0,0,0,0,[1.1,1.1,1.1]),t("cloth",.7,.012,.8,0,1.015,0,0,0,0,[.35,.07,.06]),t("cloth",.7,.45,.012,0,.8,.398,0,0,0,[.35,.07,.06]);for(let s of[-.66,.66])i("steel",.05,.07,.05,s,1.035,-.15),i("steel",.014,.014,.3,s,1.18,-.15),i("plain",.025,.028,.16,s,1.4,-.15,0,0,[.6,.54,.42]);t("wood",.05,.7,.05,0,1.36,-.28,0,0,0,[.4,.35,.3]),t("wood",.38,.05,.05,0,1.52,-.28,0,0,0,[.4,.35,.3]),e()<.7&&Yu(n,.3,1.11,.05,e()-.5)},ossuary(n,e){let{b:t}=n;for(let i of[-.86,.86])t("stone",.1,2,.48,i,1,0,0,0,0,[.8,.8,.8]);for(let i=0;i<4;i++){let s=.05+i*.62;if(t("stone",1.8,.1,.5,0,s,0,0,0,0,[.8,.8,.8]),i<3)for(let r=0;r<7;r++)e()<.82&&Yu(n,-.7+r*.232,s+.17,.06+e()*.06,(e()-.5)*.9)}t("stone",1.8,2,.04,0,1,-.23,0,0,0,[.45,.45,.45])},statue(n,e){let{b:t}=n,i=[1.1,1.1,1.12];t("stone",.72,.5,.72,0,.25,0,0,0,0,[.8,.8,.8]),n.g("stone",new Pr([[.3,0],[.27,.1],[.2,.55],[.17,.85],[.21,1.08],[.19,1.2],[.07,1.28]].map(r=>new Ie(...r)),18),0,.5,0);let s=new Xt(.115,14,10);s.scale(1,1.2,1.05),n.g("stone",s,0,1.86,.05,.35);{let r=new Xt(.16,14,10,0,6.3,0,1.7);r.scale(1,1.15,1.1),n.g("stone",r,0,1.85,-.01,-.45)}for(let r of[-1,1])n.c("stone",.042,.055,.36,r*.17,1.5,.06,-.5,r*.25,i),n.c("stone",.03,.042,.27,r*.085,1.42,.2,.75,r*.55,i)}};function V0(n,e){let t=new kt,i=new vs,{N:s,g:r}=n,o=(E,A)=>E<0||A<0||E>=s||A>=s?0:r[A*s+E],a={group:t,doors:[],items:[],nodes:[],L:n},l=n.theme,c=Gs[l],h={hospic:"paint",sklep:"brick",tovarna:"concrete",stoka:"brick",krypta:"stone"}[l],u=E=>{let A=n.roomAt[E];if(l!=="hospic")return A<0?h:l==="tovarna"?{ward:"brick",storage:"brick",bath:"tile",office:"paint"}[n.rooms[A].kind]||h:l==="sklep"&&n.rooms[A].kind==="tech"?"concrete":h;if(A<0)return"paint";let d=n.rooms[A].kind;return{bath:"tile",surgery:"tile",morgue:"tile",tech:"concrete",storage:"concrete"}[d]||"paint"},p=E=>{let A=n.roomAt[E];return l!=="hospic"?{sklep:"concrete",tovarna:A<0||n.rooms[A].kind==="ward"?"tread":"concrete",stoka:"concrete",krypta:"stone"}[l]:A>=0&&["tech","storage","morgue"].includes(n.rooms[A].kind)?"concrete":"floor"},m={hospic:[1,1,1],sklep:[.9,.82,.74],tovarna:[.95,.93,.88],stoka:[.8,.95,.76],krypta:[.86,.88,.95]}[l],x=n.mod==="red"?m.map((E,A)=>E*[1,.92,.88][A]):m,g={sklep:"wood",tovarna:"concrete",stoka:"brick",krypta:"stone"}[l];for(let E=0;E<s;E++)for(let A=0;A<s;A++){let d=E*s+A,b=r[d];if(b===0)continue;let _=A*2.2,v=E*2.2,w=_+2.2,S=v+2.2,C=b===4,D=(G,j)=>[G,j];i.quad(C?"steel":p(d),[_,0,S],[w,0,S],[w,0,v],[_,0,v],[0,1,0],[D(_,-S),D(w,-S),D(w,-v),D(_,-v)],C?[.35,.35,.35]:x),i.quad(C?"steel":g||(b===2||n.roomAt[d]>=0&&u(d)!=="concrete"?"ceil":"concrete"),[_,2.9,v],[w,2.9,v],[w,2.9,S],[_,2.9,S],[0,-1,0],[D(_,v),D(w,v),D(w,S),D(_,S)],g?x.map(G=>G*.72):x);let k=C?"steel":b===3?h:u(d),U=[o(A+1,E),o(A,E+1),o(A-1,E),o(A,E-1)],F=[[[w,v],[w,S],[-1,0,0]],[[w,S],[_,S],[0,0,-1]],[[_,S],[_,v],[1,0,0]],[[_,v],[w,v],[0,0,1]]],W=l==="stoka"||l==="krypta"||k==="brick"?null:k==="paint"?"wood":k==="concrete"?null:"metal";U.forEach((G,j)=>{if(G!==0)return;let[X,re,he]=F[j],K=j%2?X[0]:X[1],me=j%2?re[0]:re[1];i.quad(k,[X[0],0,X[1]],[re[0],0,re[1]],[re[0],2.9,re[1]],[X[0],2.9,X[1]],he,[D(K,0),D(me,0),D(me,2.9),D(K,2.9)],C?[.5,.5,.5]:x);let fe=(X[0]+re[0])/2+he[0]*.012,Te=(X[1]+re[1])/2+he[2]*.012,de=j%2?0:Math.PI/2;if(W&&!C&&i.geo(W,mt(2.2,.11,.024),Et(fe,.055,Te,0,de),[.45,.42,.4]),b===2&&j<2&&l!=="krypta"&&(i.geo("metal",ys(.045,.045,2.2,10,!0),Et(fe+he[0]*.1,2.9-.16,Te+he[2]*.1,j%2?0:Math.PI/2,0,j%2?Math.PI/2:0),[.9,.8,.7]),i.geo("steel",ys(.022,.022,2.2,8,!0),Et(fe+he[0]*.06,2.9-.29,Te+he[2]*.06,j%2?0:Math.PI/2,0,j%2?Math.PI/2:0),[.5,.4,.35]),(A+E)%2&&i.geo("steel",mt(.03,.26,.16),Et(fe+he[0]*.06,2.9-.2,Te+he[2]*.06,0,de+Math.PI/2))),b===2&&j<2&&(l==="tovarna"||l==="stoka")){let qe=l==="stoka"?.42:2.35,At=l==="stoka"?.11:.1;i.geo("metal",ys(At,At,2.2,14,!0),Et(fe+he[0]*.12,qe,Te+he[2]*.12,j%2?0:Math.PI/2,0,j%2?Math.PI/2:0),l==="stoka"?[.5,.62,.5]:[.9,.55,.35]),(A*3+E)%3===0&&i.geo("metal",ys(At+.035,At+.035,.05,14),Et(fe+he[0]*.12,qe,Te+he[2]*.12,j%2?0:Math.PI/2,0,j%2?Math.PI/2:0),[.5,.5,.45])}l==="tovarna"&&!C&&i.geo("plain",mt(2.2,.1,.01),Et(fe+he[0]*.016,1.05,Te+he[2]*.016,0,de),[.5,.36,.03]),l==="krypta"&&!C&&(A+E)%2===0&&(i.geo("stone",mt(.3,2.9,.16),Et(fe+he[0]*.07,2.9/2,Te+he[2]*.07,0,de),[.75,.75,.78]),i.geo("stone",mt(.4,.16,.2),Et(fe+he[0]*.09,2.35,Te+he[2]*.09,0,de),[.9,.9,.92]),i.geo("stone",mt(.4,.3,.2),Et(fe+he[0]*.09,.15,Te+he[2]*.09,0,de),[.8,.8,.82])),l==="hospic"&&b===2&&(A*7+E*3)%5===0&&i.geo("wood",mt(2.2,.14,.035),Et(fe+he[0]*.02,.95,Te+he[2]*.02,0,de),[.8,.8,.8])})}if(l!=="hospic"&&l!=="stoka"){let[E,A,d,b]={sklep:["wood",.16,.2,[.5,.42,.34]],tovarna:["metal",.14,.24,[.45,.42,.4]],krypta:["stone",.3,.2,[.75,.75,.78]]}[l],_=(v,w,S,C)=>i.geo(E,mt(Math.max(A,S-v),d,Math.max(A,C-w)),Et((v+S)/2,2.9-d/2+.01,(w+C)/2),b);for(let v of n.rooms){let w=l==="krypta"?2:1;if(v.w<=v.h)for(let S=v.y+(v.i?1:2);S<v.y+v.h;S+=w)_(v.x*2.2,S*2.2,(v.x+v.w)*2.2,S*2.2);else for(let S=v.x+1;S<v.x+v.w;S+=w)_(S*2.2,(v.y+(v.i?0:1))*2.2,S*2.2,(v.y+v.h)*2.2)}for(let v=1;v<s-1;v++)for(let w=1;w<s-1;w++)r[v*s+w]===2&&(w+v)%2===0&&(o(w-1,v)===0&&o(w+1,v)===0?_(w*2.2,(v+.5)*2.2,(w+1)*2.2,(v+.5)*2.2):o(w,v-1)===0&&o(w,v+1)===0&&_((w+.5)*2.2,v*2.2,(w+.5)*2.2,(v+1)*2.2))}for(let E of n.bones){let A=Et(E.x,0,E.z,0,E.a);qu((d,b,_,v,w,S=0,C=0,D=0,k)=>i.geo(d,b,A.clone().multiply(Et(_,v,w,S,C,D)),k,E),Fi(E.s))}for(let E of n.doors){let A=Et(E.wx,0,E.wz,0,E.axis===0?Math.PI/2:0),d=(k,U,F,W,G,j,X,re)=>i.geo(k,mt(U,F,W),A.clone().multiply(Et(G,j,X)),re),b=2.2/2-.55,_=h;for(let k of[-1,1])d(_,b,2.9,.28,k*(.55+b/2),2.9/2,0),d("metal",.07,2.15,.34,k*.55,1.075,0,[.5,.55,.5]);d(_,1.1,2.9-2.15,.28,0,2.15+(2.9-2.15)/2,0),d("metal",1.17,.07,.34,0,2.15,0,[.5,.55,.5]);let v=new kt;v.position.set(E.axis===0?E.wx:E.wx-.51,0,E.axis===0?E.wz+.51:E.wz);let w=E.axis===0?Math.PI/2:0,S=new vs,C=(k,U,F,W,G,j=0,X=0,re)=>S.geo(k,U,Et(F,W,G,j,0,X),re,{x:0,z:0}),D=E.metal?"metal":"wood";if(E.metal){C(D,mt(1.02,2.1,.05),.51,1.06,0);for(let k of[-.03,.03])C("steel",mt(.9,.3,.008),.51,.2,k),C("dark",mt(.3,.4,.006),.51,1.6,k)}else{C(D,mt(1.02,1.35,.045),.51,.69,0),C(D,mt(1.02,.18,.045),.51,2.02,0);for(let k of[.14,.88])C(D,mt(.28,.57,.045),k,1.645,0);for(let k of[-.026,.026])C("wood",mt(.7,.5,.01),.51,.42,k,0,0,[.8,.8,.8]);for(let k=0;k<3;k++)C("steel",ys(.006,.006,.57,6),.37+k*.14,1.645,0)}for(let k of[-.06,.06])C("steel",ys(.012,.012,.07,8),.93,1.02,k*.8,Math.PI/2),C("steel",mt(.13,.02,.02),.88,1.02,k*1.3);S.build(v,e),v.rotation.y=w,t.add(v),a.doors.push({piv:v,b0:w,a:E.open?1:0,D:E}),v.rotation.y=w+(E.open?1.75:0)}let f=E=>({b:(A,d,b,_,v,w,S,C,D,k,U)=>E(A,mt(d,b,_),v,w,S,C,D,k,U),r:(A,d,b,_,v,w,S,C,D,k,U,F)=>E(A,eb(d,b,_,v),w,S,C,D,k,U,F),c:(A,d,b,_,v,w,S,C,D,k,U)=>E(A,ys(d,b,_,U),v,w,S,C,0,D,k),g:(A,d,b,_,v,w,S,C)=>E(A,d,b,_,v,w,S,0,C)});for(let E of n.props){let A=Fi(E.s);if(E.mv){let b=E.o=new kt,_=new kt,v=(w,S)=>{let C=new vs;B0[w](f((D,k,U,F,W,G=0,j=0,X=0,re)=>C.geo(D,k,Et(U,F,W,G,j,X),re,{x:0,z:0})),A),C.build(S,e)};A()<.3&&E.tilt&&(_.matrixAutoUpdate=!1,_.matrix.copy(Et(0,.2,0,-Math.PI/2,A()*3))),v(E.type,_),b.add(_),E.body&&(E.bo=new kt,v("body",E.bo),b.add(E.bo)),b.position.set(E.x,0,E.z),b.rotation.y=E.ry,t.add(b);continue}let d=Et(E.x,0,E.z,0,E.ry);B0[E.type](f((b,_,v,w,S,C=0,D=0,k=0,U)=>i.geo(b,_,d.clone().multiply(Et(v,w,S,C,D,k)),U,E)),A)}{let E={},A=a.flaps=[];for(let d of n.props)for(let[b,_,v,w,S,C]of nb(d))(E[b]||=[]).push({k:b,p:d,x:_,y:v,z:w,rot:S,sl:C||0,base:Et(d.x,0,d.z,0,d.ry)});for(let d in E){let b=new vs,[_,v]=tb[d],w=new kt;v((C,D,k,U,F)=>b.geo(_,C,Et(D,k,U),F,{x:0,z:0})),b.build(w,e);let S=new Zi(w.children[0].geometry,e[_],E[d].length);S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,t.add(S),E[d].forEach((C,D)=>{let k=Fi(C.p.s+D*7+3)();Object.assign(C,{o:S,i:D,a:0,t:0,v:1,q:[]}),C.a=C.t=k<.16?.12+k*5:0,A.push(C),C.set=()=>{S.setMatrixAt(D,C.base.clone().multiply(Et(C.x,C.y,C.z+C.sl*C.a,0,C.rot*C.a))),S.instanceMatrix.needsUpdate=!0},C.set()})}a.flap=(d,b,_)=>{let v=A.filter(w=>w.p===d);for(let w of _===void 0?v:[v[_%v.length]])w&&(w.q=b.map(S=>[...S]));return v.length},a.stepFlaps=d=>{for(let b of A){if(!b.q.length)continue;let[_,v]=b.q[0];if(v<0){(b.q[0][1]+=d)>=0&&b.q.shift();continue}let w=_-b.a,S=v*d;Math.abs(w)<=S?(b.a=_,b.q.shift()):b.a+=Math.sign(w)*S,b.set()}},a.bones=(d,b,_,v)=>{let w=new vs,S=new kt;return qu((C,D,k,U,F,W=0,G=0,j=0,X)=>w.geo(C,D,Et(k,U,F,W,G,j),X,{x:0,z:0}),Fi(v)),w.build(S,e),S.position.set(d,0,b),S.rotation.y=_,t.add(S),S}}{let E=n.elev,A=E.z+2.2/2;for(let d of[-1,1])i.geo("steel",mt(.4,2.9,.3),Et(E.x+d*.9,2.9/2,A+.02),[.6,.6,.6]),i.geo("steel",mt(.36,2.3,.06),Et(E.x+d*.85,1.15,A-.16)),i.geo("steel",ys(.02,.02,2.2-.3,8),Et(E.x+d*1.02,1,E.z,Math.PI/2));i.geo("steel",mt(2.2,2.9-2.3,.3),Et(E.x,2.3+(2.9-2.3)/2,A+.02),[.6,.6,.6]),a.sign=ju("V\xDDTAH","#7dffb0"),a.sign.position.set(E.x,2.55,A+.185),t.add(a.sign)}i.build(t,e);let y=n.lamps.length,M=new Zi(new Wt(1.15,.035,.07),new fn,y),P=new Zi(new Wt(1.25,.05,.2),e.steel.clone(),y);P.material.vertexColors=!1,n.lamps.forEach((E,A)=>{let d=E.ax?0:Math.PI/2,b=!E.elev&&(l==="sklep"||l==="krypta"||l==="stoka"),_=new H(b?.085:1,b?3:1,b?1.4:1);b&&(E.y=2.9-.34),M.setMatrixAt(A,Et(E.x,b?2.9-.3:2.9-.085,E.z,0,d).scale(_)),P.setMatrixAt(A,Et(E.x,b?2.9-.13:2.9-.035,E.z,0,d).scale(b?new H(.02,4.6,.12):_)),M.setColorAt(A,new Ge(0,0,0))}),M.frustumCulled=P.frustumCulled=!1,t.add(M,P),a.tube=M;let R=new ti(1,1);for(let E of n.decals){let A=new Mt(R,e.blood[E.w>=0?2+(E.k&1):E.k&1]);if(E.w<0)A.rotation.set(-Math.PI/2,0,E.a),A.position.set(E.x,.006,E.z);else{let[d,b]=tn[E.w];A.position.set(E.x+d*(2.2/2-.012),E.oy,E.z+b*(2.2/2-.012)),A.rotation.y=Math.atan2(-d,-b)}A.scale.setScalar(E.s),A.receiveShadow=!0,A.renderOrder=1,t.add(A)}if(n.mod==="flood"){let E=new Mt(new ti(s*2.2,s*2.2),new zt({color:725520,roughness:.05,metalness:.2,transparent:!0,opacity:.72,normalMap:e.concrete.normalMap.clone(),normalScale:new Ie(.35,.35)}));E.material.normalMap.repeat.set(s,s),E.material.normalMap.needsUpdate=!0,E.rotation.x=-Math.PI/2,E.position.set(s*2.2/2,.07,s*2.2/2),E.receiveShadow=!0,t.add(E),a.water=E}for(let E of n.items){let A=$u(E.type,e);A.position.set(E.x,E.y,E.z),A.rotation.y=E.ry,t.add(A),a.items.push(A)}for(let E of n.nodes){let A=ib(E.type,e,n);A.position.set(E.x,0,E.z),A.rotation.y=E.ry,t.add(A),a.nodes.push(A)}return t.traverse(E=>{E.isMesh&&!E.matrixAutoUpdate&&E.updateMatrix()}),a.dispose=()=>{t.traverse(E=>{E.geometry&&E.geometry!==R&&E.geometry.dispose()}),t.removeFromParent()},a}function ju(n,e,t=.7){let i=document.createElement("canvas");i.width=256,i.height=64;let s=i.getContext("2d");s.font="600 44px Bahnschrift, Arial Narrow, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle=e,s.fillText(n,128,34);let r=new Ns(i);return r.colorSpace=vn,new Mt(new ti(t,t/4),new fn({map:r,transparent:!0,depthWrite:!1}))}var qt=(n,e,t=0,i=0,s=0,r=0,o=0,a=0)=>{let l=new Mt(n,e);return l.position.set(t,i,s),l.rotation.set(r,o,a),l.castShadow=l.receiveShadow=!0,l},bn=(n,e=.5,t=0,i=0,s=1)=>new zt({color:n,roughness:e,metalness:t,emissive:i,emissiveIntensity:s});function $u(n){let e=new kt,t=(s,r,o,a=0,l=14)=>{let c=qt(new It(s,s,r,l),o,0,a,0);return e.add(c),c},i=s=>e.children.forEach(r=>{let o=r.position.y;r.position.set(o,s,0),r.rotation.z=Math.PI/2});if(n==="fuse"&&(t(.045,.16,bn(14208432,.3,0,16752688,.12)),t(.05,.04,bn(11563066,.25,.9),.09),t(.05,.04,bn(11563066,.25,.9),-.09),i(.05)),n==="battery")for(let s of[-.03,.03]){let r=qt(new It(.022,.022,.09,12),bn(1845792,.4,.3,2162528,.04),0,.024,s,0,0,Math.PI/2),o=qt(new It(.0225,.0225,.03,12),bn(12615728,.3,.8),.035,.024,s,0,0,Math.PI/2);e.add(r,o)}if(n==="medkit"&&e.add(qt(new ta(.3,.11,.2,3,.02),bn(12170404,.5),0,.055,0),qt(new Wt(.11,.004,.035),bn(10490896,.5,0,16719888,.15),0,.112,0),qt(new Wt(.035,.004,.11),bn(10490896,.5,0,16719888,.15),0,.112,0)),n==="flare"&&(t(.018,.2,bn(10230290,.55,0,16719888,.1)),t(.02,.03,bn(2236962,.6),.11),i(.02)),n==="bottle"){let s=new zt({color:2047270,roughness:.08,transparent:!0,opacity:.75});e.add(qt(new Pr([[0,0],[.036,0],[.038,.02],[.038,.15],[.014,.2],[.014,.26],[.017,.265]].map(r=>new Ie(...r)),16),s))}return n==="file"&&e.add(qt(new Wt(.23,.015,.31),bn(9072450,.8,0,16760928,.035),0,.008,0),qt(new Wt(.21,.012,.29),bn(12103834,.9),.01,.02,.005,0,.06)),e}function ib(n,e,t){let i=new kt,s=r=>{let o=e[r].clone();return o.vertexColors=!1,o};if(n==="panel"){i.add(qt(new Wt(.9,1.2,.16),s("metal"),0,1.4,0)),i.add(qt(new Wt(.74,1,.02),bn(1315855,.7),0,1.4,.075)),i.slots=[];for(let r=0;r<t.need;r++){let o=-.24+r%3*.24,a=1.62-(r/3|0)*.36;i.add(qt(new Wt(.13,.24,.03),s("steel"),o,a,.09));let l=qt(new It(.035,.035,.18,12),bn(14208432,.3,0,16752688,1.6),o,a,.13);l.visible=!1,i.add(l),i.slots.push(l)}}if(n==="valve"){i.add(qt(new It(.09,.09,2.9,14),s("metal"),0,2.9/2,0)),i.add(qt(new It(.12,.12,.12,14),s("steel"),0,1.25,0)),i.add(qt(new It(.03,.03,.22,10),s("steel"),0,1.25,.12,Math.PI/2));let r=new kt,o=bn(9182226,.45,.4,16719888,.06);r.add(qt(new Sn(.17,.018,10,28),o));for(let a=0;a<3;a++)r.add(qt(new It(.011,.011,.33,8),o,0,0,0,0,0,a*Math.PI/3));r.position.set(0,1.25,.22),i.add(r),i.wheel=r}if(n==="pump"){let r=s("metal"),o=s("steel"),a=(p,m,x,g,f,y,M=r)=>i.add(qt(new Wt(p,m,x),M,g,f,y)),l=(p,m,x,g,f,y=0,M=r)=>i.add(qt(new It(p,p,m,20),M,x,g,f,0,0,y));a(1.1,.1,.58,0,.05,0),l(.22,.5,-.2,.4,0,Math.PI/2),l(.26,.16,.2,.4,0,Math.PI/2,o),l(.08,2.9,.42,2.9/2,-.12),a(.3,.5,.2,-.2,.9,-.12);let c=new kt,h=bn(9182226,.45,.4,16719888,.1);c.add(qt(new It(.013,.013,.38,8),o,0,.19,0),qt(new Xt(.036,12,10),h,0,.39,0)),c.position.set(-.2,.92,.02),i.add(c);let u=qt(new Xt(.028,10,8),new fn,-.2,1.2,-.02);i.add(u),i.anim=p=>{c.rotation.x=-.5+1.9*p,p>.5?u.material.color.setRGB(.2,3,.4):u.material.color.setRGB(2.2,.12,.06)},i.anim(0)}if(n==="coffin"){let r=s("wood");r.color.setRGB(.5,.4,.34);let o=(m,x,g,f,y,M,P,R=r)=>m.add(qt(new Wt(x,g,f),R,y,M,P)),a=s("stone");for(let m of[-.7,.7])o(i,.16,.18,.62,m,.09,0,a);o(i,1.96,.04,.6,0,.2,0);for(let m of[-.3,.3])o(i,1.96,.4,.04,0,.4,m);for(let m of[-.97,.97])o(i,.04,.4,.6,m,.4,0);let l=new vs,c=new kt;qu((m,x,g,f,y,M=0,P=0,R=0,E)=>l.geo(m,x,Et(g,f,y,M,P,R),E,{x:0,z:0}),Fi(t.seed+5)),l.build(c,e),c.scale.set(.95,.9,.42),c.position.y=.22,i.add(c);let h=new kt,u=bn(7999242,.35,0,16719888,.12),p=s("steel");o(h,2.02,.05,.66,0,0,0),o(h,1.5,.03,.4,0,.035,0),o(h,.06,.02,.34,.1,.06,0,p),o(h,.5,.02,.06,.1,.06,0,p);for(let m of[-.6,.75])h.add(qt(new It(.05,.055,.02,14),u,m,-.03,.335,Math.PI/2));h.position.y=.63,i.add(h),i.anim=m=>{h.position.set(.16*m,.63-.3*Math.max(0,m*1.6-.6),.5*m),h.rotation.set(.95*Math.max(0,m*1.6-.6),-.12*m,0)}}if(n==="candle"){let r=bn(12101768,.6,0,16744496,.05);i.fl=[];for(let a=0;a<7;a++){let l=a*2.4,c=a?.1+a*.028:0,h=.12+a*37%11*.017,u=Math.cos(l)*c,p=Math.sin(l)*c;i.add(qt(new It(.026,.031,h,10),r,u,h/2,p));let m=new Mt(new Xt(.013,8,8),new fn({color:new Ge(9,4.2,1.2)}));m.scale.y=2.3,m.position.set(u,h+.035,p),m.visible=!1,i.add(m),i.fl.push(m)}let o=new Mt(new Lo(.5,.53,40),new zt({color:4851974,roughness:.3,side:2}));o.rotation.x=-Math.PI/2,o.position.y=.008,i.add(o)}return i}function Zu(n,e,t,i,s){let r=Math.ceil((i[0]-t[0])/s)+1,o=Math.ceil((i[1]-t[1])/s)+1,a=Math.ceil((i[2]-t[2])/s)+1,l=new Float32Array(r*o*a).fill(9),c=(g,f,y)=>{let M=Math.max(y-Math.abs(g-f),0)/y;return Math.min(g,f)-M*M*y*.25};for(let g of n){let[f,y,M]=g.a,[P,R,E]=g.b,A=Math.max(g.ra,g.rb)*(g.sz>1?g.sz:1)+.1,d=P-f,b=R-y,_=E-M,v=d*d+b*b+_*_||1e-9,w=[Math.min(f,P)-A,Math.min(y,R)-A,Math.min(M,E)-A],S=[Math.max(f,P)+A,Math.max(y,R)+A,Math.max(M,E)+A],C=(D,k,U)=>Math.max(0,Math.min(U-1,Math.round((D-t[k])/s)));for(let D=C(w[2],2,a);D<=C(S[2],2,a);D++)for(let k=C(w[1],1,o);k<=C(S[1],1,o);k++)for(let U=C(w[0],0,r);U<=C(S[0],0,r);U++){let F=t[0]+U*s-f,W=t[1]+k*s-y,G=t[2]+D*s-M,j=Math.max(0,Math.min(1,(F*d+W*b+G*_)/v)),X=F-d*j,re=W-b*j,he=(G-_*j)/(g.sz||1),K=(Math.sqrt(X*X+re*re+he*he)-(g.ra+(g.rb-g.ra)*j))*(g.sz<1?g.sz:1),me=(D*o+k)*r+U;l[me]=c(l[me],K,g.k||.05)}}for(let g of e){let f=g.r*1.6+.05;for(let y=0;y<a;y++){let M=t[2]+y*s-g.p[2];if(!(Math.abs(M)>f))for(let P=0;P<o;P++){let R=t[1]+P*s-g.p[1];if(!(Math.abs(R)>f*1.6))for(let E=0;E<r;E++){let A=t[0]+E*s-g.p[0];if(Math.abs(A)>f*1.6)continue;let d=(y*o+P)*r+E,b=Math.hypot(A/(g.sx||1),R/(g.sy||1),M)-g.r;l[d]=-c(-l[d],b,.02)}}}}let h=[],u=new Int32Array(r*o*a).fill(-1),p=[],m=(g,f,y)=>(y*o+f)*r+g;for(let g=0;g<a-1;g++)for(let f=0;f<o-1;f++)for(let y=0;y<r-1;y++){let M=0;for(let d=0;d<8;d++)l[m(y+(d&1),f+(d>>1&1),g+(d>>2))]<0&&(M|=1<<d);if(!M||M===255)continue;let P=0,R=0,E=0,A=0;for(let d=0;d<8;d++)for(let b of[1,2,4]){if(d&b)continue;let _=d|b;if((M>>d&1)===(M>>_&1))continue;let v=l[m(y+(d&1),f+(d>>1&1),g+(d>>2))],w=l[m(y+(_&1),f+(_>>1&1),g+(_>>2))],S=v/(v-w);P+=(d&1)+(b===1?S:0),R+=(d>>1&1)+(b===2?S:0),E+=(d>>2)+(b===4?S:0),A++}u[m(y,f,g)]=h.length/3,h.push(t[0]+(y+P/A)*s,t[1]+(f+R/A)*s,t[2]+(g+E/A)*s)}let x=(g,f,y,M,P)=>{g<0||f<0||y<0||M<0||(P?p.push(g,f,y,g,y,M):p.push(g,y,f,g,M,y))};for(let g=1;g<a-1;g++)for(let f=1;f<o-1;f++)for(let y=1;y<r-1;y++){let M=l[m(y,f,g)]<0;M!==l[m(y+1,f,g)]<0&&x(u[m(y,f-1,g-1)],u[m(y,f,g-1)],u[m(y,f,g)],u[m(y,f-1,g)],M),M!==l[m(y,f+1,g)]<0&&x(u[m(y-1,f,g-1)],u[m(y-1,f,g)],u[m(y,f,g)],u[m(y,f,g-1)],M),M!==l[m(y,f,g+1)]<0&&x(u[m(y-1,f-1,g)],u[m(y,f-1,g)],u[m(y,f,g)],u[m(y-1,f,g)],M)}return{P:h,I:p}}var sb={listener:{h:2.12,sh:.2,arm:1.02,leg:1.02,th:.78,head:.105,chest:.135,belly:.085,hand:.2,neck:.16,ribs:1,col:[.5,.41,.35],rough:.42,bump:1},doll:{h:1.72,sh:.165,arm:.68,leg:.8,th:.85,head:.105,chest:.105,belly:.08,hand:.12,neck:.1,skirt:1,col:[.68,.64,.58],rough:.2,bump:.12,por:1},crawler:{h:1.7,sh:.19,arm:.92,leg:.9,th:.68,head:.1,chest:.125,belly:.07,hand:.19,neck:.14,ribs:1,col:[.3,.29,.29],rough:.3,bump:1.2},moth:{h:2,sh:.18,arm:1.05,leg:.85,th:.6,head:.095,chest:.12,belly:.07,hand:.24,neck:.13,ribs:1,col:[.15,.145,.16],rough:.6,bump:1.4},orderly:{h:2.18,sh:.3,arm:.92,leg:.98,th:1.6,head:.15,chest:.23,belly:.24,hand:.14,neck:.1,sack:1,col:[.42,.34,.28],rough:.6,bump:.7},shy:{h:1.2,sh:.125,arm:.66,leg:.5,th:.62,head:.118,chest:.09,belly:.082,hand:.15,neck:.05,ribs:1,col:[.56,.5,.46],rough:.38,bump:.8},guest:{h:2.04,sh:.165,arm:.98,leg:.98,th:.66,head:.118,chest:.115,belly:.075,hand:.2,neck:.17,skirt:1,col:[.5,.48,.47],rough:.5,bump:.6},corpse:{h:1.75,sh:.172,arm:.72,leg:.86,th:.8,head:.106,chest:.118,belly:.076,hand:.13,neck:.1,ribs:1,col:[.47,.5,.44],rough:.5,bump:.5},human:{h:1.78,sh:.19,arm:.7,leg:.86,th:1.2,head:.108,chest:.15,belly:.13,hand:.11,neck:.09,cloth:1,col:[.4,.3,.24],rough:.75,bump:.5}},G0={};function rb(n){let e=sb[n],t=[],i=[],s=[],r=(S,C,D,k,U)=>(t.push({n:S,p:C,x:D,y:k,z:U}),S),o=(S,C,D,k,U=k,F,W)=>i.push({bone:S,a:C,b:D,ra:k,rb:U,k:F,sz:W}),a=S=>{S(1,"L"),S(-1,"R")},l=e.leg+.06,c=e.h-l-e.neck-e.head*2.4,h=l+c*.62,u=l+c*.95,p=l+c+0,m=p+e.neck,x=e.th,g=e.head;if(r("hips",null,0,l,0),r("spine","hips",0,l+c*.3,0),r("chest","spine",0,h,-.01),r("neck","chest",0,p,-.01),r("head","neck",0,m,.02),o("hips",[-.07*Math.sqrt(x),l,0],[.07*Math.sqrt(x),l,0],e.belly*1.05),o("spine",[0,l+.04,0],[0,h-.06,0],e.belly,e.belly*.95,.08),o("chest",[0,h,0],[0,u-.05,-.01],e.chest,e.chest*.9,.09,.8),a(S=>o("chest",[S*e.chest*.45,h+.02,0],[S*e.sh*.7,u-.04,-.01],e.chest*.72,e.chest*.55,.06,.85)),e.ribs)for(let S=0;S<5;S++)a(C=>{let D=h-.09+S*.052,k=e.chest*(1.12-S*.03);o("chest",[C*k*1.02,D+.02,-.02],[C*k*.55,D-.012,e.chest*.86],.0095,.0095,.022)});if(e.ribs)for(let S=0;S<9;S++)o(S<4?"spine":"chest",[0,l+.06+S*c*.1,-e.belly*(S<4?1:1.25)],[0,l+.075+S*c*.1,-e.belly*(S<4?1.15:1.45)],.013,.01,.025);a(S=>o("chest",[S*.03,u+.01,.05],[S*e.sh,u+.015,0],.017*Math.sqrt(x),.02*Math.sqrt(x),.04)),o("neck",[0,u-.02,-.02],[0,m+.02,.01],.044*Math.sqrt(x)+(e.sack?.06:0),.038*Math.sqrt(x)+(e.sack?.05:0),.05);let f=m+g*1.05,y=.035;if(o("head",[0,f+g*.15,y-g*.12],[0,f+g*.1,y+g*.06],g*.95,g*.86,.04),o("head",[0,f-g*.5,y+g*.2],[0,f-g*.85,y+g*.42],g*.6,g*.42,.05),e.sack||(a(S=>o("head",[S*g*.55,f-g*.12,y+g*.62],[S*g*.75,f-g*.02,y+g*.2],g*.16,g*.14,.035)),o("head",[0,f+g*.12,y+g*.84],[0,f-g*.22,y+g*1.02],g*.09,g*.15,.03),a(S=>o("head",[S*g*.12,f+g*.22,y+g*.82],[S*g*.62,f+g*.2,y+g*.66],g*.12,g*.1,.03))),n==="listener")s.push({p:[0,f-g*.62,y+g*1],r:g*.42,sx:.85,sy:1.75}),a(S=>s.push({p:[S*g*.36,f+g*.04,y+g*1.06],r:g*.16,sx:1.2})),a(S=>o("head",[S*g*.92,f+g*.25,y-g*.1],[S*g*1.35,f+g*.75,y-g*.5],g*.2,g*.1,.03,.5));else if(n==="guest"){a(S=>s.push({p:[S*g*.39,f+g*.1,y+g*.95],r:g*.27,sx:1,sy:1.15}));for(let S=-4;S<=4;S++)s.push({p:[S*g*.15,f-g*.62+S*S*g*.021,y+g*(.98-S*S*.022)],r:g*.13,sx:1.1,sy:.75})}else n==="shy"?(a(S=>s.push({p:[S*g*.42,f+g*.02,y+g*.93],r:g*.3})),s.push({p:[0,f-g*.72,y+g*.98],r:g*.13,sx:1.2})):!e.sack&&n!=="human"?(a(S=>s.push({p:[S*g*.37,f+g*.02,y+g*.95],r:g*(n==="doll"?.2:.25),sx:1.1})),s.push({p:[0,f-g*.68,y+g*1],r:g*(n==="doll"?.12:.27),sx:n==="doll"?2.1:1.35,sy:n==="doll"?.6:1.2})):n==="human"&&o("head",[0,f+g*.3,y-g*.15],[0,f+g*.32,y],g*1.08,g*.98,.015);if(e.sack&&(o("head",[0,f+g*.5,y-.02],[0,f-g*.8,y+.02],g*.85,g*1.12,.05),o("head",[-.05,m-.02,.02],[.05,m-.02,.02],g*.85,g*.85,.03),a(S=>s.push({p:[S*g*.4,f+g*.15,y+g*1.08],r:g*.15,sy:1.2})),s.push({p:[0,f-g*.55,y+g*1.22],r:g*.13,sx:3})),a((S,C)=>{let k=S*e.sh,U=e.arm*.48,F=e.arm-U,W=Math.sin(.5)*S,G=-Math.cos(.5),j=[k+W*U,u+G*U,0],X=[j[0]+W*F,j[1]+G*F,0],re=.036*x;r("ua"+C,"chest",k,u,0),r("la"+C,"ua"+C,...j),r("ha"+C,"la"+C,...X),o("ua"+C,[k,u,0],[k+W*.1,u+G*.1,0],re*1.45,re*1.2,.06),o("ua"+C,[k,u,0],j,re*1.1,re*.85,.04),o("la"+C,j,[j[0]+W*F*.35,j[1]+G*F*.35,0],re*.95,re*1,.03),o("la"+C,j,X,re*.95,re*.62,.03);let he=e.hand,K=-G*S,me=W*S;o("ha"+C,X,[X[0]+W*he*.4,X[1]+G*he*.4,0],.024*Math.sqrt(x),.03*Math.sqrt(x),.02,1.3);for(let qe=0;qe<4;qe++){let At=(qe-1.5)*.021*Math.sqrt(x),We=[X[0]+W*he*.42,X[1]+G*he*.42,At],xt=[X[0]+W*he*.78+(n==="human"?0:K*.012*S),X[1]+G*he*.78,At*1.3+.004],Ut=[xt[0]+W*he*.42-K*S*.015,xt[1]+G*he*.42,At*1.45+.012];o("ha"+C,We,xt,.0105,.0095,.01),o("ha"+C,xt,Ut,.0095,.0062,.008)}o("ha"+C,[X[0]+W*he*.1,X[1]+G*he*.1,.02],[X[0]+W*he*.5,X[1]+G*he*.5,.062],.012,.008,.012);let fe=S*.085*Math.max(1,Math.sqrt(x)*.95),Te=.06+e.leg*.5,de=.052*x;r("ul"+C,"hips",fe,l-.01,0),r("ll"+C,"ul"+C,fe,Te,.01),r("fo"+C,"ll"+C,fe,.07,0),o("ul"+C,[fe,l-.03,0],[fe,Te,.01],de*1.25,de*.8,.05),o("ll"+C,[fe,Te+.01,.018],[fe,Te-.02,.016],de*.85,de*.8,.03),o("ll"+C,[fe,Te,.01],[fe,Te-.14,-.012],de*.75,de*.85,.03),o("ll"+C,[fe,Te-.1,-.008],[fe,.08,0],de*.8,de*.5,.03),o("fo"+C,[fe,.05,-.03],[fe,.035,.13],.034,.026,.03),n==="human"&&o("fo"+C,[fe,.05,-.03],[fe,.045,.15],.05,.045,.03)}),e.skirt)for(let S=0;S<26;S++){let C=S/26*6.283,D=Math.cos(C),k=Math.sin(C),U=S%2?1:.88;o("hips",[D*.07,l+.1,k*.06],[D*.235*U,.3+Math.sin(S*5)*.03,k*.22*U],.034,.03,.035)}e.cloth&&(o("chest",[0,l+.05,0],[0,u-.06,-.01],.15,.16,.05,.82),a((S,C)=>{}),o("chest",[0,h-.1,-.17],[0,u-.06,-.17],.085,.085,.025));let M=n==="orderly"?.018:.0135,P=e.sh+e.arm*.55+e.hand+.08,{P:R,I:E}=Zu(i,s,[-P,-.02,-.34],[P,e.h+.22,.36],M),A=R.length/3,d=new Uint16Array(A*4),b=new Float32Array(A*4),_=new Float32Array(A*3),v=Object.fromEntries(t.map((S,C)=>[S.n,C]));for(let S=0;S<A;S++){let C=R[S*3],D=R[S*3+1],k=R[S*3+2],U=new Map;for(let X of i){let re=[X.b[0]-X.a[0],X.b[1]-X.a[1],X.b[2]-X.a[2]],he=re[0]**2+re[1]**2+re[2]**2||1e-9,K=Math.max(0,Math.min(1,((C-X.a[0])*re[0]+(D-X.a[1])*re[1]+(k-X.a[2])*re[2])/he)),me=Math.max(0,Math.hypot(C-X.a[0]-re[0]*K,D-X.a[1]-re[1]*K,k-X.a[2]-re[2]*K)-(X.ra+(X.rb-X.ra)*K)),fe=1/(me+.012)**4,Te=v[X.bone];U.get(Te)>fe||U.set(Te,fe)}let F=[...U].sort((X,re)=>re[1]-X[1]).slice(0,4),W=F.reduce((X,re)=>X+re[1],0);F.forEach(([X,re],he)=>{d[S*4+he]=X,b[S*4+he]=re/W});let G=[...e.col],j=1;for(let X of s){let re=Math.hypot((C-X.p[0])/(X.sx||1),(D-X.p[1])/(X.sy||1),k-X.p[2])/X.r;if(re<1.75){let he=Math.max(0,Math.min(1,(re-.95)/.7));j*=.03+.97*he,n!=="doll"&&n!=="orderly"&&(G[1]*=.6+.4*he,G[2]*=.55+.45*he)}}if(e.skirt&&D<u+0&&D>.28&&Math.abs(C)<.3+0&&[...U.keys()].length&&!/^[lhu][ae]/.test(t[F[0][0]].n)&&!/a[LR]/.test(t[F[0][0]].n)&&(G=[.36,.34,.29],Math.sin(C*19+D*7)*Math.sin(D*13-C*5)>.45&&(G=[.2,.05,.035])),e.sack){let X=t[F[0][0]].n;X==="head"||X==="neck"?G=[.3,.25,.17]:k>.02&&D>.5&&D<u&&Math.abs(C)<.33&&!/a[LR]|h[a]/.test(X)?(G=[.36,.35,.31],Math.sin(C*11+1)*Math.sin(D*7)+Math.sin(C*23+D*17)*.3>.3&&(G=[.2,.03,.02])):/^ul|^ll|^fo|hips/.test(X)?G=[.1,.1,.11]:/^ua|chest|spine/.test(X)&&(G=[.24,.27,.26])}if(e.cloth){let X=t[F[0][0]].n;X==="head"?(D>f+g*.12||k<y)&&(G=[.05,.05,.055]):/^h/.test(X)&&X!=="hips"?G=[.06,.055,.05]:/^fo/.test(X)?G=[.04,.035,.03]:/^ul|^ll|hips/.test(X)?G=[.09,.1,.12]:G=[-1,-1,-1]}if(n==="listener"||n==="crawler"){let X=t[F[0][0]].n;/^ha/.test(X)&&(G[0]*=.5,G[1]*=.35,G[2]*=.32),X==="head"&&D<f-g*.5&&(G[0]*=.8,G[1]*=.5,G[2]*=.45)}_.set(G[0]<0?G:G.map(X=>Math.max(.006,X*X*1.05)*j),S*3)}let w=new Nt;return w.setAttribute("position",new tt(R,3)),w.setAttribute("rest",new tt(R.slice(),3)),w.setAttribute("color",new en(_,3)),w.setAttribute("skinIndex",new en(d,4)),w.setAttribute("skinWeight",new en(b,4)),w.setIndex(E),w.computeVertexNormals(),{g:w,B:t,s:e,hy:f,hr:g,hz:y,hip:l}}function ob(n,e={}){let t=new zt({vertexColors:!0,roughness:n.rough,metalness:0,...e});return t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 rest; varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=rest;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; float hB; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float nA=n3(vRest*11.),nB=n3(vRest*38.),nC=n3(vRest*130.); float vein=1.-smoothstep(.0,.06,abs(n3(vRest*vec3(15.,9.,15.)+nA*1.5)-.5));
${n.por?"float cr=1.-smoothstep(.0,.014,abs(n3(vRest*8.+nB*.25)-.5)); diffuseColor.rgb*=(.85+.2*nA)*(1.-cr*.85); hB=-cr*.004; float dA=smoothstep(.55,.8,nA); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.45,.36,.25),dA*.7);":`diffuseColor.rgb*=.5+.55*nA+.45*nB; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.55,.35,.4),vein*.55); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.012,.008),smoothstep(.72,.8,nA*.75+nB*.25)*.8); hB=(nB*.006+nC*.0016+vein*.002)*${n.bump.toFixed(2)};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(nB-.5)*.35,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1)*faceDirection;vec3 gr=sign(dt)*(dFdx(hB)*R1+dFdy(hB)*R2);normal=normalize(abs(dt)*normal-gr);}`)},t.customProgramCacheKey=()=>"skin"+(n.por?"p":n.bump),t}var es={};function Ju(n){G0[n]||=rb(n)}function sa(n,e){Ju(n);let t=G0[n],i=new kt,s={},r=t.B.map(x=>{let g=new Ar;g.name=x.n,s[x.n]=g;let f=x.p&&t.B.find(y=>y.n===x.p);return g.position.set(x.x-(f?f.x:0),x.y-(f?f.y:0),x.z-(f?f.z:0)),f&&s[x.p].add(g),g}),o=t.g;if(e){o=t.g.clone();let x=o.attributes.color,g=new Ge(e);for(let f=0;f<x.count;f++)x.getX(f)<0&&x.setXYZ(f,g.r,g.g,g.b)}let a=new So(o,es[n]||=ob(t.s,n==="moth"?{side:Bn}:{}));a.add(s.hips),a.updateMatrixWorld(!0),a.bind(new wo(r)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a);let l=s.head,c=t.B.find(x=>x.n==="head"),h=(x,g,f,y,M,P=0,R=0)=>{let E=new Mt(x,g);return E.position.set(f,y-c.y,M-c.z),E.rotation.set(P,0,R),l.add(E),E},{hy:u,hr:p,hz:m}=t;if(n==="listener"||n==="crawler"){let x=es.teeth||=new zt({color:9273696,roughness:.25}),g=new Cr(p*.05,p*.3,5),f=n==="listener",y=p*(f?.32:.3),M=p*(f?.62:.28);for(let P=0;P<18;P++){let R=P/18*6.283;Math.abs(Math.sin(R))<.3||h(g,x,Math.cos(R)*y,u-p*.64+Math.sin(R)*M,m+p*(f?.84:.92)-Math.abs(Math.sin(R))*p*.1,0,R+Math.PI/2)}}if(n==="crawler"||n==="moth"||n==="orderly"){let x={crawler:[2.2,2.1,1.5],moth:[3.5,3.8,4.5],orderly:[2.2,.5,.1]}[n];i.eyes=[-1,1].map(g=>h(new Xt(p*(n==="crawler"?.1:.055),10,10),new fn({color:new Ge(...x)}),g*p*(n==="orderly"?.4:.37),u+p*(n==="orderly"?.15:.02),m+p*(n==="orderly"?1:.78)))}if(n==="guest"){let x=es.teeth||=new zt({color:9273696,roughness:.25});for(let g=-7;g<=7;g++){let f=g*.57;h(new Wt(p*.075,p*.11,p*.05),x,f*p*.15,u-p*.62+f*f*p*.021,m+p*(.9-f*f*.03),0,f*.07)}i.eyes=[-1,1].map(g=>h(new Xt(p*.045,10,10),new fn({color:new Ge(1.5,1.5,1.35)}),g*p*.39,u+p*.1,m+p*.76))}if(n==="corpse"){let x=es.thread||=new zt({color:1182216,roughness:.8}),g=es.tag||=new zt({color:10127970,roughness:.9,side:2});for(let y=0;y<9;y++){let M=new Mt(new Wt(.028,.004,.006),x);M.position.set(0,-.12+y*.022,t.s.chest*.93),s.chest.add(M)}let f=new Mt(new ti(.05,.09),g);f.position.set(0,-.04,.16),f.rotation.x=-.6,s.foR.add(f)}if(n==="shy"){let x=es.wet||=new zt({color:460294,roughness:.04,emissive:1578e3});[-1,1].forEach(g=>{h(new Xt(p*.25,16,12),x,g*p*.42,u+p*.02,m+p*.74),h(new Xt(p*.04,8,6),new fn({color:new Ge(1.1,1.05,.95)}),g*p*.42+p*.07,u+p*.12,m+p*.955)})}if(n==="doll"){let x=es.hair||=new zt({color:723208,roughness:.5,side:2});for(let f=0;f<46;f++){let y=-2.5+f/45*5,M=p*(1+f%3*.05),P=.3+f*7%5*.04,R=new It(.012,.003,P,5);R.translate(0,-P/2,0);let E=h(R,x,Math.sin(y)*M*.9,u+p*.55,m-p*.1-Math.cos(y)*M*.85);E.rotation.set(-Math.cos(y)*.12,0,Math.sin(y)*.1),E.castShadow=!0}let g=h(new Xt(p*1.06,20,12,0,6.3,0,1.35),x,0,u+p*.15,m-p*.1,-.35);g.castShadow=!0}if(n==="moth"){let x=es.shroud||=(()=>{let g=new zt({color:789518,roughness:.9,side:2});return g.userData.t={value:0},g.onBeforeCompile=f=>{f.uniforms.uT=g.userData.t,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv; float k=1.-uv.y; transformed.z+=sin(uT*2.3+k*5.+position.x*9.)*.13*k; transformed.x+=sin(uT*1.7+k*4.+position.z*7.)*.09*k;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU; float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
if(nn(vU*vec2(9.,5.))*.6+nn(vU*vec2(34.,14.))*.4+vU.y*.62<.5+pow(abs(vU.x-.5)*2.,2.)*.62+smoothstep(.82,1.,vU.y)*.4) discard;`)},g})();for(let g=0;g<9;g++){let f=g/9*6.283,y=new ti(.42,1.5,6,18);y.translate(0,-.75,.1);let M=new Mt(y,x);M.position.y=.12,M.rotation.y=f,M.rotation.x=.1,M.castShadow=!0,s[g%2?"chest":"spine"].add(M)}["ulL","ulR"].forEach(g=>s[g].scale.setScalar(.01))}if(n==="orderly"){let x=new kt,g=new zt({color:2762016,roughness:.5,metalness:.8}),f=(P,R)=>{let E=new Mt(P,g);E.position.y=R,x.add(E)};f(new It(.07,.08,.04,12),-.34),f(new Cr(.08,.07,12),-.1),f(new Sn(.05,.006,6,16),-.03);for(let P=0;P<4;P++){let R=new Mt(new It(.005,.005,.2,5),g);R.position.set(Math.cos(P*1.57)*.062,-.22,Math.sin(P*1.57)*.062),x.add(R)}let y=new Mt(new Xt(.028,10,10),new fn({color:new Ge(12,3.2,.7)}));y.scale.y=1.5,y.position.y=-.24,x.add(y);let M=new kt;M.position.set(-.07,-.12,0),M.add(x),s.haR.add(M),i.lantern=y,i.lanG=x}return i.b=s,i.type=n,i.hipY=t.hip,i.ph=Math.random()*9,i.dist=0,i.pose=0,i.crouch=0,i}var ri=.42,ab=(n,e,t)=>n+(e-n)*t;function Wr(n,e,t,i,s){let r=n.b,o=(x,g,f=0,y=0)=>r[x].rotation.set(g,f,y),a=Math.sin,l=n.type;n.dist+=i*e,n.sp=(n.sp||0)+(i-(n.sp||0))*Math.min(1,e*8);let c=Math.min(1,n.sp/3.8),h=Math.min(1,n.sp/.8),u=n.dist*(l==="orderly"?3.3:3.6-c*.9)+n.ph,p=a(t*1.6+n.ph),m=(x,g)=>{for(let[f,y]of[["L",0],["R",Math.PI]]){let M=a(u+y);o("ul"+f,-M*x-g*.15-.05*h),o("ll"+f,.06+Math.max(0,a(u+y-1.9+Math.PI))*g+.1*h),o("fo"+f,M*.2*h)}};if(l==="human"){let x=n.crouch+=((n.cr?1:0)-n.crouch)*Math.min(1,e*9),g=n.down=(n.down||0)+((n.dn?1:0)-(n.down||0))*Math.min(1,e*5);if(m((.45+.35*c)*h,(.6+.7*c)*h),x>.01)for(let y of"LR")r["ul"+y].rotation.x-=1.15*x,r["ll"+y].rotation.x+=1.9*x,r["fo"+y].rotation.x-=.75*x;n.children[0].position.y=-.36*x+Math.abs(a(u))*.03*h,o("spine",.1*c+.35*x,0,a(u)*.03*h),o("chest",.05*p*.3,a(u)*.1*h),o("neck",-.1*x),o("head",(n.pitch||0)*-.6-.2*x),o("uaL",-a(u+Math.PI)*.5*h,0,-ri),o("laL",-.3-.7*c),o("uaR",-1-(n.pitch||0)*.9,.25,ri*.7),o("laR",-.75),o("haR",.1);let f=n.sitK=(n.sitK||0)+((n.sit===1?1:0)-(n.sitK||0))*Math.min(1,e*7);if(f>.01){for(let y of"LR")r["ul"+y].rotation.x-=1.5*f,r["ll"+y].rotation.x+=1.45*f;o("laL",-.9*f),o("uaL",-.5*f,0,-ri)}n.sit===2&&(o("uaL",-.75,.1,-ri*.5),o("laL",-.55),o("uaR",-.75,-.1,ri*.5),o("laR",-.55)),n.children[0].rotation.x=-g*1.5,n.children[0].position.y+=g*.16;return}if(l==="listener"){let x=s===2?1:0;n.hunt=(n.hunt||0)+(x-(n.hunt||0))*Math.min(1,e*5);let g=n.hunt,f=a(t*23)*a(t*1.7+n.ph)>.75?a(t*61)*.22:0;m((.42+.35*c)*h,(.65+.6*c)*h),n.children[0].position.y=-.07-.06*g+Math.abs(a(u))*.04*h,o("hips",.06),o("spine",.22+.28*g+p*.02,a(u)*.06),o("chest",.2+.14*g,-a(u)*.1*h,f*.3),o("neck",.1-.1*g,a(t*.7+n.ph)*.4*(1-g),a(t*.9)*.25),o("head",-.32-.3*g+f,a(t*1.1+n.ph)*.5*(1-g),a(t*.53)*.45+f);for(let[y,M]of[["L",1],["R",-1]])o("ua"+y,-.15-1.1*g+a(u*M)*.25*h,0,M*(-ri+.12+.1*g)),o("la"+y,-.35-.5*g+a(t*2.1+M)*.06),o("ha"+y,.25+a(t*3+M)*.1,0,M*f);return}if(l==="doll"){let x=Math.floor(n.dist/.85)+(n.seed||0),g=(R,E)=>{let A=Math.sin(R*127.1+E*311.7)*43758.5;return(A-Math.floor(A))*2-1},f=n.creep?(R=>R*R*(3-2*R))(n.dist/.85%1):0,y=R=>g(x,R)+(g(x+1,R)-g(x,R))*f,M=(x%2?1:-1)*(1-2*f);if(n.pose===x&&!n.scare&&!(n.creep&&i>.01))return;n.pose=x;let P=n.near?1:0;for(let[R,E,A]of[["L",1,1],["R",-1,2]]){let d=y(A*7);o("ul"+R,-.35*d*E*M),o("ll"+R,.15+Math.abs(y(A*9))*.35),o("ua"+R,P?-1.45+y(A)*.2:-.5-y(A)*.9,0,E*(-ri+Math.abs(y(A+3))*.5)),o("la"+R,-.25-Math.abs(y(A+5))*1.2),o("ha"+R,.3*y(A+8),0,y(A+4)*.4)}o("spine",.12+y(11)*.14,y(12)*.2,y(13)*.12),o("chest",.05,y(14)*.2),o("neck",.05,y(15)*.2,y(16)*.3),o("head",-.1+y(17)*.15,y(18)*.3,y(19)*.55);return}if(l==="crawler"){let x=1-(n.stand||0);n.children[0].position.set(0,.5-n.hipY+Math.abs(a(u*1.6))*.04*h,-.35);let g=u*1.7;o("hips",1.38,a(g)*.08,a(g)*.05),o("spine",.12+p*.02,0,a(g)*.12*h),o("chest",.1,0,-a(g)*.15*h),o("neck",-.55),o("head",-.75,a(t*3.1+n.ph)*.25,a(t*7)*a(t*.9)>.6?a(t*47)*.3:a(t*.8)*.3);for(let[f,y,M]of[["L",1,0],["R",-1,Math.PI]]){let P=a(g+M)*h,R=Math.max(0,Math.cos(g+M))*h;o("ua"+f,-1.35-P*.5-R*.25,0,y*(.5+R*.15)),o("la"+f,-.25-R*.3,0,y*-.95),o("ha"+f,-.7,0,0);let E=-P,A=Math.max(0,Math.cos(g+M+Math.PI))*h;o("ul"+f,-1.75-E*.4-A*.3,0,y*.75),o("ll"+f,1.5+A*.5,0,0),o("fo"+f,.5)}return}if(l==="moth"){es.shroud.userData.t.value=t,n.children[0].position.y=.12+a(t*1.3+n.ph)*.09;let x=s===2?1:0;n.hunt=(n.hunt||0)+(x-(n.hunt||0))*Math.min(1,e*3);let g=n.hunt;o("hips",.15+.15*g),o("spine",.12,a(t*.6)*.1),o("chest",.14),o("neck",.12),o("head",-.15-.3*g+(a(t*31)*a(t*1.3)>.8?.25:0),a(t*.8)*.2,a(t*.47+n.ph)*.5);for(let[f,y]of[["L",1],["R",-1]])o("ua"+f,-.35-.95*g+a(t*1.1+y)*.12,0,y*(.05+a(t*.9+y)*.1)),o("la"+f,-.7+a(t*1.4+y)*.15),o("ha"+f,.5+a(t*2+y)*.2);return}if(l==="shy"){let x=n.fr=(n.fr||0)+((s===1||s===4?1:0)-(n.fr||0))*Math.min(1,e*14),g=a(t*47)*.035*x,f=s===3?1:0;m((.4+.6*c)*h,(.6+.9*c)*h);let y=.25+.55*x;for(let M of"LR")r["ul"+M].rotation.x-=1.1*y,r["ll"+M].rotation.x+=1.8*y,r["fo"+M].rotation.x-=.7*y;n.children[0].position.y=-.2*y+Math.abs(a(u))*.05*h,o("spine",.3+.3*x+.15*f+p*.015,g),o("chest",.22+.15*x,-a(u)*.12*h),o("neck",-.15),o("head",-.4-.15*x+g,s===0?a(t*1.9+n.ph)*a(t*.37)*.9:f?a(t*5)*.25:0,a(t*.8+n.ph)*.15+g*2);for(let[M,P]of[["L",1],["R",-1]])o("ua"+M,ab(-.7,-1.5,x)+a(u*P)*.7*h*f,0,P*(-ri-.1*x+.15)),o("la"+M,-1.7+.5*f-.3*x+g,0,P*-.35*(1-f)),o("ha"+M,.7+a(t*3.3+P)*.1);return}if(l==="corpse"){let x=n.lie||0,g=n.sitU||0,f=n.tilt=(n.tilt||0)+((s===1?1:0)-(n.tilt||0))*Math.min(1,e*1.3),y=a(t*2.3+n.ph)*a(t*.7)>.82?a(t*41)*.05:0,M=1-x;m(.3*h,.34*h),r.ulR.rotation.x*=.55,r.llR.rotation.x*=.4,r.foR.rotation.y=-.35*M,n.children[0].rotation.x=-1.5*x,n.children[0].rotation.z=a(u)*.055*h,o("spine",.16*M+.75*g,0,a(u)*.1*h),o("chest",.12*M+.55*g,a(u)*.12*h,y),o("neck",.22*M*(1-f)+.12*g,0,.3*M*(1-f)),o("head",.2*M*(1-f)-.5*g-.12*f+y,a(t*.6+n.ph)*.15*M,.5*M*(1-f)+.18*f+y);for(let[P,R]of[["L",1],["R",-1]])o("ua"+P,-.08*M+a(u*R)*.1*h-.5*g,0,R*-ri),o("la"+P,-.18*M-.3*g),o("ha"+P,.15,0,y*R);return}if(l==="guest"){let x=n.hunt=(n.hunt||0)+((s===2||s===3?1:0)-(n.hunt||0))*Math.min(1,e*6),g=n.tilt=(n.tilt||0)+((s===1?1:0)-(n.tilt||0))*Math.min(1,e*1.6),f=x*a(t*53)*.06;m((.35+.45*c)*h,(.55+.8*c)*h),n.children[0].position.y=Math.abs(a(u))*.04*h,o("spine",.03+.22*x+.1*g,0,a(u)*.06*h),o("chest",.02+.12*x,-a(u)*.1*h),o("neck",.06+.15*g,0,.25*g),o("head",.1-.4*x+f,f,.75*g+f*2);for(let[y,M]of[["L",1],["R",-1]])o("ua"+y,-1.35*x-.1*g+a(u*M)*.2*h*x,-M*.55*x,M*(-ri+.04+.12*x)),o("la"+y,-.05-.35*x-.3*g),o("ha"+y,.1+.3*x,0,f*M*3);return}if(l==="orderly"){let x=n.hunt=(n.hunt||0)+((s===2?1:0)-(n.hunt||0))*Math.min(1,e*4);m((.34+.25*c)*h,(.5+.5*c)*h),n.children[0].position.y=-.03+Math.abs(a(u))*.045*h,n.children[0].rotation.z=a(u)*.035*h,o("spine",.1+.14*x+p*.015,a(u)*.08*h),o("chest",.06,-a(u)*.1*h),o("neck",.1),o("head",.02-.1*x,s===2?0:a(t*.8+n.ph)*.5,a(t*.4)*.12),o("uaL",a(u)*.4*h-1.1*x,0,-ri+.22),o("laL",-.3-.4*x),o("uaR",-.55-.25*x,0,ri-.2),o("laR",-.75);let g=n.lanG;g&&(g.parent.rotation.set(1.3+.25*x,0,0),g.rotation.x=a(u*1)*.16*h,g.rotation.z=a(t*1.9)*.06)}}var Lc=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lb=new Lr(-1,1,1,-1,0,1),Ku=class extends Nt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},cb=new Ku,Xs=class{constructor(e){this._mesh=new Mt(cb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Dc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var W0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Xr=class n extends Lc{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ie(e.x,e.y):new Ie(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,o,{type:wn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new rn(r,o,{type:wn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new rn(r,o,{type:wn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=W0;this.highPassUniforms=$o.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ie(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$o.clone(Dc.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:Dc.vertexShader,fragmentShader:Dc.fragmentShader,premultipliedAlpha:!0,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new fn,this._fsQuad=new Xs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ie(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ie(.5,.5)},direction:{value:new Ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Xr.BlurDirectionX=new Ie(1,0);Xr.BlurDirectionY=new Ie(0,1);var Bi=4,_s=8,X0="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",kc=class{constructor(e){let t=this.r=new Ec({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=zs,t.toneMapping=ni,t.info.autoReset=!1,this.scale=1,this.q=1;let i={type:wn};this.a=new rn(4,4,{...i,samples:2,depthTexture:new vi(4,4)}),this.b=new rn(4,4,{...i,depthBuffer:!1}),this.bloom=new Xr(new Ie(4,4),.55,.75,.9),this.fog=new Xs(new on({vertexShader:X0,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},tD:{value:null},iP:{value:new ot},cW:{value:new ot},cam:{value:new H},res:{value:new Ie},t:{value:0},dens:{value:.02},pr:{value:1},ao:{value:1},sP:{value:Array.from({length:Bi},()=>new dt)},sD:{value:Array.from({length:Bi},()=>new dt)},sC:{value:Array.from({length:Bi},()=>new H)},pP:{value:Array.from({length:_s},()=>new dt)},pC:{value:Array.from({length:_s},()=>new H)}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tD; uniform mat4 iP,cW; uniform vec3 cam; uniform vec2 res; uniform float t,dens,pr,ao;
uniform vec4 sP[${Bi}],sD[${Bi}]; uniform vec3 sC[${Bi}]; uniform vec4 pP[${_s}]; uniform vec3 pC[${_s}];
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 vp(vec2 u){vec4 p=iP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return p.xyz/p.w;}
void main(){ vec3 c=texture2D(tC,vUv).rgb, P=vp(vUv); float d=length(P), j=hash(gl_FragCoord.xy+fract(t)*61.);
 if(ao>.5&&d<22.){ vec2 e=1./res; vec3 r=vp(vUv+vec2(e.x,0.))-P,l=P-vp(vUv-vec2(e.x,0.)),u=vp(vUv+vec2(0.,e.y))-P,b=P-vp(vUv-vec2(0.,e.y)); vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b)); float s=0.,R=.55/max(-P.z,.4); 
  for(int i=0;i<10;i++){float a=(float(i)+j)/10.,g=float(i)*2.4+j*6.283; vec2 o=vec2(cos(g),sin(g)*res.x/res.y)*a*R*.6; vec3 v=vp(vUv+o)-P; float q=dot(v,v); s+=max(0.,dot(N,v)-.02-.004*d)*max(0.,1.-q*1.8)/(q+.02);} c*=mix(1.,clamp(1.-s*.17,0.,1.),.95);}
 vec3 rd=normalize((cW*vec4(P,0.)).xyz); float D=min(d,26.); vec3 f=vec3(0.);
 for(int i=0;i<${Bi};i++){ if(sP[i].w<=0.)continue; float len=min(sP[i].w,16.); vec3 o=cam-sP[i].xyz; float mx=min(D,length(o)+len),st=mx/12.; float acc=0.; for(int k=0;k<12;k++){ vec3 p=o+rd*st*(float(k)+j); float l=length(p); if(l>len)continue; float ct=dot(p,sD[i].xyz)/max(l,.001); float cone=smoothstep(sD[i].w,mix(sD[i].w,1.,.75),ct); if(cone>0.){acc+=cone*cone/(1.+l*l*.35)*(.35+1.3*n3((p+sP[i].xyz)*2.2+vec3(t*.12,-t*.07,t*.05)));} } f+=sC[i]*acc*st; }
 for(int i=0;i<${_s};i++){ if(pP[i].w<=0.)continue; vec3 o=pP[i].xyz-cam; float b=dot(o,rd),h=sqrt(max(dot(o,o)-b*b,.0))+.12; f+=pC[i]*pP[i].w*(atan((D-b)/h)-atan(-b/h))/h; }
 c=c*exp(-d*dens*1.6)+f*dens; gl_FragColor=vec4(max(c,0.),1.); }`})),this.fin=new Xs(new on({vertexShader:X0,depthTest:!1,depthWrite:!1,uniforms:{tC:{value:null},t:{value:0},exp:{value:1},hurt:{value:0},fear:{value:0},fade:{value:0},lock:{value:0},asp:{value:1},gray:{value:0}},fragmentShader:`varying vec2 vUv; uniform sampler2D tC; uniform float t,exp,hurt,fear,fade,lock,asp,gray;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 aces(vec3 v){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.432951)+.238081);return clamp(b*v,0.,1.);}
void main(){ vec2 u=vUv-.5; float r2=dot(u,u); u*=1.+r2*(-.05-.04*fear); vec2 w=u+.5; w.x+=sin(w.y*24.+t*9.)*.0012*fear*fear+(h(vec2(floor(w.y*90.),floor(t*24.)))-.5)*.05*step(.93,h(vec2(floor(w.y*14.),floor(t*18.))))*hurt; vec2 o=u*(.0022+.006*fear+.012*hurt)*(r2*3.+.15);
 vec3 c=vec3(texture2D(tC,w+o).r,texture2D(tC,w).g,texture2D(tC,w-o).b)*exp; c=aces(c*1.1);
 float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,.86-gray*.8); c=mix(c*vec3(.93,1.,1.05),c*vec3(1.04,1.,.94),smoothstep(0.,.55,l));
 c*=1.-smoothstep(.12,.62,r2*(1.+.7*fear))*.85; c=mix(c,vec3(.32,.0,.0)*(l+.12),hurt*smoothstep(.02,.4,r2)); 
 c=pow(max(c,0.),vec3(1./2.2)); float g=h(gl_FragCoord.xy+fract(t*7.)*431.)-.5; c+=g*mix(.062,.02,smoothstep(0.,.6,l));
 if(lock>0.){vec2 q=(vUv-.5)*vec2(asp,1.); float s=0.; for(int i=0;i<6;i++){float y=.2-float(i)*.075; s=max(s,(1.-smoothstep(.012,.021,abs(q.y-y)))*(1.-smoothstep(.55,.585,abs(q.x))));} c*=mix(1.,s,lock);}
 gl_FragColor=vec4(c*(1.-fade),1.); }`})),this.resize()}resize(){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,1.5)*this.scale;this.r.setPixelRatio(1);let s=Math.max(4,e*i|0),r=Math.max(4,t*i|0);this.r.setSize(s,r,!1),this.a.setSize(s,r),this.b.setSize(s,r),this.bloom.setSize(s,r),this.fog.material.uniforms.res.value.set(s,r),this.fin.material.uniforms.asp.value=e/t}render(e,t,i,s){let r=this.r,o=this.fog.material.uniforms,a=this.fin.material.uniforms;r.info.reset(),r.setRenderTarget(this.a),r.clear(),r.render(e,t),o.tC.value=this.a.texture,o.tD.value=this.a.depthTexture,o.iP.value.copy(t.projectionMatrixInverse),o.cW.value.copy(t.matrixWorld),o.cam.value.setFromMatrixPosition(t.matrixWorld),o.t.value=i%100,o.ao.value=this.q,r.setRenderTarget(this.b),this.fog.render(r),this.bloom.render(r,null,this.b,s,!1),a.tC.value=this.b.texture,a.t.value=i%100,r.setRenderTarget(null),this.fin.render(r)}};var q0=`(()=>{var{sin:S,cos:a0,exp:F,PI:D,random:v,tanh:t0,min:P,max:z,abs:S0,floor:h0,tan:R0}=Math,C=D*2,s=(t,o)=>t+v()*(o-t),u=t=>new Float32Array(z(1,t*44100|0)),W=t=>typeof t=="function"?t:()=>t,b=t=>{let o=u(t);for(let r=0;r<o.length;r++)o[r]=v()*2-1;return o},n=(t,o,r=1,e=0)=>{let c=e*44100|0,l=P(o.length,t.length-c);for(let f=0;f<l;f++)t[c+f]+=o[f]*r;return t},H=(t,o)=>{for(let r=0;r<t.length;r++)t[r]*=o(r/44100);return t},g=(t,o)=>{let r=0;for(let e=0;e<t.length;e++){let c=e/44100;for(;r<o.length-2&&c>o[r+1][0];)r++;let[l,f]=o[r],[h,R]=o[r+1],k=z(0,P(1,(c-l)/(h-l||1))),d=k*k*(3-2*k);t[e]*=f+(R-f)*d}return t},d0=(t,o,r=.001)=>H(t,e=>P(1,e/r)*F(-e/o));function c0(t,o,r,e=.7){let c=W(r),l=new Float32Array(t.length),f=0,h=0,R=0,k=1/e,d=0,p=0,O=0;for(let M=0;M<t.length;M++){M&15||(R=R0(D*P(.45,z(12,c(M/44100))/44100)),d=1/(1+R*(R+k)),p=R*d,O=R*p);let A=t[M]-h,I=d*f+p*A,U=h+p*f+O*A;f=2*I-f,h=2*U-h,l[M]=o==="lp"?U:o==="bp"?I*k:t[M]-k*I-U}return l}var w=(t,o,r)=>c0(t,"lp",o,r),X=(t,o,r)=>c0(t,"hp",o,r),q=(t,o,r)=>c0(t,"bp",o,r);function a(t,o,r=0){let e=new Float32Array(t.length+(r*44100|0));for(let[c,l,f]of o){if(c>44100*.45)continue;let h=F(-1/(l*44100)),R=2*h*a0(C*c/44100),k=h*h,d=f*(1-k)*6,p=0,O=0;for(let M=0;M<e.length;M++){let A=R*p-k*O+(M<t.length?t[M]:0)*d;O=p,p=A,e[M]+=A}}return e}var i=(t=.004)=>d0(b(t*5),t,2e-4),T=(t,o,r,e=1.4)=>Array.from({length:o},(c,l)=>[t*(1+l*s(.55,.75)*e+l*l*.035)*s(.97,1.03),r/(1+l*.22)*s(.6,1.2),s(.4,1)/(1+l*.12)]);function E(t,o,r=.15,e=1){let c=u(t),l=W(o),f=W(e),h=0,R=1,k=0;for(let d=0;d<c.length;d++){let p=d/44100;if(k>0){k--;continue}if(h+=l(p)/44100*(1+(v()-.5)*r*6),h>=1){h-=1,R=.75*R+.25*s(.2,1.5);let O=R*f(p),M=s(6,22)|0;for(let A=0;A<M&&d+A<c.length;A++)c[d+A]+=O*(1-A/M)*(A&1?-.55:1)*s(.6,1);v()<r*.06&&(k=s(.004,.035)*44100)}}return c}var y=(t,o=s(0,99))=>r=>.5+.5*S(r*t+o)*a0(r*t*.617+o*2)*.7+.15*S(r*t*2.71+o*3);function N(t,{f0:o=110,jit:r=.02,rough:e=0,breath:c=.3,voice:l=1,form:f,drive:h=1,sub:R=0}){let k=u(t),d=W(o),p=W(e),O=W(c),M=W(l),A=0,I=0,U=0,$=1,x=0;for(let B=0;B<k.length;B++){let K=B/44100,V=p(K);B&63||(I=I*.9+(v()-.5)*r),A+=d(K)*(1+I)/44100,A>=1&&(A-=1,U++,$=1-V*v()*.9,R&&U&1&&($*=1-R));let J=A<.6?S(D*A/.6)**2*(A/.6):0,w0=J-(A>.55&&A<.62?.9:0);x=x*.3+(v()*2-1)*.7,k[B]=(w0*$*M(K)+x*O(K)*(.45+.55*J))*1}let Y=u(t);for(let[B,K,V]of f)n(Y,q(k,B,K),V);if(h>1)for(let B=0;B<Y.length;B++)Y[B]=t0(Y[B]*h);return Y}function m(t,o=.2){let r=0,e=0;for(let d=0;d<t.length;d++){let p=t[d];r=p-e+.9965*r,e=p,t[d]=r}let c=44100*.06|0,l=0,f=1e-9,h=1e-9;for(let d=0;d<t.length;d++)l+=t[d]*t[d],d>=c&&(l-=t[d-c]*t[d-c]),f=z(f,l/P(c,t.length)),h=z(h,S0(t[d]));let R=P(o/Math.sqrt(f),.98/h),k=P(t.length>>2,44100*.012|0);for(let d=0;d<t.length;d++)t[d]*=R;for(let d=0;d<k;d++)t[t.length-1-d]*=d/k;return t}var j=(t,o,r=1)=>{let e=u(o*5),c=0;for(let l=0;l<e.length;l++){let f=l/44100;c+=t*(1+1.1*F(-f/.012))/44100,e[l]=S(C*c)*F(-f/o)*P(1,f/.0015)*r}return e},L=(t,o,r=1800,e=6500)=>{let c=u(t+.02);for(let l=0;l<o;l++)n(c,a(i(4e-4),[[s(r,e),s(8e-4,.003),1]]),s(.1,1)**2,v()**1.4*t);return c},o0=(t,o,r)=>{let e=u(r*5),c=0;for(let l=0;l<e.length;l++){let f=l/44100;c+=t*(1+o*f/r)/44100,e[l]=S(C*c)*F(-f/r)*P(1,f/.001)}return e},Z=()=>{let t=u(.16);return n(t,a(i(8e-4),[[1350,.012,1],[2870,.009,.8],[4300,.006,.6],[620,.016,.7]]),.8),n(t,a(i(9e-4),[[980,.014,1],[2210,.01,.8],[3900,.005,.5]]),1,.055),n(t,j(170,.018),.25,.056),t};function n0(t){let o=u(.42),r=t?.3:1,e=s(.065,.095),c=s(.92,1.08);n(o,j(78*c,.03),.95*r),n(o,w(i(.006),900*c),1.6*r),n(o,a(i(.0012),[[245*c,.018,1],[410*c,.013,.8],[830*c,.007,.55],[1650*c,.004,.35]]),.7*r);let l=g(q(b(.17),f=>1500+1800*f/.17,.8),[[0,0],[.03,.5],[.07,1],[.17,0]]);return n(o,l,t?.16:.1,.02),n(o,w(i(.005),1500),.55*r,e),n(o,a(i(.001),[[520*c,.009,1],[1300*c,.005,.6]]),.3*r,e),n(o,L(.17,t?16:26),t?.13:.2,.008),o}function e0(){let t=u(.75);n(t,g(w(b(.3),o=>2800*F(-o*7)+500),[[0,0],[.012,1],[.09,.4],[.3,0]]),.5);for(let o=0;o<34;o++)n(t,o0(s(380,1700),s(.1,.7),s(.006,.022)),s(.04,.22),.02+v()**1.8*.5);return n(t,j(90,.03),.5),t}function r0(t,o){let r=y(s(5,8)),e=y(s(9,14)),c=o?s(120,175):s(62,95),l=p=>{let O=p/t;return c*(.55+1.5*S(D*P(1,O*1.08))**.8*(.55+.75*r(p))+.25*e(p))},f=p=>{let O=p/t;return z(0,e(p)*1.5-.28)*P(1,O*14)*P(1,(1-O)*7)},h=E(t,l,o?.05:.1,f),R=s(.93,1.08),d=a(h,(o?[[410,.03,.7],[905,.035,1],[1480,.03,.9],[2350,.024,.8],[3380,.015,.5],[4700,.01,.3]]:[[215,.012,.8],[398,.014,1],[640,.013,1],[985,.011,.85],[1480,.008,.6],[2260,.006,.45],[3300,.004,.25]]).map(p=>[p[0]*R,p[1],p[2]]),.15);return n(d,H(q(b(t),p=>l(p)*9,1.1),f),.035),d}var u0=t=>{let o=s(.95,1.25),r=u(o+.5);return n(r,m(Z()),.55),n(r,m(r0(o,t)),.8,.13),n(r,j(68,.05),.12,o+.1),r},i0=t=>{let o=s(.4,.55),r=u(o+1);n(r,m(r0(o,t)),.5);let e=o-.02;return n(r,m(t?n(a(i(.002),T(150,14,.16),.7),j(62,.07),.8):n(a(i(.003),[[92,.05,1],[148,.04,.9],[236,.03,.7],[410,.018,.5],[760,.01,.3]],.3),j(70,.05),.7)),1,e),n(r,m(Z()),.4,e+.02),r};function Q(t,o){let r=t?o?.52:1.15:o?.68:1.5,e=b(r),c=t?.62:.24,l=s(1.5,2.4),f=y(s(26,40)),h=s(.95,1.06),R=u(r),k=t?[[p=>(560+260*p/r)*h,3,.55],[p=>(1450+420*p/r)*h,5.5,1.1],[2650*h,6,.6],[4e3*h,4,.22]]:[[p=>(620-170*p/r)*h,3.4,1.1],[p=>(1240-300*p/r)*h,5,.9],[2380*h,6,.28],[3500*h,4,.07]];for(let[p,O,M]of k)n(R,q(e,p,O),M*(o?1:.8));let d=g(H(R,p=>.82+.3*f(p)),[[0,0],[r*c*.55,.5],[r*c,1],[r*(c+.3*(1-c)),t?.6:.55],[r,0]]);return!t&&o&&n(d,g(N(r,{f0:p=>118-26*p/r,voice:.5,breath:.6,rough:.5,form:[[540,5,1],[1050,7,.5],[2300,8,.15]]}),[[0,0],[.08,1],[r*.55,.25],[r,0]]),.16),X(w(w(d,t?o?5200:3e3:o?3600:2200),7e3),160)}var s0=(t,o)=>a(i(6e-4),[[t,o,1],[t*2.003,o*.5,.5],[t*2.98,o*.35,.3],[t*4.21,o*.2,.22],[t*5.42,o*.13,.14]],o*4);function _(t,o,{att:r=.4,rel:e=.5,cut:c=1400,trem:l=0,scr:f=.02,n:h=4,gl:R=0}={}){let k=u(o);for(let O of t)for(let M=0;M<h;M++){let A=1+s(-.007,.007),I=s(4.6,6.2),U=s(0,6),$=s(.002,.005),x=s(11,14.5),Y=s(0,6),B=v(),K=u(o);for(let V=0;V<K.length;V++){let J=V/44100;B+=O*A*(1+$*S(C*I*J+U)+R*J/o)/44100,B-=h0(B),K[V]=(B*2-1+(v()-.5)*f*6)*(l?1-l*(.5+.5*S(C*x*J+Y)):1)}n(k,K,.3)}let d=w(k,W(c),.8),p=n(q(d,290,1.4),q(d,1150,1.2),.55);return g(n(p,d,.5),[[0,0],[r,1],[z(r,o-e),.9],[o,0]])}var G=(t,o,r,e,c=.5)=>g(N(t,{f0:l=>o+(r-o)*S(D*P(1,l/t*.8))+40*S(l*41),jit:.09,rough:.75,breath:c,sub:.45,form:[[l=>720+380*S(D*l/t),3,1],[l=>1500+500*S(D*l/t),4,.9],[2900,5,.8],[4100,4,.45]],drive:e}),[[0,0],[.05,1],[t*.7,.8],[t,0]]),l0={step:[8,()=>n0(!1)],soft:[6,()=>n0(!0)],wet:[6,()=>n(e0(),n0(!1),.5)],doorO:[4,()=>u0(!1)],doorC:[3,()=>i0(!1)],doorOM:[4,()=>u0(!0)],doorCM:[3,()=>i0(!0)],slam:[3,()=>{let t=u(1.6);n(t,m(n(a(i(.004),[[58,.12,1],[91,.1,1],[147,.07,.8],[262,.04,.6],[520,.02,.4]],.8),j(48,.13),1.2)),1),n(t,m(a(i(.001),T(380,9,.09),.4)),.3,.03);for(let o=0;o<6;o++)n(t,Z(),s(.05,.25),.09+o*s(.05,.08));return t}],inhS:[3,()=>Q(!0,!1)],exhS:[3,()=>Q(!1,!1)],inhH:[5,()=>Q(!0,!0)],exhH:[5,()=>Q(!1,!0)],cloth:[4,()=>{let t=s(.5,.8),o=y(21);return g(H(q(b(t),r=>1300+900*o(r*.6),.6),r=>.15+o(r)**2),[[0,0],[.06,1],[t*.5,.5],[t,0]])}],wood:[4,()=>{let t=u(.5),o=s(.88,1.15);for(let r=0;r<2;r++){let e=r*s(.05,.1);n(t,a(i(.0015),[[210*o,.03,1],[465*o,.022,.8],[930*o,.012,.5],[1750*o,.006,.3]]),1-r*.35,e),n(t,j(95*o,.025),.6-r*.2,e)}return n(t,L(.15,14),.15),t}],wheel:[6,()=>{let t=s(.75,.95),o=y(9),r=s(.9,1.1),e=g(w(b(t),c=>260+220*o(c)),[[0,0],[.15,.7],[t*.6,.7],[t,0]]);n(e,g(a(E(t,c=>46*r+30*o(c),.03,c=>z(0,o(c*1.3)*1.5-.75)),[[1450*r,.02,1],[2320*r,.014,.7],[3650*r,.008,.35]]),[[0,0],[.12,1],[t-.15,1],[t,0]]),.35);for(let c=0;c<3;c++)n(e,a(i(6e-4),[[s(700,1100),.01,1],[s(2100,3e3),.005,.6]]),s(.15,.4),s(.05,t-.1));return e}],crash:[4,()=>{let t=u(2);n(t,m(a(i(.002),T(s(170,230),22,.28,1.1),.9)),1),n(t,j(70,.05),.8);let o=.06;for(let r=0;r<7;r++)o+=s(.04,.16),n(t,a(i(.001),T(s(350,900),9,.09,1.2),.3),s(.15,.6)*F(-r*.25),o);return t}],knock:[3,()=>{let t=u(2.8),o=s(82,96);for(let r=0;r<3;r++){let e=r*s(.27,.33);n(t,m(a(i(.003),T(o,18,.5,.95),1.5)),.9-r*.1,e),n(t,j(58,.07),.7,e)}return t}],splash:[3,()=>{let t=u(1.8);n(t,e0(),1),n(t,e0(),.7,s(.15,.25));let o=y(8);n(t,g(H(w(b(1.5),900),r=>o(r)),[[0,0],[.1,.5],[.6,.2],[1.5,0]]),.4);for(let r=0;r<9;r++)n(t,o0(s(420,1e3),s(.3,.7),s(.012,.025)),s(.15,.5),s(.2,1.4));return t}],water:[3,()=>{let o=y(13),r=g(H(n(q(b(2.7),1900,.5),w(b(2.7),480),.9),e=>.7+.4*o(e)),[[0,0],[.3,1],[2.7-.35,1],[2.7,0]]);for(let e=0;e<90;e++)n(r,o0(s(380,1500),s(.2,.7),s(.004,.012)),s(.1,.5),s(.05,2.7-.1));return r}],rummage:[5,()=>{let t=u(1),o=y(17);n(t,g(H(q(b(.9),2100,.6),r=>o(r)**2),[[0,0],[.1,1],[.9,0]]),.5);for(let r=0;r<6;r++)n(t,a(i(.001),[[s(260,700),.015,1],[s(1100,2600),.008,.7]]),s(.2,.7),s(.02,.8));return t}],crank:[3,()=>{let t=u(1.1),o=s(.92,1.08);n(t,w(a(E(.8,r=>30+45*r,.08),[[120*o,.03,1],[310*o,.02,.8],[760*o,.01,.5]]),1800),1);for(let r=0;r<4;r++)n(t,j(62+r*5,.05),.7,.1+r*.2);return t}],engine:[2,()=>{let o=u(2.9),r=[];for(let e=0;e<2.9-.12;e+=s(.052,.058))r.push(e);for(let[e,c]of r.entries())n(o,j(e%2?58:66,.022),s(.7,1),c),n(o,w(i(.004),700),s(.8,1.3),c);return n(o,a(H(b(2.9),()=>.02),[[118,.2,1],[237,.1,.7],[470,.05,.4]]),1.2),g(o,[[0,0],[.25,1],[2.9-.3,1],[2.9,0]])}],heart:[2,()=>{let t=u(.6);return n(t,j(44,.05)),n(t,w(i(.01),160),1.2),n(t,j(52,.035),.65,.23),n(t,w(i(.007),200),.7,.23),w(t,210)}],click:[3,()=>{let t=u(.12);return n(t,a(i(4e-4),[[2600,.004,1],[4700,.003,.7],[1200,.006,.6]])),n(t,a(i(4e-4),[[3300,.003,1],[1700,.005,.7]]),.6,s(.022,.035)),t}],pick:[4,()=>{let t=u(.4),o=y(30);return n(t,g(H(q(b(.32),2300,.7),r=>.3+o(r)),[[0,0],[.05,1],[.13,.3],[.2,.7],[.32,0]]),.3),n(t,a(i(8e-4),[[s(600,900),.012,1],[s(1700,2300),.008,.6]]),.5,.03),t}],locker:[3,()=>{let t=u(1.5);return n(t,m(a(i(.0015),T(s(120,150),26,.22,1.1),.9)),.9),n(t,m(r0(.35,!0)),.3,.12),n(t,m(a(i(.002),T(s(100,130),22,.3,1.1),.9)),1,.47),n(t,m(Z()),.35,.5),t}],glass:[3,()=>{let t=u(1.5);n(t,d0(X(b(.09),2500),.014),.9),n(t,j(210,.012),.4);for(let o=0;o<75;o++){let r=s(2100,9500);n(t,a(i(2e-4),[[r,s(.006,.05),1],[r*s(1.4,1.9),s(.004,.02),.5]],.15),s(.1,1)**2*1.5,o<24?v()*.03:.03+v()**1.7*.85)}return t}],flare:[2,()=>{let o=y(23),r=g(H(X(b(3),e=>1100+2600*F(-e*4)),e=>.5+.7*o(e)),[[0,0],[.04,1],[.35,.5],[2,.3],[3,0]]);n(r,g(q(b(.25),2900,2),[[0,0],[.05,.8],[.25,0]]),1);for(let e=0;e<60;e++)n(r,L(.01,2,900,5e3),s(.4,1.6),v()*2.6);return r}],creakS:[5,()=>{let t=s(1.6,2.6),o=u(t+.4);return n(o,m(r0(t,v()<.35)),.9),n(o,a(i(.003),[[120,.04,1],[260,.02,.5]]),.15,t-.1),o}],drawer:[3,()=>{let t=s(.7,1),o=y(8),r=u(t+1);return n(r,m(a(E(t,e=>55+50*o(e),.12,e=>.5+.5*o(e)),[[230,.014,1],[470,.012,.9],[820,.009,.7],[1500,.005,.4]],.1)),.7),n(r,w(H(b(t),o),900),.05),n(r,m(a(i(.002),[[180,.03,1],[420,.018,.8],[980,.01,.5]],.2)),.8,t),n(r,L(.3,14,1500,4800),.3,t),r}],rap:[3,()=>{let t=u(1.9),o=3+(v()<.4),r=s(.92,1.1);for(let e=0;e<o;e++)n(t,m(n(a(i(.0015),[[165*r,.035,1],[310*r,.026,.9],[620*r,.014,.6],[1240*r,.006,.3]],.25),j(95,.025),.4)),.8+.1*e,e*s(.3,.36));return t}],rattle:[4,()=>{let t=u(1.5),o=0;for(let r=0;r<13;r++){let e=s(620,1900);n(t,a(i(6e-4),[[e,.016,1],[e*2.3,.008,.6],[e*3.9,.004,.35]],.08),s(.25,1)*F(-o*1.4),o),o+=s(.015,.15)}return n(t,L(.6,20,1800,5200),.25),t}],stone:[3,()=>{let t=s(1.5,2),o=y(5),r=u(t+.7);return n(r,m(n(w(H(b(t),e=>.3+o(e)),420),a(E(t,e=>38+45*o(e),.3),[[96,.03,1],[190,.025,.9],[410,.014,.6],[900,.006,.35]],.1),1.4)),.9),n(r,L(t,60,700,3600),.4),n(r,j(52,.09),.7,t),g(r,[[0,0],[.1,1],[t,.9],[t+.7,0]])}],lever:[2,()=>{let t=u(1.1);return n(t,m(a(E(.35,90,.1),T(300,10,.05),.1)),.5),n(t,m(a(i(.002),T(170,18,.14,1.1),.6)),1,.36),n(t,j(66,.06),.8,.36),t}],shuffle:[5,()=>{let t=s(.5,.8),o=y(12),r=u(t+.25);return n(r,g(q(b(t),e=>900+700*o(e),.7),[[0,0],[.12,.8],[t*.7,1],[t,0]]),.5),n(r,L(t,26,1300,4200),.25),n(r,w(i(.007),700),1.1,t*.85),r}],corpse:[4,()=>{let t=s(1.7,2.6),o=y(3),r=s(58,74);return g(N(t,{f0:e=>r*(1+.12*o(e)-.1*e/t),jit:.05,rough:.7,breath:e=>.5+.4*o(e),voice:e=>.35+.4*o(e),form:[[430,4,1],[880,5,.7],[2300,6,.3]],drive:1.6}),[[0,0],[t*.3,.8],[t*.6,1],[t,0]])}],corpseRise:[2,()=>{let t=u(5.4);n(t,g(w(b(1.6),r=>1800+900*S(r*7)),[[0,0],[.5,.8],[1.6,0]]),.16);let o=.4;for(let r=0;r<11;r++){let e=s(700,1700);n(t,a(i(7e-4),[[e,.008,1],[e*2.1,.005,.7]],.05),s(.25,.8),o),o+=s(.12,.5)}return n(t,m(g(N(3.4,{f0:r=>52+16*r/3.4,jit:.06,rough:.8,breath:.7,voice:r=>.2+.25*r/3.4,form:[[380,4,1],[790,5,.8],[2200,6,.4]],drive:1.7}),[[0,0],[1.4,.7],[2.7,1],[3.4,0]])),.8,1.3),t}],dollcreep:[5,()=>{let t=s(.8,1.2),o=y(7),r=s(.9,1.1),e=u(t+.3);n(e,m(a(E(t,c=>46+80*o(c),.16,o),[[940*r,.014,.8],[1720*r,.016,1],[2890*r,.012,.8],[4700*r,.006,.4]],.15)),.9);for(let c=0;c<3;c++)n(e,a(i(5e-4),[[1650*r,.03,1],[2830*r,.02,.7]],.15),s(.3,.8),s(.1,t));return n(e,L(t,20,2400,6500),.2),e}],candle:[2,()=>{let t=u(1.6),o=y(60);return n(t,g(H(q(b(.26),r=>3e3+3500*r,1.1),r=>.3+o(r)),[[0,0],[.05,1],[.2,.8],[.26,0]]),.8),n(t,g(w(b(1.1),r=>900+2600*F(-r*6)),[[0,0],[.07,1],[.3,.35],[1.1,0]]),.8,.22),n(t,L(1,24,800,4e3),.5,.25),t}],valve:[3,()=>{let o=y(6),r=s(260,330),e=E(.95,l=>r*(.8+.5*o(l)),.035,l=>z(0,o(l*1.6)*1.4-.2)),c=a(e,[[690,.05,1],[1130,.06,1],[1870,.05,.8],[2790,.04,.6],[4100,.02,.3]],.25);return n(c,w(H(b(.95),o),260),.15),g(c,[[0,0],[.08,1],[.95*.8,.8],[.95+.25,0]])}],steam:[2,()=>{let o=y(17),r=g(H(n(X(b(3.2),2200),q(b(3.2),e=>5200-900*e,1.6),.9),e=>.8+.3*o(e)),[[0,0],[.05,1],[1.1,.7],[3.2,0]]);return n(r,m(a(i(.002),T(210,12,.2),.4)),.5),r}],insert:[2,()=>{let t=u(1.9);n(t,m(a(i(.0012),[[330,.03,1],[720,.02,.9],[1610,.012,.7],[3100,.006,.4]],.1)),.8),n(t,j(95,.05),.5,.07),n(t,m(Z()),.7,.07);let o=u(1.6);for(let r=0;r<o.length;r++){let e=r/44100;o[r]=t0(3*S(C*50*e))*.5+S(C*100*e)*.6+S(C*300*e)*.16}n(t,g(o,[[0,0],[.2,.8],[.8,.45],[1.6,0]]),.22,.12);for(let r=0;r<9;r++)n(t,L(.02,6),1.2,.1+v()*.25);return t}],zap:[4,()=>{let t=u(.4),o=0;for(;o<.3;)n(t,L(.012,9,1500,9e3),s(.4,1.4),o),n(t,q(i(.002),3500,1),.5,o),o+=v()<.7?.01:s(.02,.08);return t}],bang:[5,()=>{let t=u(4);return n(t,w(a(i(.005),T(s(48,80),24,1.1,1),3),s(420,800))),n(t,j(s(38,52),.16),1.2),v()<.5&&n(t,w(a(i(.004),T(s(60,100),16,.7,1),2),500),.5,s(.25,.7)),t}],groan:[4,()=>{let t=s(2.6,3.8),o=y(2.2),r=s(24,40),e=E(t,c=>r*(.6+1.1*o(c)),.05,c=>o(c*.7));return g(w(a(e,T(s(62,95),14,.16,1),.6),900),[[0,0],[t*.3,1],[t*.7,.7],[t+.6,0]])}],drip:[5,()=>{let t=u(.5),o=s(700,1250);return n(t,a(i(4e-4),[[o*2.7,.004,1]]),.3),n(t,o0(o,s(.25,.6),s(.016,.03)),1,.006),v()<.6&&n(t,o0(o*1.5,.5,.012),.35,s(.05,.1)),t}],whisper:[5,()=>{let t=u(2.2),o=.05;for(;o<1.8;){let r=s(.09,.24),e=b(r),c=s(420,850),l=s(1100,2400),f=u(r);if(v()<.35)n(f,q(e,s(5e3,6800),2),1.1);else for(let[h,R,k]of[[c,4,.8],[l,5,1],[2900,5,.5]])n(f,q(e,d=>h*(1+.25*d/r),R),k);n(t,g(f,[[0,0],[r*.3,1],[r,0]]),s(.4,1),o),o+=r*s(.75,1.1)+(v()<.22?.2:0)}return t}],heal:[2,()=>{let t=u(2),o=y(26);return n(t,g(H(q(b(.7),1900,.6),r=>.2+o(r)),[[0,0],[.1,1],[.4,.6],[.7,0]]),.35),n(t,m(Q(!1,!1)),.8,.5),t}],burn:[3,()=>{let t=y(40),o=g(H(X(b(.5),1800),r=>.3+t(r)),[[0,0],[.05,1],[.5,0]]);return n(o,L(.42,50,900,5e3),1.6),o}],lisClick:[6,()=>{let t=u(1.5),o=0,r=s(.13,.2);for(;o<1.2;){let e=s(.9,1.12);n(t,a(i(7e-4),[[980*e,.006,1],[1740*e,.005,.9],[2900*e,.003,.5],[420*e,.009,.6]]),s(.6,1),o),o+=r,r=z(.028,r*s(.68,.97)),v()<.06&&(o+=.25)}return n(t,g(N(1.2,{f0:34,rough:.8,voice:.7,breath:.5,form:[[480,3,1],[1100,4,.6]]}),[[0,0],[.4,1],[1.2,0]]),.1),t}],lisHunt:[3,()=>n(G(1.5,230,560,3.2),G(1.5,118,270,2.5),.7)],doll:[5,()=>{let t=s(.28,.5),o=y(9),r=E(t,l=>150+160*o(l),.12,o),e=s(.9,1.12),c=a(r,[[1180*e,.012,.8],[2140*e,.014,1],[3370*e,.01,.8],[5200*e,.006,.4]],.2);return n(c,a(i(5e-4),[[1720*e,.03,1],[2950*e,.02,.7],[4600*e,.012,.4]],.2),1.4,t*.9),c}],dollhum:[2,()=>{let t=u(6.5);return[659.3,523.3,587.3,440,493.9,415.3,440].forEach((o,r)=>n(t,s0(o*2*(1+s(-.006,.004)),.55),.8-r*.05,r*.52+r*r*.035)),t}],crawl:[5,()=>{let t=u(1.3),o=.02;for(;o<1.15;)n(t,a(i(5e-4),[[s(1500,2600),.005,1],[s(3200,5200),.003,.7],[s(300,500),.008,.6]]),s(.4,1),o),v()<.5&&n(t,g(q(b(.05),s(2500,4500),2),[[0,0],[.01,1],[.05,0]]),.35,o),o+=v()<.2?s(.13,.24):s(.035,.075);return t}],crawlRasp:[4,()=>g(N(1.7,{f0:o=>27+12*S(o*2.4),jit:.2,rough:.9,voice:1,breath:o=>.5+.3*S(o*5),form:[[390,3,1],[980,4,.8],[2250,5,.6],[3600,4,.3]],drive:2}),[[0,0],[.35,1],[1.1,.7],[1.7,0]])],crawlHunt:[3,()=>n(G(1.05,420,760,4,.9),g(q(b(1),t=>5200-2600*t,1.5),[[0,0],[.04,1],[1,0]]),.35)],moth:[4,()=>{let o=u(2.4),r=w(b(2.4),1500),e=y(3),c=s(19,25),l=0;for(let f=0;f<o.length;f++){let h=f/44100;l+=c*(.85+.4*e(h))/44100;let R=l%1;o[f]=r[f]*(R<.3?S(D*R/.3):.06)*(.4+e(h))}return n(o,N(2.4,{f0:f=>71+5*S(f*3),rough:.4,voice:.6,breath:.5,form:[[330,4,1],[760,5,.5]]}),.3),g(o,[[0,0],[.5,1],[1.7,.8],[2.4,0]])}],mothHunt:[3,()=>{let o=u(2.2);for(let r of[196,207.6,293.7,311])n(o,N(2.2,{f0:e=>r*(1+.03*S(e*4+r)+.06*e),rough:.3,voice:.6,breath:1,form:[[620,5,1],[1250,6,.8],[2800,5,.5]]}),.5);return g(o,[[0,0],[.6,1],[1.5,.8],[2.2,0]])}],ordBreath:[4,()=>{let t=u(3.1);return n(t,m(w(Q(!0,!1),1300)),.7),n(t,g(N(1.6,{f0:o=>68-12*o,rough:.6,voice:.55,breath:.9,form:[[310,3,1],[700,4,.7],[1500,5,.25]]}),[[0,0],[.2,1],[.9,.5],[1.6,0]]),.9,1.35),w(t,1500)}],ordHunt:[3,()=>{let o=g(N(1.6,{f0:r=>72+48*S(D*r/1.6),jit:.08,rough:.7,sub:.5,breath:.6,form:[[r=>380+260*S(D*r/1.6),3,1],[980,4,.9],[2300,5,.4]],drive:4}),[[0,0],[.09,1],[1,.8],[1.6,0]]);return w(o,2600)}],ostep:[5,()=>{let t=u(.95);n(t,j(46,.085),1.3),n(t,w(i(.012),420),2.2),n(t,a(i(.002),[[130,.035,1],[240,.02,.6]]),.8),n(t,L(.25,30,900,4200),.3,.02);let o=.06;for(let r=0;r<9;r++){let e=s(2300,5200);n(t,a(i(3e-4),[[e,.035,1],[e*1.53,.02,.6]],.12),s(.06,.22),o),o+=s(.02,.085)}return t}],ratSqueak:[5,()=>{let t=u(.5),o=.005,r=1+(v()*3|0);for(let e=0;e<r;e++){let c=s(.05,.12),l=s(2600,3900),f=u(c),h=0;for(let R=0;R<f.length;R++){let k=R/f.length;h+=l*(1+.45*S(D*k)-.25*k+.02*S(k*90))/44100,f[R]=S(C*h)+.35*S(C*h*2)+.12*(v()*2-1)}n(t,g(f,[[0,0],[c*.2,1],[c*.7,.7],[c,0]]),s(.6,1),o),o+=c+s(.02,.06)}return t}],scurry:[5,()=>{let t=u(.42),o=0;for(;o<.36;)n(t,a(i(3e-4),[[s(1900,3400),.004,1],[s(4200,6500),.002,.6],[s(500,800),.005,.3]]),s(.3,1),o),o+=s(.014,.034);return t}],roach:[3,()=>{let t=u(1.9);for(let o=0;o<230;o++)n(t,a(i(15e-5),[[s(3500,9e3),s(8e-4,.002),1]]),s(.1,1)**2,v()**1.5*1.7);return n(t,g(X(b(1.6),5200),[[0,0],[.08,1],[.5,.4],[1.6,0]]),.05),t}],shy:[4,()=>{let t=u(1.5),o=.02,r=2+(v()*2|0);for(let e=0;e<r;e++){let c=s(.22,.4),l=s(380,480);n(t,g(N(c,{f0:f=>l*(1.12-.3*f/c)+14*S(f*46),jit:.05,voice:.55,breath:.7,form:[[780,5,1],[1550,6,.7],[3300,6,.3]]}),[[0,0],[c*.3,1],[c,0]]),1-e*.18,o),o+=c+s(.05,.14)}return t}],shyYelp:[4,()=>{let t=s(.4,.6),o=s(560,700);return g(N(t,{f0:r=>o*(1+.8*S(D*P(1,r/t*1.25))**.6)+25*S(r*90),jit:.07,rough:.3,voice:1,breath:.5,form:[[r=>900+500*S(D*r/t),4,1],[2100,5,.8],[3500,5,.5]],drive:1.8}),[[0,0],[.025,1],[t*.6,.7],[t,0]])}],patter:[5,()=>{let t=u(.2),o=s(.9,1.15);return n(t,j(135*o,.014),.7),n(t,w(i(.005),1700*o),1.2),n(t,q(i(.007),950*o,1.5),.6,.006),t}],guestSee:[3,()=>{let t=u(3.6);return n(t,m(_([554.4,587.3,830.6,880,1244.5,1318.5],2.9,{att:.006,rel:2.1,cut:o=>7500*F(-o*1.5)+700,trem:.35,scr:.12,n:2,gl:-.05})),1),n(t,m(n(j(39,.33),w(i(.02),900),2.4)),1.05),n(t,m(a(i(.002),T(s(170,210),16,.5,1.2),1.4)),.45),n(t,m(g(q(b(.7),o=>900+1700*o,2.2),[[0,0],[.5,1],[.7,0]])),.22,.1),t}],guestWarn:[3,()=>{let o=g(N(1.9,{f0:r=>31-7*r/1.9,jit:.25,rough:.85,voice:1,breath:.22,form:[[430,4,1],[1080,5,.75],[2450,6,.4]],drive:2}),[[0,0],[.3,1],[1.3,.8],[1.9,0]]);for(let r=0;r<6;r++)n(o,a(i(8e-4),[[s(500,900),.007,1],[s(1500,2400),.004,.8]]),s(.3,.9),.15+r*s(.12,.2));return o}],guestHunt:[3,()=>n(n(G(1.45,300,690,4,.7),G(1.45,96,170,3.5),.8),g(q(b(1.4),2600,1.2),[[0,0],[.05,1],[1.4,0]]),.25)],scare:[3,()=>{let t=u(2.4);return n(t,m(n(G(1.3,330,820,5,.8),G(1.3,150,340,4),.8)),1),n(t,m(n(j(41,.28),w(i(.03),700),2)),1.1),n(t,m(_([311,329.6,466,493.9,740,784],1.9,{att:.02,rel:1.1,cut:5200,trem:.5,scr:.09,n:2,gl:.05})),.75),t}],sting:[2,()=>{let t=u(4);return n(t,m(n(j(36,.4),w(i(.02),300),2)),.9),n(t,m(_([55,58.3,82.4,87.3,116.5],3.8,{att:.06,rel:2.8,cut:o=>1700*F(-o*.8)+250,scr:.05,n:3})),.8),t}],power:[1,()=>{let t=u(8.5);n(t,m(a(i(.003),T(75,20,.5,1),1.5)),1);let o=u(8.3),r=0;for(let e=0;e<o.length;e++){let c=e/44100,l=100*(1-F(-c*1.6));r+=l/44100,o[e]=S(C*r)+.5*S(C*r*2)+.3*S(C*r*3.01)}n(t,g(o,[[0,0],[1.4,1],[6,.7],[8.3,0]]),.07);for(let e=0;e<4;e++){let l=u(1.25),f=0;for(let h=0;h<l.length;h++){let R=h/44100;f+=(310+190*S(D*P(1,R/1.25))**.7)/44100,l[h]=t0(2.5*S(C*f))+.3*t0(3*S(C*f*1.006))}n(t,g(n(q(l,950,1.3),q(l,1900,2),.7),[[0,0],[.12,1],[1,.8],[1.25,0]]),.22,1.3+e*1.75)}return t}],lift:[1,()=>{let o=y(4),r=u(6),e=0;for(let c=0;c<r.length;c++){let l=c/44100;e+=(26+22*P(1,l/1.6))/44100,r[c]=(t0(2*S(C*e))*.5+S(C*e*3.02)*.25+S(C*e*7.1)*.08)*(.8+.3*o(l))}n(r,H(w(b(6),340),o),.7);for(let c=0;c<16;c++)n(r,w(Z(),1900),s(.1,.4),.4+c*.33+s(0,.08));return n(r,m(a(i(.003),T(85,18,.4,1),1)),.8),g(r,[[0,1],[.1,1],[4.6,1],[6,0]])}],ding:[1,()=>n(s0(988,.7),s0(784,.9),.8)],win:[1,()=>{let t=u(9);return[[130.8,196,261.6,329.6],[174.6,220,261.6,349.2],[130.8,196,329.6,392]].forEach((o,r)=>n(t,_(o,4,{att:1.2,rel:1.8,cut:1900,n:3,scr:.02}),.5,r*2.4)),t}],mTaiko:[3,()=>{let t=u(1.3);return n(t,j(s(50,56),.2),1.2),n(t,a(i(.005),[[84,.1,1],[133,.07,.7],[210,.04,.5]],.4),.9),n(t,w(i(.004),1500),.8),t}],mTick:[3,()=>n(n(u(.25),a(i(.001),[[s(700,800),.012,1],[1650,.009,.7],[2600,.006,.4]])),w(i(.003),2600),.3)],mStac:[3,()=>_([55,110],.34,{att:.012,rel:.24,cut:t=>2300*F(-t*7)+300,scr:.08,n:4})],mBrass:[2,()=>{let o=u(2.2);for(let r of[55,82.4,110,116.5])for(let e=0;e<2;e++){let c=v(),l=r*(1+s(-.004,.004));for(let f=0;f<o.length;f++)c+=l/44100,c-=h0(c),o[f]+=(c*2-1)*.3}return g(w(o,r=>260+1900*P(1,r/.25)*F(-r*1.1),1.1),[[0,0],[.09,1],[.9,.6],[2.2,0]])}],mTrem:[2,()=>_([440,466.2,622.3,659.3],7,{att:1.6,rel:1.6,cut:3e3,trem:.75,scr:.05,n:2})],mPad:[3,()=>{let t=[[55,82.4,98],[51.9,77.8,116.5],[58.3,87.3,103.8]][s(0,3)|0];return _(t,13,{att:4.5,rel:5,cut:o=>300+260*S(D*o/13),n:3,scr:.012})}],mPiano:[3,()=>w(a(i(.0016),[1,2.002,3.01,4.03,5.07,6.12,7.2].map((o,r)=>[110*o,1.5/(1+r*.5),1/(1+r*.8)]).concat([[110*1.004,1.3,.7]]),4.5),1700)],mScrape:[3,()=>{let o=y(2.5),r=E(3.4,e=>90+110*o(e),.04,o);return g(a(r,[[520,.1,1],[770,.12,1],[1240,.1,.8],[1990,.07,.6]],.6),[[0,0],[1.4,1],[2.4,.8],[3.4+.6,0]])}]};function g0(){return[0,1].map(()=>{let o=b(2.3),r=w(o,l=>5200*F(-l*2.6)+420),e=u(2.3);n(e,H(r,l=>F(-l*3.1)*P(1,l/.02)*.5));let c=.006;for(let l=0;l<14;l++)n(e,w(i(5e-4),5e3-l*250),s(.5,1)*(v()<.5?-1:1)*F(-c*9)*2.2,c),c+=s(.004,.014);return e})}function p0(){return[0,1].map(()=>{let r=b(12.5),e=y(.8),c=n(w(r,150),H(q(r,340,1.2),e),.16),l=u(11),f=1.5*44100|0;for(let h=0;h<l.length;h++)l[h]=h<f?c[h]*Math.sqrt(h/f)+c[l.length+h]*Math.sqrt(1-h/f):c[h];return m(l,.12)})}var f0=(t,o)=>postMessage({k:t,a:o},o.map(r=>r.buffer));f0("room",g0());f0("tone",p0());var m0=["step","click","doorO","doorC","doorOM","doorCM","mPad","mPiano","ding","inhS","exhS","inhH","exhH","scare","guestSee","ratSqueak","scurry"];for(let t of[...m0,...Object.keys(l0).filter(o=>!m0.includes(o))]){let[o,r]=l0[t];f0(t,Array.from({length:o},()=>m(r())))}postMessage({end:1});})();
`;var{sin:Qw,cos:eT,exp:tT,PI:ub,random:nT,tanh:iT,min:sT,max:rT,abs:oT,floor:aT,tan:lT}=Math,cT=ub*2;var ut,Mi,Yr,qs,K0=.8,Q0=.7,Nc=0;var em,ts={},tm={},Y0={},Lt=(n,e)=>n+Math.random()*(e-n),nm=n=>{let e=tm[n];if(!e)return null;let t=Math.random()*e.length|0;return e.length>1&&t===Y0[n]&&(t=(t+1)%e.length),Y0[n]=t,e[t]},ce={occl:()=>0,ready:!1,log:null},fb=n=>{let e=44100/ut.sampleRate,t=new Float32Array(n.length/e|0);for(let i=0;i<t.length;i++){let s=i*e,r=s|0;t[i]=n[r]+((n[r+1]||0)-n[r])*(s-r)}return t},im=n=>{if(!(!ut||!ts[n])){if(n==="room"&&(ts[n]=ts[n].map(fb)),n==="room"||n==="tone"){let e=ut.createBuffer(2,ts[n][0].length,n==="room"?ut.sampleRate:44100);if(ts[n].forEach((t,i)=>e.copyToChannel(t,i)),n==="room")Yr.buffer=e;else{let t=ut.createBufferSource(),i=ut.createGain();t.buffer=e,t.loop=!0,i.gain.value=.16,t.connect(i).connect(Mi),t.start(),em=i}}else tm[n]=ts[n].map(e=>{let t=ut.createBuffer(1,e.length,44100);return t.copyToChannel(e,0),t});delete ts[n]}};{let n=new Worker(URL.createObjectURL(new Blob([q0],{type:"text/javascript"})));n.onmessage=e=>{if(e.data.end){ce.ready=!0,n.terminate();return}ts[e.data.k]=e.data.a,im(e.data.k)}}ce.init=()=>{if(ut){ut.resume();return}ut=new AudioContext,Mi=ut.createGain(),Mi.gain.value=K0;let n=ut.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=6,n.attack.value=.004,Mi.connect(n).connect(ut.destination),Yr=ut.createConvolver();let e=ut.createGain();e.gain.value=.85,Yr.connect(e).connect(Mi),qs=ut.createGain(),qs.gain.value=Q0*2.3,qs.connect(Mi);let t=ut.createGain();t.gain.value=.35,qs.connect(t).connect(Yr),Object.keys(ts).forEach(im)};ce.volume=n=>{K0=n,Mi&&(Mi.gain.value=n)};ce.music=n=>{Q0=n,qs&&(qs.gain.value=n*2.3)};ce.ctx=()=>ut;ce.out=()=>Mi;ce.rev=()=>Yr;ce.voiceOut=n=>sm(n,.5);ce.listener=(n,e,t,i,s,r)=>{if(!ut)return;let o=ut.listener;o.positionX?(o.positionX.value=n,o.positionY.value=e,o.positionZ.value=t,o.forwardX.value=i,o.forwardY.value=s,o.forwardZ.value=r,o.upY.value=1):(o.setPosition(n,e,t),o.setOrientation(i,s,r,0,1,0))};function sm(n,e=.4){let t=ut.createGain(),i=ut.createGain();if(i.connect(Yr),!n)return t.connect(Mi),i.gain.value=e,t.connect(i),t.kill=()=>{t.disconnect(),i.disconnect()},t;let s=ut.createPanner(),r=ut.createBiquadFilter(),o=ce.occl(n.x,n.z),a=o?.75:1;s.panningModel=Nc<14?"HRTF":"equalpower",s.distanceModel="inverse",s.refDistance=1.6,s.rolloffFactor=1.25,s.positionX.value=n.x,s.positionY.value=n.y??1.2,s.positionZ.value=n.z,r.frequency.value=o?620:15e3;let l=ut.createGain();return l.gain.value=a,t.connect(r).connect(l).connect(s).connect(Mi),i.gain.value=e*(o?.9:.6),s.connect(i),t.kill=()=>{for(let c of[t,r,l,s,i])c.disconnect()},t}var db={creakS:.6,drawer:.6,rap:.95,rattle:.6,stone:.75,lever:.8,shuffle:.5,corpse:.65,corpseRise:1,dollcreep:.85,cloth:.3,wood:.6,wheel:.34,crash:1,knock:1.4,splash:.6,water:.5,rummage:.4,crank:.7,engine:1,step:.42,soft:.16,wet:.4,doorO:.6,doorC:.75,doorOM:.55,doorCM:.75,slam:1.7,inhS:.13,exhS:.11,inhH:.24,exhH:.25,heart:.7,click:.16,pick:.22,locker:.7,glass:.9,flare:.5,candle:.4,valve:.55,steam:.7,insert:.7,zap:.5,bang:1.1,groan:.7,drip:.5,whisper:.35,heal:.35,burn:.55,lisClick:.9,lisHunt:1.5,doll:.8,dollhum:.5,crawl:.7,crawlRasp:.8,crawlHunt:1.3,moth:.8,mothHunt:1,ordBreath:.9,ordHunt:1.5,ostep:1.4,ratSqueak:.5,scurry:.4,roach:.4,shy:.5,shyYelp:.95,patter:.45,guestSee:1.75,guestWarn:1.1,guestHunt:1.5,scare:1.7,sting:.6,power:.8,lift:.6,ding:.35,win:.5};function Fn(n,e,t=1,i=0,s=Lt(.95,1.05),r){let o=nm(n);if(!o||Nc>34)return 0;let a=sm(e,r??(e?.55:.22)),l=ut.createBufferSource();return Nc++,a.gain.value=t*(db[n]??.5),l.buffer=o,l.playbackRate.value=s,l.connect(a),l.start(ut.currentTime+i),l.onended=()=>{Nc--,a.kill()},o.duration/s}var j0=(n,e,t,i=0)=>{e<.2?Fn("soft",n,t,i,Lt(.93,1.07),n?.3:.1):Fn("step",n,t*(.35+e),i,Lt(.93,1.07),n?.5:.16),ce.wet&&Fn("wet",n,t*(.3+e),i,Lt(.9,1.1))},ra=(n,e,t)=>(i,s,r)=>Fn(r===2?e:n,i,s,0,Lt(...t||[.94,1.05])),$0={tovarna:["steam","valve","knock","engine","lever"],sklep:["wood","rattle","creakS","bang"],stoka:["wet","splash","water","drip"],krypta:["stone","whisper","rattle","creakS"],hospic:["wheel","creakS","rap","drawer"]},pb=n=>n[Math.random()*n.length|0],mb={step:(n,e,t)=>j0(n,t,e),door:(n,e,t)=>Fn((t&1?"doorO":"doorC")+(t&2?"M":""),n,e,0,Lt(.94,1.06)),listener:ra("lisClick","lisHunt"),crawler:(n,e,t)=>{if(t===2)return Fn("crawlHunt",n,e);Fn("crawl",n,e),Math.random()<.45&&Fn("crawlRasp",n,e,.3)},moth:ra("moth","mothHunt",[.96,1.04]),orderly:ra("ordBreath","ordHunt",[.95,1.03]),shy:ra("shy","shyYelp",[.92,1.1]),guest:ra("guestHunt","guestHunt"),mimstep:(n,e)=>{for(let t=0,i=0;t<5+Math.random()*5;t++)j0(n,.55,e,i),i+=Lt(.4,.5)},mimclick:(n,e)=>{for(let t=0;t<3;t++)Fn("click",n,e*1.6,t*Lt(.3,.6))},breath:(n,e,t)=>Fn((t&1?"inh":"exh")+(t&2?"H":"S"),n,e,0,Lt(.94,1.07),.08),heart:(n,e,t)=>Fn("heart",n,t,0,1,0)};ce.play=(n,e,t=1,i=1)=>{!ut||ut.state!=="running"||(ce.log?.push(n),(mb[n]||((s,r)=>Fn(n,s,r)))(e,t,i))};var ef={listener:{bpm:138,dr:"x..x..x.x..x..xx",st:"0.00.1.00.0.3.1.",br:1},crawler:{bpm:172,dr:"x.x.xx..x.x.x.xx",st:"0010006000100081",br:1.06},orderly:{bpm:104,dr:"x...x...x...x.xx",st:"0...0.1.0...3...",br:.94,heavy:1},moth:{bpm:92,dr:"x.......x..x....",st:"0..1..0..6..0...",br:1.12,eerie:1},guest:{bpm:156,dr:"x.xx..x.x.xx..xx",st:"0100600001007.6.",br:1.1},alarm:{bpm:150,dr:"x..xx..xx..xx.xx",st:"0000330011006655",br:1}},st={on:0,hold:0,I:0,th:ef.listener,step:0,next:0,pad:0,pno:6,trem:0,scr:5,pulse:0,state:"ticho"};ce.M=st;function Vn(n,e,t=0,i=0,s=0){let r=nm(n);if(!r)return;let o=ut.createBufferSource(),a=ut.createGain(),l=ut.createStereoPanner();return o.buffer=r,o.playbackRate.value=2**(t/12),a.gain.value=e,l.pan.value=s,o.connect(a).connect(l).connect(qs),o.start(Math.max(ut.currentTime,i)),o.onended=()=>l.disconnect(),a}function Z0(n,e){let t=ut.currentTime;for(let i of n)i?.gain.setTargetAtTime(0,t,e);n.length=0}var qr=[];function gb(n,e,t,i){let s=ut.currentTime;i.play&&(t>.14||i.alarm)?st.hold=3.2:st.hold-=n,i.play||(st.hold=0);let o=st.hold>0;if(st.I+=((o?Math.max(i.alarm?.62:.3,Math.min(1,t*1.25)):0)-st.I)*Math.min(1,n*1.6),o){let l=t>.14&&ef[i.who]||(i.alarm?ef.alarm:st.th);st.on?st.step%16===0&&(st.th=l):(st.on=1,st.th=l,st.step=0,st.next=s+.05,st.trem=.8,Z0(qr,.5),Vn("mBrass",.55,0,s),Vn("mTaiko",.8,-2,s))}else st.on&&(st.on=0,Z0(qr,1.2),Vn("mTaiko",.5,-5,s),st.pad=1.5,st.pno=5);if(st.state=o?t>.14?"honi\u010Dka "+i.who:"\xFAt\u011Bk":e>.4&&i.play?"nap\u011Bt\xED":"bloud\u011Bn\xED",o){st.next<s-.3&&(st.next=s);let l=st.th,c=60/l.bpm/4;for(;st.next<s+.16;){let h=st.step%16,u=st.step/16|0,p=st.next+Lt(0,.006),m=st.I;l.dr[h]==="x"&&(m>.42||h%8===0)&&Vn("mTaiko",(h%8?.3:.5)*(.55+m*.7),h%8?Lt(2,4):l.heavy?-4:0,p,Lt(-.2,.2)),!l.eerie&&m>.45&&h%2&&Vn("mTick",.13*m,Lt(-1,2),p,h%4===1?-.5:.5);let x=l.st[h];x!=="."&&Vn("mStac",(h%4?.2:.29)*(.5+m*.7),+x+(u%8>5?1:0)+(l.eerie?6:0),p,-.15),h===0&&u%(l.heavy?1:2)===0&&u&&m>.5&&Vn("mBrass",.3*m,[0,1,0,3][u%4],p),l.eerie&&h===4&&Vn("mScrape",.22*m,Lt(-3,5),p,Lt(-.7,.7)),st.step++,st.next+=c}}let a=o?st.I:i.play?Math.max(0,(e-.32)/.68):0;if((st.trem-=n)<0&&(a>.06?(qr.push(Vn("mTrem",.05+.15*a,o?[0,1,3][Math.random()*3|0]:-12,s,Lt(-.4,.4))),st.trem=o?4.6:5.4):st.trem=.4),!o){if((st.pad-=n)<0&&(qr.push(Vn("mPad",i.menu?.3:.22,0,s,Lt(-.25,.25))),qr.length>4&&qr.shift(),st.pad=Lt(8,11.5)),(st.pno-=n)<0){let l=[0,1,3,7,8,12,13][Math.random()*7|0];Vn("mPiano",Lt(.14,.26),l,s,Lt(-.5,.5)),Math.random()<.4&&Vn("mPiano",.13,l+[1,6,-1][Math.random()*3|0],s+Lt(.35,.9),Lt(-.5,.5)),st.pno=Lt(6,15)}a>.12&&((st.pulse-=n)<0&&(Vn("mTaiko",.2+.25*a,-7,s),st.pulse=2.2-a),(st.scr-=n)<0&&(Vn("mScrape",.1+.16*a,Lt(-6,3),s,Lt(-.8,.8)),st.scr=Lt(6,12)))}}var J0=6;ce.update=(n,e,t,i,s={})=>{if(!(!ut||ut.state!=="running")&&(em?.gain.setTargetAtTime(.16+e*.1,ut.currentTime,.6),gb(n,e,t,s),(J0-=n)<0)){J0=Lt(6,16);let r=Lt(0,6.28),o=Lt(7,16),a=Math.random(),l={x:i.x+Math.cos(r)*o,y:2,z:i.z+Math.sin(r)*o};if(a<.4){let c=1+Math.random()*3|0;for(let h=0;h<c;h++)Fn("drip",l,1,h*Lt(.8,1.3))}else Math.random()<.55&&$0[s.theme]?Fn(pb($0[s.theme]),l,.8):Fn(a<.62?"bang":a<.85?"groan":"whisper",l)}};var St=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ys=n=>n[Math.random()*n.length|0],nf={listener:{n:"Nasloucha\u010D",s:"Slep\xFD. Sly\u0161\xED kroky, dve\u0159e i sklo.",d:"Nevid\xED t\u011B ani ve sv\u011Btle, ale sly\u0161\xED ka\u017Ed\xFD krok i tv\u016Fj hlas. Pl\xED\u017E se (C) a odl\xE1kej ho hozenou lahv\xED (Q)."},doll:{n:"Sestra Porcel\xE1n",s:"Ve sv\u011Btle se nehne. Ve tm\u011B se \u0161ine.",d:"Dokud na ni sv\xEDt\xED\u0161 a d\xEDv\xE1\u0161 se, ani se nehne. Kdy\u017E na ni nedopad\xE1 sv\u011Btlo, pomalu se k tob\u011B sune a je to sly\u0161et. Za tv\xFDmi z\xE1dy b\u011B\u017E\xED. Zav\u0159en\xE9 dve\u0159e ji na chv\xEDli zdr\u017E\xED, zap\u0159en\xE9 \u017Eidl\xED neotev\u0159e v\u016Fbec."},crawler:{n:"Plazivec",s:"Lov\xED ve tm\u011B ze stropu. Sv\u011Btlo ho p\xE1l\xED.",d:"Dr\u017E\xED se na strop\u011B a \u010Dek\xE1, a\u017E zhasne\u0161 nebo odvr\xE1t\xED\u0161 baterku. Zaost\u0159en\xFD ku\u017Eel (prav\xE9 tla\u010D\xEDtko) ho za\u017Eene. Kdy\u017E u\u017E t\u011B hon\xED, vleze za tebou i pod postel."},moth:{n:"M\u016Fra",s:"P\u0159itahuje ji sv\u011Btlo. Projde zd\xED.",d:"Let\xED za rozsv\xEDcenou baterkou a zhas\xEDn\xE1 lampy. Zhasni (F) a po\u010Dkej, nebo ji odl\xE1kej sv\u011Btlic\xED (G). Kdy\u017E si umyje\u0161 obli\u010Dej, ztrat\xED o tebe z\xE1jem."},orderly:{n:"Sanit\xE1\u0159",s:"Hl\xEDdkuje s lucernou. Vid\xED t\u011B.",d:"Obch\xE1z\xED odd\u011Blen\xED s lucernou. Se zapnutou baterkou t\u011B vid\xED zdaleka. Schovej se, ale ne p\u0159ed jeho o\u010Dima. Do vany a pod st\u016Fl ob\u010Das nahl\xE9dne."},guest:{n:"N\xE1v\u0161t\u011Bva",s:"Objev\xED se za tebou. Jen stoj\xED a kouk\xE1.",d:"Nic ti neud\u011Bl\xE1, kdy\u017E ji nech\xE1\u0161 b\xFDt: odvra\u0165 se a zmiz\xED. Kdy\u017E se k n\xED za\u010Dne\u0161 p\u0159ibli\u017Eovat, zachropt\xED. Je\u0161t\u011B o krok bl\xED\u017E a rozb\u011Bhne se za tebou. Studen\xE1 voda z umyvadla ji za\u017Eene."},shy:{n:"Pla\u0161an",s:"Boj\xED se t\u011B v\xEDc ne\u017E ty jeho.",d:"Neubl\xED\u017E\xED ti. Lekne se sv\u011Btla, krok\u016F i hlasu a ute\u010De. Stejn\u011B jako krysy a \u0161v\xE1bi."},corpse:{n:"Nebo\u017Et\xEDk",s:"Vstane z leh\xE1tka a jde se proj\xEDt.",d:"Nic ti neud\u011Bl\xE1. Le\u017E\xED pod plachtou, a kdy\u017E je n\u011Bkdo dlouho pobl\xED\u017E nebo plachtu odkryje, pomalu vstane. Kdy\u017E k n\u011Bmu p\u0159ijde\u0161, zastav\xED se a pod\xEDv\xE1 se na tebe."}};function Uc(n,e,t,i,s){let r=[];for(let o=0;o<40;o++){let a=Ys(e),l=St(a,t);l>6&&l<24&&r.push([Math.min(30,...i.map(c=>St(a,c)))-l*.25,a])}r.sort((o,a)=>a[0]-o[0]);for(let[,o]of r.slice(0,9)){let a=Cc(n,t.x,t.z,o.x,o.z);if(a&&a.length>2&&(s||a.slice(1,5).every((l,c)=>{let h={x:(l%n.N+.5)*2.2,z:((l/n.N|0)+.5)*2.2};return i.every(u=>St(h,u)>Math.min(St(t,u)-(c?.2:.9),6))})))return{x:o.x,z:o.z,path:a}}return null}var tf=class{constructor(e,t){Object.assign(this,{id:e,type:t.type,x:t.x,z:t.z,yaw:0,pi:t.pi,st:t.type==="guest"||t.type==="corpse"?5:0,up:0,t:0,tm:25+Math.random()*25,by:{},cool:0,burn:0,path:null,pk:-1,rp:0,wait:Math.random()*3,goal:null,seen:0,last:null,agg:0,home:{x:t.x,z:t.z}})}},zc=class{constructor(e,t,i){this.L=e,this.api=t,this.k=i,this.noises=[],this.time=0,this.ms=e.spawns.map((s,r)=>new tf(r,s)),this.open=[];for(let s=0;s<e.g.length;s++)(e.g[s]===1||e.g[s]===2)&&!e.blocked[s]&&this.open.push({x:(s%e.N+.5)*2.2,z:((s/e.N|0)+.5)*2.2});this.alarm=!1}noise(e,t,i){this.noises.push({x:e,z:t,r:i*(this.L.mod==="flood"?1.35:1)})}roam(e,t){let i=t?this.open.filter(r=>St(r,t)<14&&St(r,t)>5):this.open;return Ys(i.length?i:this.open)}farFrom(e,t){let i=this.open.filter(s=>St(s,e)>t);return Ys(i.length?i:this.open)}face(e,t,i,s,r=7){let o=Math.atan2(t-e.x,i-e.z)-e.yaw;o=Math.atan2(Math.sin(o),Math.cos(o)),e.yaw+=o*Math.min(1,s*r)}walk(e,t,i,s){let r=this.L;if(!t)return!0;e.rp-=s;let o=mn(r,t.x,t.z);if(!e.path||o!==e.pk&&e.rp<0||e.rp<-3){let l=Cc(r,e.x,e.z,t.x,t.z);if(e.path=l,e.pi=1,e.pk=o,e.rp=.35,!l)return!0}let a=i*this.k*s;for(;a>0;){let l,c;if(e.pi>=e.path.length){if(r.blocked[o]||o!==e.pk)return!0;l=t.x,c=t.z}else{let x=e.path[e.pi];l=(x%r.N+.5)*2.2,c=((x/r.N|0)+.5)*2.2;let g=r.doorAt[x];if(g>=0&&!r.doors[g].open){if(e.type==="crawler"&&e.st<2)return e.path=null,!0;if(e.type==="doll"){let f=Math.hypot(l-e.x,c-e.z)<1.5;if(this.dollDoor(e,g,f,s),f)return!1}else e.dw=(e.dw||0)+s;if(e.type!=="doll"&&Math.hypot(l-e.x,c-e.z)<1.5){if(r.doors[g].bar){if(e.type==="shy"||e.st<2&&!this.alarm)return e.path=null,!0;if(e.dw<1.15)return!1;e.dw=0;let f=r.doors[g];return f.bh=(f.bh||0)+1,this.noise(f.wx,f.wz,8),f.bh<(e.type==="orderly"?4:6)?(this.api.bang(g),!1):(f.bh=0,this.api.smash(g),!1)}if(e.dw<(e.st===2?.25:e.type==="shy"?.12:.7))return!1;this.api.door(g,1,e.st===2),e.dw=0}}}let h=l-e.x,u=c-e.z,p=Math.hypot(h,u);if(p<.05){if(e.pi>=e.path.length)return!0;e.pi++;continue}let m=Math.min(a,p);e.x+=h/p*m,e.z+=u/p*m,a-=m,this.face(e,l+h,c+u,s,9)}return!1}wash(e){e.wash=this.time+40;for(let t of this.ms)St(t,e)>16||(t.type==="moth"&&(t.st=3,t.cool=10,t.tg=null,t.memo=0,t.goal=this.farFrom(e,16),t.path=null),t.type==="guest"&&t.st!==5&&(t.st=3,t.goal=this.farFrom(e,12),t.path=null))}grab(e,t,i,s){let r=t.find(l=>l.id===e.catch);if(!r||r.hid<0)return e.catch=0,!1;let o=this.L.lockers[r.hid],a={x:o.xx,z:o.xz};return(this.go(e,a,s,i)||St(e,a)<.9)&&(e.catch=0,St(e,a)<2.4&&this.hit(e,r)),!0}hit(e,t){this.api.hit(t,e),e.cool=7,e.st=3,e.agg=0,e.last=null,e.path=null,e.goal=this.farFrom(t,16)}retreat(e,t,i){(this.go(e,e.goal,t,i)||e.cool<=0)&&(e.st=0,e.goal=null,e.wait=2)}watched(e,t,i,s){let r=this.ps||[];return r.some(o=>Vr(this.L,o,r,this.api.glow,e,t,i,s))}lit(e,t,i){return Pc(this.L,this.ps||[],e,t,i)||this.api.lit(e,t)||this.ms.some(s=>s.type==="orderly"&&Math.hypot(s.x-e,s.z-t)<4.5&&pt(this.L,s.x,s.z,e,t))}creep(e,t,i){if((e.cp=(e.cp??.3)-i)<0&&(e.cg=!e.cg,e.cp=e.cg?.7+Math.random()*.9:.35+Math.random()*.9),!e.cg)return;let{x:s,z:r,yaw:o}=e;if(this.walk(e,t,.5/this.k,i),this.lit(e.x,e.z,.42)){e.x=s,e.z=r,e.yaw=o;return}e.yaw=o;let a=Math.atan2(t.x-e.x,t.z-e.z)-o;e.yaw+=Math.max(-i*.7,Math.min(i*.7,Math.atan2(Math.sin(a),Math.cos(a))))}go(e,t,i,s){if(e.type!=="doll")return this.walk(e,t,i,s);let{x:r,z:o,yaw:a,path:l,pi:c}=e,h=this.walk(e,t,i,s);if((e.x!==r||e.z!==o)&&this.watched(e.x,e.z,.75,e.yaw)){let u=e.x-r,p=e.z-o,m=Math.hypot(u,p)||1;e.x=r,e.z=o,e.yaw=a,e.path===l&&(e.pi=c);let x=Math.min(m,.5*s),g=r+u/m*x,f=o+p/m*x;return!this.lit(g,f,.75)&&!this.lit(r+u/m*.4,o+p/m*.4,.5)&&(e.x=g,e.z=f),!1}return h}dollDoor(e,t,i,s){let r=this.L.doors[t];if(e.dd!==t||!i||(this.ps||[]).some(o=>o.st!=="dead"&&jn(this.L,o,r.wx,r.wz,.5))){e.dd=t,e.dw=0;return}r.bar||(e.dw||this.api.ev("door",e),e.dw+=s,e.dw>4&&(this.api.door(t,1,!1),e.dw=0))}update(e,t,i){this.time+=e,this.ps=t;let s=this.L,r=t.filter(l=>l.st==="ok"),o=r.filter(l=>l.hid<0);for(let l of o)l.n>.5&&this.noise(l.x,l.z,l.n);for(let l of r)l.hid>=0&&l.n>.5&&this.noise(l.x,l.z,l.n);let a=this.time<14&&!this.alarm;for(let l of this.ms){if(l.cool-=e,l.t+=e,l.stun>0){l.stun-=e;continue}if(!a){if(l.type==="shy"||l.type==="guest"||l.type==="corpse"){this[l.type](l,e,o);continue}if(l.type==="doll"&&(l.sn=this.watched(l.x,l.z,.42,l.yaw))&&l.st===3){l.cool<=0&&(l.st=0,l.goal=null);continue}if(l.st===3){this.retreat(l,l.type==="moth"?3:4.6,e);continue}this.alarm&&!l.al&&(l.al=1,l.goal={x:s.elev.x+(Math.random()-.5)*2,z:s.elev.z+2.2*2},l.path=null),this[l.type](l,e,o,i,r)}}this.noises.length=0}wander(e,t,i,s,r=3){if(e.wait>0){e.wait-=i;return}e.goal||(e.goal=this.roam(e,s)),this.go(e,e.goal,t,i)&&(e.goal=null,e.path=null,e.wait=Math.random()*r)}mimic(e){let t=e.filter(s=>s.st==="ok"),i=[];for(let s of this.ms)if(!(s.st===2||s.st===3||["shy","guest","corpse"].includes(s.type)))for(let r of t){let o=St(s,r);if(!(o<4.5||o>15))for(let a of e)a!==r&&St(r,a)>7&&i.push([s.id,a.id])}return i.length?Ys(i):null}near(e,t){let i=null,s=1e9;for(let r of t){let o=St(r,e);o<s&&(s=o,i=r)}return[i,s]}shy(e,t,i){let s=this.L,[r,o]=this.near(e,i),a=u=>{let p=Uc(s,this.open,e,i,u);return p?(e.goal={x:p.x,z:p.z},e.path=null,e.rp=0,e.st=3,e.t=0,!0):!1},l=r&&o<12&&pt(s,r.x,r.z,e.x,e.z),c=r?((e.x-r.x)*-Math.sin(r.yaw)+(e.z-r.z)*-Math.cos(r.yaw))/(o||1):0,h=l&&(o<(r.cr?3:6.5)||r.fl&&c>.93&&o<11)||this.noises.some(u=>St(u,e)<Math.min(6,u.r*.6));e.st===0&&(h?(e.st=1,e.t=0,e.cool<0&&(e.cool=4,this.api.ev("yelp",e))):this.wander(e,.8,t,null,7)),e.st===1?(r&&this.face(e,r.x,r.z,t,12),e.t>.32&&!a()&&(e.st=4,e.t=0)):e.st===3?this.go(e,e.goal,4.9,t)?(e.goal=null,e.path=null,h&&!a()?(e.st=4,e.t=0):h||(e.st=0,e.wait=3+Math.random()*5)):e.t>1&&l&&o<3.5&&(e.t=0,a()):e.st===4&&(r&&this.face(e,2*e.x-r.x,2*e.z-r.z,t,5),e.t>(o<2.4?.5:1.1)&&(e.t=0,!h&&o>7?(e.st=0,e.wait=2):a()||a(!0)))}corpse(e,t,i){let s=this.L,r=s.props[e.pi],[o,a]=this.near(e,i);if(e.st===5){if(r&&(e.x=r.x,e.z=r.z,e.yaw=r.ry,r.body||(e.tm=Math.min(e.tm,1.8))),(r&&!r.body||o&&a<6.5&&pt(s,o.x,o.z,e.x,e.z))&&(e.tm-=t*(a<3?1.6:1)),e.tm>0)return;if(e.st=6,e.t=0,r){let l=(h,u)=>({x:r.x+h*Math.cos(r.ry)+u*Math.sin(r.ry),z:r.z-h*Math.sin(r.ry)+u*Math.cos(r.ry)}),c=[[0,1.4],[.8,.4],[-.8,.4],[0,-1.4]].map(h=>l(...h)).find(h=>{let u={...h};return Oi(s,u,.28),St(u,h)<.12&&pt(s,r.x,r.z,h.x,h.z)})||Ys(this.open.filter(h=>St(h,r)<3.2).concat({x:r.x,z:r.z}));e.x=c.x,e.z=c.z}this.api.ev("rise",e);return}if(e.st===6){e.t>5.2&&(e.st=0,e.wait=1.2);return}if(e.st===1){o&&a<5&&this.face(e,o.x,o.z,t,1.6),(e.t>e.stare||!o||a>5)&&(e.st=0,e.wait=0,e.cool=9);return}if(o&&a<3&&e.cool<0&&pt(s,o.x,o.z,e.x,e.z)){e.st=1,e.t=0,e.stare=3+Math.random()*4,this.api.ev("stare",e);return}this.wander(e,.62/this.k,t,Math.random()<.4?o:null,5)}hide(e,t){e.st=5,e.by={},e.path=e.goal=null,e.tm=t??(Math.random()<.2?7:35+Math.random()*40)}notice(e,t){let i=this.ms[e],s=(this.ps||[]).find(r=>r.id===t);i?.type==="guest"&&s&&i.st<2&&(i.by[t]??=St(s,i))}appear(e,t){t=t.filter(h=>!(h.wash>this.time));let i=this.L,s=Ys(t),r=s&&mn(i,s.x,s.z),o=s&&i.g[r]===1&&i.rooms.find(h=>{let u=r%i.N,p=r/i.N|0;return u>=h.x&&p>=h.y&&u<h.x+h.w&&p<h.y+h.h});if(!o)return!1;let a=this.ps.filter(h=>h.st!=="dead").flatMap(h=>[{x:h.x,z:h.z,yaw:h.yaw},{x:h.tx||h.x,z:h.tz||h.z,yaw:h.me?h.yaw:h.tyaw??h.yaw}].map(u=>({...u,va:(h.va||1.1)+.3}))),l=this.open.filter(h=>h.x>o.x*2.2&&h.z>o.y*2.2&&h.x<(o.x+o.w)*2.2&&h.z<(o.y+o.h)*2.2&&St(h,s)>2.9&&St(h,s)<9.5&&this.ps.every(u=>St(h,u)>2.6)&&pt(i,s.x,s.z,h.x,h.z)&&i.doors.every(u=>Math.hypot(u.wx-h.x,u.wz-h.z)>2.3)&&!a.some(u=>jn(i,u,h.x,h.z,.5)));if(!l.length)return!1;let c=Ys(l);return Object.assign(e,{x:c.x,z:c.z,yaw:Math.atan2(s.x-c.x,s.z-c.z),st:0,by:{},un:0,life:0,path:null,goal:null,lost:0}),!0}guest(e,t,i){let s=this.L;if(e.st===5){if((e.tm-=t)>0)return;e.tm=.7,!this.alarm&&!this.ms.some(l=>l.st===2&&l.type!=="doll")&&this.appear(e,i);return}let r=this.watched(e.x,e.z,.45,e.yaw);if(e.st===3){r?this.go(e,e.goal,4.4,t)&&(e.goal=this.farFrom(e,10),e.path=null):this.hide(e);return}if(e.st===2){let l=i.find(h=>h.id===e.tg),c=l?St(l,e):99;l&&(e.lost=pt(s,e.x,e.z,l.x,l.z)?0:e.lost+t,e.t>.35&&this.go(e,l,3.9,t),c<1.15&&!e.lost&&(this.api.hit(l,e),e.t=99)),(!l||e.t>12||e.lost>4)&&(e.st=3,e.goal=this.farFrom(e,14),e.path=null);return}e.life+=t,e.un=r?0:e.un+t;let o=0,a=0;for(let l of i){let c=e.by[l.id];if(c===void 0)continue;a++;let h=St(l,e);if(h<Math.max(c-1.8,1.6)){e.st=2,e.t=0,e.lost=0,e.tg=l.id,this.api.ev("spot",e);return}h<c-.7&&(o=1)}if(e.st=o,!r){let[l,c]=this.near(e,i);(a?e.un>1.1:c<1.7||e.life>45||e.un>3&&(!l||c>12||!pt(s,l.x,l.z,e.x,e.z)))&&this.hide(e,a?void 0:9)}}listener(e,t,i){let s=null,r=0;for(let l of this.noises){let c=St(l,e),h=pt(oa(this),e.x,e.z,l.x,l.z)?1:.72,u=l.r*h-c;u>r&&(r=u,s=l)}s&&(e.last={x:s.x,z:s.z},St(s,e)<6.5||e.st===2?(e.st!==2&&(e.t=0),e.st=2,e.heard=2.6):e.st<1&&(e.st=1),e.goal=null,e.wait=0),e.st===2?(e.heard-=t,e.t>.45&&this.go(e,e.last,4.3,t)&&e.heard<0&&(e.st=1,e.wait=3,e.last=null)):e.st===1?e.last?this.go(e,e.last,2.2,t)&&(e.last=null,e.wait=3.5):(e.wait-=t)<0&&(e.st=0):this.wander(e,1.15,t,null,5);let[o,a]=this.near(e,i);o&&e.cool<0&&a<(e.st===2?1.25:.85)&&pt(oa(this),e.x,e.z,o.x,o.z)&&this.hit(e,o)}doll(e,t,i,s,r){let o=e.sn,[a,l]=this.near(e,i);if(!e.wake){o&&l<15?(e.wake=1,e.agg=0,this.api.ev("doll",e)):o||this.wander(e,.9,t,a&&Math.random()<.5?a:null,8);return}if(o){e.st=4,e.held=(e.held||0)+t,a&&l>1.6&&!this.lit(e.x,e.z,.42)&&this.creep(e,a,t);return}if(!a){e.st=0;return}if(e.st=2,e.agg+=t,e.agg>38){e.wake=0,e.st=3,e.cool=14,e.goal=this.farFrom(a,18),e.path=null;return}if(l<1.15&&e.cool<0&&pt(oa(this),e.x,e.z,a.x,a.z)){this.hit(e,a),e.wake=0;return}l>.95&&this.go(e,a,l>9?3.1:3.7,t);let c=e.yaw;this.face(e,a.x,a.z,t,20),this.watched(e.x,e.z,.42,e.yaw)&&(e.yaw=c)}crawler(e,t,i,s,r){let o=oa(this),[a,l]=this.near(e,i),c=0;for(let m of i){if(!m.fl)continue;let x=St(m,e);if(x>(m.foc?15:10))continue;((e.x-m.x)*-Math.sin(m.yaw)+(e.z-m.z)*-Math.cos(m.yaw))/(x||1)>(m.foc?.95:.9)&&pt(o,m.x,m.z,e.x,e.z)&&(c+=(m.foc?2.8:.8)*(m.bp||1))}for(let m of s)St(m,e)<4.5&&pt(o,m.x,m.z,e.x,e.z)&&(c+=2);if(e.burn=Math.max(0,e.burn+(c?c*t:-t*.4)),e.hot=c>0,e.burn>1.15){e.burn=0,e.st=3,e.cool=13,e.up=1,e.goal=this.farFrom(a||e,14),e.path=null,this.api.ev("flee",e);return}if(e.st===2){a&&e.t>.5&&(e.tgId=a.id);let m=r.find(x=>x.hid>=0&&x.id===e.tgId&&!e.catch&&["bed","desk","optable"].includes(o.lockers[x.hid].k)&&St(x,e)<6);if(m&&(e.catch=m.id),e.catch&&(e.up=0,this.grab(e,r,t,4.2)))return}else e.catch=0,e.tgId=a&&St(a,e)<9?a.id:0;if(!a){e.up=1,e.st=0,this.wander(e,1.6,t);return}let h=!a.fl&&!this.api.lit(a.x,a.z),u=a.fl&&((e.x-a.x)*-Math.sin(a.yaw)+(e.z-a.z)*-Math.cos(a.yaw))/(l||1)>.75,p=pt(o,e.x,e.z,a.x,a.z);if(e.st===2){e.up=0,e.t>.5&&this.go(e,a,4.75,t),this.face(e,a.x,a.z,t),l<1.2&&e.cool<0&&p?this.hit(e,a):e.t>9&&(e.st=3,e.cool=8,e.goal=this.farFrom(a,12),e.path=null);return}if(e.up=1,e.st=l<13?1:0,l<12&&(e.agg+=t*(h?1.6:u?-.7:.32)*(this.api.lit(a.x,a.z)?.3:1)),e.agg=Math.max(0,e.agg),e.agg>6&&l<9&&p&&e.cool<0&&!u){e.st=2,e.t=0,e.agg=0,e.path=null,this.api.ev("lunge",e);return}l>7?this.go(e,a,2.5,t)&&(e.path=null,this.wander(e,1.8,t,a,1)):l<4||u?((!e.goal||St(e.goal,a)<5)&&(e.goal=this.roam(e,a),e.path=null),this.go(e,e.goal,2.7,t)&&(e.goal=null)):this.face(e,a.x,a.z,t)}moth(e,t,i,s){let r=null,o=0;for(let l of s){let c=34-St(l,e);c>o&&(o=c,r=l)}for(let l of i)if(l.fl&&!(l.wash>this.time)){let c=19+(l.foc?6:0)-St(l,e);c>o&&(o=c,r=l)}if(r?(e.memo=1.6,e.tg={x:r.x,z:r.z,id:r.id,p:r.st?r:null},e.st=2):e.memo>0?e.memo-=t:(e.st=0,e.tg=null),e.tg){let l=St(e.tg,e);this.face(e,e.tg.x,e.tg.z,t,3);let c=(l>8?2.3:1.75)*this.k*t;l>.9&&(e.x+=(e.tg.x-e.x)/l*c,e.z+=(e.tg.z-e.z)/l*c),r&&e.tg.p&&l<1.35&&e.cool<0&&this.hit(e,e.tg.p);return}(!e.goal||St(e,e.goal)<.6)&&(e.goal=this.roam(e)),this.face(e,e.goal.x,e.goal.z,t,1.5);let a=St(e,e.goal)||1;e.x+=(e.goal.x-e.x)/a*.85*t,e.z+=(e.goal.z-e.z)/a*.85*t}orderly(e,t,i,s,r){let o=oa(this),a=null,l=1e9;for(let c of r){let h=St(c,e),u=c.hid>=0&&o.lockers[c.hid].k;if((u==="tub"||u==="desk")&&e.cool<0&&h<1.9&&pt(o,e.x,e.z,c.x,c.z)&&((c.x-e.x)*Math.sin(e.yaw)+(c.z-e.z)*Math.cos(e.yaw))/h>.3&&(e.peek=(e.peek||0)+t,e.peek>1.6)){e.peek=0,e.catch=0,this.api.ev("spot",e),this.hit(e,c);return}let p=((c.x-e.x)*Math.sin(e.yaw)+(c.z-e.z)*Math.cos(e.yaw))/(h||1);if(c.hid>=0)continue;let m=c.fl||this.api.lit(c.x,c.z),x=(m?17:c.cr?3:6)*(e.st===2?1.35:1);h>x||p<.45&&h>1.6||h<l&&pt(o,e.x,e.z,c.x,c.z)&&(a=c,l=h)}if(a)if(e.seen=Math.min(1,e.seen+t*(e.st===2?9:l<5?3:1.3)),e.last={x:a.x,z:a.z,id:a.id},e.tgId=a.id,e.seen>=1)e.st!==2&&(e.t=0,this.api.ev("spot",e)),e.st=2,e.lost=0;else{e.st<1&&(e.st=1),this.face(e,a.x,a.z,t,4);return}else e.seen=Math.max(0,e.seen-t*.4);if(e.st===2){e.lost+=t;let c=r.find(h=>h.id===e.tgId);if(c&&c.hid>=0&&e.lost<1.3&&!e.catch&&(e.catch=c.id),e.catch){let h=r.find(u=>u.id===e.catch);if(!h||h.hid<0)e.catch=0;else{this.grab(e,r,t,3.6);return}}e.t>.5&&(this.go(e,e.last,3.95,t)||e.lost>6)&&e.lost>1.2&&(e.st=1,e.wait=5,e.goal=null),a&&l<1.4&&e.cool<0&&this.hit(e,a);return}if(e.st===1){e.wait-=t,e.yaw+=Math.sin(e.t*1.4)*t*1.5,e.wait<0&&(e.st=0,e.goal=e.last?this.roam(e,e.last):null,e.last=null,e.path=null);return}this.wander(e,1.55,t,null,2)}pack(){return this.ms.map(e=>[e.id,+e.x.toFixed(2),+e.z.toFixed(2),+e.yaw.toFixed(2),e.st,e.up,e.hot?1:0])}unpack(e){for(let[t,i,s,r,o,a]of e){let l=this.ms[t];l&&Object.assign(l,{x:i,z:s,yaw:r,st:l.type==="guest"?5:l.type==="shy"||l.type==="corpse"&&o===6?0:o===4?2:o,up:a,path:null,wake:o===4||o===2?1:0,goal:null}),l&&l.st===3&&(l.goal=this.farFrom(l,10),l.cool=6),l&&l.st===2&&(l.last={x:i,z:s})}}},oa=n=>n.L;var sf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return xb(e).buffer}};function xb(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function af(n){return new rf(n).unpack()}function lf(n){let e=new of,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var rf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},of=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,l=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(l)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new sf,this._textEncoder=new TextEncoder}};var om=!0,am=!0;function $r(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Hi(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){aa("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,l){if(a!==e)return r.apply(this,arguments);let c=h=>{let u=t(h);u&&(l.handleEvent?l.handleEvent(u):l(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(l,c),r.apply(this,[a,c])};let o=s.removeEventListener;s.removeEventListener=function(a,l){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(l))return o.apply(this,arguments);let c=this._eventMap[e].get(l);return this._eventMap[e].delete(l),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,c])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function lm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(om=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function cm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(am=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function aa(){if(typeof window=="object"){if(om)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Zr(n,e){am&&console.warn(n+" is deprecated, please use "+e+" instead.")}function hm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt($r(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt($r(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt($r(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=$r(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function rm(n){return Object.prototype.toString.call(n)==="[object Object]"}function hf(n){return rm(n)?Object.keys(n).reduce(function(e,t){let i=rm(n[t]),s=i?hf(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function cf(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?cf(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{cf(n,n.get(s),t)})}))}function uf(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&cf(n,a,s)})}),s}var Bc={};Ca(Bc,{fixNegotiationNeeded:()=>xf,shimAddTrackRemoveTrack:()=>gf,shimAddTrackRemoveTrackWithNative:()=>fm,shimGetSendersWithDtmf:()=>pf,shimGetUserMedia:()=>Fc,shimMediaStream:()=>ff,shimOnTrack:()=>df,shimPeerConnection:()=>Oc,shimSenderReceiverGetStats:()=>mf});var um=aa;function Fc(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let l={};return Object.keys(a).forEach(c=>{if(c==="require"||c==="advanced"||c==="mediaSource")return;let h=typeof a[c]=="object"?a[c]:{ideal:a[c]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(p,m){return p?p+m.charAt(0).toUpperCase()+m.slice(1):m==="deviceId"?"sourceId":m};if(h.ideal!==void 0){l.optional=l.optional||[];let p={};typeof h.ideal=="number"?(p[u("min",c)]=h.ideal,l.optional.push(p),p={},p[u("max",c)]=h.ideal,l.optional.push(p)):(p[u("",c)]=h.ideal,l.optional.push(p))}h.exact!==void 0&&typeof h.exact!="number"?(l.mandatory=l.mandatory||{},l.mandatory[u("",c)]=h.exact):["min","max"].forEach(p=>{h[p]!==void 0&&(l.mandatory=l.mandatory||{},l.mandatory[u(p,c)]=h[p])})}),a.advanced&&(l.optional=(l.optional||[]).concat(a.advanced)),l},s=function(a,l){if(e.version>=61)return l(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let c=function(h,u,p){u in h&&!(p in h)&&(h[p]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),c(a.audio,"autoGainControl","googAutoGainControl"),c(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let c=a.video.facingMode;c=c&&(typeof c=="object"?c:{ideal:c});let h=e.version<66;if(c&&(c.exact==="user"||c.exact==="environment"||c.ideal==="user"||c.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(c.exact==="environment"||c.ideal==="environment"?u=["back","rear"]:(c.exact==="user"||c.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(p=>{p=p.filter(x=>x.kind==="videoinput");let m=p.find(x=>u.some(g=>x.label.toLowerCase().includes(g)));return!m&&p.length&&u.includes("back")&&(m=p[p.length-1]),m&&(a.video.deviceId=c.exact?{exact:m.deviceId}:{ideal:m.deviceId}),a.video=i(a.video),um("chrome: "+JSON.stringify(a)),l(a)})}a.video=i(a.video)}return um("chrome: "+JSON.stringify(a)),l(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,l,c){s(a,h=>{t.webkitGetUserMedia(h,l,u=>{c&&c(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(l){return s(l,c=>a(c).then(h=>{if(c.audio&&!h.getAudioTracks().length||c.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function ff(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function df(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(l=>l.track&&l.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Hi(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function pf(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,l){let c=s.apply(this,arguments);return c||(c=e(this,a),this._senders.push(c)),c};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let l=this._senders.indexOf(a);l!==-1&&this._senders.splice(l,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(l=>l.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function mf(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>uf(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Hi(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>uf(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(l=>{l.track===s&&(r?a=!0:r=l)}),this.getReceivers().forEach(l=>(l.track===s&&(o?a=!0:o=l),l.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function fm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let l=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(l)===-1&&this._shimmedLocalStreams[a.id].push(l):this._shimmedLocalStreams[a.id]=[a,l],l};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(c=>{if(this.getSenders().find(u=>u.track===c))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let l=this.getSenders().filter(c=>a.indexOf(c)===-1);this._shimmedLocalStreams[o.id]=[o].concat(l)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let l=this._shimmedLocalStreams[a].indexOf(o);l!==-1&&this._shimmedLocalStreams[a].splice(l,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function gf(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return fm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(m=>m.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let p=[].slice.call(arguments,1);if(p.length!==1||!p[0].getTracks().find(g=>g===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(g=>g.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let x=this._streams[u.id];if(x)x.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let g=new n.MediaStream([h]);this._streams[u.id]=g,this._reverseStreams[g.id]=u,this.addStream(g)}return this.getSenders().find(g=>g.track===h)};function r(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(p=>{let m=c._reverseStreams[p],x=c._streams[m.id];u=u.replace(new RegExp(x.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(c,h){let u=h.sdp;return Object.keys(c._reverseStreams||[]).forEach(p=>{let m=c._reverseStreams[p],x=c._streams[m.id];u=u.replace(new RegExp(m.id,"g"),x.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(c){let h=n.RTCPeerConnection.prototype[c],u={[c](){let p=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[x=>{let g=r(this,x);p[0].apply(null,[g])},x=>{p[1]&&p[1].apply(null,x)},arguments[2]]):h.apply(this,arguments).then(x=>r(this,x))}};n.RTCPeerConnection.prototype[c]=u[c]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let l=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let c=l.get.apply(this);return c.type===""?c:r(this,c)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let p;Object.keys(this._streams).forEach(m=>{this._streams[m].getTracks().find(g=>h.track===g)&&(p=this._streams[m])}),p&&(p.getTracks().length===1?this.removeStream(this._reverseStreams[p.id]):p.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Oc(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function xf(n,e){e.version>102||Hi(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Gc={};Ca(Gc,{shimAddTransceiver:()=>wf,shimCreateAnswer:()=>Af,shimCreateOffer:()=>Ef,shimGetDisplayMedia:()=>dm,shimGetParameters:()=>Tf,shimGetStats:()=>vf,shimGetUserMedia:()=>Hc,shimOnTrack:()=>yf,shimPeerConnection:()=>Vc,shimRTCDataChannel:()=>Sf,shimReceiverGetStats:()=>bf,shimRemoveStream:()=>Mf,shimSenderGetStats:()=>_f});function Hc(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){Zr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,l){a in o&&!(l in o)&&(o[l]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function dm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function yf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Vc(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function vf(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(l=>{if(e.version<53&&!o)try{l.forEach(c=>{c.type=t[c.type]||c.type})}catch(c){if(c.name!=="TypeError")throw c;l.forEach((h,u)=>{l.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return l}).then(o,a)}}function _f(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function bf(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Hi(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Mf(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Zr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Sf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function wf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,l=a.getParameters();(!("encodings"in l)||l.encodings.length===1&&Object.keys(l.encodings[0]).length===0)&&(l.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(l).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Tf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ef(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Af(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Wc={};Ca(Wc,{shimAudioContext:()=>Nf,shimCallbacksAPI:()=>Pf,shimConstraints:()=>pm,shimCreateOfferLegacy:()=>kf,shimGetUserMedia:()=>If,shimLocalStreamsAPI:()=>Rf,shimRTCIceServerUrls:()=>Lf,shimRemoteStreamsAPI:()=>Cf,shimTrackEventTransceiver:()=>Df});function Rf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Cf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Pf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],p=t.apply(this,[u]);return h?(p.then(c,h),Promise.resolve()):p},e.createAnswer=function(c,h){let u=arguments.length>=2?arguments[2]:arguments[0],p=i.apply(this,[u]);return h?(p.then(c,h),Promise.resolve()):p};let a=function(l,c,h){let u=s.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(l,c,h){let u=r.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(l,c,h){let u=o.apply(this,[l]);return h?(u.then(c,h),Promise.resolve()):u},e.addIceCandidate=a}function If(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(pm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function pm(n){return n&&n.video!==void 0?Object.assign({},n,{video:hf(n.video)}):n}function Lf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Zr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Df(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function kf(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Nf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Ff={};Ca(Ff,{removeExtmapAllowMixed:()=>Yc,shimAddIceCandidateNullOrEmpty:()=>ua,shimConnectionState:()=>qc,shimMaxMessageSize:()=>ca,shimParameterlessSetLocalDescription:()=>fa,shimRTCIceCandidate:()=>la,shimRTCIceCandidateRelayProtocol:()=>Xc,shimSendThrowTypeError:()=>ha});var Jr=Cd(Uf());function la(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=Jr.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Hi(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Xc(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Hi(n,"icecandidate",e=>{if(e.candidate){let t=Jr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ca(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let l=Jr.default.splitSections(a.sdp);return l.shift(),l.some(c=>{let h=Jr.default.parseMLine(c);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let l=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(l===null||l.length<2)return-1;let c=parseInt(l[1],10);return c!==c?-1:c},s=function(a){let l=65536;return e.browser==="firefox"&&(e.version<57?a===-1?l=16384:l=2147483637:e.version<60?l=e.version===57?65535:65536:l=2147483637),l},r=function(a,l){let c=65536;e.browser==="firefox"&&e.version===57&&(c=65535);let h=Jr.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?c=parseInt(h[0].substring(19),10):e.browser==="firefox"&&l!==-1&&(c=2147483637),c},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:l}=this.getConfiguration();l==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let l=i(arguments[0]),c=s(l),h=r(arguments[0],l),u;c===0&&h===0?u=Number.POSITIVE_INFINITY:c===0||h===0?u=Math.max(c,h):u=Math.min(c,h);let p={};Object.defineProperty(p,"maxMessageSize",{get(){return u}}),this._sctp=p}return o.apply(this,arguments)}}function ha(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let l=arguments[0],c=l.length||l.size||l.byteLength;if(s.readyState==="open"&&r.sctp&&c>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Hi(n,"datachannel",s=>(t(s.channel,s.target),s))}function qc(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Yc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function ua(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function fa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var yb=Cd(Uf());function mm({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=aa,i=hm(n),s={browserDetails:i,commonShim:Ff,extractVersion:$r,disableLog:lm,disableWarnings:cm,sdp:yb};switch(i.browser){case"chrome":if(!Bc||!Oc||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Bc,ua(n,i),fa(n,i),Fc(n,i),ff(n,i),Oc(n,i),df(n,i),gf(n,i),pf(n,i),mf(n,i),xf(n,i),la(n,i),Xc(n,i),qc(n,i),ca(n,i),ha(n,i),Yc(n,i);break;case"firefox":if(!Gc||!Vc||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Gc,ua(n,i),fa(n,i),Hc(n,i),Vc(n,i),vf(n,i),yf(n,i),Mf(n,i),_f(n,i),bf(n,i),Sf(n,i),wf(n,i),Tf(n,i),Ef(n,i),Af(n,i),la(n,i),qc(n,i),ca(n,i),ha(n,i);break;case"safari":if(!Wc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Wc,ua(n,i),fa(n,i),Lf(n,i),kf(n,i),Pf(n,i),Rf(n,i),Cf(n,i),Df(n,i),If(n,i),Nf(n,i),la(n,i),Xc(n,i),ca(n,i),ha(n,i),Yc(n,i);break;default:t("Unsupported browser!");break}return s}var vb=mm({window:typeof window>"u"?void 0:window}),Of=vb;function $s(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var $c=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),l=e.slice(o,a),c={__peerData:this._dataCount,n:r,data:l,total:s};t.push(c),o=a,r++}return this._dataCount++,t}}};function _b(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Bf=Of.default||Of,da=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Bf.browserDetails.browser}getVersion(){return Bf.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Bf.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},bb=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),xm=()=>Math.random().toString(36).slice(2),gm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Hf=class extends $c{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=gm,this.browser=da.getBrowser(),this.browserVersion=da.getVersion(),this.pack=lf,this.unpack=af,this.supports=(function(){let t={browser:da.isBrowserSupported(),webRTC:da.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(gm),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!da.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=bb,this.randomToken=xm}},Gn=new Hf,Mb="PeerJS: ";var Vf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Mb,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},ze=new Vf,$f={},Sb=Object.prototype.hasOwnProperty,On="~";function ma(){}Object.create&&(ma.prototype=Object.create(null),new ma().__proto__||(On=!1));function wb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function ym(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new wb(t,i||n,s),o=On?On+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function jc(n,e){--n._eventsCount===0?n._events=new ma:delete n._events[e]}function kn(){this._events=new ma,this._eventsCount=0}kn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Sb.call(t,i)&&e.push(On?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};kn.prototype.listeners=function(e){var t=On?On+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};kn.prototype.listenerCount=function(e){var t=On?On+e:e,i=this._events[t];return i?i.fn?1:i.length:0};kn.prototype.emit=function(e,t,i,s,r,o){var a=On?On+e:e;if(!this._events[a])return!1;var l=this._events[a],c=arguments.length,h,u;if(l.fn){switch(l.once&&this.removeListener(e,l.fn,void 0,!0),c){case 1:return l.fn.call(l.context),!0;case 2:return l.fn.call(l.context,t),!0;case 3:return l.fn.call(l.context,t,i),!0;case 4:return l.fn.call(l.context,t,i,s),!0;case 5:return l.fn.call(l.context,t,i,s,r),!0;case 6:return l.fn.call(l.context,t,i,s,r,o),!0}for(u=1,h=new Array(c-1);u<c;u++)h[u-1]=arguments[u];l.fn.apply(l.context,h)}else{var p=l.length,m;for(u=0;u<p;u++)switch(l[u].once&&this.removeListener(e,l[u].fn,void 0,!0),c){case 1:l[u].fn.call(l[u].context);break;case 2:l[u].fn.call(l[u].context,t);break;case 3:l[u].fn.call(l[u].context,t,i);break;case 4:l[u].fn.call(l[u].context,t,i,s);break;default:if(!h)for(m=1,h=new Array(c-1);m<c;m++)h[m-1]=arguments[m];l[u].fn.apply(l[u].context,h)}}return!0};kn.prototype.on=function(e,t,i){return ym(this,e,t,i,!1)};kn.prototype.once=function(e,t,i){return ym(this,e,t,i,!0)};kn.prototype.removeListener=function(e,t,i,s){var r=On?On+e:e;if(!this._events[r])return this;if(!t)return jc(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&jc(this,r);else{for(var a=0,l=[],c=o.length;a<c;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&l.push(o[a]);l.length?this._events[r]=l.length===1?l[0]:l:jc(this,r)}return this};kn.prototype.removeAllListeners=function(e){var t;return e?(t=On?On+e:e,this._events[t]&&jc(this,t)):(this._events=new ma,this._eventsCount=0),this};kn.prototype.off=kn.prototype.removeListener;kn.prototype.addListener=kn.prototype.on;kn.prefixed=On;kn.EventEmitter=kn;$f=kn;var Zs={};$s(Zs,"ConnectionType",()=>Ms);$s(Zs,"PeerErrorType",()=>an);$s(Zs,"BaseConnectionErrorType",()=>Gf);$s(Zs,"DataConnectionErrorType",()=>Zf);$s(Zs,"SerializationType",()=>th);$s(Zs,"SocketEventType",()=>bs);$s(Zs,"ServerMessageType",()=>Dn);var Ms=(function(n){return n.Data="data",n.Media="media",n})({}),an=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Gf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Zf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),th=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),bs=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Dn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),vm="1.5.5",Wf=class extends $f.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+vm),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),ze.log("Server message received:",r)}catch{ze.log("Invalid server message",s.data);return}this.emit(bs.Message,r)},this._socket.onclose=s=>{this._disconnected||(ze.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(bs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),ze.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){ze.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Dn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(bs.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},Zc=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ms.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){ze.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;ze.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(ze.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Dn.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":ze.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Gf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":ze.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Gf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":ze.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},ze.log("Listening for data channel"),e.ondatachannel=o=>{ze.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},ze.log("Listening for remote stream"),e.ontrack=o=>{ze.log("Received remote stream");let a=o.streams[0],l=r.getConnection(t,i);if(l.type===Ms.Media){let c=l;this._addStreamToMediaConnection(a,c)}}}cleanup(){ze.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);ze.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),ze.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ms.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Dn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(an.WebRTC,s),ze.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(an.WebRTC,i),ze.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();ze.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),ze.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Dn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(an.WebRTC,s),ze.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(an.WebRTC,i),ze.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;ze.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),ze.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(an.WebRTC,o),ze.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){ze.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),ze.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(an.WebRTC,t),ze.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(ze.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return ze.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){ze.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},Jc=class extends $f.EventEmitter{emitError(e,t){ze.error("Error:",t),this.emit("error",new Xf(`${e}`,t))}},Xf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Kc=class extends Jc{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Qc=class n extends Kc{static#e=this.ID_PREFIX="mc_";get type(){return Ms.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Gn.randomToken(),this._negotiator=new Zc(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ze.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{ze.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){ze.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Dn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Dn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:ze.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){ze.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},qf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",vm),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){ze.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Gn.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Gn.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw ze.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},eh=class n extends Kc{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ms.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+xm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Zc(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ze.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{ze.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{ze.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Zf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Dn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Dn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:ze.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},ga=class extends eh{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>eh.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return ze.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},pa=class extends ga{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new $c,this.serialization=th.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=af(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=_b(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=lf(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);ze.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Yf=class extends ga{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=th.None}},jf=class extends ga{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Gn.chunkedMTU){this.emitError(Zf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=th.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var xa=class n extends Jc{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Yf,json:jf,binary:pa,"binary-utf8":pa,default:pa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Gn.CLOUD_HOST,port:Gn.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Gn.randomToken(),config:Gn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Gn.CLOUD_HOST?this._options.secure=Gn.isSecure():this._options.host==Gn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&ze.setLogFunction(this._options.logFunction),ze.logLevel=this._options.debug||0,this._api=new qf(t),this._socket=this._createServerConnection(),!Gn.supports.audioVideo&&!Gn.supports.data){this._delayedAbort(an.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Gn.validateId(i)){this._delayedAbort(an.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(an.ServerError,s))}_createServerConnection(){let e=new Wf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(bs.Message,t=>{this._handleMessage(t)}),e.on(bs.Error,t=>{this._abort(an.SocketError,t)}),e.on(bs.Disconnected,()=>{this.disconnected||(this.emitError(an.Network,"Lost connection to server."),this.disconnect())}),e.on(bs.Close,()=>{this.disconnected||this._abort(an.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case Dn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Dn.Error:this._abort(an.ServerError,i.msg);break;case Dn.IdTaken:this._abort(an.UnavailableID,`ID "${this.id}" is taken`);break;case Dn.InvalidKey:this._abort(an.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Dn.Leave:ze.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Dn.Expire:this.emitError(an.PeerUnavailable,`Could not connect to peer ${s}`);break;case Dn.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),ze.warn(`Offer received for existing Connection ID:${r}`)),i.type===Ms.Media){let l=new Qc(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=l,this._addConnection(s,o),this.emit("call",l)}else if(i.type===Ms.Data){let l=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=l,this._addConnection(s,o),this.emit("connection",l)}else{ze.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let l of a)o.handleMessage(l);break}default:{if(!i){ze.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):ze.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){ze.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(an.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){ze.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(an.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){ze.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Qc(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){ze.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){ze.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(ze.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;ze.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)ze.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)ze.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(an.ServerError,t))}};var Qf="oddeleni0-",_m=4,bm="ABCDEFGHJKLMNPRSTUVXYZ",Kr=n=>String(n??"").slice(0,14)||"Hr\xE1\u010D",Tb=()=>Array.from(crypto.getRandomValues(new Uint32Array(5)),n=>bm[n%bm.length]).join(""),te={peer:null,door:null,id:null,host:null,code:"",name:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map,on:{},stream:()=>null},Jf={"peer-unavailable":"M\xEDstnost s t\xEDmhle k\xF3dem neexistuje.",network:"Nejde se spojit se seznamovac\xEDm serverem. Zkontroluj internet.","browser-incompatible":"Prohl\xED\u017Ee\u010D neum\xED WebRTC.","server-error":"Seznamovac\xED server neodpov\xEDd\xE1, zkus to za chv\xEDli."},ed=n=>new Promise((e,t)=>{let i=n?new xa(n):new xa,s=setTimeout(()=>{i.destroy(),t({type:"network"})},12e3);i.once("open",()=>{clearTimeout(s),e(i)}),i.once("error",r=>{clearTimeout(s),i.destroy(),t(r)})}),ya=(n,e)=>{let t=te.conns.get(n);if(t?.open)try{return t.send(e),!0}catch{}return!1};te.send=n=>{for(let e of n.to?[n.to]:te.order)e!==te.id&&!ya(e,n)&&e!==te.host&&te.id!==te.host&&ya(te.host,{s:"via",to:e,m:n})};var va=()=>te.host===te.id;function nh(n,e){te.conns.set(e,n),te.last.set(e,performance.now()),n.on("data",t=>{!t||typeof t!="object"||(te.last.set(e,performance.now()),Eb(e,t))}),n.on("close",()=>td(e,n)),n.on("error",()=>{})}function Eb(n,e){if(e.s!=="ping"){if(e.s==="bye"){let t=te.conns.get(n);td(n,t),t?.close();return}if(e.s==="via"){va()&&te.order.includes(n)&&te.order.includes(e.to)&&e.m&&typeof e.m=="object"&&ya(e.to,{s:"rel",f:n,m:e.m});return}if(e.s==="rel"){n===te.host&&te.order.includes(e.f)&&e.m&&!e.m.s&&te.on.msg({...e.m,f:e.f});return}if(e.s==="peer"){if(n===te.host&&!te.order.includes(e.id)){te.order.push(e.id),te.names[e.id]=Kr(e.name),te.on.peer(e.id,te.names[e.id]);let t=te.wait.get(e.id);t&&(te.wait.delete(e.id),Sm(t))}return}if(e.s==="left"){n===te.host&&Kf(e.id);return}!e.s&&te.order.includes(n)&&te.on.msg({...e,f:n})}}function td(n,e){e&&te.conns.get(n)!==e||(te.conns.delete(n),te.order.includes(n)&&(va()?(Kf(n),te.send({s:"left",id:n})):n===te.host&&Kf(n)))}function Kf(n){if(!te.order.includes(n)||n===te.id)return;te.order=te.order.filter(i=>i!==n);let e=te.conns.get(n);te.conns.delete(n),e?.close(),te.calls.get(n)?.close(),te.calls.delete(n),n===te.host&&(te.host=te.order[0],va()&&Ab(te.code)),te.on.left(n,te.host)}async function Ab(n){for(let e=0;e<8&&te.peer&&te.code===n&&va();e++){await new Promise(t=>setTimeout(t,2500+e*1500));try{let t=await ed(Qf+n);if(te.code!==n||!te.peer){t.destroy();return}te.door=t,Mm(t);return}catch{}}}function Mm(n){n.on("connection",e=>e.on("open",()=>{let t=e.metadata||{};if(t.join){if(!va()||te.order.length>=_m){e.send({s:"err",msg:te.order.length>=_m?"M\xEDstnost je pln\xE1.":"M\xEDstnost u\u017E neexistuje."}),setTimeout(()=>e.close(),600);return}let i=e.peer;if(te.order.includes(i))return e.close();let s=Kr(t.name);nh(e,i),e.send({s:"joined",host:te.id,peers:te.order.map(r=>({id:r,name:te.names[r]}))}),te.send({s:"peer",id:i,name:s}),te.order.push(i),te.names[i]=s,te.on.peer(i,s)}else te.conns.has(e.peer)||nh(e,e.peer)})),n.on("call",e=>te.order.includes(e.peer)?Sm(e):te.wait.set(e.peer,e))}function Sm(n){te.calls.set(n.peer,n),n.on("stream",e=>te.on.voice(n.peer,e)),n.localStream||n.answer(te.stream())}function wm(n){te.peer=n,te.id=n.id,Mm(n),n.on("disconnected",()=>setTimeout(()=>{te.peer===n&&!n.destroyed&&n.reconnect()},3e3)),n.on("error",e=>console.warn("peer",e.type))}te.create=async n=>{te.close();for(let e=0;;e++){let t=Tb();try{let i=await ed(Qf+t);wm(i),Object.assign(te,{code:t,host:i.id,order:[i.id],names:{[i.id]:Kr(n)}});return}catch(i){if(i.type!=="unavailable-id"||e>4)throw Jf[i.type]||"M\xEDstnost se nepoda\u0159ilo zalo\u017Eit."}}};te.join=async(n,e)=>{te.close();let t;try{t=await ed()}catch(i){throw Jf[i.type]||"Spojen\xED selhalo."}wm(t);try{await new Promise((i,s)=>{let r=t.connect(Qf+n,{reliable:!0,serialization:"json",metadata:{join:1,name:Kr(e)}}),o=setTimeout(()=>s("Nepoda\u0159ilo se spojit nap\u0159\xEDmo. N\u011Bkter\xFD z router\u016F to nejsp\xED\u0161 blokuje, zkuste jinou s\xED\u0165."),15e3);t.on("error",a=>{a.type==="peer-unavailable"&&s(Jf[a.type])}),r.once("data",a=>{if(clearTimeout(o),a.s!=="joined")return s(a.msg?String(a.msg):"Spojen\xED selhalo.");Object.assign(te,{code:n,host:a.host,order:[...a.peers.map(l=>l.id),t.id],names:{[t.id]:Kr(e)}}),a.peers.forEach(l=>te.names[l.id]=Kr(l.name)),nh(r,a.host);for(let l of a.peers)if(l.id!==a.host){let c=t.connect(l.id,{reliable:!0,serialization:"json",metadata:{}});c.on("open",()=>nh(c,l.id))}i()})})}catch(i){throw te.close(),i}};te.callAll=()=>{for(let n of te.order)if(n!==te.id&&!te.calls.has(n)){let e=te.peer.call(n,te.stream());e&&(te.calls.set(n,e),e.on("stream",t=>te.on.voice(n,t)))}};te.bye=()=>{for(let n of te.conns.keys())ya(n,{s:"bye"})};te.close=()=>{te.bye();let n=te.peer,e=te.door;Object.assign(te,{peer:null,door:null,id:null,host:null,code:"",order:[],names:{},conns:new Map,last:new Map,calls:new Map,wait:new Map}),n?.destroy(),e?.destroy()};te.tick=()=>{if(!te.peer)return;let n=performance.now(),e=n-(te.tk||n)>4e3;te.tk=n;for(let[t]of te.conns)if(ya(t,{s:"ping"}),e&&te.last.set(t,n),n-(te.last.get(t)||n)>2e4){let i=te.conns.get(t);td(t,i),i?.close()}};function ih(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(u.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let m=n[p].index;for(let x=0;x<m.count;++x)u.push(m.getX(x)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Tm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let m=[];for(let g=0;g<o[h].length;++g)m.push(o[h][g][p]);let x=Tm(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function Tm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?In:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new en(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,m=h.count;p<m;p++)for(let x=0;x<t;x++){let g=h.getComponent(p,x);a.setComponent(p+u,x,g)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Rb=new Float64Array(1),zT=new Int32Array(Rb.buffer);var Vt=(n,e)=>n+Math.random()*(e-n),Zn=new _n,Qr=7,Js,eo;function Cb(){let n=[],e=(g,f,y,M,P=.02)=>n.push({a:g,b:f,ra:y,rb:M,k:P});e([0,.042,-.055],[0,.046,.02],.036,.031),e([0,.046,.02],[0,.05,.07],.029,.021),e([0,.05,.07],[0,.04,.112],.019,.008);for(let g of[-1,1])e([g*.014,.066,.066],[g*.021,.078,.062],.008,.009,.004),e([g*.024,.03,-.055],[g*.03,.02,-.03],.017,.012,.012);let{P:t,I:i}=Zu(n,[],[-.06,-.005,-.11],[.06,.1,.13],.0058),s=t.length/3,r=new Float32Array(s*3),o=new Nt;for(let g=0;g<s;g++){let f=t[g*3+1],y=t[g*3+2],M=t[g*3],P=.75+.5*Math.abs(Math.sin(M*410+y*270)*Math.sin(f*390-y*330)),R=y>.104?[.2,.09,.08]:f>.066&&y>.054&&Math.abs(M)>.011?[.12,.06,.05]:f<.025?[.05,.043,.038]:[.02,.0165,.0145];r.set(R.map(E=>E*P),g*3)}o.setAttribute("position",new tt(t,3)),o.setAttribute("color",new en(r,3)),o.setIndex(i),o.computeVertexNormals();let a=new Co(.0052,.024,3,6);a.translate(0,-.013,0);let l=new Xt(.0065,6,5);l.scale(1,.5,1.7),l.translate(0,-.028,.005);let c=new It(.0042,.0048,.03,6);c.rotateX(Math.PI/2),c.translate(0,0,-.014);let h=ih([-1,1].map(g=>{let f=new Xt(.0036,8,6);return f.translate(g*.0145,.058,.086),f})),u=new Xt(1,12,8);u.scale(.0095,.0052,.018),u.translate(0,.006,0);let p=new Xt(.0055,8,6);p.translate(0,.005,.018);let m=[u,p],x=(g,f,y,M,P=.004)=>{let R=new It(5e-4,9e-4,M,4);R.rotateZ(Math.PI/2),R.translate(M/2,0,0),R.rotateY(y),R.translate(g,P,f),m.push(R)};for(let g of[-.007,.002,.01])x(.006,g,g*60,.019),x(-.006,g,Math.PI-g*60,.019);x(.002,.021,-1.2,.026,.008),x(-.002,.021,Math.PI+1.2,.026,.008),Js={rat:o,leg:ih([a,l]),tail:c,eye:h,roach:ih(m)},eo={fur:new zt({vertexColors:!0,roughness:.78}),skin:new zt({color:4861739,roughness:.55}),eye:new zt({color:328451,roughness:.05,emissive:2755076}),roach:new zt({color:2888198,roughness:.22})}}var sh=class{constructor(e,t,i){Js||Cb(),this.L=t,this.g=new kt,e.add(this.g),this.open=[];for(let a=0;a<t.g.length;a++)(t.g[a]===1||t.g[a]===2)&&!t.blocked[a]&&this.open.push({x:(a%t.N+.5)*2.2,z:((a/t.N|0)+.5)*2.2});let s=a=>{for(let l=0;l<40;l++){let c=this.open[Math.random()*this.open.length|0];if(Math.hypot(c.x-t.elev.x,c.z-t.elev.z)>a)return c}return this.open[0]};this.rats=[];for(let a=0;a<4+i;a++){let l=s(6),c=1+(Math.random()*2.4|0);for(let h=0;h<c;h++)this.rats.push({x:l.x+Vt(-.8,.8),z:l.z+Vt(-.8,.8),yaw:Vt(0,6.28),s:Vt(1.05,1.5),st:0,t:Vt(0,3),d:0,ph:Vt(0,9),ox:Vt(-.7,.7),oz:Vt(-.7,.7),v:0,path:null,snd:0,cool:0})}if(this.nests=[],t.mod!=="flood")for(let a=0;a<4+i;a++){let l=s(5),c={x:l.x,z:l.z,on:!1,t:0,a:[]};for(let h=0;h<13;h++)c.a.push({});this.fill(c),this.nests.push(c)}let r=(a,l,c,h)=>{let u=new Zi(a,l,Math.max(1,c));return u.count=c,u.frustumCulled=!1,u.castShadow=!!h,u.receiveShadow=!0,this.g.add(u),u},o=this.rats.length;this.body=r(Js.rat,eo.fur,o,1),this.leg=r(Js.leg,eo.skin,o*4),this.tail=r(Js.tail,eo.skin,o*Qr,1),this.eye=r(Js.eye,eo.eye,o),this.bug=r(Js.roach,eo.roach,this.nests.length*13)}fill(e){e.on=!1;for(let t of e.a){let i=Vt(0,6.28),s=Vt(.05,.85);Object.assign(t,{x:e.x+Math.cos(i)*s,z:e.z+Math.sin(i)*s,yaw:Vt(0,6.28),k:1,s:Vt(.8,1.5),v:0,w:Vt(0,2),dl:Vt(0,.35)})}}burst(e){let t=this.L,i=this.open.slice().sort((r,o)=>Math.hypot(r.x-e.x,r.z-e.z)-Math.hypot(o.x-e.x,o.z-e.z))[0],s=this.rats.slice().sort((r,o)=>Math.hypot(o.x-e.x,o.z-e.z)-Math.hypot(r.x-e.x,r.z-e.z));if(i)for(let r of s.slice(0,2)){r.x=e.x+e.fx*.5+Vt(-.2,.2),r.z=e.z+e.fz*.5+Vt(-.2,.2),r.cool=.9;let o=Uc(t,this.open,i,[e],!0);o&&(r.st=2,r.path=o.path,r.pi=1,r.sp=Vt(3.6,4.8))}}threat(e,t,i,s){for(let r of t){if(r.st!=="ok"||r.hid>=0)continue;let o=Math.hypot(r.x-e.x,r.z-e.z);if(o>9)continue;let a=((e.x-r.x)*-Math.sin(r.yaw)+(e.z-r.z)*-Math.cos(r.yaw))/(o||1);if((o<i*(r.cr?.5:r.mv===2?1.5:1)||r.fl&&a>.93&&o<s)&&pt(this.L,r.x,r.z,e.x,e.z))return r}return null}update(e,t,i,s){let r=this.L,o=(c,h)=>{Zn.updateMatrix(),c.setMatrixAt(h,Zn.matrix)},a=(c,h)=>{Zn.scale.setScalar(0),o(c,h)};this.rats.forEach((c,h)=>{c.t-=e,c.cool-=e;let u=Math.hypot(c.x-s.x,c.z-s.z);if(u<12&&c.cool<0&&this.threat(c,i,3.6,6.5)){c.cool=c.st===2?.8:1.2;let S=Uc(r,this.open,c,i.filter(C=>C.st==="ok"),c.st===2);S&&(c.st!==2&&Math.random()<.75&&ce.play("ratSqueak",{x:c.x,y:.1,z:c.z},1),c.st=2,c.path=S.path,c.pi=1,c.sp=Vt(3.4,4.6))}let p,m,x=0;if(c.st===2){let w=c.path[c.pi];if(w===void 0)c.st=0,c.t=Vt(1,4),c.cool=0;else{let S=[c.path[c.pi-1],w,c.path[c.pi+1]].some(C=>C!==void 0&&r.g[C]===3)?.12:1;p=(w%r.N+.5)*2.2+c.ox*S,m=((w/r.N|0)+.5)*2.2+c.oz*S,x=c.sp,Math.hypot(p-c.x,m-c.z)<.14&&c.pi++}}else if(c.st===1)p=c.gx,m=c.gz,x=.55,(c.t<0||Math.hypot(p-c.x,m-c.z)<.06)&&(c.st=0,c.t=Vt(1,5));else if(c.t<0){let w=mn(r,c.x,c.z),S=(w%r.N+.5)*2.2,C=((w/r.N|0)+.5)*2.2;c.gx=S+Vt(-.8,.8),c.gz=C+Vt(-.8,.8),c.st=1,c.t=2.5}if(c.v+=(x-c.v)*Math.min(1,e*12),p!==void 0&&c.st){let w=p-c.x,S=m-c.z,C=Math.hypot(w,S)||1,D=Math.min(C,c.v*e);c.x+=w/C*D,c.z+=S/C*D,c.d+=D;let k=Math.atan2(w,S)+(c.st===2?Math.sin(t*9+c.ph)*.12:0)-c.yaw;c.yaw+=Math.atan2(Math.sin(k),Math.cos(k))*Math.min(1,e*14)}if(c.st===2&&u<11&&(c.snd-=e)<0&&(c.snd=.3,ce.play("scurry",{x:c.x,y:.05,z:c.z},.8)),u>17){for(let w of[this.body,this.eye])a(w,h);for(let w=0;w<4;w++)a(this.leg,h*4+w);for(let w=0;w<Qr;w++)a(this.tail,h*Qr+w);return}let g=Math.min(1,c.v/2),f=c.d*30,y=c.s,M=Math.sin(c.yaw),P=Math.cos(c.yaw),R=(w,S,C)=>Zn.position.set(c.x+(w*P+C*M)*y,S*y,c.z+(-w*M+C*P)*y),E=Math.abs(Math.sin(f))*.012*g,A=c.v<.1?Math.sin(t*13+c.ph)*.02+Math.max(0,Math.sin(t*.7+c.ph))*-.35:Math.sin(f*2)*.1*g;Zn.scale.setScalar(y),Zn.rotation.set(A,c.yaw,0,"YXZ"),R(0,E+(A<-.05?.008:0),0),o(this.body,h),o(this.eye,h);for(let w=0;w<4;w++){let S=w<2,C=w&1?1:-1;Zn.rotation.set(Math.sin(f+(S?0:2.4)+(w&1)*.7)*.95*Math.min(1,c.v*1.6),c.yaw,0,"YXZ"),R(C*.022,.03+E*.6,S?.045:-.052),o(this.leg,h*4+w)}let d=0,b=-.088,_=.034+E,v=0;for(let w=0;w<Qr;w++){v+=Math.sin(t*(c.st===2?11:1.6)+c.ph-w*.8)*(.09+.05*g);let S=1-w/Qr*.72;Zn.rotation.set(0,c.yaw+v,0,"YXZ"),R(d,_,b),Zn.scale.set(y*S,y*S,y),o(this.tail,h*Qr+w),d-=Math.sin(v)*.027,b-=Math.cos(v)*.027,_+=(Math.max(.006,.02-w*.004)+g*.02-_)*.6}Zn.scale.setScalar(y)});for(let c of[this.body,this.leg,this.tail,this.eye])c.instanceMatrix.needsUpdate=!0;let l=0;for(let c of this.nests){let h=Math.hypot(c.x-s.x,c.z-s.z);if(!c.on&&h<9){let u=this.threat(c,i,2.8,5.5);if(u){c.on=!0,c.t=0,ce.play("roach",{x:c.x,y:.05,z:c.z},1);for(let p of c.a)p.yaw=Math.atan2(p.x-u.x,p.z-u.z)+Vt(-1,1),p.v=Vt(1.5,2.6)}}c.on&&(c.t+=e)>28&&h>12&&this.fill(c);for(let u of c.a){if(h>12||u.k<=0){a(this.bug,l++);continue}if(c.on){if(c.t>u.dl){u.yaw+=Math.sin(t*17+u.dl*60)*e*5;let p=u.x+Math.sin(u.yaw)*u.v*e,m=u.z+Math.cos(u.yaw)*u.v*e;u.out||Wu(r,p+Math.sin(u.yaw)*.05,m+Math.cos(u.yaw)*.05)||c.t>1.6+u.dl*3?(u.out=!0,u.k=Math.max(0,u.k-e*5),u.k||(u.out=!1)):(u.x=p,u.z=m)}}else if((u.w-=e)<0)u.w=Vt(.3,3),u.yaw+=Vt(-1.5,1.5),u.mv=Vt(.03,.12);else if(u.mv>0){let p=Math.min(u.mv,e*.3),m=u.x+Math.sin(u.yaw)*p,x=u.z+Math.cos(u.yaw)*p;u.mv-=p,Math.hypot(m-c.x,x-c.z)<.9&&(u.x=m,u.z=x)}Zn.position.set(u.x,0,u.z),Zn.rotation.set(0,u.yaw,c.on?Math.sin(t*60+u.dl*99)*.08:0,"YXZ"),Zn.scale.setScalar(u.s*u.k),o(this.bug,l++)}}this.bug.instanceMatrix.needsUpdate=!0}dispose(){this.g.removeFromParent();for(let e of[this.body,this.leg,this.tail,this.eye,this.bug])e.dispose()}};var Ks=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),to=(n,e,t)=>Math.max(e,Math.min(t,n)),no=n=>Math.atan2(Math.sin(n),Math.cos(n)),ns=(n,e,t)=>({x:n.x+e*Math.cos(n.ry)+t*Math.sin(n.ry),z:n.z-e*Math.sin(n.ry)+t*Math.cos(n.ry)}),Em=["","sit","push","carry","rest"],Pb={locker:"Schovat se do sk\u0159\xEDn\u011B",bed:"Schovat se pod postel",desk:"Schovat se pod st\u016Fl",optable:"Schovat se pod opera\u010Dn\xED st\u016Fl",workbench:"Schovat se pod pracovn\xED st\u016Fl",sarc:"Zal\xE9zt do sarkof\xE1gu",tub:"Lehnout si do vany",drawers:"Zal\xE9zt do chladic\xEDho boxu"},Ib={chair:"Sednout si",wheelchair:"Sednout si na voz\xEDk",gurney:"Lehnout si na leh\xE1tko"},Am={chair:1.14,wheelchair:1.18,gurney:1.08},Lb={wheelchair:.74,gurney:1.32},Rm={listener:"Za dve\u0159mi n\u011Bco cvak\xE1.",doll:"Za dve\u0159mi prask\xE1 porcel\xE1n.",crawler:"Za dve\u0159mi n\u011Bco \u0161kr\xE1be po strop\u011B.",moth:"Za dve\u0159mi se n\u011Bco t\u0159epot\xE1.",orderly:"Za dve\u0159mi n\u011Bkdo t\u011B\u017Ece d\xFDch\xE1.",shy:"Za dve\u0159mi n\u011Bkdo popotahuje.",corpse:"Za dve\u0159mi se n\u011Bkdo \u0161our\xE1."};function Cm({G:n,net:e,keys:t,toast:i,msg:s,take:r,heal:o,PERK:a}){let l={src:[]},c=(d,b)=>{let _=n.me?.a;return _&&_.k===d&&(b===void 0||_.i===b)},h=(d,...b)=>[...n.players.values()].find(_=>_.a&&_.a.i===d&&b.includes(_.a.k)&&_.st!=="dead"),u=d=>n.L.props[d],p=(d,b,_)=>e.act({a:"use",i:d,k:b,..._}),m=(d,b,_=1,v)=>ce.play(d,{x:b.x,y:b.y??.7,z:b.z},_,v),x=d=>d.type==="gurney"?[-.62,0,.62].map(b=>({...ns(d,0,b),r:.3})):[{x:d.x,z:d.z,r:d.type==="chair"?.24:.34}],g=d=>{let b=0,_=0;for(let v=0;v<2;v++)for(let w of x(d)){let S=w.x,C=w.z;Oi(n.L,w,w.r,d),d.x+=w.x-S,d.z+=w.z-C,b+=w.x-S,_+=w.z-C}return Math.hypot(b,_)},f=d=>{if(d.moved)return;d.moved=!0;let b=mn(n.L,d.x,d.z);d.thin||(n.L.blocked[b]=0),d.tilt&&(d.tilt=!1,d.o.children[0].matrix.identity(),d.o.children[0].matrixWorldNeedsUpdate=!0)},y=d=>{d.body=!1,d.bo&&(d.bo.visible=!1)},M=d=>{d.o&&(d.o.position.set(d.x,d.lift||0,d.z),d.o.rotation.y=d.ry,Xu(d))};l.flap=(d,b,_)=>d&&n.W?.flap?.(d,b,_),l.flapHide=d=>{let b=n.L.lockers[d];b&&(b.k==="locker"||b.k==="drawers")&&l.flap(u(b.pi),b.k==="locker"?[[.9,4.5],[0,3.2]]:[[1,3],[0,2.4]])},l.reset=()=>{l.src=[];let d=n.me;d&&(d.a=null,d.ox=d.oz=0);for(let b of n.players.values())b.a=null},l.leave=d=>{let b=n.me,_=b?.a;if(!_)return;let v=u(_.i);if(b.a=null,b.ox=b.oz=0,!!v){if(_.k==="sit"){let w=v.type==="gurney"?[[.72,0],[-.72,0],[0,1.3],[0,-1.3]]:[[0,.62],[.62,0],[-.62,0],[0,-.75]];for(let[S,C]of w){let D=ns(v,S,C),k={...D};if(Oi(n.L,k,.29),Ks(k,D)<.25&&pt(n.L,v.x,v.z,k.x,k.z)){b.x=k.x,b.z=k.z;break}}}_.k!=="rest"&&(_.k==="carry"&&(v.off=!1,v.lift=0,g(v)),p(v.i,"put",{x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(2)})),d||ce.play("cloth",null,.6)}};let P=d=>{let b=n.me;b.a={k:"sit",i:d.i},b.vx=b.vz=0,b.yaw=d.ry+Math.PI,b.pitch=d.type==="gurney"?.35:0,l.lastRy=d.ry,b.ct=!1};l.hide=d=>{let b=n.me,_=n.L.lockers[d];b.hid=d,b.fl=!1,b.x=_.x,b.z=_.z,b.yaw=_.yaw,b.pitch=_.k==="tub"?.3:0,b.h=_.ey,b.ct=!1,_.k==="tub"&&e.act({a:"noise",x:_.x,z:_.z,r:6}),b.vx=b.vz=0,n.swal=!0,l.air=0,l.flapHide(d),ce.play({locker:"locker",drawers:"locker",tub:"splash",sarc:"stone"}[_.k]||"cloth",_)},l.unhide=()=>{let d=n.me,b=n.L.lockers[d.hid];l.flapHide(d.hid),d.hid=-1,d.x=b.xx,d.z=b.xz,ce.play({locker:"locker",drawers:"locker",tub:"splash",sarc:"stone"}[b.k]||"cloth",d),n.swal=!0},l.options=d=>{let b=n.L,_=n.me,v=[...n.players.values()].filter(w=>!w.me);for(let w of b.props){if(Math.abs(w.x-_.x)>3.2||Math.abs(w.z-_.z)>3.2||w.off)continue;let S={x:w.fx,z:w.fz},C="u"+w.i,D=!w.u,k=(G,j,X,re)=>({txt:G,hold:j,fn:()=>p(w.i,X),snd:re}),U=D?k("Prohledat",1.6,"search","rummage"):null,F=w.hi!==void 0&&![...n.players.values()].some(G=>G.hid===w.hi)?{txt:Pb[w.type],hold:0,fn:()=>l.hide(w.hi)}:null,W=(G,j,X,re,he,K)=>{he||(he=K,K=null),he&&d(G,j,X,re,he.txt,he.hold,he.fn,C,K,he.snd)};switch(w.type){case"locker":W(w.x+S.x*.25,1.2,w.z+S.z*.25,1.9,F);break;case"bed":W(w.x+S.x*.3,.5,w.z+S.z*.3,2.4,F,{txt:D&&_.hp<_.maxHp?"Lehnout si a nabrat s\xEDly":"Lehnout si",hold:0,fn:()=>{_.a={k:"rest",i:w.i},_.fl=!1,_.yaw=w.ry+Math.PI,_.pitch=.5,l.rest=0;let G=b.lockers[w.hi];G&&(_.x=G.xx,_.z=G.xz),ce.play("cloth")}});break;case"sarc":W(w.x,.7,w.z,2.4,F,null);break;case"machine":case"pumpu":W(w.x+S.x*.3,.8,w.z+S.z*.3,2.3,k(l.src.some(G=>G.i===w.i)?"Zastavit stroj":"Spustit stroj (hluk)",.8,"tap","crank"));break;case"tank":W(w.x+S.x*.4,1.2,w.z+S.z*.4,2,k("Zabu\u0161it na kotel (velk\xFD hluk)",0,"knock"));break;case"coal":case"boiler":W(w.x+S.x*.3,.5,w.z+S.z*.3,2.2,U,null);break;case"altar":case"ossuary":W(w.x+S.x*.2,1,w.z+S.z*.2,2.1,U,null);break;case"workbench":case"desk":W(w.x+S.x*.3,.6,w.z+S.z*.3,2.1,F,U);break;case"optable":W(w.x,.75,w.z,2.4,F,k("Zhasnout / rozsv\xEDtit lampu",0,"lamp"));break;case"tub":W(w.x,.5,w.z,2.3,F,k("Pustit vodu (hluk)",0,"tap"));break;case"drawers":W(w.x+S.x*.35,1.05,w.z+S.z*.35,2.2,F,U);break;case"cabinet":W(w.x+S.x*.2,1.2,w.z+S.z*.2,2,U,null);break;case"boxes":W(w.x,.4,w.z,2.1,U,null);break;case"rack":case"shelf":W(w.x+S.x*.2,1.1,w.z+S.z*.2,2.1,U,w.u2?null:k("Shodit v\u011Bci (hluk)",0,"spill"));break;case"sink":W(w.x,.95,w.z,1.9,w.cd>n.t?null:k("Um\xFDt si obli\u010Dej",2.4,"wash","water"),k("Pustit vodu (hluk)",0,"tap"));break;case"iv":D&&W(w.x,1.4,w.z,1.9,k("P\xEDchnout si kapa\u010Dku",2.5,"iv","cloth"));break;case"barrel":W(w.x,.8,w.z,1.9,k("Zabu\u0161it na sud (velk\xFD hluk)",0,"knock"));break;case"generator":W(w.x+S.x*.3,.8,w.z+S.z*.3,2.4,w.cd>n.t?null:k("Nahodit gener\xE1tor (velk\xFD hluk)",3,"gen","crank"));break;default:{if(!w.mv)break;let G=h(w.i,"sit");if(h(w.i,"push","carry"))break;let X=w.type==="chair"?{txt:"Vz\xEDt \u017Eidli",hold:0,fn:()=>p(w.i,"carry")}:{txt:G?"Tla\u010Dit: "+G.name:"Tla\u010Dit",hold:0,fn:()=>p(w.i,"push")};w.body?W(w.x,.85,w.z,2.3,D?k("Odkr\xFDt plachtu",1.4,"uncover","cloth"):null,X):G?w.type!=="chair"&&W(w.x,.9,w.z,2.3,X):W(w.x,w.type==="gurney"?.8:.6,w.z,2.2,{txt:w.tilt?"Postavit \u017Eidli a sednout si":Ib[w.type],hold:0,fn:()=>p(w.i,"sit")},X)}}}for(let w of v)if(w.st==="ok"&&w.hid<0&&(_.spare>0||_.med>0)){let S=(U,F)=>({txt:F,hold:0,fn:()=>{_[U==="battery"?"spare":"med"]--,e.act({a:"give",id:w.id,k:U})}}),C=_.spare>0?S("battery","D\xE1t baterii: "+w.name):null,D=_.med>0?S("medkit","D\xE1t l\xE9k\xE1rni\u010Dku: "+w.name):null,k=C||D;d(w.x,1.25,w.z,1.9,k.txt,0,k.fn,"g"+w.id,C?D:null)}},l.doorAlt=d=>d.open?null:{txt:"Poslouchat za dve\u0159mi",hold:1.3,fn:()=>{let b=n.me,_=d.axis===0?Math.sign(d.wx-b.x):Math.sign(d.wz-b.z),v=null,w=11;for(let S of n.mon){if(!Rm[S.type])continue;let C=d.axis===0?(S.x-d.wx)*_:(S.z-d.wz)*_,D=Math.hypot(S.x-d.wx,S.z-d.wz);C>0&&D<w&&(w=D,v=S)}v?(ce.play(v.type==="doll"?"doll":v.type,{x:d.wx,y:1.2,z:d.wz},.5,0),s(Rm[v.type]+(w<4.5?" Je to hned za nimi.":""),3.5)):s("Za dve\u0159mi je ticho.",2.5)}},l.loadAlt=d=>{if(d.a)return null;let b=n.L.props.find(_=>_.mv&&_.type!=="chair"&&!_.body&&Ks(_,d)<3&&!h(_.i,"sit"));return b?{txt:b.type==="gurney"?"Nalo\u017Eit na leh\xE1tko":"Nalo\u017Eit na voz\xEDk",hold:1.6,fn:()=>p(b.i,"load",{id:d.id}),snd:"cloth"}:null},l.busy=d=>{let b=n.me,_=b.a,v=u(_.i),w="a"+_.i,S,C=null;return _.k==="sit"&&(S={txt:v.type==="wheelchair"&&!h(v.i,"push")?"Vst\xE1t (WSAD: jet)":"Vst\xE1t",fn:()=>l.leave()}),_.k==="rest"&&(S={txt:"Vst\xE1t",fn:()=>l.leave()}),_.k==="push"&&(S={txt:"Pustit",fn:()=>l.leave()},C={txt:"Odstr\u010Dit",hold:0,fn:()=>{b.a=null,p(v.i,"shove",{x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(3)})}}),_.k==="carry"&&(S={txt:"Postavit \u017Eidli",fn:()=>l.leave()},d&&!d.D.open&&!d.D.bar)?{txt:"Zap\u0159\xEDt dve\u0159e \u017Eidl\xED",hold:.8,fn:()=>{b.a=null,p(v.i,"bar",{d:d.D.i,side:d.D.axis===0?Math.sign(b.x-d.D.wx):Math.sign(b.z-d.D.wz)})},key:w,alt:{...S,hold:0}}:(S.hold=0,d&&_.k!=="rest"?{txt:d.txt,hold:0,fn:d.fn,key:d.key,alt:S}:{...S,key:w,alt:C})};let R=[["",.24],["battery",.3],["bottle",.13],["flare",.11],["medkit",.08],["rat",.14]],E=()=>{let d=Math.random();for(let[b,_]of R)if((d-=_)<0)return b;return""};l.host=(d,b)=>{let _=n.players.get(b),v=n.L,w=Number.isInteger(d.i)?v.props[d.i]:null,S=F=>e.all({t:"use",i:d.i,k:d.k,by:b,...F}),C=(F,W=w)=>n.dir.noise(W.x,W.z,F),D=F=>Number.isFinite(F);if(!_)return;if(d.k==="unbar"){v.doors[d.d]?.bar&&e.all({t:"use",k:"unbar",d:d.d,by:b});return}if(d.k==="ram"){let F=v.doors[d.d];F?.bar&&(n.dir.noise(F.wx,F.wz,15),e.all({t:"use",k:"smash",d:d.d}));return}if(!w)return;if(_.a?.i!==w.i&&Ks(_,w)>5){w.mv&&["put","shove","bar"].includes(d.k)&&e.all({t:"use",k:"put",i:w.i,x:w.x,z:w.z,ry:w.ry});return}let k=w.lock>n.t&&w.lockBy!==b,U=()=>{w.lock=n.t+.8,w.lockBy=b};switch(d.k){case"sit":w.mv&&!w.body&&!(n.dir.ms[w.dead]?.st>=5)&&!h(d.i,"sit","carry")&&!k&&(U(),S());break;case"push":w.mv&&w.type!=="chair"&&!h(d.i,"push")&&!k&&(U(),S());break;case"carry":w.type==="chair"&&!h(d.i,"sit","carry")&&!k&&(U(),S());break;case"load":{let F=n.players.get(d.id);w.mv&&!w.body&&!(n.dir.ms[w.dead]?.st>=5)&&F?.st==="down"&&!h(d.i,"sit")&&Ks(F,w)<3.5&&S({id:d.id});break}case"put":w.mv&&D(d.x)&&D(d.z)&&D(d.ry)&&S({x:d.x,z:d.z,ry:d.ry});break;case"shove":w.mv&&D(d.x)&&D(d.z)&&D(d.ry)&&(C(9),S({x:d.x,z:d.z,ry:d.ry}));break;case"bar":{let F=v.doors[d.d];w.type==="chair"&&F&&!F.open&&!F.bar?(n.dir.noise(F.wx,F.wz,5),S({d:d.d,side:d.side<0?-1:1})):S({k:"put",x:_.x,z:_.z,ry:w.ry});break}case"search":if(w.u)return;C(3.5),S({v:E()});break;case"uncover":{if(w.u)return;if(w.dead!==void 0){S({v:"corpse"});break}let F=Math.random()<.55?["battery","medkit","flare"][Math.random()*3|0]:"gone";if(S({v:F}),F==="gone")for(let W of n.dir.ms)W.type==="guest"&&W.st===5&&(W.tm=Math.min(W.tm,5));break}case"rested":case"iv":w.u||S();break;case"spill":w.u2||(C(15),S());break;case"knock":C(16),S();break;case"wash":if(w.cd>n.t)return;C(5),n.dir.wash(_),S();break;case"tap":case"lamp":S();break;case"gen":if(w.cd>n.t)return;C(14),S();break}},l.give=(d,b)=>{n.players.get(d.id)&&["battery","medkit"].includes(d.k)&&e.all({t:"give",id:d.id,k:d.k,by:b})},l.api={bang:d=>e.all({t:"use",k:"thud",d}),smash:d=>e.all({t:"use",k:"smash",d})};let A={battery:"baterii",bottle:"lahev",flare:"sv\u011Btlici",medkit:"l\xE9k\xE1rni\u010Dku"};return l.apply=d=>{let b=n.L,_=b.props[d.i],v=n.me,w=d.by===e.id,S=b.doors[d.d],C=n.players.get(d.by),D=()=>{_.x=d.x,_.z=d.z,_.ry=d.ry,_.off=!1,_.lift=0,_.t=null},k=()=>{for(let U of b.doors)U.bar===_&&(U.bar=null)};switch(d.k){case"sit":k(),f(_),_.v=0,m("cloth",_,.7),w&&v.st==="ok"?P(_):C&&(C.a={k:"sit",i:d.i});break;case"load":f(_),m("cloth",_);{let U=n.players.get(d.id);d.id===e.id?v.st==="down"&&(P(_),s("Vezou t\u011B. Krv\xE1c\xED\u0161 pomaleji.",3)):U&&(U.a={k:"sit",i:d.i})}break;case"push":case"carry":k(),f(_),_.v=0,m(d.k==="carry"?"wood":"wheel",_,.8),d.k==="carry"&&(_.off=!0),w&&v.st==="ok"?(v.a={k:d.k,i:d.i,b:0},v.ct=!1):C&&(C.a={k:d.k,i:d.i});break;case"put":f(_),_.v=0,w&&v.a?.i===d.i||D(),!w&&C?.a?.i===d.i&&(C.a=null),g(_),M(_),_.type==="chair"&&m("wood",_,.7);break;case"shove":f(_),D(),_.v=d.v||5.2,_.dir=d.d??_.ry,_.hits={},_.gh=!!d.g,!w&&C&&(C.a=null),m("wheel",_,1.2),d.g&&Ks(_,v)<8&&(n.fear=Math.max(n.fear,.5));break;case"bar":f(_),_.off=!1,_.lift=0,_.v=0,C&&!w&&(C.a=null);{let U=S.axis===0;_.x=S.wx+(U?d.side*.36:0),_.z=S.wz+(U?0:d.side*.36),_.ry=Math.atan2(U?d.side:0,U?0:d.side),S.bar=_,M(_),m("wood",_,1.3),w&&i("Dve\u0159e jsou zap\u0159en\xE9")}break;case"unbar":S?.bar&&(m("wood",S.bar),l.clear(S,.75));break;case"thud":S&&ce.play("slam",{x:S.wx,y:1,z:S.wz},.55);break;case"smash":S?.bar&&(m("crash",S.bar,1.1),l.clear(S,1.3));break;case"bonk":m("crash",_,1.2);break;case"search":case"uncover":if(_.u=1,d.k==="uncover")y(_);else{let U=_.type;U==="cabinet"&&l.flap(_,[[.8,2.6]]),U==="desk"&&l.flap(_,[[.7,3],[0,-.5],[.15,2]]),U==="drawers"&&l.flap(_,[[1,1.6],[0,-1.2],[0,1.6]])}d.v==="corpse"?w&&(ce.play("sting",null,.8),n.fear=1,s("Le\u017E\xED tu mrtv\xFD. Pr\xE1v\u011B otev\u0159el o\u010Di.",4)):d.v==="gone"?(m("groan",_,.5),w&&(ce.play("whisper",null,1),n.fear=1,s("Pod plachtou je jen otisk t\u011Bla. Je\u0161t\u011B tepl\xFD.",4))):d.v==="rat"?(m("locker",_,.5),m("ratSqueak",_,1.6),n.pets?.burst(_),w&&(n.fear=.9)):d.v?(m("pick",_,.8),w&&(i("Na\u0161el jsi "+A[d.v]),r(d.v))):w&&i("Nic tu nen\xED");break;case"rested":_.u=1,w&&(o(),i("Nabral jsi s\xEDly"));break;case"iv":_.u=1,m("pick",_,.6),w&&(v.boost=14,v.sta=100,ce.play("heal"),s("Srdce bu\u0161\xED. Chv\xEDli pob\u011B\u017E\xED\u0161 skoro bez \xFAnavy.",3.5));break;case"spill":_.u2=1,m("crash",_,1.2),m("glass",_,1),m("knock",_,.8);break;case"knock":m("knock",_,1.3);break;case"wash":_.cd=n.t+45,w&&(v.sta=100,v.ex=0,n.fear=0,v.washT=n.t+40,s("Studen\xE1 voda t\u011B probrala. M\u016Fra a N\xE1v\u0161t\u011Bva o tebe chv\xEDli nestoj\xED.",4.5));break;case"tap":{let U=l.src.findIndex(F=>F.i===d.i);if(U>=0)l.src.splice(U,1),m("click",_,.8);else{let F=_.type==="machine"||_.type==="pumpu";l.src.push({i:d.i,x:_.x,y:.9,z:_.z,r:d.g?0:F?15:11,until:n.t+(d.g?9:30),k:F?"engine":"water",every:F?2.6:2.4,nt:0,st:0}),F&&m("lever",_)}break}case"gen":_.cd=n.t+120,m("bang",_,.8),l.src.push({i:d.i,x:_.x,y:.8,z:_.z,r:15,until:n.t+50,k:"engine",every:2.6,nt:0,st:0});for(let U of b.lamps)Math.hypot(U.x-_.x,U.z-_.z)<22&&(U.gen=n.t+50);w&&s("Sv\u011Btla nasko\u010Dila. Dlouho to nevydr\u017E\xED a je to sly\u0161et.",4);break;case"lamp":{let U=null,F=5;for(let W of b.lamps){let G=Math.hypot(W.x-_.x,W.z-_.z);G<F&&(F=G,U=W)}if(m("click",_,1.4),!U)break;if(b.mod==="blackout"&&!(U.gen>n.t)){w&&i("Nejde proud");break}U.on=!U.on,U.on&&U.flick>.4&&(U.flick=.25);break}}},l.clear=(d,b)=>{let _=d.bar;d.bar=null;let v=d.axis===0?Math.sign(_.x-d.wx)||1:Math.sign(_.z-d.wz)||1;d.axis===0?(_.x=d.wx+v*b,_.z=d.wz+.75):(_.z=d.wz+v*b,_.x=d.wx+.75),g(_),M(_)},l.gave=d=>{let b=n.players.get(d.by);d.id===e.id&&(r(d.k),i(`${b?.name||"Spoluhr\xE1\u010D"} ti dal ${A[d.k]}`),ce.play("pick"))},l.snap=()=>({p:n.L.props.filter(d=>d.u||d.u2||d.moved).map(d=>[d.i,d.u|0,d.u2|0,d.moved?1:0,+d.x.toFixed(2),+d.z.toFixed(2),+d.ry.toFixed(2)]),d:n.L.doors.filter(d=>d.bar).map(d=>[d.i,d.bar.i])}),l.load=d=>{for(let[b,_,v,w,S,C,D]of d?.p||[]){let k=u(b);k&&(k.u=_,k.u2=v,_&&k.type==="gurney"&&y(k),w&&k.mv&&(f(k),k.x=S,k.z=C,k.ry=D,M(k)))}for(let[b,_]of d?.d||[])n.L.doors[b]&&u(_)&&(n.L.doors[b].bar=u(_))},l.me=d=>{let b=n.me,_=b.a;if(!_)return!1;let v=u(_.i);if(!v)return b.a=null,!1;if(_.k==="push"||_.k==="carry")return!1;if(b.n=0,b.mv=0,b.spd=0,b.vx=b.vz=0,b.foc=!!n.rmb&&b.fl,b.sta=Math.min(100,b.sta+d*26),b.cr=!1,_.k==="rest"){b.h+=(.86-b.h)*Math.min(1,d*6);let w=ns(v,0,-.72);b.ox=w.x-b.x,b.oz=w.z-b.z,b.sta=100,b.pitch=to(b.pitch,-.3,1.3);let S=v.ry+Math.PI;return b.yaw=S+to(no(b.yaw-S),-1.3,1.3),!v.u&&b.hp<b.maxHp&&(l.rest=(l.rest||0)+d)>9&&(l.rest=-99,p(v.i,"rested")),!0}if(v.type==="wheelchair"&&!h(v.i,"push")&&!(v.v>.2)){let w=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?.7:0),S=(t.KeyA||t.ArrowLeft?1:0)-(t.KeyD||t.ArrowRight?1:0);v.sv=(v.sv||0)+(w*1.7-(v.sv||0))*Math.min(1,d*3),v.ry+=S*d*1.7,Math.abs(v.sv)>.05&&(v.x+=Math.sin(v.ry)*v.sv*d,v.z+=Math.cos(v.ry)*v.sv*d,g(v),b.n=3),v.own=Math.abs(v.sv)>.05||S!==0}else v.own=!1;return!0},l.speed=()=>{let d=n.me.a;return d?.k==="push"?u(d.i).type==="gurney"?.9:.97:d?.k==="carry"?.85:1},l.after=d=>{let b=n.me,_=b.a;if(!_)return;let v=u(_.i);if(_.k==="carry"){v.x=b.x-Math.sin(b.yaw)*.5,v.z=b.z-Math.cos(b.yaw)*.5,v.ry=b.yaw,v.lift=.42;return}if(_.k!=="push")return;let w=b.yaw+Math.PI,S=Lb[v.type];if(_.b<1){_.b+=d/.4;let U=Math.min(1,d*11);v.ry+=no(w-v.ry)*U,v.x+=(b.x+Math.sin(w)*S-v.x)*U,v.z+=(b.z+Math.cos(w)*S-v.z)*U,g(v);return}v.ry+=no(w-v.ry)*Math.min(1,d*(v.type==="gurney"?4:7)),v.x=b.x+Math.sin(v.ry)*S,v.z=b.z+Math.cos(v.ry)*S;let C=v.x,D=v.z;g(v),b.x+=v.x-C,b.z+=v.z-D;let k={x:b.x,z:b.z};Oi(n.L,b,.29,v),Ks(k,b)>.001&&(v.x=b.x+Math.sin(v.ry)*S,v.z=b.z+Math.cos(v.ry)*S),b.mv&&(b.n=Math.max(b.n,b.mv===2?12:6))},l.skip=()=>n.me.a?.k==="push"?u(n.me.a.i):void 0,l.packet=()=>{let d=n.me.a,b=d&&u(d.i);return d?{ac:[Em.indexOf(d.k),d.i],...d.k==="push"||d.k==="sit"&&b.own?{o:[+b.x.toFixed(2),+b.z.toFixed(2),+b.ry.toFixed(2)]}:{}}:{ac:0}},l.remote=(d,b)=>{let _=Array.isArray(b.ac)&&Em[b.ac[0]],v=_&&n.L?.props[b.ac[1]];d.a=v?{k:_,i:v.i}:null,v?.mv&&Array.isArray(b.o)&&b.o.every(Number.isFinite)&&(v.t=b.o)},l.step=d=>{let b=n.L,_=n.me;for(let v of b.mov){let w=v.x,S=v.z,C=v.type==="chair"?h(v.i,"carry"):null;if(C&&!C.me?(v.off=!0,v.lift=.42,v.x=C.x-Math.sin(C.yaw)*.5,v.z=C.z-Math.cos(C.yaw)*.5,v.ry=C.yaw):v.off&&!C&&!(v.lock>n.t)&&!c("carry",v.i)?(v.lost=(v.lost||0)+d)>1&&(v.off=!1,v.lift=0,v.lost=0):v.lost=0,v.t&&!c("push",v.i)&&!(c("sit",v.i)&&v.own)){let k=Math.min(1,d*12);Math.hypot(v.t[0]-v.x,v.t[1]-v.z)>3&&(v.x=v.t[0],v.z=v.t[1]),v.x+=(v.t[0]-v.x)*k,v.z+=(v.t[1]-v.z)*k,v.ry+=no(v.t[2]-v.ry)*k,Math.hypot(v.t[0]-v.x,v.t[1]-v.z)<.01&&(v.t=null)}if(v.v>0){let k=v.v*d;v.x+=Math.sin(v.dir)*k,v.z+=Math.cos(v.dir)*k;let U=g(v);if(v.v-=d*(1.1+v.v*.28),U>k*.55&&(v.v>1.2&&(m("crash",v,to(v.v/4,.3,1.2)),n.host&&!v.gh&&n.dir.noise(v.x,v.z,15)),v.v=0),n.host&&(!v.gh&&(v.nt=(v.nt||0)-d)<0&&(v.nt=.4,n.dir.noise(v.x,v.z,10)),v.v>1.5&&!v.gh))for(let F of n.dir.ms)!v.hits[F.id]&&F.st<5&&!["moth","doll","guest"].includes(F.type)&&!F.up&&x(v).some(W=>Math.hypot(W.x-F.x,W.z-F.z)<W.r+.45)&&(v.hits[F.id]=1,F.stun=3,F.x+=Math.sin(v.dir)*.3,F.z+=Math.cos(v.dir)*.3,Oi(b,F,.3),v.v*=.4,e.all({t:"use",k:"bonk",i:v.i}));v.v<=.15&&(v.v=0,n.host&&e.all({t:"use",k:"put",i:v.i,x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(3)}))}if(n.host&&v.moved&&!v.v&&!v.off&&!(v.lock>n.t)&&!h(v.i,"sit","push","carry")&&!b.doors.some(k=>k.bar===v)){let k=n.dir.ms.find(U=>["listener","orderly","crawler"].includes(U.type)&&!U.up&&x(v).some(F=>Math.hypot(F.x-U.x,F.z-U.z)<F.r+.3));k&&(v.lock=n.t+1.2,e.all({t:"use",k:"shove",i:v.i,x:+v.x.toFixed(2),z:+v.z.toFixed(2),ry:+v.ry.toFixed(3),v:2.4,d:Math.atan2(v.x-k.x,v.z-k.z)}))}let D=Math.hypot(v.x-w,v.z-S);v.moved&&(M(v),v.type!=="chair"&&D>0&&D<1&&(v.sd=(v.sd||0)+D)>.75&&(v.sd=0,m("wheel",{x:v.x,y:.2,z:v.z},to(D/d/3.2,.35,1))))}for(let v of n.players.values())if(!v.me){let w=v.a&&u(v.a.i),S=w&&(v.a.k==="rest"?ns(w,0,-.72):v.a.k==="sit"?ns(w,0,w.type==="gurney"?-.55:-.02):null);v.ox=S?S.x-v.x:0,v.oz=S?S.z-v.z:0}if(c("sit")){let v=u(_.a.i);_.x=v.x,_.z=v.z,_.yaw+=no(v.ry-(l.lastRy??v.ry)),l.lastRy=v.ry;let w=v.ry+Math.PI;_.yaw=w+to(no(_.yaw-w),-2.1,2.1),_.st==="ok"&&(_.pitch=to(_.pitch,-1.1,1.4));let S=ns(v,0,v.type==="gurney"?-.55:-.02);_.ox=S.x-v.x,_.oz=S.z-v.z,_.h+=((_.st==="down"?Am[v.type]-.12:Am[v.type])-_.h)*Math.min(1,d*7)}l.src=l.src.filter(v=>v.until<n.t?!1:((v.nt-=d)<0&&(v.nt=.35,n.host&&v.r&&n.dir.noise(v.x,v.z,v.r)),(v.st-=d)<0&&(v.st=v.every,Ks(v,_)<26&&ce.play(v.k,v,1)),!0)),_.hid>=0&&b.lockers[_.hid].k==="drawers"?(l.air=(l.air||0)+d,l.air>14&&!l.warn&&(l.warn=1,i("Doch\xE1z\xED ti vzduch")),l.air>24&&(l.unhide(),n.swal=!1,_.sta=0,_.ex=1,n.host?n.dir.noise(_.x,_.z,9):e.act({a:"noise",x:_.x,z:_.z,r:9}),i("Musel ses nadechnout"))):(l.air=0,l.warn=0)},l.pose=(d,b)=>{b.sit=0;let _=d.hid>=0?n.L.lockers[d.hid]:null;if(_?.k==="tub"){let w=u(_.pi),S=ns(w,-1.05,0);b.position.set(S.x,.66,S.z),b.rotation.y=w.ry-Math.PI/2,b.dn=b.cr=!0;return}let v=d.a&&u(d.a.i);if(v)if(d.a.k==="rest"||d.a.k==="sit"&&v.type==="gurney"){let w=ns(v,0,.84);b.position.set(w.x,v.type==="bed"?.62:.8,w.z),b.rotation.y=v.ry,b.dn=!0}else if(d.a.k==="sit"){let w=ns(v,0,.1);b.position.set(w.x,-.36,w.z),b.rotation.y=v.ry,b.dn=!1,b.sit=1,b.cr=!1}else d.a.k==="push"&&(b.sit=2)},l.bare=y,l.who=h,l.prop=u,l}var Vi=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Si=(n,e)=>n+Math.random()*(e-n),Ss=n=>n[Math.random()*n.length|0],Db=["cabinet","locker","desk","drawers"];function Pm({G:n,net:e,things:t}){let i={t:14,bones:[]},s=c=>t.who(c.i,"sit","push","carry")||c.off||c.v>0,r=c=>[...n.players.values()].some(h=>h.hid>=0&&h.hid===c.hi),o=(c,h,u)=>[...n.players.values()].every(p=>p.st==="dead"||[{x:p.x,z:p.z,yaw:p.yaw},{x:p.tx||p.x,z:p.tz||p.z,yaw:p.me?p.yaw:p.tyaw??p.yaw}].every(m=>!jn(n.L,{...m,va:(p.va||1.1)+.15},c,h,u))),a={door(c){let h=n.L.doors.filter(p=>{let m=Math.hypot(p.wx-c.x,p.wz-c.z);return m>1.6&&m<9&&!p.bar&&!n.mon.some(x=>x.type==="doll"&&Math.hypot(x.x-p.wx,x.z-p.wz)<4)}),u=h.filter(p=>jn(n.L,{...c,va:.9},p.wx-p.wx%.01,p.wz,.5));return h.length?{i:Ss(u.length?u:h).i}:null},flap(c){let h=n.L.props.filter(u=>Db.includes(u.type)&&Vi(c,u)>1.2&&Vi(c,u)<8&&!r(u)&&pt(n.L,c.x,c.z,u.x+u.fx*.6,u.z+u.fz*.6));return h.length?{i:Ss(h).i,n:Math.random()*3|0,m:Math.random()<.45?1:0}:null},roll(c){let h=n.L.mov.filter(p=>p.type==="wheelchair"&&!s(p)&&!n.L.doors.some(m=>m.bar===p)&&Vi(c,p)>1.8&&Vi(c,p)<10);if(!h.length)return null;let u=Ss(h);return{use:{k:"shove",i:u.i,x:+u.x.toFixed(2),z:+u.z.toFixed(2),ry:+u.ry.toFixed(3),v:Si(1.2,1.9),g:1}}},tap(c){let h=n.L.props.filter(u=>["sink","tub"].includes(u.type)&&Vi(c,u)>1.5&&Vi(c,u)<12&&!t.src.some(p=>p.i===u.i));return h.length?{use:{k:"tap",i:Ss(h).i,g:1}}:null},lamp(c){let h=n.L.lamps.map((u,p)=>[u,p]).filter(([u])=>u.on&&!u.elev&&!(u.dead>n.t)&&Vi(u,c)<9);return h.length?{i:Ss(h)[1]}:null},knock(c){let h=n.L.doors.filter(u=>{let p=Math.hypot(u.wx-c.x,u.wz-c.z);return!u.open&&p>1.5&&p<8});return h.length?{i:Ss(h).i}:null},bones(c){if(i.bones.length>9)return null;for(let h=0;h<40;h++){let u=Si(0,6.28),p=Si(2.4,9),m=c.x+Math.cos(u)*p,x=c.z+Math.sin(u)*p,g=mn(n.L,m,x),f=n.L,y=m/2.2%1,M=x/2.2%1;if(!(![1,2].includes(f.g[g])||f.blocked[g]||y<.3||y>.7||M<.3||M>.7||f.nodes.some(P=>Vi(P,{x:m,z:x})<1.6)||f.bones.some(P=>Vi(P,{x:m,z:x})<1.5)||!o(m,x,.6)))return{x:+m.toFixed(2),z:+x.toFixed(2),a:+Si(0,6.28).toFixed(2),sd:Math.random()*1e6|0}}return null}},l=["door","door","door","flap","flap","flap","roll","roll","tap","lamp","lamp","knock","bones","bones","bones"];return i.reset=()=>{i.t=Si(12,20),i.bones=[],i.last=""},i.fire=c=>{let h=[...n.players.values()].filter(m=>m.st==="ok"),u=h.length&&Ss(h),p=u&&a[c](u);return p?(p.use?e.all({t:"use",by:0,...p.use}):e.all({t:"spook",k:c,...p}),!0):!1},i.host=c=>{if((i.t-=c)>0)return;if(i.t=1.5,n.alarm||n.mon.some(u=>u.st===2&&u.type!=="doll")){i.t=6;return}let h=Ss(l);h!==i.last&&i.fire(h)&&(i.last=h,i.t=Si(11,28))},i.apply=c=>{let h=n.L,u=n.W,p=m=>{let x=Vi(m,n.me);x<9&&(n.fear=Math.max(n.fear,.55-x*.04))};if(c.k==="door"){let m=h.doors[c.i],x=u.doors[c.i];if(!m)return;x.sw=0,ce.play("creakS",{x:m.wx,y:1.2,z:m.wz},1),p({x:m.wx,z:m.wz})}if(c.k==="flap"){let m=h.props[c.i];if(!m)return;let x={x:m.x,y:1,z:m.z},g=m.type==="desk";if(c.m){let f=[];for(let y=0;y<5;y++)f.push([Si(.05,.16),2.5],[0,4]);u.flap(m,f,c.n),ce.play(g?"drawer":"locker",x,.7)}else u.flap(m,[[g?.8:Si(.35,.75),g?.6:.3],[0,-Si(1.5,5)],[Si(0,.12),g?1.8:2.2]],c.n),ce.play(g?"drawer":"creakS",x,1);p(m)}if(c.k==="lamp"){let m=h.lamps[c.i];m&&(m.dead=n.t+Si(1.2,3.5),ce.play("zap",m,.9))}if(c.k==="knock"){let m=h.doors[c.i];m&&(ce.play("rap",{x:m.wx,y:1.3,z:m.wz}),p({x:m.wx,z:m.wz}))}c.k==="bones"&&(i.bones.push(c),u.bones(c.x,c.z,c.a,c.sd),ce.play("rattle",{x:c.x,y:.2,z:c.z}),p(c))},i.snap=()=>i.bones,i.load=c=>{for(let h of c||[])i.bones.push(h),n.W.bones(+h.x,+h.z,+h.a,h.sd|0)},i.door=(c,h)=>{if(c.sw===void 0)return 0;c.sw+=h;let u=c.sw;return u>3.4?(c.sw=void 0,0):(c.D.open?-.38:.13)*Math.min(1,u/1.3)**2*(u<1.9?1:Math.max(0,1-(u-1.9)/1.5))*(1+.12*Math.sin(u*9))},i}var id=16,Im=1.8,Lm=10,ln,nd,oh,_a,io,rh,Dm,oi=new Map,Be={state:"none",level:0,on:!0,vol:1,record:!1},kb="registerProcessor('cap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})";Be.setup=()=>{ln||(ce.init(),ln=ce.ctx(),nd=ln.createMediaStreamDestination(),_a=ln.createGain(),_a.connect(nd),Dm=ln.audioWorklet?.addModule(URL.createObjectURL(new Blob([kb],{type:"text/javascript"}))).then(()=>!0,()=>!1)||Promise.resolve(!1))};Be.stream=()=>(Be.setup(),nd.stream);Be.enable=async()=>{if(Be.setup(),oh)return!0;try{let n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});oh=n;let e=ln.createMediaStreamSource(n);return io=ln.createAnalyser(),io.fftSize=1024,rh=new Float32Array(1024),e.connect(_a),e.connect(io),Be.state="ok",!0}catch{return Be.state=navigator.mediaDevices?"denied":"insecure",!1}};Be.stopMic=()=>{oh?.getTracks().forEach(n=>n.stop()),oh=null,io=null,Be.state="none",Be.level=0};Be.attach=async(n,e)=>{Be.setup(),Be.detach(n);let t=new Audio;t.srcObject=e,t.muted=!0,t.play().catch(()=>{});let i=ln.createMediaStreamSource(e),s=ln.createGain(),r=ln.createBiquadFilter(),o=ln.createPanner(),a=ln.createGain();o.panningModel="HRTF",o.rolloffFactor=0,s.gain.value=0,a.gain.value=.22,r.frequency.value=15e3,i.connect(r).connect(s).connect(o).connect(ce.out()),o.connect(a).connect(ce.rev());let l={el:t,s:i,g:s,l:r,p:o,w:a,rms:0,clips:[],cur:null,pre:[],quiet:0,ok:!0};if(oi.set(n,l),await Dm&&oi.get(n)===l){let c=new AudioWorkletNode(ln,"cap",{numberOfOutputs:0});c.port.onmessage=h=>Nb(l,h.data),i.connect(c),l.n=c}};Be.detach=n=>{let e=oi.get(n);if(e){oi.delete(n),e.el.srcObject=null;for(let t of["s","g","l","p","w","n"])e[t]?.disconnect()}};Be.clear=()=>{for(let n of[...oi.keys()])Be.detach(n)};function Nb(n,e){let t=0;for(let r of e)t+=r*r;n.rms=Math.sqrt(t/e.length);let i=e.length/ln.sampleRate,s=n.rms>.012;if(!Be.record||!n.ok){n.cur=null,n.pre=[],n.ok||(n.clips=[]);return}if(!n.cur){n.pre.push(e),n.pre.length>3&&n.pre.shift(),s&&(n.cur=n.pre,n.pre=[],n.loud=i,n.quiet=0);return}if(n.cur.push(e),s?(n.loud+=i,n.quiet=0):n.quiet+=i,n.quiet>.4||n.cur.length*i>3.2){if(n.loud>.35){let r=n.cur.length*e.length,o=ln.createBuffer(1,r,ln.sampleRate),a=o.getChannelData(0),l=.01;n.cur.forEach((u,p)=>a.set(u,p*e.length));for(let u of a)l=Math.max(l,Math.abs(u));let c=Math.min(6,.6/l),h=ln.sampleRate*.03|0;for(let u=0;u<r;u++)a[u]*=c*Math.min(1,u/h,(r-u)/h);n.clips.length<Lm?n.clips.push(o):n.clips[Math.random()*Lm|0]=o}n.cur=null}}var zb=n=>Math.pow(Math.max(0,Math.min(1,1-(n-Im)/(id-Im))),1.7);Be.place=(n,e,t,i,s)=>{let r=oi.get(n);if(!r)return;let o=ln.currentTime,a=e?Math.hypot(e.x-t.x,e.z-t.z):0,l=s?0:e?zb(a)*(i?.5:1):.85;r.gain=l*Be.vol,r.g.gain.setTargetAtTime(r.gain,o,.07),r.l.frequency.setTargetAtTime(i&&e?850:15e3,o,.09);let c=e&&a>.4?e:{x:t.x+t.fx,y:t.y,z:t.z+t.fz};r.p.positionX.value=c.x,r.p.positionY.value=c.y??1.5,r.p.positionZ.value=c.z};Be.allow=(n,e)=>{let t=oi.get(n);t&&(t.ok=e)};Be.talking=n=>{let e=oi.get(n);return!!e&&e.rms>.012&&e.gain>.02};Be.gain=n=>oi.get(n)?.gain;Be.node=n=>oi.get(n)?.g.gain.value;Be.clips=n=>oi.get(n)?.clips.length||0;Be.mimic=(n,e)=>{let t=oi.get(n)?.clips;if(!t?.length)return!1;let i=t[Math.random()*t.length|0],s=ln.createBufferSource(),r=ce.voiceOut(e);return s.buffer=i,s.playbackRate.value=.9+Math.random()*.1,r.gain.value=1.5*Be.vol,s.connect(r),s.start(),s.onended=()=>setTimeout(()=>r.kill(),1500),!0};Be.tick=n=>{if(_a&&_a.gain.setTargetAtTime(n?1:0,ln.currentTime,.02),!io||!n){Be.level=0;return}io.getFloatTimeDomainData(rh);let e=0;for(let i of rh)e+=i*i;let t=Math.sqrt(e/rh.length);Be.level=Math.max(t,Be.level*.9)};var gt=n=>document.querySelector(n),uh=location.search.includes("debug"),Bm=5,cn=(n,e,t)=>Math.max(e,Math.min(t,n)),Ct=(n,e,t)=>n+(e-n)*t,pE=Math.PI*2,er=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),Ma=["Den 1. Pacienti z nult\xE9ho odd\u011Blen\xED nesp\xED. Pr\xFD \u010Dekaj\xED, a\u017E zhasneme.","Prim\xE1\u0159 nechal zazd\xEDt okna. \u201ENa sv\u011Btlo si zvykli moc rychle.\u201C","Nasloucha\u010Dovi jsme vzali o\u010Di. Od t\xE9 doby sly\u0161\xED i to, co si jen mysl\xEDm.","Sestra Al\u017Eb\u011Bta st\xE1la r\xE1no u m\xE9 postele. Porcel\xE1n na jej\xEDch rukou byl tepl\xFD.","Ve strop\u011B n\u011Bco \u0161kr\xE1be. \xDAdr\u017Eb\xE1\u0159 tam vlezl v \xFAter\xFD. \u0160kr\xE1be to d\xE1l.","Nesvi\u0165te na m\u016Fry. Nesvi\u0165te na m\u016Fry. NESVI\u0164TE.","Sanit\xE1\u0159 Hrub\xFD nem\xE1 v dokumentaci datum n\xE1stupu. Ani datum \xFAmrt\xED.","V\xFDtah jezd\xED jen dol\u016F. Nahoru jede teprve z p\xE1t\xE9ho patra. Kdo to navrhl?","Po\u010D\xEDtal jsem dve\u0159e. Dvakr\xE1t. Dnes je jich o t\u0159i v\xEDc ne\u017E v\u010Dera.","Chodby se p\u0159es noc p\u0159eskl\xE1d\xE1vaj\xED. Mapu kreslete v\u017Edycky znovu.","Sv\xED\u010Dky nejsou pro bohy. Sv\xED\u010Dky jsou, aby se vid\u011Blo, kdo stoj\xED za v\xE1mi.","Pokud tohle \u010Dtete, jste nov\xFD pacient. V\xEDtejte na odd\u011Blen\xED 0."],Ub=[["bat","Lep\u0161\xED \u010Dl\xE1nky","Baterka vydr\u017E\xED o 40 % d\xE9le."],["sta","Druh\xFD dech","O 40 % v\xEDc v\xFDdr\u017Ee p\u0159i b\u011Bhu."],["quiet","M\u011Bkk\xE9 podr\xE1\u017Eky","Kroky jsou o 35 % ti\u0161\u0161\xED."],["hp","Morfium","O jeden \u017Eivot v\xEDc a pln\xE9 uzdraven\xED."],["burn","Halogen","Sv\u011Btlo p\xE1l\xED Plazivce dvakr\xE1t tolik."],["flare","Krabice sv\u011Btlic","T\u0159i sv\u011Btlice nav\xEDc."],["bottle","Pr\xE1zdn\xE9 lahve","\u010Cty\u0159i lahve nav\xEDc."],["fast","Adrenalin","Pohyb o 7 % rychlej\u0161\xED."],["hands","Zru\u010Dnost","V\u0161echny \u010Dinnosti trvaj\xED polovi\u010Dn\xED dobu."],["eyes","Ko\u010Di\u010D\xED o\u010Di","Ve tm\u011B vid\xED\u0161 o n\u011Bco v\xEDc."]],Fb={none:"",blackout:"V\xFDpadek: nesv\xEDt\xED jedin\xE1 lampa.",fog:"Mlha: sv\u011Btlo dos\xE1hne sotva p\xE1r metr\u016F.",flood:"Zatopeno: kroky ve vod\u011B je sly\u0161et d\xE1l.",red:"Nouzov\xE9 osv\u011Btlen\xED: v\u0161echno je rud\xE9."},Ob={fuse:["Najdi pojistky a zapoj je do rozvad\u011B\u010De","pojistky"],valve:["Otev\u0159i parn\xED ventily","ventily"],candle:["Zapal ritu\xE1ln\xED sv\xEDce","sv\xEDce"],pump:["Spus\u0165 \u010Derpadla","\u010Derpadla"],coffin:["Odpe\u010De\u0165 zape\u010Det\u011Bn\xE9 rakve","rakve"]},Sa={valve:["Oto\u010Dit ventilem (hlu\u010Dn\xE9)",3.5,15,"steam"],candle:["Zap\xE1lit sv\xEDce",2,5,"candle"],pump:["Spustit \u010Derpadlo (hlu\u010Dn\xE9)",2.6,15,"lever","crank"],coffin:["Odsunout v\xEDko rakve",3,9,"stone","stone"],panel:["",2,15,"insert"]},Bb={fuse:"pojistku",battery:"baterie",medkit:"l\xE9k\xE1rni\u010Dku",flare:"sv\u011Btlici",bottle:"lahev",file:"spis pacienta"},Hb=["#5a2a1e","#1f3d4f","#3f4a22","#4a3a55"],Pe=Object.assign({best:0,night:1,wins:0,runs:0,notes:0,name:"",sens:1,bright:1,vol:.8,q:"auto",maxF:0,mic:"open",vv:1,mim:!0,mus:.7},(()=>{try{return JSON.parse(localStorage.oddeleni0||"{}")}catch{return{}}})()),tr=()=>{try{localStorage.oddeleni0=JSON.stringify(Pe)}catch{}};{let n="lights_fragment_begin",e=nt[n],t=e.indexOf("RE_Direct("),i=e.indexOf(";",t)+1;nt[n]=e.slice(0,t)+"{ vec3 sp0 = reflectedLight.directSpecular; "+e.slice(t,i)+" if ( UNROLLED_LOOP_INDEX < 2 ) reflectedLight.directSpecular = sp0; }"+e.slice(i)}var Tn=new kc(gt("#c")),xn=new bo,He=new Mn(72,innerWidth/innerHeight,.04,60);He.rotation.order="YXZ";xn.add(He);xn.background=new Ge(0);var T=window.__g={mode:"load",players:new Map,me:null,host:!0,L:null,W:null,dir:null,mon:[],flares:[],t:0,night:1,floor:1,score:0,bank:0,done:0,alarm:!1,ready:new Set,perks:{},solo:!0,keys:{},fear:0,chase:0,scene:xn,cam:He,pipe:Tn},Hm,sd,Vm=new No(5926016,1709584,.1);xn.add(Vm);var ad=(n,e)=>{let t=new Fo(16777215,0,26,.5,.6,2);return t.castShadow=n,t.shadow.mapSize.set(e,e),t.shadow.bias=-.0012,t.shadow.normalBias=.018,t.shadow.camera.near=.12,t.shadow.radius=2.2,xn.add(t,t.target),t},Qt=ad(!0,1024),fh=Array.from({length:4},()=>{let n=ad(!0,512);return n.angle=1.2,n.distance=9,n.penumbra=.8,n.lamp=null,n.k=0,n}),wa=[],Vb=Array.from({length:5},()=>{let n=new Oo(16777215,0,8,2);return xn.add(n),n}),[ai,ba,ws,Gb,Wb]=Vb,li=new kt;{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createLinearGradient(0,0,40,64);t.addColorStop(0,"#3a3d42"),t.addColorStop(.3,"#8a8f96"),t.addColorStop(.42,"#2a2c30"),t.addColorStop(1,"#08090a"),e.fillStyle=t,e.fillRect(0,0,64,64);let i=li.mat=new Do({matcap:new Ns(n)}),s=(o,a,l,c)=>{let h=new Mt(new It(o,a,l,20),i);h.rotation.x=Math.PI/2,h.position.z=c,li.add(h)};s(.017,.017,.16,0),s(.027,.019,.045,-.1),s(.028,.028,.02,-.13);for(let o=0;o<5;o++)s(.0185,.0185,.006,-.03+o*.02);let r=new Mt(new Po(.024,20),new fn({color:0,side:2}));r.position.z=-.141,li.add(r),li.lens=r,He.add(li)}var Xb=(()=>{let e=new Float32Array(2100);for(let r=0;r<700*3;r++)e[r]=Math.random()*9;let t=new Nt;t.setAttribute("position",new en(e,3));let i=new on({transparent:!0,depthWrite:!1,blending:Fs,uniforms:{t:{value:0},c:{value:new H},o:{value:new H},d:{value:new H},I:{value:0},co:{value:.9}},vertexShader:"uniform float t,I,co; uniform vec3 c,o,d; varying float a; void main(){vec3 p=position+vec3(sin(t*.21+position.y*3.)*.4+t*.03,sin(t*.17+position.x*5.)*.3-t*.02,cos(t*.19+position.z*4.)*.4); p=mod(p-c,9.)-4.5+c; vec3 q=p-o; float l=length(q); a=I*smoothstep(co,mix(co,1.,.6),dot(q/l,d))/(1.+l*l*.7)*smoothstep(.35,.9,l); vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(5.5/-v.z,1.,4.5);}",fragmentShader:"varying float a; void main(){float r=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.94,.82)*a*smoothstep(.5,.1,r),1.);}"}),s=new To(t,i);return s.frustumCulled=!1,xn.add(s),s})(),Je={id:1,code:"",send(n){T.solo||te.send(n)},all(n){Je.send(n),Zm(n,Je.id)},act(n){n.t="act",T.host?Ym(n,Je.id):Je.send({...n,to:te.host})}};async function qb(n){Be.setup(),te.stream=Be.stream,Pe.mic!=="off"&&await Be.enable();let e=Pe.name||"Hr\xE1\u010D";n?await te.join(n,e):await te.create(e),Je.id=te.id,Je.code=te.code,T.solo=!1,T.host=te.host===te.id,[...T.players.values()].forEach(cd),T.players.clear();for(let t of te.order)ld(t,te.names[t],t===te.id);te.callAll()}te.on.voice=(n,e)=>Be.attach(n,e);te.on.peer=(n,e)=>{ld(n,e),T.host&&(Je.send({t:"lobby",night:T.night,to:n}),(T.mode==="play"||T.mode==="between")&&Je.send({...Yb(),to:n})),Es(e+" se p\u0159ipojil"),T.mode==="lobby"&&ph()};te.on.msg=n=>{T.solo||(n.t==="act"?T.host&&Ym(n,n.f):(n.t==="p"||n.t==="rev"||n.f===te.host)&&Zm(n,n.f))};te.on.left=(n,e)=>{let t=T.players.get(n);t&&(Es(t.name+" ode\u0161el"),cd(t)),Be.detach(n),T.ready.delete(n),e===Je.id&&!T.host&&(T.host=!0,T.mode==="play"&&(Wm(),T.dir.unpack(T.mon.map(i=>[i.id,i.tx,i.tz,i.yaw,i.st,i.up])),T.dir.time=99,Es("Te\u010F hostuje\u0161 hru ty"))),T.mode==="lobby"&&ph(),T.host&&jm(),T.mode==="over"&&xd()};var Yb=()=>({t:"snap",st:T.startEv,door:T.L.doors.map(n=>+n.open),item:T.L.items.filter(n=>n.taken).map(n=>n.i),node:T.L.nodes.filter(n=>n.done).map(n=>n.i),done:T.done,bank:T.bank,alarm:T.alarm,score:T.score,th:Bt.snap(),sp:nr.snap(),lamp:T.L.lamps.map(n=>+n.on)});function ld(n,e,t){let i={id:n,name:e,me:t,x:0,z:0,yaw:0,pitch:0,fl:!1,foc:!1,cr:!1,mv:0,n:0,hp:3,st:"ok",hid:-1,bp:1,inv:0,idx:0,tx:0,tz:0,tyaw:0,sd:0,sp:0},s=[...T.players.values()].map(r=>r.idx);for(;s.includes(i.idx);)i.idx++;if(T.players.set(n,i),t)T.me=Object.assign(i,{bat:100,sta:100,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,vy:0,h:1.62,bob:0,bleed:0});else{i.m=sa("human",Hb[i.idx%4]),xn.add(i.m);let r=new Mt(new It(.02,.016,.16,12),new zt({color:1513498,roughness:.4})),o=new Mt(new Xt(.018,10,8),new fn);if(r.position.set(-.06,-.1,.03),r.rotation.x=-1.4,o.position.y=-.08,r.add(o),i.len=o,i.m.b.haR.add(r),i.torch=r,i.tag=ju(e,"#c9c6b8",.5),i.tag.position.y=2.05,i.m.add(i.tag),!wa.find(a=>!a.owner)){let a=ad(!0,512);a.angle=.5,a.color.set(16773336),wa.push(a)}i.l=wa.find(a=>!a.owner),i.l.owner=i,i.l.visible=!0}return Gm(),i}function cd(n){n.m&&xn.remove(n.m),n.l&&(n.l.owner=null,n.l.visible=!1),T.players.delete(n.id),Gm()}var Gm=()=>{let n=wa.filter(e=>e.owner).length>=2?3:4;fh.forEach((e,t)=>e.visible=t<n)};function Wm(){T.dir=new zc(T.L,{door:(n,e,t)=>Je.all({t:"door",i:n,o:e,bang:t}),hit:$b,lit:ud,glow:Ta,...Bt.api,ev:(n,e)=>Je.all({t:"mev",k:n,i:e.id})},1+.035*(T.floor-1)+.06*(T.night-1)),T.dir.alarm=T.alarm}function jb(){T.W?.dispose(),T.pets?.dispose(),T.pets=null,T.mon.forEach(n=>{xn.remove(n.m),n.m.children[0].skeleton.dispose()}),T.flares.forEach(n=>xn.remove(n.o)),T.mon=[],T.flares=[],T.shards=[],T.dir=null,fh.forEach(n=>{n.lamp=null,n.k=0,n.intensity=0})}function Xm(n,e,t,i){jb();let s=T.L=k0(n,e,t,i);T.W=V0(s,Hm),xn.add(T.W.group),T.pets=new sh(xn,s,e),T.seen=new Uint8Array(s.N*s.N),T.mon=s.spawns.map((r,o)=>{let a=sa(r.type);return a.seed=o*7,a.position.set(r.x,0,r.z),xn.add(a),{id:o,type:r.type,m:a,x:r.x,z:r.z,tx:r.x,tz:r.z,pi:r.pi,yaw:0,ty:0,st:r.type==="guest"||r.type==="corpse"?5:0,up:0,y:0,snd:Math.random()*6,stp:0}})}function km(n,e){n={...n,seed:n.seed|0,run:n.run|0,floor:cn(n.floor|0,1,Bm),night:cn(n.night|0,1,5)},T.startEv=n,T.floor=n.floor,T.night=n.night,n.reset&&(T.score=0,T.perks={},Object.assign(T.me,{hp:3,maxHp:3,flare:1,bottle:1,spare:0,med:0,adren:1,bat:100}),Pe.runs++,tr()),T.done=0,T.bank=0,T.alarm=!1,T.lift=0,T.ready.clear(),T.time=0,T.over=!1,T.stats={files:0},Xm(n.seed,n.floor,n.night,n.run),Bt.reset(),nr.reset();let t=T.me,i=T.L.elev;[...T.players.values()].forEach(r=>{r.st="ok",r.hid=-1,r.inv=0,r.wash=0}),t.hp<=0&&(t.hp=1);let s=t.idx;Object.assign(t,{x:i.x+(s%2?.5:-.5)*(T.players.size>1),z:i.z+(s>1?.5:-.3),yaw:Math.PI,pitch:0,fl:!0,sta:100,hid:-1,bat:Math.max(t.bat,55)}),t.tx=t.x,T.host&&Wm(),Ea("play"),ce.wet=T.L.mod==="flood",e||(ce.play("ding"),ce.play("bang",null,.5)),dM(),md()}var hd=n=>{let e=new Date,t=n?Vs(e.getFullYear()*400+e.getMonth()*31+e.getDate(),77):Math.random()*2**31|0;T.run=t,Je.all({t:"start",seed:Vs(t,1),run:t,floor:1,night:T.night,reset:1})},qm=()=>Je.all({t:"start",seed:Vs(T.startEv.run,T.floor+1),run:T.startEv.run,floor:T.floor+1,night:T.night});function Ym(n,e){let t=T.players.get(e),i=T.L;if(t){if(n.a==="ready")return T.ready.add(e),jm();if(T.mode==="play"){if(n.a==="door"){let s=i.doors[n.i];if(!s||s.bar)return;Je.all({t:"door",i:n.i,o:s.open?0:1}),T.dir.noise(s.wx,s.wz,t.cr?4:8.5)}if(n.a==="use")return Bt.host(n,e);if(n.a==="give")return Bt.give(n,e);if(n.a==="item"&&i.items[n.i]&&!i.items[n.i].taken&&Je.all({t:"item",i:n.i,by:e}),n.a==="node"){let s=i.nodes[n.i];if(!s||s.done||T.alarm)return;if(s.type==="panel"){if(!T.bank)return;Je.all({t:"node",i:n.i,k:T.bank,by:e})}else Je.all({t:"node",i:n.i,k:1,by:e});T.dir.noise(s.x,s.z,Sa[s.type][2]),T.done>=i.need&&(Je.all({t:"power"}),T.dir.alarm=!0)}n.a==="throw"&&Je.all({t:"throw",k:n.k,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz}),n.a==="noise"&&T.dir.noise(n.x,n.z,Math.min(n.r,16)),n.a==="see"&&T.dir.notice(n.i,e),n.a==="rev"&&Je.all({t:"rev",id:n.id,by:e})}}}function jm(){T.mode==="between"&&T.host&&[...T.players.keys()].every(n=>T.ready.has(n))&&qm()}function $b(n,e){n.inv>T.t||(n.inv=T.t+3.5,Je.all({t:"hit",id:n.id,k:e.type}))}var Ta=(n,e)=>{let t=(i,s)=>Math.hypot(i.x-n,i.z-e)<s;return T.L.lamps.some(i=>(i.on||T.alarm||i.elev||i.flick>.8)&&!(i.dead>T.t)&&t(i,11))||T.L.lamps.some(i=>i.gen>T.t&&t(i,11))||T.flares.some(i=>t(i,12))||T.L.nodes.some(i=>i.done&&i.type==="candle"&&t(i,10))||T.mon.some(i=>i.type==="orderly"&&t(i,10))},$m=n=>{if(n.dead>T.t)return .02;if(T.alarm&&!n.elev)return .35+.65*Math.pow(Math.sin(T.t*2.6+n.x*.1)*.5+.5,2);if(n.gen>T.t&&!n.on)return Math.sin(T.t*31+n.ph)>.93?.3:.8;if(!n.on)return n.flick>.8&&Math.sin(T.t*.7+n.ph)>.86&&Math.sin(T.t*47+n.ph)>.3?.5:0;if(!n.flick)return 1;let e=Math.sin(Math.floor(T.t*21+n.ph)*91.7)*4371.3,t=e-Math.floor(e);return Math.sin(T.t*.9+n.ph)*Math.sin(T.t*2.3+n.ph*2)>.75-n.flick*.7&&t<.6?.12:1};function ud(n,e){for(let t of T.L.lamps)if(Math.hypot(t.x-n,t.z-e)<4.2&&(T.alarm||t.on||t.gen>T.t)&&!(t.dead>T.t)&&pt(T.L,n,e,t.x,t.z))return!0;for(let t of T.L.nodes)if(t.done&&t.type==="candle"&&Math.hypot(t.x-n,t.z-e)<3.5)return!0;for(let t of T.flares)if(Math.hypot(t.x-n,t.z-e)<4.5)return!0;return!1}function Zm(n,e){let t=T.L,i=T.me,s=T.players.get(e);switch(n.t){case"p":if(s&&!s.me){Object.assign(s,{tx:+n.x||0,tz:+n.z||0,tyaw:+n.y||0,va:cn(+n.va||1.1,.3,3.14),tp:+n.p||0,fl:!!(n.fg&1),foc:!!(n.fg&2),cr:!!(n.fg&4),mv:+n.mv||0,n:+n.n||0,hp:+n.hp||0,st:["ok","down","dead"].includes(n.st)?n.st:"ok",bp:+n.bp||1});{let r=Number.isInteger(n.hid)&&T.L?.lockers[n.hid]?n.hid:-1;r!==s.hid&&Bt.flapHide(r>=0?r:s.hid),s.hid=r}Bt.remote(s,n),Be.allow(e,!(n.fg&8)),Math.hypot(s.x-n.x,s.z-n.z)>4&&(s.x=n.x,s.z=n.z)}break;case"lobby":T.night=cn(n.night|0,1,5),T.mode==="lobby"&&ph();break;case"start":km(n);break;case"snap":km({...n.st,reset:1},!0),n.door.forEach((r,o)=>T.L.doors[o].open=!!r),n.item.forEach(r=>{T.L.items[r].taken=!0,T.W.items[r].visible=!1}),n.node.forEach(r=>{T.L.nodes[r].done=!0}),T.done=n.done,T.bank=n.bank,T.alarm=n.alarm,T.score=+n.score||0,n.lamp?.forEach((r,o)=>{T.L.lamps[o]&&(T.L.lamps[o].on=!!r)}),Bt.load(n.th),nr.load(n.sp),Nm();break;case"use":t&&Bt.apply(n);break;case"give":Bt.gave(n);break;case"m":if(!T.host)for(let[r,o,a,l,c,h,u]of n.a){let p=T.mon[r];p&&(p.tx=o,p.tz=a,p.ty=l,p.st=c,p.up=h,p.hot=u)}break;case"door":{let r=t.doors[n.i];r.open=!!n.o,ce.play(n.bang?"slam":"door",{x:r.wx,z:r.wz},1,(n.o?1:0)|(r.metal?2:0));break}case"item":{let r=t.items[n.i];r.taken=!0,T.W.items[n.i].visible=!1,ce.play("pick",r,.8),r.type==="fuse"&&(T.bank++,Es(`Pojistka (${T.done+T.bank}/${t.need})`)),r.type==="file"&&(T.score+=40,T.stats.files++),n.by===Je.id&&Jm(r.type);break}case"node":{let r=t.nodes[n.i];T.done+=n.k,T.score+=25*n.k*T.floor,r.type==="panel"?(T.bank=0,r.done=T.done>=t.need):r.done=!0,ce.play(Sa[r.type][3],r,1.2),r.type==="pump"&&ce.play("engine",r,1),r.type==="coffin"&&ce.play("whisper",r,1),Nm(),T.done<t.need&&Es(`${T.done} z ${t.need}`);break}case"power":T.alarm=!0,clearTimeout(T.bt),ce.play("power"),ce.play("sting"),wi("V\xFDtah m\xE1 proud. Sly\u0161ely to i ony. B\u011B\u017E k v\xFDtahu!",6);break;case"throw":{let r=$u(n.k);xn.add(r),T.flares&&(n.k==="flare"?T.flares:T.shards||=[]).push({o:r,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,t:0,id:"f"+Math.random()}),n.k==="flare"&&ce.play("flare",n);break}case"spook":t&&nr.apply(n);break;case"mev":{let r=T.mon[n.i];if(!r)break;if(r.type==="corpse"){let o=t.props[r.pi],a=o&&n.k==="rise"?{x:o.x,y:1,z:o.z}:r;ce.play(n.k==="rise"?"corpseRise":"corpse",a,1.2),n.k==="rise"&&Math.hypot(a.x-i.x,a.z-i.z)<9&&pt(t,i.x,i.z,a.x,a.z)&&(ce.play("sting",null,.5),T.fear=Math.max(T.fear,.8));break}ce.play(n.k==="doll"?"dollhum":r.type,r,1.6,2),n.k==="spot"&&i.st==="ok"&&Math.hypot(r.x-i.x,r.z-i.z)<12&&ce.play("sting",null,.8);break}case"mim":{let r=T.mon[n.i];if(!r||n.who===Je.id)break;let o={x:r.x,y:r.y>.5?2.5:1.5,z:r.z};r.spoke=T.t,n.v&&Be.mimic(n.who,o)||ce.play(n.v2<.75?"mimstep":"mimclick",{...o,y:.2},.9);break}case"hit":n.id===Je.id?Zb(n.k):ce.play("scare",T.players.get(n.id),.5);break;case"rev":n.id===Je.id&&i.st==="down"&&(i.st="ok",i.hp=1,ce.play("heal"),wi("Jsi zp\xE1tky na nohou.",2)),n.by===Je.id&&(T.score+=30);break;case"end":T.score=+n.score||0,Qb();break;case"over":eM(+n.score||0);break}}function Nm(){T.L.nodes.forEach((n,e)=>{let t=T.W.nodes[e];t.slots?.forEach((i,s)=>i.visible=s<T.done),t.fl?.forEach(i=>i.visible=n.done)})}function Jm(n){let e=T.me;if(n==="battery"&&(e.spare++,e.bat<40&&fd()),n==="medkit"&&(e.hp<e.maxHp?dd():e.med++),n==="flare"&&e.flare++,n==="bottle"&&e.bottle++,n==="file"){let t=Ma[Pe.notes%Ma.length];Pe.notes<Ma.length&&(Pe.notes++,tr()),wi("\u201E"+t.replace(/[„“]/g,"")+"\u201C",7)}}var fd=()=>{let n=T.me;n.spare>0&&n.bat<95&&(n.spare--,n.bat=Math.min(100,n.bat+55),ce.play("click"))},dd=()=>{T.me.hp=Math.min(T.me.maxHp,T.me.hp+1),ce.play("heal")},Bt=Cm({G:T,net:Je,keys:T.keys,toast:n=>Es(n),msg:(...n)=>wi(...n),take:n=>Jm(n),heal:()=>dd(),PERK:n=>is(n)});function Zb(n){let e=T.me;if(e.st==="ok"){if(e.hid>=0){let t=T.L.lockers[e.hid];e.x=t.xx,e.z=t.xz}e.hid=-1,e.hp--,e.a&&(e.a.k!=="sit"||e.hp>0)&&Bt.leave(!0),T.hurt=1,e.boost=4,ce.play("scare"),Kb(n),e.hp<=0&&(T.players.size===1&&e.adren>0?(e.adren--,e.hp=1,e.black=3.2,e.safe=!0,wi("Posledn\xED d\xE1vka adrenalinu. P\u0159\xED\u0161t\u011B u\u017E se neprobere\u0161.",5)):(e.st="down",e.bleed=50,e.fl=!1,T.players.size>1&&wi("Jsi na zemi. Spoluhr\xE1\u010D t\u011B m\u016F\u017Ee zvednout.",5)))}}var nr=Pm({G:T,net:Je,things:Bt}),Jb={};function Kb(n){let e=Jb[n]||=sa(n);e.scare=!0,e.visible=!0,e.stand=0,xn.add(e),T.scare={s:e,t:0,k:n}}function Qb(){let n=T.floor>=Bm;if(Pe.best=Math.max(Pe.best,T.score),Pe.maxF=Math.max(Pe.maxF,T.floor),ce.play("lift"),n){Pe.wins++,Pe.night=Math.max(Pe.night,Math.min(5,T.night+1)),tr(),ce.play("win"),Ea("over"),T.won=!0,xd();return}tr(),Ea("between"),xM()}function eM(n){T.score=n,T.won=!1,Pe.best=Math.max(Pe.best,n),Pe.maxF=Math.max(Pe.maxF,T.floor-1),tr(),setTimeout(()=>{T.mode==="play"&&T.over&&(Ea("over"),xd())},2600),T.over=!0}var Jt=T.keys,pd=()=>T.mode==="play"&&!T.paused,ch=n=>{T.map=n,gt("#map").classList.toggle("hide",!n)};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||(T.mode==="play"&&(["Tab","Space","AltLeft"].includes(n.code)||n.ctrlKey&&!n.shiftKey&&n.code!=="KeyR")&&n.preventDefault(),n.repeat)||(Jt[n.code]=!0,!pd()))return;let e=T.me;n.code==="Tab"?ch(!0):n.code==="KeyM"&&ch(!T.map),e.st==="ok"&&(n.code==="KeyF"&&e.hid<0&&(e.bat>0&&(e.fl=!e.fl),ce.play("click")),n.code==="KeyR"&&fd(),n.code==="KeyV"&&!T.solo&&Pe.mic==="open"&&(Be.on=!Be.on,Es(Be.on?"Mikrofon zapnut\xFD":"Mikrofon ztlumen\xFD")),n.code==="KeyH"&&e.med&&e.hp<e.maxHp&&(e.med--,dd()),n.code==="KeyC"&&(e.ct=!e.ct),n.code==="KeyG"&&e.flare>0&&zm("flare"),n.code==="KeyQ"&&e.bottle>0&&zm("bottle"),n.code==="KeyE"&&e.hid>=0?Bt.unhide():(n.code==="KeyE"||n.code==="KeyX")&&(T.tap=n.code))});addEventListener("keyup",n=>{Jt[n.code]=!1,n.code==="Tab"&&ch(!1),n.code==="KeyE"&&(T.swal=!1),n.code==="KeyX"&&(T.swalX=!1)});addEventListener("blur",()=>{Jt.Tab&&ch(!1);for(let n in Jt)Jt[n]=!1});function zm(n){let e=T.me;e[n]--;let t=new H(0,0,-1).applyEuler(He.rotation),i=n==="flare"?6:10;Je.act({a:"throw",k:n,x:He.position.x+t.x*.3,y:He.position.y-.1,z:He.position.z+t.z*.3,vx:t.x*i,vy:t.y*i+1.8,vz:t.z*i})}addEventListener("mousemove",n=>{if(!pd()||!(document.pointerLockElement||T.noLock&&n.buttons&1))return;let e=T.me,t=.0021*Pe.sens*(e.foc?.6:1),i=cn(n.movementX,-250,250),s=cn(n.movementY,-250,250);e.yaw-=i*t,e.pitch=cn(e.pitch-s*t,-1.45,1.45)});addEventListener("mousedown",n=>{n.button===2&&(T.rmb=!0),n.target.id==="c"&&pd()&&!document.pointerLockElement&&md()});addEventListener("mouseup",n=>{n.button===2&&(T.rmb=!1)});addEventListener("contextmenu",n=>n.preventDefault());function md(){if(ce.init(),uh){T.noLock=!0;return}try{gt("#c").requestPointerLock()?.catch(()=>{})}catch{}}document.addEventListener("pointerlockerror",()=>{T.noLock=!0});document.addEventListener("pointerlockchange",()=>{document.pointerLockElement?(T.noLock=!1,T.menuOpen&&(T.menuOpen=!1,T.paused=!1,ci(""))):T.mode==="play"&&sg()});addEventListener("pagehide",()=>te.bye());addEventListener("beforeunload",n=>{T.mode==="play"&&!uh&&n.preventDefault()});var Gi=new H,Jn=new H;function tM(){let n=T.me,e=T.L;if(n.st!=="ok"||n.hid>=0)return null;let t=null,i=.72,s=is("hands")?.5:1,r=(a,l,c,h,u,p,m,x,g,f)=>{Gi.set(a,l,c).sub(He.position);let y=Gi.length();if(y>h)return;let M=Gi.normalize().dot(Jn)+(y<.8?.15:0)-y*.02;M>i&&pt(e,n.x,n.z,a-(a-n.x)*.22,c-(c-n.z)*.22)&&(i=M,t={txt:u,hold:p*s,fn:m,key:x,snd:f,alt:g&&{...g,hold:g.hold*s}})},o=null;for(let a of e.doors){let l=a.open,c=l?a.wx+(a.axis===0?.3:-.45):a.wx,h=l?a.wz+(a.axis===0?.4:.3):a.wz;if(Gi.set(c,1.2,h).sub(He.position),Gi.length()>2.1)continue;let p=Gi.normalize().dot(Jn)-.05;if(p>i){i=p;let m="d"+a.i,x=a.bar&&(a.axis===0?(n.x-a.wx)*(a.bar.x-a.wx):(n.z-a.wz)*(a.bar.z-a.wz))>0,g=y=>()=>Je.act({a:"use",k:y,d:a.i}),f=Bt.doorAlt(a);t=o={D:a,...a.bar?x?{txt:"Odstranit \u017Eidli",hold:.6*s,fn:g("unbar")}:{txt:"Vyrazit zap\u0159en\xE9 dve\u0159e (hluk)",hold:3*s,fn:g("ram"),snd:"slam"}:{txt:l?"Zav\u0159\xEDt":"Otev\u0159\xEDt",hold:0,fn:()=>Je.act({a:"door",i:a.i})},key:m,alt:f&&{...f,hold:f.hold*s}}}}if(n.a)return Bt.busy(o);for(let a of e.items)a.taken||r(a.x,a.y+.05,a.z,2.3,"Vz\xEDt "+Bb[a.type],0,()=>Je.act({a:"item",i:a.i}),"i"+a.i);for(let a of e.nodes)a.done||(a.type==="panel"?r(a.x,1.4,a.z,2.2,T.bank?"Zapojit pojistky":"Chyb\xED pojistky",T.bank?2:-1,()=>Je.act({a:"node",i:a.i}),"n"+a.i):r(a.x,a.y,a.z,2.3,Sa[a.type][0],Sa[a.type][1],()=>Je.act({a:"node",i:a.i}),"n"+a.i,null,Sa[a.type][4]));Bt.options(r);for(let a of T.players.values())!a.me&&a.st==="down"&&r(a.x,a.a?.9:.4,a.z,2.5,"Zvednout: "+a.name,4,()=>Je.act({a:"rev",id:a.id}),"p"+a.id,a.a?null:Bt.loadAlt(a));return t}var is=n=>T.perks[n]||0;function nM(n){let e=T.me,t=T.L;if(T.hurt=Math.max(0,(T.hurt||0)-n*.45),e.boost>0&&(e.boost-=n),e.black>0){e.black-=n,e.mv=0,e.n=0;return}if(e.st==="down"){e.n=0,e.mv=0,e.a||(e.h=Ct(e.h,.35,n*4)),T.players.size>1&&(e.bleed-=n*(e.a?.5:1))<0&&(Bt.leave(!0),e.st="dead",wi("Zem\u0159el jsi. Pokud ostatn\xED dojedou v\xFDtahem, v dal\u0161\xEDm pat\u0159e se vr\xE1t\xED\u0161.",6));return}if(e.st==="dead"){e.n=0,e.mv=0;return}if(e.hid>=0){e.n=0,e.mv=0,e.sta=Math.min(100,e.sta+n*14);let l=t.lockers[e.hid];e.h=l.ey,e.yaw=l.yaw+cn(er(l.yaw,e.yaw),-l.lim,l.lim),e.pitch=cn(e.pitch,-l.pl,l.k==="tub"?1.3:l.pl);return}if(!Bt.me(n)){let l=(Jt.KeyD||Jt.ArrowRight?1:0)-(Jt.KeyA||Jt.ArrowLeft?1:0),c=(Jt.KeyS||Jt.ArrowDown?1:0)-(Jt.KeyW||Jt.ArrowUp?1:0),h=Math.hypot(l,c);h&&(l/=h,c/=h),e.cr=!!(Jt.Space||e.ct);let u=(Jt.ShiftLeft||Jt.ShiftRight)&&h&&!e.cr&&c<=.1;e.sta<=0&&(e.tired=!0),e.sta>25&&(e.tired=!1);let p=u&&!e.tired;e.sta=cn(e.sta+n*(p?-(e.boost>0?4:15)/(1+.4*is("sta")):h?9:15),0,100);let m=(e.cr?1.3:p?4.5:2.4)*(1+.07*is("fast"))*(e.boost>0?1.18:1)*(T.useP>0?.3:1)*Bt.speed(),x=Math.sin(e.yaw),g=Math.cos(e.yaw),f=(l*g+c*x)*m,y=(-l*x+c*g)*m,M=Math.min(1,n*11);e.vx=Ct(e.vx||0,h?f:0,M),e.vz=Ct(e.vz||0,h?y:0,M);let P=e.x,R=e.z;e.x+=e.vx*n,e.z+=e.vz*n,Oi(t,e,.29,Bt.skip());let E=Math.hypot(e.x-P,e.z-R);e.spd=E/n,e.mv=e.spd<.3?0:p?2:1,e.n=e.mv===0?0:(e.cr?.9:p?11.5:4.4)*Math.pow(.65,is("quiet")),e.h=Ct(e.h,e.cr?.95:1.62,Math.min(1,n*9)),e.sd+=E;let A=e.cr?.95:p?1.45:1.05;e.sd>A&&(e.sd=0,ce.play("step",null,1,e.cr?.12:p?.75:.38)),e.bob+=E*Math.PI/A,Bt.after(n)}e.foc=!!T.rmb&&e.fl,e.fl&&(e.bat-=n*(e.foc?1.25:.42)/(1+.4*is("bat")),e.bat<=0&&(e.bat=0,e.spare?fd():(e.fl=!1,ce.play("click"),Es("Baterka je vybit\xE1")))),e.bp=1+is("burn");let i=T.tap,s=Jt.KeyE||i==="KeyE";T.tap="";let r=T.use=tM(),o=!!((Jt.KeyX||i==="KeyX")&&r?.alt&&!T.swalX&&!s),a=o?r.alt:r;if(o||s&&a&&!T.swal&&a.hold>=0){let l=()=>{o?T.swalX=!!Jt.KeyX:T.swal=!!Jt.KeyE},c=r.key+(o?"x":"");if(T.useX=o,a.hold===0)a.fn(),l();else{if(T.useK!==c&&(T.useK=c,T.useP=0,T.ut=0),T.useP+=n,a.snd&&(T.ut-=n)<0&&(T.ut=a.snd==="slam"?.95:.8,ce.play(a.snd,null,.8)),c[0]==="n"&&t.nodes[+c.slice(1)]?.type==="valve"){let h=t.nodes[+c.slice(1)];T.W.nodes[h.i].wheel.rotation.z-=n*3,(T.vt=(T.vt||0)-n)<0&&(T.vt=.7,ce.play("valve",h),Je.act({a:"noise",x:h.x,z:h.z,r:9}))}T.useP>=a.hold&&(T.useP=0,l(),a.fn())}}else T.useP=0,T.useK=""}function iM(n){let e=T.L,t=T.me;T.time+=n,t.va=Math.min(3.14,z0(He.aspect,He.fov+3,t.pitch)+(t.st==="down"?.5:0));for(let r of T.players.values())if(!r.me){let o=Math.min(1,n*11),a=r.x,l=r.z;r.x=Ct(r.x,r.tx,o),r.z=Ct(r.z,r.tz,o),r.yaw+=er(r.yaw,r.tyaw||0)*o,r.pitch=Ct(r.pitch,r.tp||0,o),r.sp=Math.hypot(r.x-a,r.z-l)/n,r.sd+=r.sp*n,r.sd>(r.mv===2?1.45:1.05)&&(r.sd=0,ce.play("step",{x:r.x,y:.1,z:r.z},1,r.cr?.12:r.mv===2?1:.5))}Bt.step(n),T.W.stepFlaps?.(n);for(let r of e.nodes){let o=T.W.nodes[r.i];o.anim&&(o.k||0)!==+r.done&&(o.k=cn((o.k||0)+n/(r.type==="coffin"?1.6:.4),0,1),o.anim(o.k))}for(let r of T.W.doors){let o=r.D.open?1:0;r.D.ajar=r.a>.02;let a=r.sw!==void 0;if(r.a!==o||a){let l=r.a!==o?(r.sw=void 0,0):nr.door(r,n);r.a!==o&&(r.a=o>r.a?Math.min(1,r.a+n*2.2):Math.max(0,r.a-n*2.8)),r.piv.rotation.y=r.b0+1.75*(r.a*r.a*(3-2*r.a))+l}}let i=(r,o)=>{if(r.rest)return!1;r.vy-=9.8*n;let a=Math.hypot(r.vx,r.vz),l=!1;return a>.05&&(Ws(e,r.x,r.z,r.vx/a,r.vz/a,a*n+.06)<a*n+.05?(s(r.x+Math.sign(r.vx)*.12,r.z)?r.vx*=-o:r.vz*=-o,l=!0):(r.x+=r.vx*n,r.z+=r.vz*n)),r.y+=r.vy*n,r.y>2.9-.05&&(r.vy=-Math.abs(r.vy)*.3),r.y<.025&&(r.y=.025,l=!0,r.vy=-r.vy*.3,r.vx*=.6,r.vz*=.6,Math.abs(r.vy)<.4&&Math.hypot(r.vx,r.vz)<.4&&(r.rest=!0)),r.o.position.set(r.x,r.y,r.z),r.rest||(r.o.rotation.x+=n*9),l},s=(r,o)=>e.g[mn(e,r,o)]===0;if(T.flares=T.flares.filter(r=>(i(r,.4),r.t+=n,r.t>28?(xn.remove(r.o),!1):!0)),T.shards=(T.shards||[]).filter(r=>(r.t+=n,i(r,.3)||r.t>6?(ce.play("glass",r,1.4),xn.remove(r.o),T.host&&T.dir.noise(r.x,r.z,17),!1):!0)),T.host&&!T.over){let r=[...T.players.values()];if(r.forEach(l=>{l.me&&l.black>0}),t.safe){t.safe=!1;for(let l of T.dir.ms)if(Math.hypot(l.x-t.x,l.z-t.z)<12){if(l.type==="guest"){T.dir.hide(l);continue}if(l.type==="corpse"||l.type==="doll"&&r.some(h=>!h.me&&Vr(e,h,r,Ta,l.x,l.z,.42,l.yaw)))continue;let c=T.dir.farFrom(t,14);for(let h=0;h<12&&l.type==="doll"&&r.some(u=>Vr(e,u,r,Ta,c.x,c.z,.75,l.yaw));h++)c=T.dir.farFrom(t,14);l.x=c.x,l.z=c.z,l.path=null,l.st=0}}nr.host(n),T.dir.update(n,r,T.flares);for(let l of T.dir.ms){let c=T.mon[l.id];c.tx=l.x,c.tz=l.z,c.ty=l.yaw,c.st=l.st,c.up=l.up,c.hot=l.hot}if((T.nt=(T.nt||0)-n)<0&&(T.nt=1/13,T.solo||Je.send({t:"m",a:T.dir.pack()})),!T.solo&&T.time>25&&(T.mt=(T.mt??12)-n)<0){let l=T.dir.mimic(r);T.mt=l?18+Math.random()*32:3,l&&Je.all({t:"mim",i:l[0],who:l[1],v:Math.random()<.75?1:0,v2:Math.random()})}let o=r.filter(l=>l.st==="ok"),a=()=>Math.round(T.score);!o.length&&!(t.black>0)&&(T.over=!0,Je.all({t:"over",score:a()})),T.alarm&&o.length&&o.every(l=>e.g[mn(e,l.x,l.z)]===4)?(T.lift+=n,T.lift>2&&(T.over=!0,Je.all({t:"end",score:Math.round(T.score+(100*T.floor+Math.max(0,420-T.time)/3)*(1+.25*(T.night-1)))}))):T.lift=0}!T.solo&&(T.pt=(T.pt||0)-n)<0&&(T.pt=1/16,Je.send({t:"p",x:+t.x.toFixed(2),z:+t.z.toFixed(2),y:+t.yaw.toFixed(3),va:+t.va.toFixed(2),p:+t.pitch.toFixed(2),fg:(t.fl?1:0)|(t.foc?2:0)|(t.cr?4:0)|(Pe.mim?0:8),mv:t.mv,n:+t.n.toFixed(1),hp:t.hp,st:t.st,hid:t.hid,bp:t.bp,...Bt.packet()}))}var Km=()=>{let n=T.me;return n.st!=="dead"?n:[...T.players.values()].find(e=>e.st==="ok")||n},sM=(n,e,t)=>Pc(T.L,t,n,e,.42)||ud(n,e)||T.mon.some(i=>i.type==="orderly"&&Math.hypot(i.x-n,i.z-e)<4.5&&pt(T.L,i.x,i.z,n,e));function rM(n,e,t){let i=T.L.props[n.pi],s=n.m,r=(o,a,l)=>(l=cn((l-o)/(a-o),0,1),l*l*(3-2*l));if(n.st<5&&(i?.body&&Bt.bare(i),n.rt===void 0||n.rt>5))return s.lie=s.sitU=0,n.rt=9,s.children[0].rotation.x=0,!1;if(!i)return!1;if(n.st===5&&i.body)return s.visible=!1,n.x=i.x,n.z=i.z,!0;if(n.st>=5||n.rt<5){n.st!==5&&(i.body&&Bt.bare(i),n.rt=(n.rt||0)+t);let o=n.st===5?0:n.rt,a=r(.5,2.3,o),l=r(2.7,4.9,o),c=Math.sin(i.ry),h=Math.cos(i.ry),u=i.x+c*.84,p=i.z+h*.84;n.x=Ct(u,n.tx,l),n.z=Ct(p,n.tz,l),n.st===5&&(n.x=u,n.z=p),s.lie=1-l,s.sitU=a*(1-l),n.yaw=i.ry+er(i.ry,n.ty)*l;let m=Math.hypot(n.x-e.x,n.z-e.z);return s.visible=m<28,s.position.set(n.x,.86*(1-l)+Math.sin(l*Math.PI)*.06,n.z),s.rotation.set(0,n.yaw,0),Wr(s,t,T.t,0,6),!0}return!1}function oM(n,e){let t=T.L,i=e.hid>=0&&t.lockers[e.hid],s={x:i?i.ex:e.x+(e.ox||0),z:i?i.ez:e.z+(e.oz||0),yaw:e.yaw,va:T.me.va};if(n.st===5)return n.vis&&jn(t,s,n.x,n.z,.5)?(n.tx=n.x,n.tz=n.z,!0):(n.vis=n.saw=!1,n.pst=5,n.m.visible=!1,!1);if(!n.vis){if(n.x=n.tx,n.z=n.tz,n.yaw=n.ty,n.st!==2&&jn(t,s,n.x,n.z,.5))return n.m.visible=!1,!1;n.vis=!0}if(!n.saw&&e===T.me&&e.st==="ok"){let r=Math.hypot(n.x-s.x,n.z-s.z),o=((n.x-s.x)*-Math.sin(s.yaw)+(n.z-s.z)*-Math.cos(s.yaw))/(r||1);r<16&&jn(t,{...s,va:s.va*.8},n.x,n.z,.12)&&(r<2.4||e.fl&&o>.84&&Math.abs(e.pitch)<.7||ud(n.x,n.z)||r<8&&Ta(n.x,n.z))&&(n.saw=!0,ce.play("guestSee"),T.fear=1,Je.act({a:"see",i:n.id}))}return n.st===1&&n.pst!==1&&ce.play("guestWarn",n),n.pst=n.st,!0}function aM(n){let e=T.L,t=Km(),i=0,s=0;T.moths=[];for(let r of T.mon){if(r.type==="guest"&&!oM(r,t)||r.type==="corpse"&&rM(r,t,n))continue;let o=r.x,a=r.z,l=r.type==="doll",c=l&&T.host?1:Math.min(1,n*(T.host?30:12)),h=Math.hypot(r.tx-r.x,r.tz-r.z),u=l?[...T.players.values()]:null,p=l?{x:t.x,z:t.z,ox:t.ox||0,oz:t.oz||0,yaw:t.yaw,va:T.me.va,st:"ok",hid:t.hid,fl:t.fl,me:!0}:null,m=(E,A,d,b)=>Vr(e,p,u,Ta,E,A,d,b),x=l&&h<2.5&&(m(r.x,r.z,.42,r.yaw)||h>.02&&m(Ct(r.x,r.tx,c),Ct(r.z,r.tz,c),.42,r.yaw)),g=x&&sM(r.x,r.z,u);if(l&&(r.m.creep=x&&!g),!g)if(x){let E=Math.min(1,.75*n/(h||1));r.x=Ct(r.x,r.tx,E),r.z=Ct(r.z,r.tz,E)}else h>5?(r.x=r.tx,r.z=r.tz):(r.x=Ct(r.x,r.tx,c),r.z=Ct(r.z,r.tz,c));g||(r.yaw+=x?cn(er(r.yaw,r.ty),-n,n):er(r.yaw,r.ty)*c);let f=n?Math.min(7,Math.hypot(r.x-o,r.z-a)/n):0,y=Math.hypot(r.x-t.x,r.z-t.z),M=y<24;r.y=Ct(r.y,r.up?1:0,Math.min(1,n*5));let P=r.m;P.near=y<3.5,M&&Wr(P,n,T.t,f,r.st),P.visible=M&&y<28,P.position.set(r.x,r.y*(2.9-.02),r.z),P.rotation.set(0,r.yaw,0),r.y>.01&&(P.rotation.z=r.y*Math.PI),r.type==="moth"&&T.moths.push(r);let R=r.type==="shy"?0:r.type==="corpse"?.3:r.type==="guest"&&r.st!==2?r.saw?.5:0:r.st===2||r.type==="doll"&&r.st===4?1:.55;if(i=Math.max(i,R*cn(1-y/13,0,1)),r.st===2&&r.type!=="doll"&&y<16){let E=1-y/18;E>s&&(s=E,T.who=r.type)}y<26&&(r.stp+=f*n,r.type==="orderly"&&r.stp>.95?(r.stp=0,ce.play("ostep",{x:r.x,y:.1,z:r.z})):r.type==="listener"&&r.stp>1.1?(r.stp=0,ce.play("step",{x:r.x,y:.1,z:r.z},.9,.7)):r.type==="shy"&&r.stp>.42?(r.stp=0,ce.play("patter",{x:r.x,y:.1,z:r.z},r.st===3?1:.4)):r.type==="guest"&&r.stp>.95?(r.stp=0,ce.play("step",{x:r.x,y:.1,z:r.z},1,.8)):r.type==="corpse"&&r.stp>.62?(r.stp=0,ce.play("shuffle",{x:r.x,y:.1,z:r.z})):r.type==="doll"&&r.m.creep?r.stp>.22&&(r.stp=0,ce.play("dollcreep",r,1)):r.type==="doll"&&r.stp>.85&&(r.stp=0,ce.play("doll",r,.8)),(r.snd-=n)<0&&r.type!=="doll"&&(r.type!=="guest"||r.st===2)&&(r.type!=="shy"||y<11)&&(r.snd=r.st===2?1.6+Math.random():r.type==="moth"?1.7:2.5+Math.random()*5,r.type==="corpse"&&(r.snd+=6),ce.play(r.type,{x:r.x,y:r.y>.5?2.6:1.5,z:r.z},.75,r.st)),r.hot&&(r.bt=(r.bt||0)-n)<0&&(r.bt=.22,ce.play("burn",r)))}for(let r of e.lamps)for(let o of T.moths)!r.elev&&Math.hypot(r.x-o.x,r.z-o.z)<5.5&&(!(r.dead>T.t)&&$m(r)>.3&&ce.play("zap",r,.8),r.dead=T.t+2.5);if(T.pets?.update(n,T.t,[...T.players.values()],He.position),T.fear=Ct(T.fear,T.mode==="play"?i:0,n*2),T.chase=Ct(T.chase,s,n*2.5),(T.hb=(T.hb||0)-n)<0){let r=Math.max(T.fear,T.me?.hp===1&&T.mode==="play"?.45:0);T.hb=1.15-r*.65,r>.18&&ce.play("heart",null,r)}lM(n)}function lM(n){let e=T.me;if(!e||T.mode!=="play"||e.st==="dead")return;let t=cn((72-e.sta)/60,0,1),i=e.st==="down"?.75:T.fear>.5||e.hid>=0?.3:0;e.ex=t>(e.ex||0)?Ct(e.ex||0,t,Math.min(1,n*1.5)):Math.max(0,(e.ex||0)-n*.11);let s=Math.max(e.ex,i);if((e.brT=(e.brT||0)-n)>0||s<.16)return;e.brI=!e.brI;let r=s>.42;ce.play("breath",null,r?.45+s*.65:.5+s*1.2,(e.brI?1:0)|(r?2:0)),e.brT=(r?(e.brI?.56:.74)*Ct(1.35,.92,(s-.42)/.58):e.brI?1.35:2.1)*(.94+Math.random()*.12)}var Ts={y:0,p:0},gn=new H,rd=new H;function cM(n){let e=T.t,t=T.L,i=Tn.fog.material.uniforms,s=Tn.fin.material.uniforms,r=T.me,o=T.mode==="play"||T.mode==="between",a=o?Km():null;s.hurt.value=(T.hurt||0)*.9,s.fear.value=T.fear,s.gray.value=r&&o?r.st!=="ok"?.8:r.hp===1?.35:0:0,s.exp.value=1.15*Pe.bright,s.lock.value=Ct(s.lock.value,r?.hid>=0&&o&&["locker","drawers"].includes(t.lockers[r.hid].k)?1:0,Math.min(1,n*14));let l=T.mode==="between"?1:r?.black>0&&o?cn(r.black,0,1):T.over&&r?.st!=="ok"?1:0;if(s.fade.value=Ct(s.fade.value,l,Math.min(1,n*(l?2:1.2))),a)if(a.me&&a.st!=="dead"){let _=Math.sin(a.bob)*.032*(a.cr?.6:1),v=Math.cos(a.bob*.5)*.02,w=a.hid>=0?t.lockers[a.hid]:null;He.position.set((w?w.ex:a.x+(a.ox||0))+Math.cos(a.yaw)*v,a.h+_,(w?w.ez:a.z+(a.oz||0))-Math.sin(a.yaw)*v),He.rotation.set(a.pitch+Math.sin(e*.9)*.003,a.yaw,v*.18+(a.st==="down"?a.a?.22:.7:0)+Math.sin(e*37)*.012*(T.hurt||0))}else He.position.set(a.x,1.62,a.z),He.rotation.set(a.pitch,a.yaw,0);else if(T.menuCam){let _=T.menuCam;He.position.set(_.x+Math.sin(e*.23)*.12,1.5+Math.sin(e*.31)*.04,_.z+Math.cos(e*.19)*.1),He.rotation.set(0,_.yaw+Math.sin(e*.17)*.05,0)}let c=72+(r?.mv===2&&o?5:0)-(r?.foc&&o?9:0)-T.fear*3;He.fov=Ct(He.fov,c,Math.min(1,n*6)),He.updateProjectionMatrix(),He.updateMatrixWorld(),Jn.set(0,0,-1).applyQuaternion(He.quaternion),rd.set(1,0,0).applyQuaternion(He.quaternion),Ts.y+=er(Ts.y,He.rotation.y)*Math.min(1,n*11),Ts.p=Ct(Ts.p,He.rotation.x,Math.min(1,n*11));let h=r?Math.cos((r.bob||0)*.5)*.02:0;gn.set(0,0,-1).applyEuler(new qn(Ts.p+Math.sin(e*1.3)*.008-.02,Ts.y+h+Math.sin(e*.8)*.008,0,"YXZ"));let u=a&&a.fl&&a.st==="ok"||!a&&T.menuCam?.fl,p=1;for(let _ of T.moths||[])a&&(p=Math.min(p,Math.hypot(_.x-a.x,_.z-a.z)/7));let m=u?1:0;if(u&&(p<1||r&&a?.me&&r.bat<14)){let _=Math.sin(Math.floor(e*24)*78.2)*4375;_-Math.floor(_)<.35&&(m=.18)}let x=a?.foc?1:0;T.fz=Ct(T.fz||0,x,Math.min(1,n*8));let g=m*Ct(150,430,T.fz)*cn(Math.pow((T.bd||3)/5,1.85),.004,1)*(a?.me&&r.bat<30?.5+r.bat/60:1);Qt.angle=Ct(.62,.24,T.fz),Qt.intensity=g,Qt.distance=32,Qt.color.setRGB(1,.93,.8),Qt.position.copy(He.position).addScaledVector(rd,.2),Qt.position.y-=.16,Qt.target.position.copy(Qt.position).add(gn),Qt.target.updateMatrixWorld(),li.visible=!!a?.me&&a.st==="ok"&&a.hid<0&&!["push","carry"].includes(a.a?.k),li.scale.setScalar(.72),li.position.set(.19,-.2+h*.3,-.42),li.rotation.set(Ts.p-He.rotation.x+.03,er(He.rotation.y,Ts.y)+.05,0),li.lens.material.color.setScalar(m*9),li.mat.color.setScalar(.04+m*.1);{let _=Math.hypot(gn.x,gn.z)||1e-4,v=Ws(t,Qt.position.x,Qt.position.z,gn.x/_,gn.z/_,14)/_;gn.y<0?v=Math.min(v,Qt.position.y/-gn.y):gn.y>0&&(v=Math.min(v,(2.9-Qt.position.y)/gn.y));for(let S of[-.4,.4]){let C=Math.cos(S),D=Math.sin(S),k=gn.x*C-gn.z*D,U=gn.x*D+gn.z*C;v=Math.min(v,Ws(t,Qt.position.x,Qt.position.z,k/_,U/_,14)*1.7+.15)}for(let S of[...T.mon,...T.players.values()])if(!S.me&&!(S.type==="guest"&&!S.vis)&&!(S.type==="corpse"&&S.st===5)){let C=S.x-He.position.x,D=S.z-He.position.z,k=Math.hypot(C,D);k<v&&(C*gn.x+D*gn.z)/(k*_+1e-4)>.93&&(v=Math.max(.4,k-.3))}T.bd=Ct(T.bd||2,v,Math.min(1,n*14));let w=Math.max(.2,T.bd*.62);ai.position.copy(Qt.position).addScaledVector(gn,w),ai.position.y=cn(ai.position.y,.3,2.9-.3),ai.color.setRGB(1,.86,.68),ai.decay=1,ai.intensity=m*.62*cn(T.bd/1.6,.12,1),ai.distance=8}let f=0,y=0,M=(_,v,w,S,C,D)=>{f>=Bi||(i.sP.value[f].set(_.x,_.y,_.z,D),i.sD.value[f].set(v.x,v.y,v.z,Math.cos(w)),i.sC.value[f++].set(S[0]*C,S[1]*C,S[2]*C))},P=(_,v,w,S,C)=>{y>=_s||C<=0||(i.pP.value[y].set(_,v,w,1),i.pC.value[y++].set(S[0]*C,S[1]*C,S[2]*C))};m>0&&M(Qt.position,gn,Qt.angle,[1,.92,.78],m*Ct(1,3.2,T.fz),14);for(let _ of wa){let v=_.owner;if(!v)continue;let w=v.m;w.visible=(v.hid<0||t.lockers[v.hid].k==="tub")&&v.st!=="dead"&&v!==a&&o,w.position.set(v.x,0,v.z),w.rotation.y=v.yaw+Math.PI,w.cr=v.cr,w.dn=v.st==="down",Bt.pose(v,w),w.pitch=v.pitch,w.visible&&(Wr(w,n,e,v.sp,0),v.tag.quaternion.copy(w.quaternion).invert().multiply(He.quaternion),v.tag.position.y=v.st==="down"?.8:2.02-(v.cr?.4:0));let S=v.fl&&v.st==="ok"&&v.hid<0&&v!==a&&o;if(v.len.material.color.setScalar(S?14:.05),_.intensity=S?v.foc?260:85:0,_.angle=v.foc?.24:.55,S){let C=hM.set(-Math.sin(v.yaw)*Math.cos(v.pitch),Math.sin(v.pitch),-Math.cos(v.yaw)*Math.cos(v.pitch));v.torch.getWorldPosition(_.position),_.position.addScaledVector(C,.14),_.target.position.copy(_.position).add(C),_.target.updateMatrixWorld();let D=Math.hypot(C.x,C.z)||1e-4;M(_.position,C,_.angle,[1,.92,.78],v.foc?8:4.5,Math.min(12,Ws(t,_.position.x,_.position.z,C.x/D,C.z/D,12)/D))}}for(;f<Bi;f++)i.sP.value[f].w=0;let R=[];t.lamps.forEach((_,v)=>{let w=_.b=$m(_),S=T.alarm&&!_.elev?[1,.1,.05]:_.col,C=w*6;Um.setRGB(S[0]*C+.02,S[1]*C+.02,S[2]*C+.02),T.W.tube.setColorAt(v,Um);let D=_.x-He.position.x,k=_.z-He.position.z,U=Math.hypot(D,k);if((_.on||T.alarm||w>.1)&&U<24){let F=pt(t,He.position.x,He.position.z,_.x,_.z);_.v=Ct(_.v||0,F?1:0,Math.min(1,n*6)),R.push([U-(F?9:0)-(D*Jn.x+k*Jn.z>0?3:0),_,S])}else _.v=0}),T.W.tube.instanceColor.needsUpdate=!0,R.sort((_,v)=>_[0]-v[0]);let E=fh.filter(_=>_.visible),A=R.slice(0,E.length).map(_=>_[1]);for(let _ of E)_.lamp&&!A.includes(_.lamp)&&(_.k-=n*5,_.k<=0&&(_.lamp=null,_.k=0));for(let _ of A)if(!E.some(v=>v.lamp===_)){let v=E.find(w=>!w.lamp);v&&(v.lamp=_,v.position.set(_.x,_.y-.06,_.z),v.target.position.set(_.x,0,_.z),v.target.updateMatrixWorld())}for(let _ of E){let v=_.lamp;if(!v){_.intensity=0;continue}A.includes(v)&&(_.k=Math.min(1,_.k+n*5));let w=T.alarm&&!v.elev?[1,.1,.05]:v.col;_.color.setRGB(...w),_.intensity=v.b*_.k*(w[1]<.3?19:15)}for(let[,_,v]of R.slice(0,5))P(_.x,_.y-.12,_.z,v,_.b*_.v*.55);{let _=R[0]?.[1];_&&_.v>.01?(ba.position.set(_.x,2.9-.5,_.z),ba.color.setRGB(...R[0][2]),ba.intensity=_.b*_.v*1.1,ba.distance=5):ba.intensity=0}ws.intensity=0;for(let _ of T.mon)if(_.type==="orderly"&&_.m.visible){_.m.lantern.getWorldPosition(ws.position);let v=pt(t,He.position.x,He.position.z,_.x,_.z),w=.85+Math.sin(e*11)*.08+Math.sin(e*17.3)*.07;ws.color.setRGB(1,.42,.13),ws.intensity=5.5*w,ws.distance=9,_.lv=Ct(_.lv||0,v?1:0,n*6),P(ws.position.x,ws.position.y,ws.position.z,[1,.36,.09],.8*w*_.lv)}let d=[...T.flares.map(_=>[_,[1,.16,.07],11*(_.t>25?(28-_.t)/3:1),.06]),...t.nodes.filter(_=>_.done&&_.type==="candle").map(_=>[{x:_.x,y:.5,z:_.z},[1,.52,.16],3.6,.1])].map(_=>[Math.hypot(_[0].x-He.position.x,_[0].z-He.position.z),..._]).sort((_,v)=>_[0]-v[0]);for([Gb,Wb].forEach((_,v)=>{let w=d[v];if(!w||w[0]>22){_.intensity=0;return}let S=w[3]*(.82+Math.random()*.22+Math.sin(e*13+v)*.06);_.position.set(w[1].x,w[1].y+.14,w[1].z),_.color.setRGB(...w[2]),_.intensity=S,_.distance=10,pt(t,He.position.x,He.position.z,w[1].x,w[1].z)&&P(w[1].x,w[1].y+.1,w[1].z,w[2],S*w[4]*1.6)});y<_s;y++)i.pP.value[y].w=0;if(T.scare){let _=T.scare,v=_.s;if(_.t+=n,_.t>.95)v.visible=!1,T.scare=null;else{Wr(v,n,e*3,0,2),v.position.set(0,0,0),v.rotation.set(0,He.rotation.y+Math.sin(e*60)*.05,0),v.updateMatrixWorld(!0),v.b.head.localToWorld(Gi.set(0,.1,.05));let w=.95-.47*Math.min(1,_.t*5),S=.02;v.position.set(He.position.x+Jn.x*w-Gi.x+(Math.random()-.5)*S,He.position.y+Jn.y*w-Gi.y+(Math.random()-.5)*S,He.position.z+Jn.z*w-Gi.z),ai.position.copy(He.position).addScaledVector(rd,.25),ai.position.y+=.1,ai.intensity=.55*(.4+Math.random()),ai.distance=4,ai.color.setRGB(1,.7,.55),Qt.intensity*=.06,li.visible=!1}}Vm.intensity=(.14+.16*is("eyes"))*(T.mode==="menu"?1.2:1),i.dens.value=t.mod==="fog"?.085:Gs[t.theme].fog;let b=Xb.material.uniforms;b.t.value=e,b.c.value.copy(He.position),b.o.value.copy(Qt.position),b.d.value.copy(gn),b.I.value=m*.55*(1+T.fz*2),b.co.value=Math.cos(Qt.angle),T.W.water&&T.W.water.material.normalMap.offset.set(e*.012,Math.sin(e*.3)*.02+e*.008),ce.listener(He.position.x,He.position.y,He.position.z,Jn.x,Jn.y,Jn.z),ce.update(n,T.fear,T.mode==="play"?T.chase:0,He.position,{play:T.mode==="play"&&!T.over,alarm:T.alarm,theme:t.theme,who:T.who,menu:T.mode==="menu"||T.mode==="lobby"}),Tn.render(xn,He,e,n)}var hM=new H,Um=new Ge;ce.occl=(n,e)=>T.L?!pt(T.L,He.position.x,He.position.z,n,e):0;var hh=performance.now(),ah=0,od=0,Fm=0,lh={x:0,y:0,z:0,fx:0,fz:0},Qm=()=>{if(T.solo)return;let n=Pe.mic==="ptt"?!!Jt.KeyV:Pe.mic==="open"&&Be.on;Be.tick(n),Be.vol=Pe.vv;let e=T.mode==="play"&&T.L,t=T.me?.st!=="dead";Be.record=!!e,Object.assign(lh,{x:He.position.x,y:He.position.y,z:He.position.z,fx:Jn.x,fz:Jn.z});for(let i of T.players.values())i.me||Be.place(i.id,e&&!(i.st==="dead"&&!t)?{x:i.x,y:i.st==="down"?.4:1.6,z:i.z}:null,lh,e&&!pt(T.L,lh.x,lh.z,i.x,i.z),e&&i.st==="dead"&&t)},eg=n=>{if(T.t+=n,Qm(),T.mode==="play"&&!(T.paused&&T.solo))nM(n),!T.solo&&Be.level>.018&&T.me.st==="ok"&&(T.me.n=Math.max(T.me.n,cn(3+Be.level*55,0,13))),iM(n),T.mode==="play"&&aM(n);else if(T.mode==="menu"&&T.L)for(let e of T.mon)e.m.near=!1,Wr(e.m,n,T.t,0,e.st)};function tg(n){requestAnimationFrame(tg);let e=(n-hh)/1e3;if(hh=n,!T.L||e<=0)return;let t=Math.min(e,.05),i=Math.min(e,.25);for(;i>1e-4;){let s=Math.min(i,.05);eg(s),i-=s}if(T.mode!=="load"&&cM(t),Pe.q==="auto"&&(e<.3&&(ah+=e,od++),ah>1.5)){let s=ah/od;s>1/38&&Tn.scale>.5?(Tn.scale=Math.max(.5,Tn.scale-.12),Tn.resize()):s<1/58&&Tn.scale<1&&(T.up=(T.up||0)+1)>4&&(T.up=0,Tn.scale=Math.min(1,Tn.scale+.06),Tn.resize()),T.fps=1/s,ah=od=0}(Fm-=t)<0&&(Fm=.1,uM())}{let n=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),50)"]))),e=0;n.onmessage=()=>{if(++e%40===0&&te.tick(),document.hidden&&!T.solo&&T.mode!=="play"&&Qm(),document.hidden&&T.mode==="play"&&!T.solo){let t=performance.now(),i=Math.min(1,(t-hh)/1e3);for(hh=t;i>.001;)eg(Math.min(i,.05)),i-=.05}}}addEventListener("resize",()=>{He.aspect=innerWidth/innerHeight,Tn.resize()});var ng=()=>{Tn.q=Pe.q==="low"?0:1,Tn.scale={low:.6,med:.8,high:1,auto:1}[Pe.q],fh.forEach(n=>n.castShadow=Pe.q!=="low"),Tn.resize()},Om;function wi(n,e=3){let t=gt("#msg");t.textContent=n,t.style.opacity=1,clearTimeout(Om),Om=setTimeout(()=>t.style.opacity=0,e*1e3)}var Es=n=>wi(n,2.2),ss=n=>String(n).replace(/[&<>"]/g,e=>`&#${e.charCodeAt(0)};`),Qs=(n,e)=>{n._h!==e&&(n._h=e,n.innerHTML=e)};function uM(){if(T.mode!=="play")return;let n=T.me,e=T.L,t=Ob[e.obj],i=mn(e,n.x,n.z),s=i%e.N,r=i/e.N|0;for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++){let u=s+h,p=r+c;u>=0&&p>=0&&u<e.N&&p<e.N&&e.g[p*e.N+u]&&(Math.abs(h)+Math.abs(c)<2||pt(e,n.x,n.z,(u+.5)*2.2,(p+.5)*2.2))&&(T.seen[p*e.N+u]=1)}let o=e.g[i]===4,a=T.alarm&&o&&[...T.players.values()].some(c=>c.st==="ok"&&e.g[mn(e,c.x,c.z)]!==4);Qs(gt("#obj"),T.alarm?`<b>${a?"\u010Cekej na ostatn\xED":o?"V\xFDtah se rozj\xED\u017Ed\xED\u2026":"Vra\u0165 se k v\xFDtahu"}</b><span class="small">Patro \u2212${T.floor}</span>`:`<b>${t[0]}</b><span class="small">${T.done} z ${e.need}${T.bank?` \xB7 nese\u0161 ${T.bank}`:""} \xB7 patro \u2212${T.floor} \xB7 ${Math.round(T.score)} b.</span>`),Qs(gt("#hp"),Array.from({length:n.maxHp},(c,h)=>`<i class="${h<n.hp?"":"o"}"></i>`).join("")),gt("#bat").style.width=n.bat+"%",gt("#bat").style.background=n.bat<20?"var(--red)":"",gt("#sta").style.width=n.sta+"%",Qs(gt("#inv"),[["R","baterie",n.spare],["G","sv\u011Btlice",n.flare],["Q","lahve",n.bottle],["H","l\xE9k\xE1rni\u010Dka",n.med]].filter(c=>c[2]).map(c=>`<div>${c[1]} <b>${c[2]}</b> <kbd>${c[0]}</kbd></div>`).join(""));let l=T.use;if(Qs(gt("#use"),T.scare?"":!document.pointerLockElement&&!uh&&!T.menuOpen?"Klikni do okna pro ovl\xE1d\xE1n\xED my\u0161\xED":n.hid>=0?'<kbd class="k">E</kbd> Vyl\xE9zt':l&&n.st==="ok"?[["E",l],["X",l.alt]].filter(c=>c[1]).map(([c,h])=>`<div>${h.hold>=0?`<kbd class="k">${c}</kbd> `:""}${h.hold>0?"Dr\u017E: ":""}${ss(h.txt)}${T.useP>0&&T.useX===(c==="X")?`<div class="bar"><i style="width:${T.useP/h.hold*100}%"></i></div>`:""}</div>`).join(""):n.st==="down"?`${n.a?"Vezou t\u011B. ":""}Vykrv\xE1c\xED\u0161 za ${Math.ceil(n.bleed/(n.a?.5:1))} s`:""),Qs(gt("#mates"),[...T.players.values()].filter(c=>!c.me).map(c=>`<div>${Be.talking(c.id)?'<span style="color:var(--acc)">\u25CF</span> ':""}${ss(c.name)} <span class="small">${c.st==="ok"?c.hp+" \u2665":c.st==="down"?'<span style="color:#ff7a60">na zemi!</span>':"mrtev"}</span></div>`).join("")),T.map&&fM(),T.solo)Qs(gt("#mic"),"");else{let c=Be.level>.018;gt("#mic").classList.toggle("t",c),Qs(gt("#mic"),Be.state!=="ok"?"Bez mikrofonu":Pe.mic==="ptt"?c?"Mluv\xED\u0161":"V: mluvit":Be.on?c?"Mluv\xED\u0161":"Mikrofon (V)":"Ztlumeno (V)")}}function fM(){let n=gt("#map"),e=n.getContext("2d"),t=T.L,i=680/t.N,s=r=>20+r/2.2*i;e.fillStyle="#b9ad8c",e.fillRect(0,0,720,720),e.fillStyle="rgba(90,60,30,.12)";for(let r=0;r<9;r++)e.beginPath(),e.arc(r*263%720,r*181%720,60+r*9,0,7),e.fill();for(let r=0;r<t.N;r++)for(let o=0;o<t.N;o++){let a=r*t.N+o;if(!T.seen[a])continue;let l=t.g[a];e.fillStyle=l===3?"#7a4a2a":l===4?"#2f6b46":l===2?"#d8cda9":"#e6dcbb",e.fillRect(20+o*i,20+r*i,i+.5,i+.5),e.strokeStyle="#2c2417",e.lineWidth=2,e.beginPath(),[[1,0,1,0,1,1],[0,1,0,1,1,1],[-1,0,0,0,0,1],[0,-1,0,0,1,0]].forEach(([c,h,u,p,m,x])=>{t.g[(r+h)*t.N+o+c]||(e.moveTo(20+(o+u)*i,20+(r+p)*i),e.lineTo(20+(o+m)*i,20+(r+x)*i))}),e.stroke()}e.font="600 15px Bahnschrift,sans-serif",e.textAlign="center";for(let r of t.nodes)T.seen[mn(t,r.x,r.z)]&&(e.fillStyle=r.done?"#6d6246":"#a01c10",e.beginPath(),e.arc(s(r.x),s(r.z),7,0,7),e.fill());e.fillStyle="#1d4a30",e.fillText("v\xFDtah",s(t.elev.x),s(t.elev.z)-i*.7);for(let r of T.players.values())r.st!=="dead"&&(e.save(),e.translate(s(r.x),s(r.z)),e.rotate(-r.yaw),e.fillStyle=r.me?"#111":r.st==="down"?"#c01":"#2a4f7a",e.beginPath(),e.moveTo(0,-10),e.lineTo(7,8),e.lineTo(-7,8),e.fill(),e.restore())}function Ea(n){T.mode=n,T.paused=!1,T.menuOpen=!1,T.map=!1,gt("#map").classList.add("hide"),gt("#hud").classList.toggle("hide",n!=="play"),n==="play"?ci(""):document.pointerLockElement&&document.exitPointerLock()}var ci=n=>{gt("#ui").innerHTML=n},En=(n,e)=>{let t=gt("#"+n);t&&(t.onclick=()=>{ce.init(),e()})};function dM(){let n=T.L,e=[...new Set(n.spawns.map(t=>t.type).filter(t=>!["guest","shy","corpse"].includes(t)))];wi(`Patro \u2212${T.floor}: ${Gs[n.theme].n}. ${Fb[n.mod]}`,5),clearTimeout(T.bt),T.bt=setTimeout(()=>T.mode==="play"&&wi("N\u011Bco tu je: "+e.map(t=>nf[t].n).join(", "),5),5200),setTimeout(()=>{T.mode==="play"&&T.floor===1&&Pe.runs<4&&wi("WASD pohyb \xB7 Shift b\u011Bh \xB7 C/mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 dr\u017E Tab mapa",6)},11e3)}function pM(){T.menuCam=null;for(let n=0;n<6;n++){Xm(Math.random()*1e9|0,2,1);let e=T.L,t=null;for(let r of e.lamps){let o=mn(e,r.x,r.z);if(e.g[o]===2)for(let[a,l]of[[1,0],[0,1],[-1,0],[0,-1]]){let c=Ws(e,r.x,r.z,a,l,16);(!t||c>t.d)&&(t={d:c,l:r,dx:a,dz:l})}}if(!t||t.d<9&&n<5)continue;e.lamps.forEach(r=>{r!==t.l&&(r.on=r.on&&Math.random()<.6)}),Object.assign(t.l,{on:!0,flick:.45,col:[.8,.92,1]});let i=Math.min(6.5,t.d-.7);T.menuCam={x:t.l.x+t.dx*i,z:t.l.z+t.dz*i,yaw:Math.atan2(t.dx,t.dz)+.28};let s=Math.random()*T.mon.filter(r=>r.type!=="corpse").length|0;T.mon.forEach((r,o)=>{r.m.visible=o===s,o===s&&(r.x=t.l.x-t.dx*.3,r.z=t.l.z-t.dz*.3,r.up=0,r.m.position.set(r.x,0,r.z),r.m.rotation.y=Math.atan2(t.dx,t.dz))});return}}function dh(n=""){te.close(),Be.clear(),Be.stopMic(),[...T.players.values()].forEach(cd),T.me=null,T.solo=!0,T.host=!0,Je.id=1,T.night=Math.min(T.night,Pe.night),Ea("menu"),T.alarm=!1,pM(),gd(n)}function gd(n=""){let e=new URLSearchParams(location.search).get("r")||"",t=Array.from({length:Pe.night},(o,a)=>`<option value="${a+1}" ${T.night===a+1?"selected":""}>Noc ${a+1}</option>`).join("");ci(`<div class="scr"><h1>Odd\u011Blen\xED <b>0</b></h1><p class="lead">P\u011Bt pater pod zem\xED. V ka\u017Ed\xE9m obnov v\xFDtah a doje\u010F n\xED\u017E. Z p\xE1t\xE9ho jede kone\u010Dn\u011B nahoru. Chodby jsou poka\u017Ed\xE9 jin\xE9 a ony \u010Dekaj\xED ve tm\u011B.</p><div class="menu"><input id="nm" maxlength="14" placeholder="Tvoje jm\xE9no" value="${ss(Pe.name)}"><button class="pri" id="solo">Hr\xE1t s\xE1m</button><button id="mk">Zalo\u017Eit co-op (2\u20134 hr\xE1\u010Di)</button><div class="row"><input id="code" maxlength="5" placeholder="K\xF3d m\xEDstnosti" value="${ss(e)}" style="text-transform:uppercase"><button id="jn">P\u0159ipojit</button></div><div class="row"><button id="day" style="flex:1">Denn\xED v\xFDzva</button><select id="ni" title="Obt\xED\u017Enost">${t}</select></div><div class="row"><button id="how">Jak hr\xE1t a p\u0159\xED\u0161ery</button><button id="set">Nastaven\xED</button></div><div class="err">${ss(n)}</div><div class="small">Rekord ${Pe.best} b. \xB7 nejhloub\u011Bji patro \u2212${Pe.maxF} \xB7 \xFAt\u011Bky ${Pe.wins} \xB7 spisy ${Pe.notes}/${Ma.length}</div></div></div>`);let i=()=>{Pe.name=gt("#nm").value.trim(),tr()};gt("#ni").onchange=o=>{T.night=+o.target.value};let s=o=>{i(),T.players.clear(),Je.id=1,ld(1,Pe.name||"Hr\xE1\u010D",!0),T.solo=!0,T.host=!0,hd(o)};En("solo",()=>s()),En("day",()=>s(!0)),En("how",gM),En("set",()=>ig(gd));let r=o=>{i(),!T.busy&&(T.busy=!0,gt(".err").textContent="P\u0159ipojuji\u2026 Prohl\xED\u017Ee\u010D se m\u016F\u017Ee zeptat na mikrofon.",qb(o).then(()=>{T.busy=!1,T.mode==="menu"&&(T.mode="lobby",ph())},a=>{T.busy=!1,Be.stopMic();let l=gt(".err");l&&(l.textContent=typeof a=="string"?a:"Spojen\xED selhalo.")}))};En("mk",()=>r()),En("jn",()=>{let o=gt("#code").value.trim().toUpperCase();o.length===5?r(o):gt(".err").textContent="K\xF3d m\xE1 p\u011Bt p\xEDsmen."})}var mM=()=>Pe.mic==="off"?"Mikrofon je vypnut\xFD v nastaven\xED.":Be.state==="ok"?"Mikrofon funguje. Ostatn\xED t\u011B usly\u0161\xED jen zbl\xEDzka, p\u0159\xED\u0161ery taky.":Be.state==="insecure"?"Mikrofon funguje jen na adrese s https.":"Mikrofon nen\xED povolen\xFD. Hr\xE1t m\u016F\u017Ee\u0161, ale ostatn\xED t\u011B neusly\u0161\xED.";function ph(){let n=location.protocol!=="file:",e=n?location.origin+location.pathname+"?r="+Je.code:"";ci(`<div class="scr"><h2>M\xEDstnost ${ss(Je.code)}</h2><p class="lead">${n?`Po\u0161li spoluhr\xE1\u010D\u016Fm odkaz:<br><span style="color:#fff;user-select:text">${ss(e)}</span>`:"Po\u0161li spoluhr\xE1\u010D\u016Fm tenhle k\xF3d. Zadaj\xED ho v menu hry."}</p><div class="menu">${n?'<button id="cp">Zkop\xEDrovat odkaz</button>':""}${[...T.players.values()].map(t=>`<div>${ss(t.name)}${t.me?' <span class="small">(ty)</span>':""}</div>`).join("")}<div class="small">Noc ${T.night} \xB7 ${T.players.size}/4 hr\xE1\u010D\u016F</div><div class="small">${mM()}</div>${T.host?'<button class="pri" id="go">Sjet dol\u016F</button>':'<div class="small">\u010Cek\xE1 se, a\u017E hostitel spust\xED hru.</div>'}<button id="bk">Odej\xEDt</button></div></div>`),En("cp",()=>navigator.clipboard?.writeText(e).then(()=>{gt("#cp").textContent="Zkop\xEDrov\xE1no"},()=>{})),En("go",()=>hd()),En("bk",()=>dh())}function gM(){ci(`<div class="scr full" style="justify-content:flex-start"><h2>Jak p\u0159e\u017E\xEDt</h2><p style="max-width:75ch">Ka\u017Ed\xE9 patro je jin\xE9: hospic, sklep, tov\xE1rna, stoka nebo krypta. V ka\u017Ed\xE9m t\u011B \u010Dek\xE1 jin\xFD \xFAkol: sv\xEDce, pojistky, ventily, \u010Derpadla nebo rakve. V\xFDtah dostane proud, spust\xED se poplach a v\u0161echno se rozb\u011Bhne za tebou. Vra\u0165 se do v\xFDtahu, vyber si vylep\u0161en\xED a je\u010F n\xED\u017E. Po p\xE1t\xE9m pat\u0159e vyv\xE1zne\u0161 a odemkne se t\u011B\u017E\u0161\xED noc. Spisy p\u0159id\xE1vaj\xED body.</p><p class="small" style="margin-top:12px">WASD pohyb \xB7 Shift b\u011Bh \xB7 C nebo mezern\xEDk pl\xED\u017Een\xED \xB7 F baterka \xB7 prav\xE9 tla\u010D\xEDtko zaost\u0159it \xB7 E pou\u017E\xEDt \xB7 X druh\xE1 mo\u017Enost \xB7 R baterie \xB7 G sv\u011Btlice \xB7 Q lahev \xB7 H l\xE9k\xE1rni\u010Dka \xB7 V mikrofon \xB7 Tab mapa (dr\u017E)</p><p style="max-width:75ch;margin-top:12px">Na v\u011Bt\u0161inu vybaven\xED jde s\xE1hnout. Schov\xE1\u0161 se do sk\u0159\xEDn\u011B, vany, chladic\xEDho boxu i pod postel nebo st\u016Fl. Na voz\xEDk si sedne\u0161 a spoluhr\xE1\u010D t\u011B m\u016F\u017Ee tla\u010Dit, odstr\u010Den\xFD voz\xEDk omr\xE1\u010D\xED, koho tref\xED. Ran\u011Bn\xE9ho na n\u011Bj nalo\u017E\xED\u0161 a krv\xE1c\xED pomaleji. \u017Didl\xED zap\u0159e\u0161 dve\u0159e. Umyt\xED obli\u010Deje za\u017Eene M\u016Fru a N\xE1v\u0161t\u011Bvu. Tekouc\xED voda, sud nebo gener\xE1tor odl\xE1kaj\xED Nasloucha\u010De. Sk\u0159\xEDn\u011B, police a stoly jde prohledat.</p><p style="max-width:75ch;margin-top:12px">V co-opu se sly\u0161\xEDte jen zhruba na ${id} metr\u016F a p\u0159es ze\u010F tlumen\u011B. Mluven\xED l\xE1k\xE1 Nasloucha\u010De. P\u0159\xED\u0161ery si pamatuj\xED va\u0161e hlasy a kroky a ob\u010Das jimi zavolaj\xED na n\u011Bkoho jin\xE9ho, tak\u017Ee ne ka\u017Ed\xFD hlas za rohem pat\u0159\xED \u010Dlov\u011Bku.</p><p style="max-width:75ch;margin-top:12px">Ne v\u0161echno, co se pohne, ti chce ubl\xED\u017Eit. Dve\u0159e vrznou samy, z\xE1suvka vyjede, voz\xEDk popojede a mrtv\xFD na leh\xE1tku m\u016F\u017Ee vst\xE1t.</p><div class="grid">${Object.values(nf).map(n=>`<div class="card"><b>${n.n}</b><div>${n.s}</div><div class="small" style="margin-top:6px">${n.d}</div></div>`).join("")}</div>${Pe.notes?`<h2>Nalezen\xE9 spisy</h2><div style="max-width:75ch">${Ma.slice(0,Pe.notes).map(n=>`<p class="small">${n}</p>`).join("")}</div>`:""}<div style="margin-top:14px"><button id="bk">Zp\u011Bt</button></div></div>`),En("bk",()=>gd())}function ig(n){ci(`<div class="scr full"><h2>Nastaven\xED</h2><div class="menu"><label>Citlivost my\u0161i<input id="s1" type="range" min=".2" max="3" step=".05" value="${Pe.sens}" style="width:100%"></label><label>Jas<input id="s2" type="range" min=".6" max="2.2" step=".05" value="${Pe.bright}" style="width:100%"></label><label>Hlasitost<input id="s3" type="range" min="0" max="1" step=".02" value="${Pe.vol}" style="width:100%"></label><label>Hudba<input id="s8" type="range" min="0" max="1.4" step=".02" value="${Pe.mus}" style="width:100%"></label><label>Hlasitost spoluhr\xE1\u010D\u016F<input id="s5" type="range" min="0" max="2" step=".05" value="${Pe.vv}" style="width:100%"></label><label>Mikrofon v co-opu <select id="s6">${[["open","St\xE1le zapnut\xFD (V ztlum\xED)"],["ptt","Mluvit p\u0159i dr\u017Een\xED V"],["off","Vypnut\xFD"]].map(e=>`<option value="${e[0]}" ${Pe.mic===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><label><input id="s7" type="checkbox" ${Pe.mim?"checked":""}> P\u0159\xED\u0161ery sm\xED napodobovat m\u016Fj hlas</label><label>Kvalita obrazu <select id="s4">${[["auto","Automatick\xE1"],["low","N\xEDzk\xE1"],["med","St\u0159edn\xED"],["high","Vysok\xE1"]].map(e=>`<option value="${e[0]}" ${Pe.q===e[0]?"selected":""}>${e[1]}</option>`).join("")}</select></label><button id="bk">Zp\u011Bt</button></div></div>`),gt("#s1").oninput=e=>Pe.sens=+e.target.value,gt("#s2").oninput=e=>Pe.bright=+e.target.value,gt("#s3").oninput=e=>{Pe.vol=+e.target.value,ce.volume(Pe.vol)},gt("#s8").oninput=e=>{Pe.mus=+e.target.value,ce.music(Pe.mus)},gt("#s5").oninput=e=>Pe.vv=+e.target.value,gt("#s7").onchange=e=>Pe.mim=e.target.checked,gt("#s6").onchange=e=>{Pe.mic=e.target.value,Pe.mic==="off"?Be.stopMic():T.solo||Be.enable()},gt("#s4").onchange=e=>{Pe.q=e.target.value,ng()},En("bk",()=>{tr(),n()})}function sg(){T.menuOpen=!0,T.paused=T.solo;for(let n in Jt)Jt[n]=!1;ci(`<div class="scr"><h2>${T.solo?"Pauza":"Hra b\u011B\u017E\xED d\xE1l"}</h2><div class="menu"><button class="pri" id="re">Pokra\u010Dovat</button><button id="set">Nastaven\xED</button><button id="bk">Opustit hru</button></div></div>`),En("re",()=>{T.menuOpen=!1,T.paused=!1,ci(""),md()}),En("set",()=>ig(sg)),En("bk",()=>dh())}function xM(){let n=Ub.slice(),e=[];for(;e.length<3;)e.push(...n.splice(Math.random()*n.length|0,1));let t=Math.floor(T.time);ci(`<div class="scr full"><h2>Patro \u2212${T.floor} m\xE1\u0161 za sebou</h2><p class="small">\u010Cas ${t/60|0}:${String(t%60).padStart(2,"0")} \xB7 spisy ${T.stats.files}/2 \xB7 celkem ${T.score} b.</p><p style="margin-top:14px">Vyber si jedno vylep\u0161en\xED na cestu dol\u016F:</p><div class="grid">${e.map((i,s)=>`<button class="card" id="p${s}"><b>${i[1]}</b>${i[2]}</button>`).join("")}</div><div class="small" id="wt"></div></div>`),e.forEach((i,s)=>En("p"+s,()=>{document.querySelectorAll("button.card").forEach(a=>a.disabled=!0),gt("#p"+s).classList.add("sel");let r=i[0],o=T.me;T.perks[r]=is(r)+1,r==="hp"&&(o.maxHp++,o.hp=o.maxHp),r==="flare"&&(o.flare+=3),r==="bottle"&&(o.bottle+=4),T.players.size>1&&(gt("#wt").textContent="\u010Cek\xE1 se na ostatn\xED\u2026"),Je.act({a:"ready"})}))}function xd(){ci(`<div class="scr full"><h2 style="font-size:52px;color:${T.won?"var(--ink)":"var(--red)"}">${T.won?"Vyjeli jste nahoru":"Z\u016Fst\xE1v\xE1\u0161 na odd\u011Blen\xED"}</h2><p class="lead">${T.won?T.night<5?`Venku sv\xEDt\xE1. Odemkla se Noc ${T.night+1}. Je hor\u0161\xED.`:"Venku sv\xEDt\xE1. P\u0159e\u017Eil jsi i nejt\u011B\u017E\u0161\xED noc.":"Dve\u0159e v\xFDtahu se zav\u0159ely bez tebe."}</p><table><tr><td>Sk\xF3re</td><td>${T.score}</td></tr><tr><td>Rekord</td><td>${Pe.best}</td></tr><tr><td>Patro</td><td>\u2212${T.floor}</td></tr><tr><td>Noc</td><td>${T.night}</td></tr></table><div class="menu" style="margin-top:22px">${T.host?'<button class="pri" id="ag">Zkusit znovu</button>':'<div class="small">\u010Cek\xE1 se na hostitele.</div>'}<button id="bk">Hlavn\xED menu</button></div></div>`),En("ag",()=>hd()),En("bk",()=>dh())}(async()=>{let n=e=>ci(`<div class="scr full"><h1>Odd\u011Blen\xED <b>0</b></h1><div class="bar" style="width:min(340px,80vw);margin-top:26px"><i style="width:${e*100}%"></i></div><p class="small" style="margin-top:8px">P\u0159ipravuji odd\u011Blen\xED\u2026</p></div>`);try{sd=await F0(t=>n(t*.6),Math.min(8,Tn.r.capabilities.getMaxAnisotropy())),Hm=H0(sd),Qt.map=sd.cookie;let e=["listener","doll","crawler","moth","orderly","human","shy","guest","corpse"];for(let t=0;t<e.length;t++)n(.6+t*.044),await new Promise(i=>setTimeout(i)),Ju(e[t]);ce.volume(Pe.vol),ce.music(Pe.mus),ng(),dh(),requestAnimationFrame(tg)}catch(e){console.error(e),ci(`<div class="scr full"><h2>Hru se nepoda\u0159ilo spustit</h2><p class="lead">${ss(e.message)}. Hra pot\u0159ebuje prohl\xED\u017Ee\u010D s WebGL 2 (Chrome, Edge, Firefox) a zapnutou hardwarovou akceleraci.</p></div>`)}})();uh&&Object.assign(window,{__next:qm,__rtc:te,__voice:Be,__los:pt,__make:sa,__save:Pe,__audio:ce,__spook:nr,__things:Bt,__act:n=>Je.act(n),__peek:n=>Gu(n,1),__start:(n,e=1)=>Je.all({t:"start",seed:Vs(n,e),run:n,floor:e,night:T.night,reset:1})});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
