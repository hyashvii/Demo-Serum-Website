import { useCallback, useEffect, useRef, useState } from 'react';
import HeroBottle from '../components/HeroBottle.jsx';
import { HERO_BOTTLES as B, LINES } from '../data/features.js';
const BUBBLES = Array.from({ length: 12 }, (_, k) => ({ l: 4 + ((k * 37) % 90), s: 8 + ((k * 13) % 22), d: (k * 0.9) % 9, t: 9 + ((k * 5) % 7) }));
const SPARKS = [[17, 30], [80, 17], [31, 60], [86, 58], [57, 8], [12, 80]];
const N = B.length, P = 3.4, E = 0.9, X = 0.6, L = P + X;         // seconds: time per bottle, entrance, exit, lifetime
const FIRST = 3.2;                                              // seconds after load when the first bottle starts to slide in (as the model photo fades out)
const clamp = x => Math.max(0, Math.min(1, x));
const outC = t => 1 - Math.pow(1 - t, 3), inOutS = t => -(Math.cos(Math.PI * t) - 1) / 2, inC = t => t * t * t;

// One bottle's moment, no rotation: it slides in from the right out of a soft blur, rests (gently floating), then slides away to the left as the next one arrives.
function normal(t) {
  let x = 0, s = 1, op = 1, blur = 0;
  if (t < E) { const u = t / E, e = outC(u); x = 110 * (1 - e); s = 0.94 + 0.06 * e; op = clamp((u - 0.15) * 2.2); blur = 12 * (1 - e) * (1 - e); }
  else if (t < P) { s = 1 + 0.008 * Math.sin((t - E) * 2.2); }
  else { const u = clamp((t - P) / X), e = inC(u); x = -110 * e; s = 1 - 0.04 * u; blur = 10 * u * u; op = 1 - clamp(u / 0.55); }
  return { x, y: 0, rot: 0, s, op, blur };
}

function Typewriter({ lines }) {
  const [txt, setTxt] = useState('');
  useEffect(() => {
    let i = 0, j = 0, del = false, t;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setTxt(lines[0]); const id = setInterval(() => { i = (i + 1) % lines.length; setTxt(lines[i]); }, 3500); return () => clearInterval(id); }
    const tick = () => {
      const s = lines[i];
      if (!del) { j++; setTxt(s.slice(0, j)); if (j === s.length) { del = true; t = setTimeout(tick, 1900); return; } t = setTimeout(tick, 60); }
      else { j--; setTxt(s.slice(0, j)); if (j === 0) { del = false; i = (i + 1) % lines.length; t = setTimeout(tick, 350); return; } t = setTimeout(tick, 28); }
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [lines]);
  return <span>{txt}<i className="tw-cur" aria-hidden="true" /></span>;
}

export default function Hero() {
  const [i, setI] = useState(0), root = useRef(null), stage = useRef(null), photo = useRef(null), bots = useRef([]), cycles = useRef([]), nextAt = useRef(0), cur = useRef(0), tLoad = useRef(0), skip = useRef(0);
  const v = B[i];
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    tLoad.current = performance.now() / 1000;
    cycles.current = [{ s: 0, t0: tLoad.current + (reduce ? 0 : FIRST) }];
    nextAt.current = cycles.current[0].t0 + P;
    let raf;
    const loop = () => {
      const now = performance.now() / 1000, cs = cycles.current, st = stage.current, ph = photo.current, rt = root.current;
      if (!st || !rt) { raf = requestAnimationFrame(loop); return; }
      const g = now - tLoad.current + skip.current;
      // the model scene: she appears, holds the serum to camera, then focus pulls onto the serum
      if (ph) {
        if (reduce || g > 4.2) { ph.style.visibility = 'hidden'; }
        else {
          const fi = outC(clamp(g / 0.9)), out = 1 - clamp((g - 3.0) / 0.9), push = inOutS(clamp((g - 0.9) / 3.0)), blur = 16 * Math.pow(clamp((g - 2.4) / 1.5), 2);
          ph.style.visibility = 'visible'; ph.style.opacity = (fi * out).toFixed(3);
          ph.style.transform = `scale(${(1.04 - 0.04 * fi + 0.45 * push).toFixed(4)})`; ph.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
        }
      }
      rt.style.setProperty('--scn', reduce ? 1 : clamp((g - 2.6) / 1.2).toFixed(3));
      if (now >= nextAt.current) { cs.push({ s: (cs[cs.length - 1].s + 1) % N, t0: nextAt.current }); nextAt.current += P; }
      while (cs.length > 1 && now - cs[0].t0 > L) cs.shift();
      const used = new Set(); let active = null;
      cs.forEach((c, idx) => {
        const t = now - c.t0, el = bots.current[c.s]; if (!el || t < 0) return;
        used.add(c.s);
        let o;
        if (reduce) { o = { s: 1, op: t < P ? 1 : 0, blur: 0, x: 0, y: 0, rot: 0 }; }
        else o = normal(t);
        el.style.transform = `translate3d(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px,0) rotate(${o.rot.toFixed(1)}deg) scale(${o.s.toFixed(3)})`;
        el.style.opacity = o.op.toFixed(3); el.style.zIndex = 10 + idx; el.style.filter = o.blur > 0.3 ? `blur(${o.blur.toFixed(1)}px)` : 'none';
        if (t >= 0.45) active = c.s;
      });
      bots.current.forEach((el, k) => { if (el && !used.has(k)) el.style.opacity = 0; });
      if (active !== null && active !== cur.current) { cur.current = active; setI(active); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const jump = useCallback(n => {
    const now = performance.now() / 1000, g = now - tLoad.current + skip.current;
    if (g < 3.3) skip.current += 3.3 - g;
    cycles.current = cycles.current.filter(c => c.s !== n).map(c => ({ ...c, t0: Math.min(now - P, c.t0) }));
    cycles.current.push({ s: n, t0: now }); nextAt.current = now + P;
  }, []);
  const move = e => { const el = root.current; if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3)); el.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3)); };
  const leave = () => { const el = root.current; if (el) { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); } };
  return (
    <section id="top" className="hx" ref={root} onPointerMove={move} onPointerLeave={leave}>
      <div className="hx-wm" aria-hidden="true">AURELLE</div>
      <div className="hx-fx" aria-hidden="true">
        {BUBBLES.map((b, k) => <i key={k} className="hx-bub" style={{ left: b.l + '%', width: b.s, height: b.s, animationDelay: -b.d + 's', animationDuration: b.t + 's' }} />)}
        {SPARKS.map(([x, y], k) => <i key={k} className="hx-spark" style={{ left: x + '%', top: y + '%', animationDelay: k * 0.7 + 's' }} />)}
      </div>
      <div className="hx-stage" ref={stage}>
        <div className="hx-halo" />
        <div className="hx-ring r1" aria-hidden="true" /><div className="hx-ring r2" aria-hidden="true" /><div className="hx-ring r3" aria-hidden="true" />
        <div className="hx-ped" aria-hidden="true"><i /><i /></div>
        <div className="hx-photo" ref={photo}><img src="/img/hero-model.webp" alt="A woman holding an AURELLE serum" /></div>
        <i className="hx-flash" key={'f' + i} aria-hidden="true" />
        {B.map((x, n) => <div key={x.id} ref={el => (bots.current[n] = el)} className="hx-b" aria-hidden={n !== i}><HeroBottle src={x.img} alt={n === i ? x.name : ''} /></div>)}
      </div>
      <div className="hx-copy">
        <a className="hx-name" key={'e' + v.id} href={'#/product/' + v.id}><b>{String(i + 1).padStart(2, '0')}</b>{v.name}</a>
        <h1 aria-label={LINES.join(' ')}><Typewriter lines={LINES} /></h1>
        <div className="hcta"><a className="btn" href="#shop">Shop the serums</a><a className="btn ghost" href="#features">Explore the formula</a></div>
      </div>
      <div className="hx-dots" role="tablist" aria-label="Choose a serum">
        {B.map((x, n) => <button key={x.id} role="tab" aria-selected={n === i} aria-label={x.name} title={x.name} className={n === i ? 'on' : ''} onClick={() => jump(n)}>{n === i && <em key={i} className="hx-fill" style={{ animationDuration: P + 's' }} />}</button>)}
      </div>
    </section>
  );
}
