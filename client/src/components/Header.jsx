import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
const LINKS = [['Home', '#top'], ['Shop All', '#shop'], ['Serums', '#showcase'], ['Skin Concerns', '#finder'], ['Skin Types', '#finder'], ['Our Story', '#why'], ['Journal / Ingredients', '#ingredients']];
export default function Header({ products }) {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false), [search, setSearch] = useState(false), [q, setQ] = useState('');
  const hits = q.length > 1 ? products.filter(p => (p.name + p.ings.join()).toLowerCase().includes(q.toLowerCase())) : [];
  const go = () => { setSearch(false); setQ(''); };
  return (
    <header className="hdr glass">
      <button className="ico menu-btn" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
      <a href="#top" className="logo">AURELLE</a>
      <nav className={menu ? 'open' : ''}>{LINKS.map(([n, h]) => <a key={n} href={h} onClick={() => setMenu(false)}>{n}</a>)}</nav>
      <div className="icons">
        <button className="ico" aria-label="Search" onClick={() => setSearch(true)}>⌕</button>
        <a className="ico" aria-label="Account" href="#finder">◌</a>
        <button className="ico bag" aria-label="Open bag" onClick={() => setOpen(true)}>▭{count > 0 && <b>{count}</b>}</button>
      </div>
      {search && <div className="overlay" onClick={go}><div className="searchbox glass" onClick={e => e.stopPropagation()}>
        <input autoFocus placeholder="Search serums or ingredients" value={q} onChange={e => setQ(e.target.value)} />
        {q.length > 1 && !hits.length && <p className="muted">No serums match “{q}”. Try “hyaluronic” or “vitamin C”.</p>}
        {hits.map(p => <a key={p.id} href={'#/product/' + p.id} onClick={go}>{p.name}<span>${p.price}</span></a>)}
      </div></div>}
    </header>
  );
}
