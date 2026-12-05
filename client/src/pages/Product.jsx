import { useEffect, useState } from 'react';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { api, money } from '../utils/api.js';
export default function Product({ id, products }) {
  const [p, setP] = useState(null), [err, setErr] = useState(''), [q, setQ] = useState(1), [v, setV] = useState(0), { add } = useCart();
  useEffect(() => { setP(null); setErr(''); setQ(1); setV(0); window.scrollTo(0, 0); api('/products/' + id).then(setP).catch(e => setErr(e.message)); }, [id]);
  if (err) return <section className="sec"><h2>Serum not found</h2><p className="center"><a className="btn" href="#shop">Back to shop</a></p></section>;
  if (!p) return <section className="sec"><p className="muted">Loading…</p></section>;
  const rel = products.filter(x => x.id !== p.id).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 3);
  return (
    <>
      <section className="sec pdp">
        <div className="gal">
          <div className="main glass">{v === 3 ? <img src={p.img} alt={p.name} /> : v === 2 ? <div className="swatch" style={{ background: `radial-gradient(circle at 35% 30%,#fff,${p.tone} 55%,#d9b97a)` }} /> : <ProductImage p={p} className={v === 1 ? 'zoom' : ''} />}</div>
          <div className="thumbs">{(p.cut && p.img ? ['Bottle', 'Detail', 'Texture', 'Studio'] : ['Bottle', 'Detail', 'Texture']).map((t, i) => <button key={t} className={i === v ? 'on' : ''} onClick={() => setV(i)}>{t}</button>)}</div>
        </div>
        <div className="det">
          <a href="#shop" className="muted">← All serums</a>
          <h1>{p.name}</h1><p className="muted">{p.cat} · {p.ml} ml · ★ {p.rating} ({p.reviews} reviews)</p>
          <p className="price">{money(p.price)} {p.orig && <s className="muted">{money(p.orig)}</s>}</p>
          <p>{p.desc}</p>
          <h5>Suitable for</h5><div className="chips">{p.skin.map(s => <span key={s}>{s}</span>)}</div>
          <h5>Skin concerns</h5><div className="chips">{p.concerns.map(s => <span key={s}>{s}</span>)}</div>
          <h5>Key ingredients</h5><div className="chips">{p.ings.map(s => <span key={s}>{s}</span>)}</div>
          <h5>Benefits</h5><ul>{p.benefits.map(b => <li key={b}>{b}</li>)}</ul>
          <h5>How to use</h5><p>{p.usage}</p>
          <h5>Full ingredients</h5><p className="muted">{p.inci}</p>
          <div className="buy"><div className="qty"><button aria-label="Decrease" onClick={() => setQ(Math.max(1, q - 1))}>−</button><span>{q}</span><button aria-label="Increase" onClick={() => setQ(q + 1)}>+</button></div>
            <button className="btn" onClick={() => add(p, q)}>Add to bag</button></div>
          <p className="muted">Results vary by person. Not intended to diagnose or treat any condition.</p>
        </div>
      </section>
      <section className="sec"><h2>You may also like</h2><div className="grid">{rel.map(r => <ProductCard key={r.id} p={r} />)}</div></section>
    </>
  );
}
