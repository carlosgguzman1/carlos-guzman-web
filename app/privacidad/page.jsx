import config, { waUrl } from '@/site.config';
import Ficha from '@/components/Ficha';

const { brand, contact, wa } = config;
const VIGENCIA = '27 de noviembre de 2026';

export const metadata = {
  title: 'Política de privacidad',
  description: `Cómo ${brand.legalEntity} — ${brand.name}, ${brand.suffix} recopila y usa la información de contacto de profesionales de la salud y negocios.`,
  alternates: { canonical: '/privacidad' },
};

export default function Privacidad() {
  return (
    <section className="sec">
      <div className="wrap prose" style={{ maxWidth: 760 }}>
        <Ficha>Legal</Ficha>
        <h1>Política de privacidad</h1>
        <p className="lead" style={{ marginTop: 18 }}>
          {brand.legalEntity} — {brand.name}, {brand.suffix}. Vigente desde el {VIGENCIA}.
        </p>

        <h3>Qué información recopilamos</h3>
        <p>
          Cuando llenas un formulario en este sitio, en Facebook o en Instagram, o nos escribes
          por WhatsApp, recopilamos tu nombre, teléfono, email, rol profesional, especialidad,
          y el nombre y pueblo de tu clínica o negocio, además de lo que decidas contarnos sobre
          el servicio que te interesa.
        </p>

        <h3>Qué no recopilamos</h3>
        <p>
          No pedimos ni guardamos información de salud de pacientes. No incluyas nombres de
          pacientes, recetas ni diagnósticos en nuestros formularios o mensajes.
        </p>

        <h3>Para qué la usamos</h3>
        <p>
          Solo para contactarte sobre los servicios de consultoría que pediste: coordinar una
          llamada, enviarte información o una propuesta, y darte seguimiento.
        </p>

        <h3>Con quién la compartimos</h3>
        <p>
          No vendemos ni alquilamos tu información. Los formularios y mensajes pasan por las
          plataformas que usamos para recibirlos (Meta y WhatsApp), que tienen sus propias
          políticas de privacidad.
        </p>

        <h3>Cuánto tiempo la guardamos</h3>
        <p>
          Mientras exista una relación comercial o hasta que nos pidas borrarla.
        </p>

        <h3>Tus derechos</h3>
        <p>
          Puedes pedirnos ver, corregir o borrar tu información, o que dejemos de contactarte,
          escribiendo por WhatsApp al{' '}
          <a href={waUrl(wa.general)} target="_blank" rel="noopener noreferrer">
            {contact.whatsappDisplay}
          </a>
          . Te respondemos en un máximo de 10 días laborables.
        </p>

        <h3>Cambios a esta política</h3>
        <p>
          Si cambiamos esta política, publicaremos la versión nueva en esta misma página con
          su fecha de vigencia.
        </p>
      </div>
    </section>
  );
}
