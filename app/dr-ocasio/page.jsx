import Link from 'next/link';
import Ficha from '@/components/Ficha';
import Reveal from '@/components/Reveal';

export const metadata = {
  title: 'Teleconsulta de terapia hormonal con el Dr. José Ocasio',
  description:
    'Teleconsulta por llamada con el Dr. José Ocasio (Ocasio Medical Wellness) para mujeres con síntomas de perimenopausia o menopausia en Puerto Rico.',
  robots: { index: false, follow: false },
};

const PASOS = [
  { n: 'Paso 01', t: 'Escoge tu cita', d: 'Abajo tienes dos opciones según si ya te hiciste laboratorios o no. Tocas el botón y escoges día y hora.' },
  { n: 'Paso 02', t: 'Teleconsulta de 30 minutos', d: 'Es por llamada. No tienes que salir de tu casa. Las instrucciones para conectarte llegan con la confirmación de la cita.' },
  { n: 'Paso 03', t: 'Plan para ti', d: 'El doctor revisa tus síntomas, tu historial y tus opciones de tratamiento, y te explica los próximos pasos.' },
];

export default function DrOcasio() {
  return (
    <>
      <section className="hero-slim">
        <div className="wrap">
          <Ficha>Teleconsulta · Terapia hormonal</Ficha>
          <h1>Tu cita con el Dr. José Ocasio, desde tu casa.</h1>
          <p className="lead">
            Para mujeres con calentones, cambios de sueño o de ánimo, y otros síntomas de la
            perimenopausia o la menopausia. Una evaluación médica individual por llamada, con
            Ocasio Medical Wellness.
          </p>
          <div className="btn-row">
            <Link className="btn btn-ghost" href="#opciones">Ver opciones y precios</Link>
          </div>
        </div>
      </section>

      <section className="sec" id="opciones">
        <div className="wrap">
          <Reveal className="sec-head narrow">
            <Ficha>Escoge tu cita</Ficha>
            <h2>Dos opciones, según tus laboratorios.</h2>
            <p className="lead">
              Las dos son por llamada y duran 30 minutos. El pago y la confirmación se hacen en
              el calendario del doctor.
            </p>
          </Reveal>
          <Reveal className="grid-2">
            <article className="card">
              <h3>Ya tengo laboratorios</h3>
              <p>
                Consulta inicial de terapia hormonal. El doctor revisa tus resultados, tus
                síntomas y tus opciones.
              </p>
              <ul>
                <li><b>$50</b> · 30 minutos · por llamada</li>
                <li>En el calendario aparece como “HRT Initial Consultation – Call”.</li>
              </ul>
              <div className="btn-row" style={{ marginTop: 22 }}>
                <a className="btn btn-ink" href="/dr-ocasio/con-laboratorios">Sacar mi cita ($50)</a>
              </div>
            </article>
            <article className="card">
              <h3>Todavía no tengo laboratorios</h3>
              <p>
                Evaluación inicial con orden de laboratorios individual y repaso de los
                resultados con el doctor.
              </p>
              <ul>
                <li><b>$125</b> · 30 minutos · por llamada</li>
                <li>Los laboratorios se pagan aparte.</li>
                <li>En el calendario aparece como “Initial Evaluation + Laboratory Assessment – call”.</li>
              </ul>
              <div className="btn-row" style={{ marginTop: 22 }}>
                <a className="btn btn-ink" href="/dr-ocasio/sin-laboratorios">Sacar mi cita ($125)</a>
              </div>
            </article>
          </Reveal>
          <p style={{ marginTop: 28, fontSize: '0.92rem', color: 'var(--slate)', maxWidth: '62ch' }}>
            El calendario del doctor está en inglés. Si tienes dudas sobre cuál escoger, el costo o
            tu plan médico, pregúntale directamente a la oficina del doctor al sacar tu cita.
          </p>
        </div>
      </section>

      <section className="sec sec-alt">
        <div className="wrap">
          <Reveal className="sec-head narrow">
            <Ficha>Cómo funciona</Ficha>
            <h2>Tres pasos.</h2>
          </Reveal>
          <Reveal className="steps tri">
            {PASOS.map((p) => (
              <div className="step" key={p.n}>
                <div className="step-n">{p.n}</div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="sec-sm">
        <div className="wrap">
          <p style={{ fontSize: '0.9rem', color: 'var(--slate)', maxWidth: '70ch' }}>
            Tus síntomas, tu historial y tus resultados compártelos directamente con el doctor en
            la cita. Carlos Guzmán, PharmD te recomienda al Dr. Ocasio como orientación y no recibe
            pago por este referido. Esta página no sustituye una evaluación médica.
          </p>
        </div>
      </section>
    </>
  );
}
