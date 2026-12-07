import type { Metadata } from 'next'
import ToroMeccanicoLanding from '../../components/toro-meccanico-landing'
import { copy } from '../../copy'
import { briciole, jsonLd, organizzazioneSchema, sitoSchema } from '../../lib/seo'

export const metadata: Metadata = {
  title: copy.seo.title,
  description: copy.seo.description,
  alternates: {
    canonical: 'https://futuroeventi.it/toro-meccanico',
  },
  openGraph: {
    title: copy.seo.title,
    description: copy.seo.description,
    url: 'https://futuroeventi.it/toro-meccanico',
    siteName: 'FuturoEventi',
    locale: 'it_IT',
    type: 'website',
    images: [
      {
        url: '/hero/futuroeventi-hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Toro Meccanico FuturoEventi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.seo.title,
    description: copy.seo.description,
    images: ['/hero/futuroeventi-hero.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function ToroMeccanicoPage() {
  const baseUrl = 'https://futuroeventi.it'

  const areaServed = [
    'Milano',
    'Monza',
    'Brescia',
    'Bergamo',
    'Como',
    'Lecco',
    'Varese',
    'Lodi',
    'Pavia',
    'Cremona',
    'Sondrio',
  ].map((name) => ({
    '@type': 'AdministrativeArea',
    name,
  }))

  const offerCatalog = {
    '@type': 'OfferCatalog',
    name: 'Pacchetti Toro Meccanico FuturoEventi',
    itemListElement: copy.packages.plans.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: (p.priceFrom || '').replace(/[^0-9]/g, '') || undefined,
      priceCurrency: 'EUR',
      url: `${baseUrl}/toro-meccanico#packages`,
      availability: 'https://schema.org/InStock',
      description: p.durationLine,
    })),
  }

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: copy.faq.questions.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  }

  const serviceSchema = {
    '@type': 'Service',
    '@id': `${baseUrl}/toro-meccanico#servizio`,
    name: 'Noleggio Toro Meccanico e Last Man Standing Lombardia',
    url: `${baseUrl}/toro-meccanico`,
    image: `${baseUrl}/catalog/toro-meccanico.png`,
    areaServed,
    provider: { '@id': `${baseUrl}/#organizzazione` },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: 400,
      highPrice: 600,
      priceCurrency: 'EUR',
      offerCount: 2,
    },
    hasOfferCatalog: offerCatalog,
    serviceType: [
      'Noleggio toro meccanico',
      'Noleggio toro meccanico Milano',
      'Noleggio last man standing',
      'Noleggio giostre',
      'Noleggio giostre Milano',
      'Noleggio gonfiabili',
      'Noleggio gonfiabili Milano',
      'Noleggio pungiball',
      'Noleggio carosello',
      'Noleggio giostra a cavalli',
      'Giostre natalizie',
      'Noleggio pista di pattinaggio',
      'Attrazioni per eventi',
      'Eventi Milano',
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          organizzazioneSchema(),
          sitoSchema(),
          serviceSchema,
          faqSchema,
          briciole([
            { nome: 'Home', url: `${baseUrl}/` },
            { nome: 'Noleggio toro meccanico', url: `${baseUrl}/toro-meccanico` },
          ]),
        ])}
      />
      <ToroMeccanicoLanding />
    </>
  )
}
