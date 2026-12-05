import { products, categories, reviews } from '../data/products.js';
const subscribers = new Set();
export const listProducts = (req, res) => {
  const { q, category } = req.query;
  let out = products;
  if (category) out = out.filter(p => p.cat === category);
  if (q) out = out.filter(p => p.name.toLowerCase().includes(String(q).toLowerCase()));
  res.json(out);
};
export const getProduct = (req, res) => {
  const p = products.find(x => x.id === req.params.id);
  p ? res.json(p) : res.status(404).json({ error: 'Product not found' });
};
export const listCategories = (req, res) => res.json(categories);
export const listReviews = (req, res) => res.json(reviews);
export const subscribe = (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  subscribers.add(email);
  res.json({ ok: true, message: 'Welcome to AURELLE. Check your inbox soon.' });
};
export const checkout = (req, res) => {
  const items = req.body?.items;
  if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Your bag is empty.' });
  let total = 0;
  for (const i of items) {
    const p = products.find(x => x.id === i.id);
    if (!p) return res.status(400).json({ error: 'Unknown product ' + i.id });
    total += p.price * Math.max(1, Number(i.q) || 1);
  }
  res.json({ ok: true, orderId: 'AUR-' + Date.now().toString(36).toUpperCase(), total });
};
