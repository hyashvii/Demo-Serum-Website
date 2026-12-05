import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import ProductImage from './ProductImage.jsx';
import { post, money } from '../utils/api.js';
export default function CartDrawer() {
  const { items, total, open, setOpen, dispatch } = useCart();
  const [msg, setMsg] = useState('');
  const checkout = async () => {
    try { const r = await post('/checkout', { items }); dispatch({ t: 'clear' }); setMsg(`Order ${r.orderId} placed (demo). Total ${money(r.total)}.`); }
    catch (e) { setMsg(e.message); }
  };
  return (
    <>
      <div className={'scrim' + (open ? ' on' : '')} onClick={() => setOpen(false)} />
      <aside className={'drawer glass' + (open ? ' on' : '')} aria-label="Shopping bag">
        <div className="dh"><h3>Your bag</h3><button className="ico" aria-label="Close" onClick={() => setOpen(false)}>✕</button></div>
        <div className="dl">
          {!items.length && <p className="muted">{msg || 'Your bag is empty. Add a serum to begin.'}</p>}
          {items.map(i => (
            <div className="ci" key={i.id}>
              <div className="th"><ProductImage p={i} /></div>
              <div><b>{i.name}</b><div className="muted">{i.ml} ml · {money(i.price)}</div>
                <div className="qty"><button aria-label="Decrease" onClick={() => dispatch({ t: 'qty', id: i.id, d: -1 })}>−</button><span>{i.q}</span><button aria-label="Increase" onClick={() => dispatch({ t: 'qty', id: i.id, d: 1 })}>+</button>
                  <button className="lnk" onClick={() => dispatch({ t: 'rm', id: i.id })}>Remove</button></div></div>
              <b>{money(i.price * i.q)}</b>
            </div>
          ))}
        </div>
        <div className="df">
          <div className="row"><span>Subtotal</span><span>{money(total)}</span></div>
          <div className="row"><span>Estimated total</span><b>{money(total)}</b></div>
          <p className="muted">Shipping calculated at checkout.</p>
          <button className="btn" disabled={!items.length} onClick={checkout}>Checkout</button>
          <button className="btn ghost" onClick={() => setOpen(false)}>Continue shopping</button>
        </div>
      </aside>
    </>
  );
}
