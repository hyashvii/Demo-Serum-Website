import { useCallback, useRef } from 'react';
// Callback ref: works even when the element mounts later (e.g. after data loads).
export default function useReveal() {
  const io = useRef(null);
  return useCallback(node => {
    if (io.current) io.current.disconnect();
    if (!node) return;
    io.current = new IntersectionObserver(([e]) => { if (e.isIntersecting) { node.classList.add('in'); io.current.disconnect(); } }, { threshold: 0.1 });
    io.current.observe(node);
  }, []);
}
