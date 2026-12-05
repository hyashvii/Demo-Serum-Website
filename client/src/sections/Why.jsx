import { useEffect, useRef, useState } from 'react';
import useReveal from '../hooks/useReveal.js';
import Icon from '../components/Icon.jsx';
import { VARIANTS } from '../data/features.js';

// Counts up from its current value to `to` the first time it scrolls into view.
function Count({ to, suffix = '' }) {
  const [v, setV] = useState(0), ref = useRef(null), seen = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, from = 0;
    const run = () => { const t0 = performance.now(); const tick = t => { const k = Math.min((t - t0) / 1400, 1); setV(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick); };
    if (reduce) { setV(to); return; }
    if (seen.current) { from = v; run(); return () => cancelAnimationFrame(raf); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.current = true; io.disconnect(); run(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

export default function Why({ n = 0 }) {
  const r = useReveal();
  const [rt, hy, ci] = VARIANTS;
  const stats = [[n || 13, '', 'Serums in the range'], [3, '', 'Key actives per formula'], [0, '', 'Added fragrance'], [3, ' min', 'Daily ritual']];
  return (
    <section id="why" className="sec why reveal" ref={r}>
      <p className="eyebrow">Our philosophy</p>
      <h2>Why AURELLE</h2>
      <p className="muted center wsub">Three quiet principles behind every bottle.</p>
      <div className="bento">
        <article className="bc b1">
          <div className="bt-txt">
            <span className="bnum">01</span>
            <h3>Less, but better</h3>
            <p>A short list of well-chosen actives at honest concentrations. Nothing filler, nothing flashy, just what your skin can actually use.</p>
            <div className="chips"><span>3 key actives</span><span>Honest %</span><span>No filler</span></div>
          </div>
          <div className="trio" aria-hidden="true">
            <img className="t1" src={hy.img} alt="" draggable="false" />
            <img className="t2" src={rt.img} alt="" draggable="false" />
            <img className="t3" src={ci.img} alt="" draggable="false" />
            <i className="tgl" />
          </div>
        </article>
        <article className="bc b2">
          <svg className="waves" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
            <path className="w1" d="M0 60 C100 20 200 100 300 60 S500 20 600 60 V120 H0Z" /><path className="w2" d="M0 70 C120 110 220 30 320 70 S520 110 600 70 V120 H0Z" />
          </svg>
          <img className="peek" src={hy.img} alt="" draggable="false" />
          <span className="bnum">02</span>
          <h3>Watery by design</h3>
          <p>Fast-absorbing textures that layer without stickiness.</p>
          <div className="drops" aria-hidden="true"><i /><i /><i /></div>
        </article>
        <article className="bc b3">
          <svg className="hex" viewBox="0 0 200 200" aria-hidden="true">
            <g className="orbit"><circle cx="100" cy="100" r="78" /><circle cx="100" cy="22" r="6" /><circle cx="168" cy="139" r="5" /><circle cx="32" cy="139" r="5" /></g>
            <polygon points="100,52 142,76 142,124 100,148 58,124 58,76" /><path d="M86 100l10 10 20-22" />
          </svg>
          <img className="peek" src={ci.img} alt="" draggable="false" />
          <span className="bnum">03</span>
          <h3>Gentle science</h3>
          <p>Fragrance-free, dermatologically minded formulas. No miracle claims.</p>
          <div className="chips"><span><Icon n="leaf" size={14} /> Fragrance-free</span><span><Icon n="shield" size={14} /> Patch-test first</span></div>
        </article>
        <div className="stats">
          {stats.map(([to, suf, lab]) => <div key={lab}><b><Count to={to} suffix={suf} /></b><span>{lab}</span></div>)}
        </div>
      </div>
    </section>
  );
}
