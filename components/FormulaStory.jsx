'use client';
import { useEffect, useRef, useState } from 'react';
import config from '@/site.config';
import WAButton from './WAButton';

/* Sección que se va llenando al bajar: a la izquierda una hoja de
   formulación fija; a la derecha las áreas de compounding. Cada área
   que pasa por el centro de la pantalla completa una línea de la hoja.
   El contenido sale de `compounding` en site.config.js. */
export default function FormulaStory() {
  const { compounding, brand, wa } = config;
  const areas = compounding.areas;
  const [active, setActive] = useState(0);
  const refs = useRef([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') { setActive(areas.length - 1); return; }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.i));
        });
      },
      { rootMargin: '-48% 0px -48% 0px', threshold: 0 }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [areas.length]);

  const irA = (i) => {
    const el = refs.current[i];
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="fs">
      <aside className="fs-sheet" aria-label="Hoja de formulación">
        <div className="fs-sheet-top">
          <span className="fs-rx" aria-hidden="true">Rx</span>
          <div>
            <div className="fs-sheet-t">{compounding.hoja.titulo}</div>
            <div className="fs-sheet-s">{compounding.hoja.subtitulo}</div>
          </div>
          <div className="fs-count" aria-live="polite">
            <b>{active + 1}</b> de {areas.length}
          </div>
        </div>

        <ol className="fs-rows">
          {areas.map((a, i) => (
            <li
              key={a.t}
              className={`fs-row ${i < active ? 'done' : ''} ${i === active ? 'on' : ''}`}
            >
              <button type="button" onClick={() => irA(i)} aria-current={i === active ? 'step' : undefined}>
                <span className="fs-check" aria-hidden="true" />
                <span className="fs-row-t">{a.t}</span>
                <span className="fs-row-f">{a.formas}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="fs-sheet-foot">
          <span>Revisado por</span>
          <b>{brand.name}, {brand.suffix}</b>
        </div>
        <div className="fs-bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${(active + 1) / areas.length})` }} />
        </div>
      </aside>

      <div className="fs-steps">
        {areas.map((a, i) => (
          <article
            key={a.t}
            data-i={i}
            ref={(el) => { refs.current[i] = el; }}
            className={`fs-step ${i === active ? 'on' : ''}`}
          >
            <div className="fs-step-k">{a.para}</div>
            <h3>{a.t}</h3>
            <p>{a.d}</p>
            <ul>
              {a.li.map((l) => <li key={l}>{l}</li>)}
            </ul>
          </article>
        ))}

        <div className="fs-end">
          <p>{compounding.cierre}</p>
          <WAButton msg={wa.protocolos}>Quiero formular con ustedes</WAButton>
          <small>{compounding.aviso}</small>
        </div>
      </div>
    </div>
  );
}
