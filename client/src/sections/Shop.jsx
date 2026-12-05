import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
const CATS = ['Hydrating', 'Brightening', 'Anti-Pigmentation', 'Exfoliating', 'Barrier Repair', 'Anti-Aging'];
const SKINS = ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'];
const CONS = ['Dark Spots', 'Uneven Skin Tone', 'Dehydration', 'Dullness', 'Acne-Prone Skin', 'Skin Barrier', 'Fine Lines'];
const init = { q: '', cats: [], skins: [], cons: [], min: 0, max: 100, sort: 'popular' };
const tog = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
export default function Shop({ products }) {
  const [f, setF] = useState(init);
  const shown = useMemo(() => {
    const r = products.filter(p => (!f.q || p.name.toLowerCase().includes(f.q.toLowerCase())) && (!f.cats.length || f.cats.includes(p.cat)) &&
      (!f.skins.length || f.skins.some(s => p.skin.includes(s))) && (!f.cons.length || f.cons.some(c => p.concerns.includes(c))) && p.price >= f.min && p.price <= f.max);
    const s = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, popular: (a, b) => b.popularity - a.popularity, newest: (a, b) => b.date.localeCompare(a.date) }[f.sort];
    return [...r].sort(s);
  }, [products, f]);
  const chips = (list, k) => <div className="chips">{list.map(v => <button key={v} className={f[k].includes(v) ? 'on' : ''} onClick={() => setF({ ...f, [k]: tog(f[k], v) })}>{v}</button>)}</div>;
  return (
    <section id="shop" className="sec">
      <h2>Shop all serums</h2>
      <div className="shop">
        <aside className="filters glass">
          <input placeholder="Search by name" aria-label="Search by name" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
          <h5>Category</h5>{chips(CATS, 'cats')}<h5>Skin type</h5>{chips(SKINS, 'skins')}<h5>Skin concern</h5>{chips(CONS, 'cons')}
          <h5>Price: ${f.min} – ${f.max}</h5>
          <input type="range" min="0" max="100" aria-label="Minimum price" value={f.min} onChange={e => setF({ ...f, min: Math.min(+e.target.value, f.max) })} />
          <input type="range" min="0" max="100" aria-label="Maximum price" value={f.max} onChange={e => setF({ ...f, max: Math.max(+e.target.value, f.min) })} />
          <button className="btn ghost" onClick={() => setF(init)}>Clear all filters</button>
        </aside>
        <div>
          <div className="row"><span className="muted">{shown.length} serums</span>
            <select value={f.sort} aria-label="Sort" onChange={e => setF({ ...f, sort: e.target.value })}><option value="popular">Popularity</option><option value="newest">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
          {!shown.length && <p className="muted">No serums match these filters. Try clearing one.</p>}
          <div className="grid">{shown.map(p => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </div>
    </section>
  );
}
