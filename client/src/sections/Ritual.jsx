import { useEffect, useRef, useState } from 'react';
import useReveal from '../hooks/useReveal.js';
import Icon from '../components/Icon.jsx';
import HeroBottle from '../components/HeroBottle.jsx';
import { VARIANTS } from '../data/features.js';

const MS = 6500;
const STEPS = {
  am: [
    { k: 'cleanse', t: 'Cleanse', time: '30 sec', ic: 'bubbles', text: 'Massage a gentle cleanser into lukewarm water. Pat dry and leave skin slightly damp.' },
    { k: 'serum', t: 'Serum', time: '2–3 drops', ic: 'drop', text: 'Press 2–3 drops into damp skin. Layer water-based serums first, like Hydra Glow or Cica Repair.' },
    { k: 'moist', t: 'Moisturise', time: '1 min', ic: 'cream', text: 'Seal everything in with a light moisturiser so the hydration stays put.' },
    { k: 'spf', t: 'Protect', time: 'Final step', ic: 'sun', text: 'Finish with SPF 30+. It is the most important step of your morning.' }
  ],
  pm: [
    { k: 'cleanse', t: 'Cleanse', time: '60 sec', ic: 'bubbles', text: 'Remove the day gently. If you wore SPF or makeup, cleanse twice.' },
    { k: 'serum', t: 'Retinol serum', time: '2–3 drops', ic: 'moon', text: 'Apply to clean, dry skin and avoid the eye area. Start 2–3 nights a week and build up slowly.' },
    { k: 'moist', t: 'Moisturise', time: '1 min', ic: 'cream', text: 'Seal with a barrier-supporting moisturiser. Patch-test anything new first.' }
  ]
};
const FOOT = { am: 'About three minutes. Water-based serums first, SPF always last.', pm: 'Retinol nights: start with 2–3 a week, skip the eye area, and never skip SPF the next morning.' };
const STARS = Array.from({ length: 38 }, (_, k) => ({ x: (k * 53) % 100, y: (k * 29) % 78, s: 1 + (k % 3), d: (k * 0.37) % 4 }));
const BUBS = Array.from({ length: 16 }, (_, k) => ({ l: 6 + ((k * 41) % 88), s: 10 + ((k * 7) % 26), d: (k * 0.8) % 7, t: 6 + (k % 5) }));
const SPIRAL = (() => { const p = []; for (let t = 0; t <= 5.2 * Math.PI; t += 0.12) { const r = 6 + t * 7.2; p.push((200 + r * Math.cos(t)).toFixed(1) + ' ' + (200 + r * Math.sin(t)).toFixed(1)); } return 'M' + p.join(' L'); })();

function Cleanse() {
  return <div className="rs sc-cleanse"><div className="rs-disc" />
    {[0, 1, 2].map(k => <i key={k} className="rip" style={{ animationDelay: k * 1.2 + 's' }} />)}
    <svg className="bigdrop" viewBox="0 0 100 130" aria-hidden="true"><defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" style={{ stopColor: 'var(--rd)' }} /></linearGradient></defs>
      <path d="M50 6 C74 40 92 62 92 84 A42 42 0 0 1 8 84 C8 62 26 40 50 6Z" fill="url(#gd)" /><path d="M26 86 a24 24 0 0 0 17 24" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" /></svg>
    {BUBS.map((b, k) => <i key={k} className="bub" style={{ left: b.l + '%', width: b.s, height: b.s, animationDelay: -b.d + 's', animationDuration: b.t + 's' }} />)}
  </div>;
}
function Serum({ img }) {
  const [shots, setShots] = useState([]), [cnt, setCnt] = useState(0), id = useRef(0);
  const press = () => { const k = ++id.current; setShots(s => [...s, k]); setCnt(c => c + 1); setTimeout(() => setShots(s => s.filter(x => x !== k)), 1800); };
  const msg = cnt === 0 ? 'Tap to dispense a drop' : cnt < 2 ? 'Keep going…' : cnt <= 3 ? 'Perfect. 2–3 drops is all you need ✓' : 'That is plenty. A little goes a long way.';
  return <div className="rs sc-serum"><div className="rs-disc" />
    <div className="skin"><span>Your skin</span></div>
    <div className="sbot"><HeroBottle src={img} reflect={false} /></div>
    {shots.map(k => <span key={k}><i className="sd" /><i className="sr" /></span>)}
    <button className="pump" onClick={press}><Icon n="pump" size={16} /> {cnt ? 'Press again' : 'Press the pump'}</button>
    <p className="pmsg" aria-live="polite">{msg}</p>
  </div>;
}
function Moist() {
  return <div className="rs sc-moist"><div className="rs-disc" /><i className="seal" />
    <svg className="swirl" viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" style={{ stopColor: 'var(--rd)' }} /></linearGradient></defs>
      <path className="sp" d={SPIRAL} pathLength="1" stroke="url(#sg)" /></svg>
    <div className="badge"><Icon n="shield" size={22} /><span>Barrier sealed</span></div></div>;
}
function Spf() {
  return <div className="rs sc-spf"><div className="rs-disc" />
    {[0, 1, 2].map(k => <i key={k} className="rip" style={{ animationDelay: k * 1.3 + 's' }} />)}
    <svg className="sun" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="sf"><stop offset="0" stopColor="#fff8d8" /><stop offset=".6" stopColor="#ffd36b" /><stop offset="1" stopColor="#f5a93a" /></radialGradient></defs>
      <g className="rays">{Array.from({ length: 16 }, (_, k) => <line key={k} x1="200" y1="62" x2="200" y2={k % 2 ? 84 : 40} transform={`rotate(${k * 22.5} 200 200)`} />)}</g>
      <circle cx="200" cy="200" r="76" fill="url(#sf)" /></svg>
    <div className="badge lg"><Icon n="shield" size={34} /><b>SPF 30+</b></div></div>;
}

export default function Ritual() {
  const r = useReveal(), [m, setM] = useState('am'), [s, setS] = useState(0), hold = useRef(false), bar = useRef(null);
  const steps = STEPS[m], st = steps[s] || steps[0], n = steps.length;
  const go = x => { setM(x); setS(0); };
  useEffect(() => {
    let t = 0; if (bar.current) bar.current.style.transform = 'scaleX(0)';
    const id = setInterval(() => { if (hold.current) return; t += 100; if (bar.current) bar.current.style.transform = `scaleX(${Math.min(t / MS, 1)})`; if (t >= MS) { clearInterval(id); setS(x => (x + 1) % n); } }, 100);
    return () => clearInterval(id);
  }, [s, m, n]);
  const scene = st.k === 'cleanse' ? <Cleanse /> : st.k === 'serum' ? <Serum img={(m === 'am' ? VARIANTS[1] : VARIANTS[0]).img} /> : st.k === 'moist' ? <Moist /> : <Spf />;
  return (
    <section id="ritual" className="sec ritual-sec reveal" ref={r}>
      <p className="eyebrow">Day and night</p>
      <h2>The ritual</h2>
      <p className="muted center wsub">Three minutes, a few drops, and the order that makes it work.</p>
      <div className="rt-toggle" role="tablist" aria-label="Time of day" data-m={m}>
        <i className="thumb" />
        <button role="tab" aria-selected={m === 'am'} onClick={() => go('am')}><Icon n="sun" size={16} /> Morning</button>
        <button role="tab" aria-selected={m === 'pm'} onClick={() => go('pm')}><Icon n="moon" size={16} /> Evening</button>
      </div>
      <div className="rt" data-m={m} onMouseEnter={() => { hold.current = true; }} onMouseLeave={() => { hold.current = false; }}>
        <div className="sky day" aria-hidden="true"><i className="sunorb" /></div>
        <div className="sky night" aria-hidden="true">{STARS.map((x, k) => <i key={k} className="nst" style={{ left: x.x + '%', top: x.y + '%', width: x.s, height: x.s, animationDelay: x.d + 's' }} />)}<i className="moonorb" /></div>
        <div className="rt-grid">
          <ol className="rt-steps">
            {steps.map((x, k) => <li key={m + x.k} className={k === s ? 'on' : ''}>
              <button onClick={() => setS(k)} aria-current={k === s}><span className="ico"><Icon n={x.ic} size={20} /></span><span className="tt"><b>{x.t}</b><em>{x.time}</em></span><span className="num">0{k + 1}</span></button>
              <p>{x.text}</p><span className="bar"><i ref={k === s ? bar : null} /></span></li>)}
          </ol>
          <div className="rt-scene" key={m + st.k}><span className="cap">Step {s + 1} of {n} · {st.t}</span>{scene}</div>
        </div>
        <p className="rt-foot">{FOOT[m]}</p>
      </div>
    </section>
  );
}
