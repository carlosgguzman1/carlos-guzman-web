import Ficha from '@/components/Ficha';

export const metadata = {
  title: 'Guía gratis: menopausia y terapia hormonal',
  description:
    'Guía corta en español para pacientes: qué es la menopausia, lo que cambió la FDA en 2025, opciones de tratamiento y preguntas para tu médico.',
  alternates: { canonical: '/guia-menopausia' },
};

export default function GuiaMenopausia() {
  return (
    <section className="hero-slim">
      <div className="wrap">
        <Ficha>Guía para pacientes</Ficha>
        <h1>Menopausia y terapia hormonal: lo que cambió y qué preguntarle a tu médico.</h1>
        <p className="lead">
          Gracias por pedir la guía. Son 6 páginas en español: qué es la menopausia, lo que
          cambió la FDA en noviembre de 2025, las opciones con y sin hormonas, 8 preguntas para
          tu próxima cita y un diario de síntomas para llevar a tu médico.
        </p>
        <div className="btn-row">
          <a className="btn btn-ink" href="/guia-menopausia.pdf" download>
            Descargar la guía (PDF)
          </a>
        </div>
        <p className="lead" style={{ marginTop: 28, fontSize: '0.95rem' }}>
          ¿Buscas un médico en Puerto Rico que trabaje terapia hormonal? Te recomiendo al
          Dr. José Ocasio, médico de reemplazo hormonal que trabaja conmigo. Puedes sacar una
          teleconsulta con él directamente.
        </p>
        <div className="btn-row">
          <a className="btn btn-ghost" href="/dr-ocasio?utm_source=guia_menopausia">
            Sacar cita con el Dr. Ocasio
          </a>
        </div>
        <p className="lead" style={{ marginTop: 18, fontSize: '0.95rem' }}>
          ¿Tienes dudas antes? Escríbeme por Messenger a la página Carlos Guzmán PharmD y te
          oriento, sin costo.
        </p>
        <p style={{ marginTop: 18, fontSize: '0.85rem', opacity: 0.75 }}>
          Información educativa. No sustituye la evaluación de tu médico.
        </p>
      </div>
    </section>
  );
}
