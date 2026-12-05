import { useEffect, useRef, useState } from 'react';
import { api, post } from '../utils/api.js';
import useReveal from '../hooks/useReveal.js';
import ProductCard from '../components/ProductCard.jsx';

export function Finder({ products }) {
  const [s, setS] = useState(''), [c, setC] = useState('');
  const SK = ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'], CO = ['Dark Spots', 'Uneven Skin Tone', 'Dehydration', 'Dullness', 'Acne-Prone Skin', 'Skin Barrier', 'Fine Lines'];
  const recs = s && c ? products.filter(p => p.skin.includes(s) && p.concerns.includes(c)).slice(0, 3) : [];
  const row = (list, v, set) => <div className="chips">{list.map(x => <button key={x} className={v === x ? 'on' : ''} onClick={() => set(x)}>{x}</button>)}</div>;
  return <section id="finder" className="sec finder">
    <p className="eyebrow">Skin type finder</p>
    <h2>Let’s find the best serums for you</h2>
    <p className="muted center wsub">Answer two quick questions and we will match you with serums that suit your skin.</p>
    <div className="glass pad fq">
      <div className="fq-step"><span className="fq-n">1</span><h5>My skin feels…</h5></div>{row(SK, s, setS)}
      <div className="fq-step"><span className="fq-n">2</span><h5>My main concern is…</h5></div>{row(CO, c, setC)}
      {!(s && c) && <p className="fq-hint">{!s && !c ? 'Pick your skin type and a concern to see your matches.' : !s ? 'Now choose your skin type.' : 'Now choose your main concern.'}</p>}
      {s && c && !recs.length && <p className="muted">No exact match for that pairing. Browse all serums for other options.</p>}
      {recs.length > 0 && <><div className="fq-step res"><span className="fq-n">✓</span><h5>Your best matches ({recs.length})</h5></div><div className="grid">{recs.map(p => <ProductCard key={p.id} p={p} />)}</div></>}</div></section>;
}
export function Reviews() {
  const [rv, setRv] = useState([]), t = useRef(null);
  useEffect(() => { api('/reviews').then(setRv).catch(() => {}); }, []);
  const avg = rv.length ? (rv.reduce((n, x) => n + x.rating, 0) / rv.length).toFixed(1) : '–';
  const go = d => t.current && t.current.scrollBy({ left: d * Math.min(380, t.current.clientWidth * 0.85), behavior: 'smooth' });
  return <section id="reviews" className="sec"><h2>Loved by our community</h2>
    <div className="rsum"><div><span className="big">{avg}</span> <span className="star">★★★★★</span><p className="muted">Average from {rv.length} featured customer reviews</p></div>
      <div className="acts"><button className="nb" aria-label="Previous reviews" onClick={() => go(-1)}>‹</button><button className="nb" aria-label="Next reviews" onClick={() => go(1)}>›</button></div></div>
    <div className="rtrack" ref={t} tabIndex={0} aria-label="Customer reviews">{rv.map(x => <figure key={x.id} className="rcard glass">
      <div className="star">{'★'.repeat(x.rating)}{'☆'.repeat(5 - x.rating)}</div><blockquote>“{x.text}”</blockquote>
      <figcaption className="who"><span className="av">{x.name[0]}</span><div><b>{x.name}</b> <span className="ver">Verified buyer</span><div className="muted">{x.product} · {x.skin}</div></div></figcaption></figure>)}</div></section>;
}
export function Newsletter() {
  const [e, setE] = useState(''), [m, setM] = useState('');
  const sub = async ev => { ev.preventDefault(); try { setM((await post('/newsletter', { email: e })).message); setE(''); } catch (x) { setM(x.message); } };
  return <section className="sec"><div className="news glass pad"><h2>Join the ritual</h2><p>Early access, skincare notes and 10% off your first order.</p>
    <form onSubmit={sub}><input type="email" required placeholder="Email address" aria-label="Email address" value={e} onChange={x => setE(x.target.value)} /><button className="btn">Subscribe</button></form>{m && <p role="status">{m}</p>}</div></section>;
}
export function Faq() {
  const F = [['How do I use a serum?', 'Apply a few drops to clean, damp skin before moisturiser.'], ['Will it suit my skin?', 'Each product lists suitable skin types. Patch-test new products first.'], ['Can I layer actives?', 'Start with one active at a time. Introduce exfoliants slowly and use SPF.'], ['How long does shipping take?', 'Standard delivery takes 3–7 working days. Express is available at checkout.'], ['What is your returns policy?', 'Unopened products can be returned within 30 days.'], ['How should I store my serum?', 'Keep it cool, dry and away from direct sunlight. Close the dropper after use.']];
  return <section className="sec"><h2>Questions</h2><div className="faq">{F.map(([q, a]) => <details key={q} className="glass"><summary>{q}</summary><p>{a}</p></details>)}</div></section>;
}
export function Footer() {
  return <footer className="foot"><div className="fcols">
    <div><h5>Shop</h5><a href="#shop">All serums</a><a href="#showcase">Showcase</a><a href="#finder">Skin finder</a></div>
    <div><h5>Support</h5><a href="#faq">FAQ</a><a href="#faq">Shipping</a><a href="#faq">Returns</a></div>
    <div><h5>About</h5><a href="#why">Our story</a><a href="#ingredients">Ingredients</a></div>
    <div><h5>Follow</h5><a href="#top">Instagram</a><a href="#top">TikTok</a><a href="#top">Pinterest</a><p className="muted">care@aurelle.example</p></div></div>
    <p className="muted center">© 2026 AURELLE. A fictional brand for demonstration.</p>
    <svg viewBox="0 0 1000 200" className="wm" aria-label="AURELLE"><text x="0" y="170" textLength="1000" lengthAdjust="spacingAndGlyphs" fontFamily="Inter,sans-serif" fontSize="200" fontWeight="500">AURELLE</text></svg></footer>;
}
