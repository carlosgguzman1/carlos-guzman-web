import Ficha from '@/components/Ficha';
import IrDrOcasio, { ACUITY } from '@/components/IrDrOcasio';

export const metadata = {
  title: 'Abriendo el calendario del Dr. José Ocasio',
  robots: { index: false, follow: false },
};

export default function Ir() {
  return (
    <section className="hero-slim">
      <div className="wrap">
        <Ficha>Teleconsulta</Ficha>
        <h1>Abriendo el calendario del Dr. José Ocasio…</h1>
        <p className="lead">Si no abre solo en unos segundos, toca el botón.</p>
        <div className="btn-row">
          <a className="btn btn-ghost" href={ACUITY.laboratorios}>Abrir el calendario</a>
        </div>
        <IrDrOcasio tipo="laboratorios" />
      </div>
    </section>
  );
}
