import { useEffect, useState } from 'react';
import { VARIANTS } from '../data/features.js';
const Y = [11, 36, 60, 84];           // depth of the drop (% of the skin card) at each stage
const SC = [1, 0.85, 0.7, 0.55];
const BITS = Array.from({ length: 10 }, (_, k) => ({ l: 8 + ((k * 29) % 84), s: 5 + ((k * 7) % 9), d: (k * 0.7) % 6, t: 6 + (k % 4) }));
export default function FeatureStage() {
  const [vi, setVi] = useState(0), [a, setA] = useState(0), [hold, setHold] = useState(false);
  const V = VARIANTS[vi], J = V.journey, n = J.length;
  useEffect(() => { if (hold) return; const t = setTimeout(() => setA(x => (x + 1) % n), 5200); return () => clearTimeout(t); }, [a, vi, hold, n]);
  const pick = k => { setVi(k); setA(0); };
  return (
    <section id="features" className="sec fstage dive" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <h2>Every drop, explained</h2>
      <p className="muted center wsub">Follow a single drop from the second it lands to the weeks that follow.</p>
      <div className="ftabs" role="tablist" aria-label="Choose a serum">
        {VARIANTS.map((x, k) => <button key={x.id} role="tab" aria-selected={k === vi} className={k === vi ? 'on' : ''} style={{ '--ac': x.accent }} onClick={() => pick(k)}>{x.short}</button>)}
      </div>
      <div className="dv" style={{ '--ac': V.accent, '--acrgb': V.rgb, '--glow': V.glow }}>
        <div className="dv-skin" data-s={a} aria-hidden="true">
          <div className="dv-lay l1"><span>Skin surface</span></div>
          <div className="dv-lay l2"><span>Epidermis</span></div>
          <div className="dv-lay l3"><span>Dermis</span></div>
          <div className="dv-cells" />
          <div className="dv-all" />
          {BITS.map((b, k) => <i key={k} className="dv-bit" style={{ left: b.l + '%', width: b.s, height: b.s, animationDelay: -b.d + 's', animationDuration: b.t + 's' }} />)}
          <i className="dv-trail" style={{ height: Y[a] + '%' }} />
          <div className="dv-drop" style={{ top: Y[a] + '%', '--sc': SC[a] }}><i /></div>
          <i className="dv-rip" key={'r' + vi + a} style={{ top: Y[a] + '%' }} />
          <div className="dv-spk"><i /><i /><i /><i /><i /></div>
          <div className="dv-depth"><span>Surface</span><span>Deeper</span></div>
        </div>
        <ol className="dv-steps">
          {J.map((s, k) => <li key={V.id + k} className={k === a ? 'on' : k < a ? 'done' : ''}>
            <button onClick={() => setA(k)} aria-current={k === a}>
              <span className="no">0{k + 1}</span><span className="tt"><b>{s.h}</b><em>{s.t}</em></span>
            </button>
            <div className="bd"><p>{s.p}</p><div className="chips">{s.chips.map(c => <span key={c}>{c}</span>)}</div></div>
            <span className="bar">{k === a && !hold && <i key={V.id + a} />}</span>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
