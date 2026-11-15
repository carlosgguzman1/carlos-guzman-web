'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import config, { PALETAS } from '@/site.config';
import WAButton from './WAButton';

/* "Pruébala con tus colores": el visitante escoge una especialidad y la
   página entera cambia de paleta en vivo. Así un médico ve en cinco
   segundos cómo se vería la suya. No guarda nada: al recargar vuelve
   a la paleta original. */

const VARS = {
  paper: '--paper', paper2: '--paper2', white: '--white', ink: '--ink',
  slate: '--slate', line: '--line', primary: '--primary',
  primaryDeep: '--primary-deep', soft: '--soft', bright: '--bright', accent: '--accent',
};

export default function ThemeLab() {
  const { temasDemo, wa } = config;
  const [key, setKey] = useState(config.theme);

  useEffect(() => {
    const pal = PALETAS[key];
    if (!pal) return;
    const body = document.body;
    Object.entries(VARS).forEach(([k, v]) => body.style.setProperty(v, pal[k]));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', pal.paper);
  }, [key]);

  const t = temasDemo.find((x) => x.key === key) || temasDemo[0];

  return (
    <div className="tl">
      <div className="tl-pick">
        <div className="tl-chips" role="radiogroup" aria-label="Escoge una especialidad">
          {temasDemo.map((x) => (
            <button
              key={x.key}
              type="button"
              role="radio"
              aria-checked={x.key === key}
              className={`tl-chip ${x.key === key ? 'on' : ''}`}
              onClick={() => setKey(x.key)}
            >
              <span className="tl-sw" style={{ background: PALETAS[x.key].primary }} aria-hidden="true">
                <i style={{ background: PALETAS[x.key].accent }} />
              </span>
              <span>
                <b>{x.label}</b>
                <small>{x.para}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="btn-row">
          <WAButton msg={wa.webIgual}>Quiero una página como esta</WAButton>
          <Link className="btn btn-ghost" href="/paginas-web">Ver planes y precios</Link>
        </div>
      </div>

      <div className="tl-mock" aria-hidden="true">
        <div className="tl-bar">
          <span /><span /><span />
          <em>{t.url}</em>
        </div>
        <div className="tl-body" key={t.key}>
          <div className="tl-nav">
            <span className="tl-logo">{t.iniciales}</span>
            <b>{t.nombre}</b>
            <span className="tl-pill">WhatsApp</span>
          </div>
          <div className="tl-eyebrow">{t.lugar}</div>
          <div className="tl-h">{t.titular}</div>
          <div className="tl-p">{t.texto}</div>
          <div className="tl-cta">
            <span className="tl-btn">Hacer cita</span>
            <span className="tl-btn ghost">Ver servicios</span>
          </div>
          <div className="tl-tags">
            {t.servicios.map((s) => <span key={s}>{s}</span>)}
          </div>
        </div>
        <div className="tl-cap">Ejemplo ilustrativo. La tuya lleva tu nombre, tus fotos y tus servicios.</div>
      </div>
    </div>
  );
}
