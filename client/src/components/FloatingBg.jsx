import { useEffect, useRef } from 'react';
// Serum-like bubbles and skincare bits drifting up behind the whole page (fixed, behind all content).
const TINTS = ['240,138,126', '110,170,225', '110,200,160', '214,186,140', '170,150,230'];
const TYPES = ['bub', 'bub', 'bub', 'drop', 'drop', 'hex', 'leaf', 'spark', 'dropper', 'pump', 'bub', 'plus'];
const SVG = {
  hex: <><polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" /><circle cx="12" cy="3" r="1.6" /><circle cx="20" cy="16.5" r="1.6" /><path d="M12 21v-5M4 7.5l4.5 2.6" /></>,
  leaf: <><path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z" /><path d="M5 19c3-5 6-8 10-10" /></>,
  spark: <path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z" />,
  dropper: <><rect x="9" y="1.5" width="6" height="7" rx="3" /><path d="M8 8.5h8M9 8.5v13l3 3 3-3v-13" transform="translate(0 -2) scale(1 .9)" /></>,
  pump: <><rect x="10" y="2" width="5" height="5" rx="1.5" /><path d="M12.5 7v3" /><rect x="6" y="10" width="13" height="13" rx="3.5" /></>,
  plus: <path d="M12 5v14M5 12h14" />
};
const ITEMS = Array.from({ length: 36 }, (_, k) => {
  const type = TYPES[k % TYPES.length], big = type === 'bub' ? 10 + ((k * 17) % 46) : 16 + ((k * 11) % 20);
  return { k, type, l: (k * 29 + (k % 3) * 11) % 97, size: big, dur: 26 + ((k * 7) % 30), dl: -((k * 5.3) % 40), sw: ((k % 2) ? 1 : -1) * (20 + ((k * 13) % 50)), o: 0.35 + ((k * 3) % 5) / 10, g: k % 3, rgb: TINTS[k % TINTS.length], rot: 60 + ((k * 23) % 200) };
});
export default function FloatingBg() {
  const root = useRef(null);
  useEffect(() => {
    let raf = 0;
    const on = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; root.current?.style.setProperty('--sy', (Math.sin(scrollY / 350) * 40).toFixed(1)); }); };
    addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="fbg" ref={root} aria-hidden="true">
      {[0, 1, 2].map(g => <div key={g} className="fbg-g" data-g={g}>
        {ITEMS.filter(i => i.g === g).map(i => (
          <span key={i.k} className="fi" style={{ left: i.l + '%', width: i.size, height: i.type === 'drop' ? i.size * 1.3 : i.size, '--rgb': i.rgb, '--dur': i.dur + 's', '--dl': i.dl + 's', '--sw': i.sw + 'px', '--o': i.o, '--rot': i.rot + 'deg' }}>
            <span className={'fi-in ' + i.type}>
              {SVG[i.type] && <svg viewBox="0 0 24 24" width="100%" height="100%" fill="rgba(255,255,255,.35)" stroke={`rgb(${i.rgb})`} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{SVG[i.type]}</svg>}
            </span>
          </span>))}
      </div>)}
    </div>
  );
}
