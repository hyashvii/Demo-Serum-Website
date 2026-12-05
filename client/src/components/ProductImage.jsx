import Bottle from './Bottle.jsx';
export default function ProductImage({ p, className = '' }) {
  const src = p.cut || p.img;
  return src
    ? <img src={src} alt={p.name || ''} loading="lazy" draggable="false" className={(p.cut ? 'cut ' : '') + className} />
    : <Bottle tone={p.tone} label={p.label} ml={p.ml} className={className} />;
}
