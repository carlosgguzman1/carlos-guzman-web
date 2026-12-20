/* ══════════════════════════════════════════════════════════════════
   TIPOGRAFÍA
   Titulares: Archivo (variable, se usa estrecha y pesada, como la
   etiqueta de un frasco). Texto: Source Serif 4, como una receta
   impresa. Las dos viven en app/fonts/, no dependen de Google.
   ══════════════════════════════════════════════════════════════════ */
import localFont from 'next/font/local';
import config, { T } from '@/site.config';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FloatWA from '@/components/FloatWA';
import ScrollProgress from '@/components/ScrollProgress';
import MetaPixel from '@/components/MetaPixel';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const display = localFont({
  src: './fonts/archivo-latin-wdth-normal.woff2',
  weight: '100 900',
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: './fonts/source-serif-4-latin-opsz-normal.woff2',
  weight: '200 900',
  variable: '--font-body',
  display: 'swap',
});

const { brand, contact } = config;

export const metadata = {
  metadataBase: new URL(brand.domain),
  title: {
    default: config.seo.titulo,
    template: `%s — ${brand.name}, ${brand.suffix}`,
  },
  description: config.seo.descripcion,
  authors: [{ name: `${brand.name}, ${brand.suffix}` }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  openGraph: {
    type: 'website',
    locale: brand.locale,
    siteName: `${brand.name}, ${brand.suffix}`,
    url: brand.domain,
    images: ['/portada.jpg'],
  },
  twitter: { card: 'summary_large_image', images: ['/portada.jpg'] },
};

export const viewport = {
  themeColor: T.paper,
};

const cssVars = {
  '--paper': T.paper,
  '--paper2': T.paper2,
  '--white': T.white,
  '--ink': T.ink,
  '--slate': T.slate,
  '--line': T.line,
  '--primary': T.primary,
  '--primary-deep': T.primaryDeep,
  '--soft': T.soft,
  '--bright': T.bright,
  '--accent': T.accent,
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: brand.name,
  honorificSuffix: brand.suffix,
  jobTitle: brand.role,
  description: config.seo.descripcion,
  url: brand.domain,
  telephone: `+${contact.whatsapp}`,
  knowsLanguage: ['es', 'en'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: contact.city.split(',')[0],
    addressRegion: contact.region,
    addressCountry: 'US',
  },
  worksFor: {
    '@type': 'Organization',
    name: brand.legalEntity,
    url: brand.domain,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang={brand.lang} className={`${display.variable} ${body.variable}`}>
      <body style={cssVars}>
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a className="skip" href="#main">Saltar al contenido</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <FloatWA />
        <MetaPixel />
        <Analytics />
      </body>
    </html>
  );
}
