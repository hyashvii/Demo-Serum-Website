import { useEffect, useRef, useState } from 'react';
export default function Bottle3D({ className = '', children, ...attrs }) {
  const ref = useRef(null), [fail, setFail] = useState(false);
  useEffect(() => { import('@google/model-viewer').catch(() => setFail(true)); }, []);
  useEffect(() => { const el = ref.current; if (!el) return; const f = () => setFail(true); el.addEventListener('error', f); return () => el.removeEventListener('error', f); }, [fail]);
  if (fail) return <img className={className + ' b3d-fb'} src="/img/cut/copper-peptide.webp" alt="AURELLE Radiance Face Serum" />;
  return (
    <model-viewer ref={ref} class={className} src="/models/aurelle-serum.glb" alt="AURELLE serum bottle in 3D" environment-image="neutral"
      exposure="1.15" shadow-intensity="1" shadow-softness="1" interaction-prompt="none" {...attrs}>{children}</model-viewer>
  );
}
