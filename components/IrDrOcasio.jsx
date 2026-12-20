'use client';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';

/* Puente medible hacia la cita del Dr. José Ocasio.
   Cada visita a /dr-ocasio cuenta en Vercel Analytics (página + utm_source)
   y en el píxel de Meta (evento ClickDrOcasio). Luego lleva a Acuity. */
export const ACUITY_OCASIO = 'https://app.acuityscheduling.com/schedule.php?owner=40110229';

export default function IrDrOcasio() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fuente = params.get('utm_source') || params.get('src') || 'directo';
    try { track('ir_dr_ocasio', { fuente }); } catch (e) { /* sin analytics */ }
    try {
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'ClickDrOcasio', { fuente });
    } catch (e) { /* sin píxel */ }
    const t = setTimeout(() => window.location.replace(ACUITY_OCASIO), 900);
    return () => clearTimeout(t);
  }, []);
  return null;
}
