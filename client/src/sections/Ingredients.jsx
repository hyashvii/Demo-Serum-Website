import { useState } from 'react';
import useReveal from '../hooks/useReveal.js';
import ProductImage from '../components/ProductImage.jsx';

const dl = k => ({ animationDelay: 0.35 + k * 0.09 + 's' });
const Nodes = ({ pts, r = 7 }) => pts.map(([x, y, rr], k) => <circle key={k} className="node" cx={x} cy={y} r={rr || r} style={dl(k)} />);
const Hex = ({ cx, cy, r }) => { const p = Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 3 * k - Math.PI / 2; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; }); return <path className="draw" pathLength="1" d={'M' + p.join(' L') + ' Z'} />; };
const Lbl = ({ x, y, t }) => <text className="lbl" x={x} y={y + 4} textAnchor="middle">{t}</text>;
const Drop = ({ x, y, k }) => <path className="fdrop" style={{ animationDelay: k * 0.8 + 's' }} transform={`translate(${x} ${y})`} d="M0 -12 C8 -2 10 3 10 6 A10 10 0 0 1 -10 6 C-10 3 -8 -2 0 -12Z" />;

const ARTS = {
  ha: () => <><path className="draw" pathLength="1" d="M20 150 C60 70 90 70 120 120 S180 170 220 90" /><Nodes pts={[[20, 150, 9], [48, 104, 6], [74, 86, 9], [97, 92, 6], [120, 120, 9], [143, 148, 6], [166, 154, 9], [192, 136, 6], [220, 90, 9]]} /><Drop x={60} y={42} k={0} /><Drop x={170} y={60} k={1} /><Drop x={120} y={205} k={2} /></>,
  niacinamide: () => <><Hex cx={100} cy={120} r={46} /><path className="draw" pathLength="1" d="M100 86 L128 102 M128 138 L100 154 M72 138 L72 102 M140 97 L172 78 L204 97 M172 78 V46" /><Nodes pts={[[72, 138, 13], [204, 97, 13], [172, 44, 11]]} /><Lbl x={72} y={138} t="N" /><Lbl x={204} y={97} t="NH₂" /><Lbl x={172} y={44} t="O" /></>,
  ceramides: () => <>{Array.from({ length: 6 }, (_, k) => { const x = 30 + k * 36; return <g key={k}><path className="draw" pathLength="1" d={`M${x - 3} 78 V122 M${x + 3} 78 V122 M${x - 3 + 18} 162 V118 M${x + 3 + 18} 162 V118`} style={dl(k)} /><circle className="node" cx={x} cy={70} r={9} style={dl(k)} /><circle className="node" cx={x + 18} cy={170} r={9} style={dl(k + 3)} /></g>; })}<Drop x={50} y={28} k={0} /><Drop x={190} y={214} k={1} /></>,
  tranexamic: () => <><Hex cx={80} cy={125} r={40} /><path className="draw" pathLength="1" d="M115 105 L150 85 L185 105 M80 165 V198" /><Nodes pts={[[185, 105, 13], [50, 222, 11], [110, 222, 11]]} /><path className="draw" pathLength="1" d="M80 198 L50 214 M80 198 L110 214" /><Lbl x={185} y={105} t="NH₂" /><Lbl x={50} y={222} t="O" /><Lbl x={110} y={222} t="OH" /></>,
  retinol: () => <><Hex cx={50} cy={112} r={28} /><path className="draw" pathLength="1" d="M74 112 L102 92 L130 112 L158 92 L186 112 L206 98" /><Nodes pts={[[102, 92, 5], [130, 112, 5], [158, 92, 5], [186, 112, 5], [220, 92, 11], [50, 70, 6], [26, 150, 6]]} /><Lbl x={220} y={92} t="OH" /></>,
  peptides: () => { const pts = Array.from({ length: 9 }, (_, k) => [24 + k * 24, 120 + Math.sin(k * 0.9) * 46, 8 + (k % 3) * 3]); return <><path className="draw" pathLength="1" d={'M' + pts.map(p => p[0] + ' ' + p[1].toFixed(1)).join(' L')} /><Nodes pts={pts.map(p => [p[0], +p[1].toFixed(1), p[2]])} /><Drop x={80} y={34} k={0} /><Drop x={176} y={206} k={1} /></>; },
  centella: () => <><path className="draw" pathLength="1" d="M120 40 C190 70 200 150 120 205 C40 150 50 70 120 40Z" /><path className="draw" pathLength="1" d="M120 50 V205 M120 100 L158 78 M120 100 L82 78 M120 140 L164 112 M120 140 L76 112 M120 175 L150 155 M120 175 L90 155" style={{ animationDelay: '.5s' }} /><Nodes pts={[[158, 78, 5], [82, 78, 5], [164, 112, 5], [76, 112, 5], [150, 155, 5], [90, 155, 5]]} /></>
};

const ING = [
  { n: 'Hyaluronic Acid', tag: 'Hydration', c: '#8cc9f2', cd: '#2f7db8', art: 'ha', blurb: 'A water-binding molecule found naturally in skin.', feel: 'Binds water at the surface so skin looks plump and feels cushioned.', pairs: ['Ceramides', 'Niacinamide', 'Glycerin'], best: 'Dry or dehydrated skin' },
  { n: 'Retinol', tag: 'Renewal', c: '#f4a396', cd: '#b8412f', art: 'retinol', blurb: 'A form of vitamin A, loved for smoother-looking texture and tone.', feel: 'Best in the evening. Start 2–3 nights a week and always use SPF the next day.', pairs: ['Peptides', 'Hyaluronic Acid', 'Ceramides'], best: 'Fine lines and uneven texture' },
  { n: 'Peptides', tag: 'Firmness', c: '#e7b0dc', cd: '#9a3f8b', art: 'peptides', blurb: 'Short chains of amino acids that support a resilient, firm feel.', feel: 'Skin looks bouncier and feels more cushioned with regular use.', pairs: ['Retinol', 'Hyaluronic Acid', 'Niacinamide'], best: 'Skin that looks tired or less firm' },
  { n: 'Niacinamide', tag: 'Tone & texture', c: '#f6b3c4', cd: '#c0476d', art: 'niacinamide', blurb: 'A form of vitamin B3 well known for balancing the look of tone and shine.', feel: 'Helps skin look clearer and more even with consistent use.', pairs: ['Zinc PCA', 'Hyaluronic Acid', 'Peptides'], best: 'Oily or uneven-looking skin' },
  { n: 'Ceramides', tag: 'Barrier', c: '#f0d58f', cd: '#a27a1f', art: 'ceramides', blurb: 'Lipids that make up much of the skin barrier.', feel: 'Help skin feel supported, comfortable and less tight.', pairs: ['Hyaluronic Acid', 'Panthenol', 'Glycerin'], best: 'Dry or sensitive-feeling skin' },
  { n: 'Centella Asiatica', tag: 'Comfort', c: '#9edfbd', cd: '#1c7d5a', art: 'centella', blurb: 'A calming botanical, often called “cica”, used to comfort stressed skin.', feel: 'Leaves skin feeling calm, soft and cushioned.', pairs: ['Hyaluronic Acid', 'Panthenol', 'Ceramides'], best: 'Sensitive-feeling skin' },
  { n: 'Tranexamic Acid', tag: 'Brightening', c: '#cdb9f2', cd: '#6b45b0', art: 'tranexamic', blurb: 'A derivative studied for the look of uneven pigmentation.', feel: 'Helps the look of marks and discolouration fade gradually.', pairs: ['Niacinamide', 'Licorice Extract', 'Vitamin C'], best: 'Dark spots and uneven tone' }
];

export default function Ingredients({ products = [] }) {
  const r = useReveal(), [a, setA] = useState(0), g = ING[a], Art = ARTS[g.art];
  const found = products.filter(p => p.ings.includes(g.n)).slice(0, 4);
  return (
    <section id="ingredients" className="sec jr-sec reveal" ref={r}>
      <p className="eyebrow">The journal</p>
      <h2>Ingredient journal</h2>
      <p className="muted center wsub">Field notes on what is inside the bottle. Pick an ingredient to read its entry.</p>
      <div className="jr-wrap">
        <div className="jr-list" role="tablist" aria-label="Ingredients">
          {ING.map((x, k) => <button key={x.n} role="tab" aria-selected={k === a} className={k === a ? 'on' : ''} style={{ '--c': x.c, '--cd': x.cd }} onClick={() => setA(k)}>
            <span className="no">{String(k + 1).padStart(2, '0')}</span><span className="nm">{x.n}<small>{x.tag}</small></span><i className="sw" /></button>)}
        </div>
        <article className="jr glass" key={g.n} style={{ '--c': g.c, '--cd': g.cd }}>
          <div className="jr-art">
            <div className="jr-blob" /><div className="jr-blob jb2" />
            <svg viewBox="0 0 240 240" role="img" aria-label={g.n + ' molecule illustration'}><Art /></svg>
            <span className="jr-no">No. {String(a + 1).padStart(2, '0')}</span>
          </div>
          <div className="jr-txt">
            <small className="jr-tag">{g.tag}</small>
            <h3>{g.n}</h3>
            <p className="jr-lead">{g.blurb}</p>
            <p className="muted">{g.feel}</p>
            <div className="jr-meta">
              <div><h6>Best for</h6><p>{g.best}</p></div>
              <div><h6>Pairs well with</h6><div className="chips">{g.pairs.map(p => <span key={p}>{p}</span>)}</div></div>
            </div>
            {found.length > 0 && <div className="jr-found"><h6>Found in</h6><div>{found.map(p => <a key={p.id} href={'#/product/' + p.id} title={p.name}><ProductImage p={p} /></a>)}</div></div>}
          </div>
        </article>
      </div>
    </section>
  );
}
