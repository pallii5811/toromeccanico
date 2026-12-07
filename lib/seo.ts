import { copy } from '../copy'

export const BASE_URL = 'https://futuroeventi.it'

// Zone servite: le stesse dei pacchetti in copy.ts (Pro arriva anche a Piacenza).
export const ZONE = ['Milano', 'Monza e Brianza', 'Bergamo', 'Brescia', 'Como', 'Lecco', 'Varese', 'Lodi', 'Pavia', 'Cremona', 'Sondrio']

export const telefonoE164 = '+' + copy.contact.phone.replace(/\D/g, '')

export function whatsappHref(testo: string) {
  return `https://wa.me/${copy.contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(testo)}`
}

// Attività che lavora a domicilio del cliente: niente indirizzo inventato,
// solo le zone servite (Google lo accetta per le attività di servizio).
export function organizzazioneSchema() {
  return {
    '@type': 'EntertainmentBusiness',
    '@id': `${BASE_URL}/#organizzazione`,
    name: 'FuturoEventi',
    url: `${BASE_URL}/`,
    logo: `${BASE_URL}/icon`,
    image: `${BASE_URL}/hero/futuroeventi-hero.jpg`,
    telephone: telefonoE164,
    email: copy.contact.email,
    priceRange: '€€',
    description:
      'Noleggio di toro meccanico, giostre, gonfiabili e attrazioni per eventi aziendali, feste private, sagre e Comuni in Lombardia. Trasporto, montaggio e smontaggio a cura di FuturoEventi.',
    areaServed: ZONE.map((name) => ({ '@type': 'AdministrativeArea', name })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: telefonoE164,
      contactType: 'customer service',
      availableLanguage: ['Italian'],
      areaServed: 'IT',
    },
  }
}

export function sitoSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#sito`,
    url: `${BASE_URL}/`,
    name: 'FuturoEventi',
    inLanguage: 'it-IT',
    publisher: { '@id': `${BASE_URL}/#organizzazione` },
  }
}

export function briciole(items: { nome: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: it.url,
    })),
  }
}

export function faqSchema(faq: { domanda: string; risposta: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((q) => ({
      '@type': 'Question',
      name: q.domanda,
      acceptedAnswer: { '@type': 'Answer', text: q.risposta },
    })),
  }
}

// I dati strutturati vanno nell'HTML che arriva dal server: i lettori delle AI
// (GPTBot, ClaudeBot, PerplexityBot) non eseguono JavaScript.
export function jsonLd(grafo: object[]) {
  return { __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }) }
}
