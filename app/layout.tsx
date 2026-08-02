import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://futuroeventi.it'),
  title: 'Noleggio Toro Meccanico Milano e Lombardia | Prezzi da 400€ - FuturoEventi',
  description:
    'Noleggio Toro Meccanico Milano, giostre, gonfiabili e pungiball per eventi. Operatore incluso, assicurazione RC. Serviamo Milano, Bergamo, Brescia, Como. Preventivo in 1 minuto.',
  keywords:
    'noleggio giostre Milano, toro meccanico Milano, noleggio toro meccanico Milano, giostre Bergamo noleggio, noleggio gonfiabili Milano, giostre natalizie Milano, noleggio pista di pattinaggio Milano, noleggio giostre, giostre per eventi, noleggio pungiball, pungiball, noleggio catering, giostre natalizie, pista di pattinaggio, noleggio pista di pattinaggio, bando per pista di pattinaggio, noleggio gonfiabili, gonfiabili per eventi, gonfiabili sportivi, noleggio giostre natalizie, noleggio carosello, noleggio giostra antica, giostra antica, giostra a cavalli, noleggio giostra a cavalli, giostre scenografiche, eventi Milano, toro meccanico Como, toro meccanico Bergamo, last man standing, noleggio toro meccanico eventi, toro meccanico eventi aziendali',
  alternates: {
    canonical: '/toro-meccanico',
  },
  openGraph: {
    title: 'Noleggio Toro Meccanico Milano e Lombardia | Prezzi da 400€ - FuturoEventi',
    description:
      'Noleggio toro meccanico professionale a Milano, Como e Bergamo. Servizio completo con operatore e assicurazione.',
    url: 'https://futuroeventi.it/toro-meccanico',
    siteName: 'FuturoEventi',
    locale: 'it_IT',
    type: 'website',
    images: [
      {
        url: '/catalog/toro-meccanico.png',
        width: 1200,
        height: 630,
        alt: 'Toro Meccanico FuturoEventi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Noleggio Toro Meccanico Milano e Lombardia | Prezzi da 400€ - FuturoEventi',
    description:
      'Noleggio toro meccanico professionale a Milano, Como e Bergamo. Operatore incluso, assicurazione completa.',
    images: ['/catalog/toro-meccanico.png'],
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <head>
        <link rel="icon" href="/icon" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Syne:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
