'use client';
import { useEffect } from 'react';
import { track } from '@vercel/analytics';

/* Puente medible hacia el calendario del Dr. José Ocasio (Acuity).
   Cada visita cuenta en Vercel Analytics (por página) y en el píxel de Meta
   (evento ClickDrOcasio). Luego lleva directo al tipo de cita. */
export const ACUITY = {
  hrt: 'https://app.acuityscheduling.com/schedule/43554fca/appointment/101755385/calendar/14430731',
  laboratorios: 'https://app.acuityscheduling.com/schedule/43554fca/appointment/97030457/calendar/14430731',
};

export default function IrDrOcasio({ tipo }) {
  useEffect(() => {
    const destino = ACUITY[tipo] || ACUITY.hrt;
    try { track('ir_cita_dr_ocasio', { tipo }); } catch (e) { /* sin analytics */ }
    try {
      if (typeof window.fbq === 'function') window.fbq('trackCustom', 'ClickDrOcasio', { tipo });
    } catch (e) { /* sin píxel */ }
    const t = setTimeout(() => window.location.replace(destino), 900);
    return () => clearTimeout(t);
  }, [tipo]);
  return null;
}
