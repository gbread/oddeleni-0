// Hlas spoluhráčů podle vzdálenosti + krátké úryvky v paměti, které pak přehrávají příšery.
import { audio } from './audio.js';
export const RANGE = 16; const FULL = 1.8, KEEP = 10;
let want = false, asking = null, ctx, dest, mic, src, micGain, an, buf, worklet; const V = new Map();
export const voice = { dev: '', state: 'none', level: 0, on: true, vol: 1, record: false };
const code = `registerProcessor('cap',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b.slice());this.n=0}}return true}})`;
voice.setup = () => { if (ctx) return; audio.init(); ctx = audio.ctx(); dest = ctx.createMediaStreamDestination(); micGain = ctx.createGain(); micGain.connect(dest); ctx.addEventListener('statechange', () => { if (ctx.state !== 'running') ctx.resume().catch(() => { }); }); navigator.mediaDevices?.addEventListener?.('devicechange', () => { if (want && !mic) voice.enable(); }); worklet = ctx.audioWorklet?.addModule(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))).then(() => true, () => false) || Promise.resolve(false); };
// vždy existuje (bez mikrofonu ticho), takže se spojení nemusí při zapnutí mikrofonu vyjednávat znovu
voice.stream = () => { voice.setup(); return dest.stream; };
// když mikrofon za hry zmizí (vytažená sluchátka), zkusí se vzít jiný
voice.enable = () => asking ||= ask().finally(() => { asking = null; });
const ask = async () => { voice.setup(); want = true; if (mic) return true; try { const get = d => navigator.mediaDevices.getUserMedia({ audio: { ...d, echoCancellation: true, noiseSuppression: true, autoGainControl: true } }), s = await (voice.dev ? get({ deviceId: { exact: voice.dev } }).catch(e => { if (e.name === 'NotAllowedError') throw e; return get(); }) : get()); if (!want) { s.getTracks().forEach(t => t.stop()); return false; } mic = s; const q = src = ctx.createMediaStreamSource(s); s.getAudioTracks()[0].onended = () => { if (mic !== s) return; voice.stopMic(); voice.enable(); }; an = ctx.createAnalyser(); an.fftSize = 1024; buf = new Float32Array(1024); q.connect(micGain); q.connect(an); voice.state = 'ok'; return true; } catch (e) { voice.state = navigator.mediaDevices ? 'denied' : 'insecure'; return false; } };
voice.stopMic = () => { want = false; mic?.getTracks().forEach(t => t.stop()); src?.disconnect(); src = null; mic = null; an = null; voice.state = 'none'; voice.level = 0; };
// seznam mikrofonů (názvy prohlížeč ukáže až po povolení) a přepnutí na jiný
voice.list = async () => { try { return (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput' && d.deviceId && d.deviceId !== 'communications').map(d => [d.deviceId, d.label || 'Microphone']); } catch { return []; } };
voice.using = () => mic?.getAudioTracks()[0]?.getSettings().deviceId || '';
voice.pick = async id => { voice.dev = id; if (asking) await asking; if (mic) voice.stopMic(); return voice.enable(); };
voice.attach = async (id, stream) => {
  voice.setup(); voice.detach(id); const el = new Audio(); el.srcObject = stream; el.muted = true; el.play().catch(() => { }); // Chrome jinak vzdálený zvuk do WebAudia nepustí
  const s = ctx.createMediaStreamSource(stream), g = ctx.createGain(), l = ctx.createBiquadFilter(), p = ctx.createPanner(), w = ctx.createGain(), h = ctx.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 20; p.panningModel = 'HRTF'; p.rolloffFactor = 0; g.gain.value = 0; w.gain.value = .22; l.frequency.value = 15000; s.connect(l).connect(h).connect(g).connect(p).connect(audio.out()); p.connect(w).connect(audio.rev());
  const v = { el, s, g, l, h, p, w, rms: 0, clips: [], cur: null, pre: [], quiet: 0, ok: true }; V.set(id, v); if (await worklet && V.get(id) === v) { const n = new AudioWorkletNode(ctx, 'cap', { numberOfOutputs: 0 }); n.port.onmessage = e => feed(v, e.data); s.connect(n); v.n = n; } };
voice.detach = id => { const v = V.get(id); if (!v) return; V.delete(id); v.el.srcObject = null; for (const k of ['s', 'g', 'l', 'h', 'p', 'w', 'n']) v[k]?.disconnect(); };
voice.clear = () => { for (const id of [...V.keys()]) voice.detach(id); };
// rozsekání řeči na úryvky 0,5–3,2 s
function feed(v, a) {
  let e = 0; for (const x of a) e += x * x; v.rms = Math.sqrt(e / a.length); const len = a.length / ctx.sampleRate, talk = v.rms > .012;
  if (!voice.record || !v.ok) { v.cur = null; v.pre = []; if (!v.ok) v.clips = []; return; }
  if (!v.cur) { v.pre.push(a); if (v.pre.length > 3) v.pre.shift(); if (talk) { v.cur = v.pre; v.pre = []; v.loud = len; v.quiet = 0; } return; }
  v.cur.push(a); if (talk) { v.loud += len; v.quiet = 0; } else v.quiet += len;
  if (v.quiet > .4 || v.cur.length * len > 3.2) { if (v.loud > .35) { const n = v.cur.length * a.length, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let pk = .01; v.cur.forEach((c, i) => d.set(c, i * a.length)); for (const x of d) pk = Math.max(pk, Math.abs(x)); const k = Math.min(6, .6 / pk), f = ctx.sampleRate * .03 | 0; for (let i = 0; i < n; i++) d[i] *= k * Math.min(1, i / f, (n - i) / f); v.clips.length < KEEP ? v.clips.push(b) : v.clips[Math.random() * KEEP | 0] = b; } v.cur = null; } }
export const falloff = d => Math.pow(Math.max(0, Math.min(1, 1 - (d - FULL) / (RANGE - FULL))), 1.7);
// pos: null = slyšet všude (lobby, výtah); mute = neslyšet
voice.place = (id, pos, lis, wall, mute, rad) => { const v = V.get(id); if (!v) return; const t = ctx.currentTime, d = pos ? Math.hypot(pos.x - lis.x, pos.z - lis.z) : 0, g = mute ? 0 : rad ? .7 : pos ? falloff(d) * (wall ? .5 : 1) : .85; v.gain = g * voice.vol; v.g.gain.setTargetAtTime(v.gain, t, .07); v.l.frequency.setTargetAtTime(rad ? 2700 : wall && pos ? 850 : 15000, t, .09); v.h.frequency.setTargetAtTime(rad ? 520 : 20, t, .05); if (rad) pos = null; const q = pos && d > .4 ? pos : { x: lis.x + lis.fx, y: lis.y, z: lis.z + lis.fz }; v.p.positionX.value = q.x; v.p.positionY.value = q.y ?? 1.5; v.p.positionZ.value = q.z; };
voice.allow = (id, ok) => { const v = V.get(id); if (v) v.ok = ok; };
voice.talking = id => { const v = V.get(id); return !!v && v.rms > .012 && v.gain > .02; };
voice.gain = id => V.get(id)?.gain; voice.node = id => V.get(id)?.g.gain.value;
voice.clips = id => V.get(id)?.clips.length || 0;
// příšera promluví hlasem hráče; vrací false, když od něj nic nemá
voice.mimic = (id, pos, rad) => { const c = V.get(id)?.clips; if (!c?.length) return false; const b = c[Math.random() * c.length | 0], s = ctx.createBufferSource(), o = audio.voiceOut(pos); s.buffer = b; s.playbackRate.value = .9 + Math.random() * .1; o.gain.value = 1.5 * voice.vol; if (rad) { const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1250; f.Q.value = .8; s.connect(f).connect(o); } else s.connect(o); s.start(); s.onended = () => setTimeout(() => o.kill(), 1500); return true; };
voice.tick = talk => { if (micGain) micGain.gain.setTargetAtTime(talk ? 1 : 0, ctx.currentTime, .02); if (!an || !talk) { voice.level = 0; return; } an.getFloatTimeDomainData(buf); let e = 0; for (const x of buf) e += x * x; const r = Math.sqrt(e / buf.length); voice.level = Math.max(r, voice.level * .9); };
