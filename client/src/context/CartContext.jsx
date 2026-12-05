import { createContext, useContext, useReducer, useEffect, useState } from 'react';
const Ctx = createContext();
export const useCart = () => useContext(Ctx);
const reduce = (s, a) => {
  switch (a.t) {
    case 'add': return s.find(i => i.id === a.p.id)
      ? s.map(i => i.id === a.p.id ? { ...i, q: i.q + a.q } : i)
      : [...s, { id: a.p.id, name: a.p.name, label: a.p.label, price: a.p.price, tone: a.p.tone, img: a.p.img, cut: a.p.cut, ml: a.p.ml, q: a.q }];
    case 'qty': return s.map(i => i.id === a.id ? { ...i, q: Math.max(1, i.q + a.d) } : i);
    case 'rm': return s.filter(i => i.id !== a.id);
    case 'clear': return [];
    default: return s;
  }
};
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reduce, [], () => { try { return JSON.parse(localStorage.getItem('aurelle-cart')) || []; } catch { return []; } });
  const [open, setOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem('aurelle-cart', JSON.stringify(items)); } catch {} }, [items]);
  const count = items.reduce((n, i) => n + i.q, 0);
  const total = items.reduce((n, i) => n + i.q * i.price, 0);
  const add = (p, q = 1) => { dispatch({ t: 'add', p, q }); setOpen(true); };
  return <Ctx.Provider value={{ items, count, total, open, setOpen, add, dispatch }}>{children}</Ctx.Provider>;
}
