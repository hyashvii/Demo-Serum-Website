import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { INFO } from '../utils/api.js';
import useReveal from '../hooks/useReveal.js';
const X = [-41, -29, 0, 29, 41], Y = [10, 32, 12, 32, 16], R = [-9, -5, 0, 5, 9], S = [0.6, 0.8, 1.45, 0.8, 0.6];
const POS = [{ s: 'l', t: '8%' }, { s: 'r', t: '28%' }, { s: 'l', t: '52%' }, { s: 'r', t: '72%' }];
export default function Showcase({ products }) {
  const list = products.filter(p => p.cut && !p.more), [a, setA] = useState(0), { add } = useCart(), ref = useReveal(), n = list.length;
  if (list.length < 4) return <section id="showcase" className="sec"><h2>Inside the bottle</h2><p className="muted center">Loading serums…</p></section>;
  const p = list[a];
  return (
    <section id="showcase" className="sec showcase" ref={ref}>
      <h2>Inside the bottle</h2><p className="muted center">Select a serum to see what it’s made of.</p>
      <div className="stagewrap">
        <div className="stage">
          <div className="glow" style={{ background: `radial-gradient(circle, ${p.tone}, transparent 68%)` }} />
          {list.map((b, i) => {
            const d = (i - a + n) % n, o = d <= Math.floor(n / 2) ? d : d - n, c = o + 2, hide = Math.abs(o) > 2;
            return <button key={b.id} aria-label={'Select ' + b.name} aria-hidden={hide} tabIndex={hide ? -1 : 0} className={'fb' + (o === 0 ? ' act' : '')} onClick={() => setA(i)}
              style={hide ? { left: '50%', top: Y[2] + '%', transform: 'translateX(-50%) scale(.4)', opacity: 0, pointerEvents: 'none' } : { left: 50 + X[c] + '%', top: Y[c] + '%', transform: `translateX(-50%) scale(${S[c]}) rotate(${R[c]}deg)`, filter: o ? 'blur(2.5px)' : 'none', opacity: o ? 0.8 : 1, zIndex: 5 - Math.abs(o) }}>
              <img src={b.cut} alt={b.name} className="cut" draggable="false" />
            </button>;
          })}
        </div>
        <div className="cos" key={p.id}>
          {p.ings.slice(0, 3).concat(p.concerns[0]).map((n, i) => <div key={n} className={'co ' + POS[i].s} style={{ '--t': POS[i].t, animationDelay: i * 0.12 + 's' }}>
            <i className="dot" /><b>{n.toUpperCase()}</b><span>{INFO[n] || 'Targets ' + n.toLowerCase() + '.'}</span></div>)}
        </div>
      </div>
      <div className="fnav"><button className="nb" aria-label="Previous serum" onClick={() => setA((a + n - 1) % n)}>‹</button><div className="pills">{list.map((b, i) => <button key={b.id} aria-label={b.name} className={i === a ? 'on' : ''} onClick={() => setA(i)} />)}</div><button className="nb" aria-label="Next serum" onClick={() => setA((a + 1) % n)}>›</button></div>
      <div className="sinfo glass" key={p.id + 'i'}><div><h3>{p.name}</h3><p className="muted">{p.cat} · {p.ml} ml · ${p.price}</p><p>{p.short}</p></div>
        <div className="acts"><button className="btn" onClick={() => add(p)}>Add to bag</button><a className="btn ghost" href={'#/product/' + p.id}>View product</a></div></div>
    </section>
  );
}
