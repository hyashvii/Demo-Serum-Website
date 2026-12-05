// Hero + "Every drop, explained" copy lives here (demo copy, edit freely).
// To add a serum to the hero: drop a transparent PNG/WebP into public/img/cut/, then add one object to VARIANTS
// (and one background gradient to BG in sections/Hero.jsx). tools/make-cutout.py removes a baked-in checkerboard for you.

export const LINES = ['Everything your skin needs.', 'Hydration that glows from within.', 'Gentle science, one drop at a time.'];

export const VARIANTS = [
  {
    id: 'retinol-serum', short: 'Retinol', name: 'Retinol Serum', tag: 'Anti-aging & firming care',
    img: '/img/cut/retinol-serum.webp', accent: '#8c1f3f', rgb: '176,60,80', glow: '255,160,140',
    line: 'A water-light gel with 0.5% retinol and peptides for smoother, firmer-looking skin. Made for your evening ritual.',
    journey: [
      { t: '0 sec', h: 'It lands', p: 'The bead-gel melts on contact and glides across skin. No tackiness, no residue.', chips: ['Water-light gel'] },
      { t: '1–2 min', h: 'It settles in', p: 'Hyaluronic acid draws moisture to the surface so the formula feels cushioned, never dry.', chips: ['Hyaluronic acid'] },
      { t: 'Overnight', h: 'It gets to work', p: '0.5% retinol supports skin renewal while you sleep. Start 2–3 nights a week and build up slowly.', chips: ['0.5% Retinol'] },
      { t: '8–12 weeks', h: 'It shows', p: 'With steady use, skin can look smoother, firmer and more even, with peptides helping it feel bouncy. Always wear SPF by day.', chips: ['Peptide complex', 'SPF by day'] }
    ]
  },
  {
    id: 'hydra-glow-serum', short: 'Hydra Glow', name: 'Hydra Glow Serum', tag: 'Deep hydration & skin repair',
    img: '/img/cut/hydra-glow.webp', accent: '#1d4d86', rgb: '40,100,170', glow: '140,200,255',
    line: 'Hyaluronic acid and ceramides for deep hydration and a plump, dewy look. Weightless, never sticky.',
    journey: [
      { t: '0 sec', h: 'It lands', p: 'The cool, watery gel spreads in seconds and melts into skin with no sticky film.', chips: ['Water-light gel'] },
      { t: '1 min', h: 'It drinks in', p: 'Hyaluronic acid pulls water to the surface, so skin looks plump almost at once.', chips: ['Hyaluronic acid'] },
      { t: 'All day', h: 'It holds', p: 'Ceramides support the barrier so hydration stays put from morning to night.', chips: ['Ceramides', 'Glycerin'] },
      { t: '2–4 weeks', h: 'It glows', p: 'With daily use, skin can feel softer and more resilient, with a dewy, healthy-looking glow.', chips: ['Daily use'] }
    ]
  },
  {
    id: 'cica-repair-serum', short: 'Cica Repair', name: 'Cica Repair Serum', tag: 'Soothe & repair sensitive skin',
    img: '/img/cut/cica-repair.webp', accent: '#0e5b49', rgb: '20,110,90', glow: '150,230,190',
    line: 'Centella asiatica with hyaluronic acid to soothe and comfort sensitive-feeling skin. Calm, cushioned and fresh.',
    journey: [
      { t: '0 sec', h: 'It lands', p: 'A cooling, weightless gel that spreads easily over skin that feels sensitive.', chips: ['Cooling gel'] },
      { t: '1 min', h: 'It calms', p: 'Centella asiatica gets to work comforting skin that feels stressed or tight.', chips: ['Centella asiatica'] },
      { t: 'All day', h: 'It softens', p: 'Panthenol and hyaluronic acid cushion the surface so comfort lasts through the day.', chips: ['Panthenol', 'Hyaluronic acid'] },
      { t: '2–4 weeks', h: 'It restores', p: 'With regular use, skin can feel calmer and more comfortable, and look less reactive.', chips: ['Regular use'] }
    ]
  }
];

// Every bottle the hero shows, one after another (after the model photo). Add a line here to add a bottle.
export const HERO_BOTTLES = [
  { id: 'retinol-serum', name: 'Retinol Serum', img: '/img/cut/retinol-serum.webp' },
  { id: 'hydra-glow-serum', name: 'Hydra Glow Serum', img: '/img/cut/hydra-glow.webp' },
  { id: 'cica-repair-serum', name: 'Cica Repair Serum', img: '/img/cut/cica-repair.webp' },
  { id: 'bakuchiol-renew', name: 'Bakuchiol Renew Serum', img: '/img/cut/bakuchiol-renew.webp' },
  { id: 'azelaic-clarity', name: 'Azelaic Clarity Serum', img: '/img/cut/azelaic-clarity.webp' },
  { id: 'rice-water-glow', name: 'Rice Water Glow Serum', img: '/img/cut/rice-water-glow.webp' },
  { id: 'green-tea-balance', name: 'Green Tea Balance Serum', img: '/img/cut/green-tea-balance.webp' },
  { id: 'marine-bounce', name: 'Marine Lift Serum', img: '/img/cut/marine-bounce.webp' },
  { id: 'pha-smooth', name: 'PHA Smooth Serum', img: '/img/cut/pha-smooth.webp' }
];
