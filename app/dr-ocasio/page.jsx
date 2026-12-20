import Ficha from '@/components/Ficha';
import IrDrOcasio, { ACUITY_OCASIO } from '@/components/IrDrOcasio';

export const metadata = {
  title: 'Cita con el Dr. José Ocasio',
  description: 'Teleconsulta de reemplazo hormonal con el Dr. José Ocasio.',
  robots: { index: false, follow: false },
};

export default function DrOcasio() {
  return (
    <section className="hero-slim">
      <div className="wrap">
        <Ficha>Teleconsulta</Ficha>
        <h1>Te estamos llevando a la cita del Dr. José Ocasio…</h1>
        <p className="lead">
          Si la página no abre sola en unos segundos, toca el botón.
        </p>
        <div className="btn-row">
          <a className="btn" href={ACUITY_OCASIO}>Sacar mi teleconsulta</a>
        </div>
        <IrDrOcasio />
      </div>
    </section>
  );
}
