'use client';
import { useEffect, useRef, useState } from 'react';

/* Número que cuenta hasta su valor cuando entra en pantalla.
   Sin JavaScript o con "reducir movimiento" se muestra el valor final. */
export default function CountUp({ to, prefix = '', suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') return;

    let raf = 0;
    let started = false;
    setN(0);

    const run = () => {
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setN(Math.round(to * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) { started = true; run(); io.disconnect(); }
      });
    }, { threshold: 0.4 });
    io.observe(el);

    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, [to, duration]);

  return (
    <span ref={ref} className="countup">
      {prefix}{n}{suffix}
    </span>
  );
}
