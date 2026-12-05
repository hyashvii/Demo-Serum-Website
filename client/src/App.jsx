import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Hero from './sections/Hero.jsx';
import Showcase from './sections/Showcase.jsx';
import FeatureStage from './sections/FeatureStage.jsx';
import Shop from './sections/Shop.jsx';
import Product from './pages/Product.jsx';
import Why from './sections/Why.jsx';
import Ingredients from './sections/Ingredients.jsx';
import Ritual from './sections/Ritual.jsx';
import { Finder, Reviews, Newsletter, Faq, Footer } from './sections/Extras.jsx';
import FloatingBg from './components/FloatingBg.jsx';
import { api } from './utils/api.js';
export default function App() {
  const [products, setProducts] = useState([]), [hash, setHash] = useState(location.hash), [err, setErr] = useState('');
  useEffect(() => { api('/products').then(setProducts).catch(() => setErr('Could not reach the API. Start the project with npm run dev.')); }, []);
  useEffect(() => { const h = () => setHash(location.hash); addEventListener('hashchange', h); return () => removeEventListener('hashchange', h); }, []);
  const pid = hash.startsWith('#/product/') ? hash.slice(10) : null;
  useEffect(() => { if (pid || !hash || hash === '#top') return; setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 60); }, [hash, pid, products.length]);
  return (
    <>
      <FloatingBg />
      <Header products={products} />
      <main>
        {err && <p className="sec muted">{err}</p>}
        {pid ? <Product id={pid} products={products} /> : <>
          <Hero /><Showcase products={products} /><FeatureStage /><Shop products={products} /><Why n={products.length} /><Ingredients products={products} /><Ritual /><Finder products={products} /><Reviews /><Newsletter />
          <div id="faq"><Faq /></div></>}
      </main>
      <Footer /><CartDrawer />
    </>
  );
}
