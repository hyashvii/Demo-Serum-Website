import ProductImage from './ProductImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { money } from '../utils/api.js';
export default function ProductCard({ p }) {
  const { add } = useCart();
  return (
    <article className="card glass">
      <a href={'#/product/' + p.id} className="pic" aria-label={'View ' + p.name}>
        <ProductImage p={p} />
        <div className="hov"><small>Suitable for</small>{p.skin.join(', ')}<small>Key ingredients</small>{p.ings.join(', ')}<em>View product</em></div>
      </a>
      <h4>{p.name}</h4><p className="muted">{p.short}</p>
      <div className="row"><span>{money(p.price)} {p.orig && <s className="muted">{money(p.orig)}</s>}</span><span className="muted">★ {p.rating} · {p.ml} ml</span></div>
      <button className="btn" onClick={() => add(p)}>Add to bag</button>
    </article>
  );
}
