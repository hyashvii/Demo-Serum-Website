// export const api = async (path, opts) => {
//   const r = await fetch('/api' + path, opts);
//   const d = await r.json();
//   if (!r.ok) throw new Error(d.error || 'Request failed');
//   return d;
// };

const API_BASE = import.meta.env.FRONTEND_API_BASE_URL || '';

export const api = async (path, opts) => {
  const r = await fetch(`${API_BASE}/api${path}`, opts);
  const d = await r.json();
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
};

export const post = (p, body) => api(p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
export const money = n => '$' + n.toFixed(2);
export const INFO = {
  'Hyaluronic Acid': 'Deep hydration support.', Glycerin: 'Draws water to the surface.', Panthenol: 'Soothes and softens.',
  'Beta-Glucan': 'Comforts and conditions.', 'Vitamin C': 'Antioxidant for a radiant look.', Niacinamide: 'Helps improve uneven-looking skin tone.',
  'Ferulic Acid': 'Boosts antioxidant support.', 'Zinc PCA': 'Helps balance the look of shine.', 'Green Tea': 'Calming antioxidant.',
  'Tranexamic Acid': 'Targets the look of discolouration.', 'Licorice Extract': 'Brightening botanical.', 'Alpha Arbutin': 'Helps soften the look of spots.',
  'Lactic Acid': 'Gentle AHA for smoother skin.', 'Salicylic Acid': 'BHA that works in the pore.', Ceramides: 'Support the skin barrier.', 'Vitamin E': 'Antioxidant that supports skin comfort.', 'Copper Peptide': 'Supports a firmer, bouncier look.', 'Vitamin B5': 'Soothes and softens (panthenol).', Peptides: 'Support a resilient, firm feel.', Retinol: 'Supports smoother-looking texture.', 'Centella Asiatica': 'Calming botanical for comfort.'
};
