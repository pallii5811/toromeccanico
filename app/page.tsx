import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { attrazioni } from '../data/attrazioni'
import { BASE_URL, ZONE, faqSchema, jsonLd, organizzazioneSchema, sitoSchema, telefonoE164, whatsappHref } from '../lib/seo'
import { copy } from '../copy'
import { SiteFooter, SiteHeader } from '../components/site-chrome'

const TITOLO = 'Noleggio Giostre, Gonfiabili e Toro Meccanico a Milano | FuturoEventi'
const DESCRIZIONE =
  'Noleggio giostre, gonfiabili, toro meccanico e attrazioni per eventi a Milano e in tutta la Lombardia: aziende, Comuni, sagre e feste private. Montaggio incluso, preventivo in 60 secondi.'

export const metadata: Metadata = {
  title: { absolute: TITOLO },
  description: DESCRIZIONE,
  alternates: { canonical: `${BASE_URL}/` },
  openGraph: {
    title: TITOLO,
    description: DESCRIZIONE,
    url: `${BASE_URL}/`,
    siteName: 'FuturoEventi',
    locale: 'it_IT',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITOLO, description: DESCRIZIONE },
}

const FAQ = [
  {
    domanda: 'Quali attrazioni si possono noleggiare da FuturoEventi?',
    risposta:
      'Toro meccanico e Last Man Standing, mini toro per bambini, carosello, giostra a catene, autoscontro, albero di Natale gigante, scivolo gonfiabile, Wipeout, calcio saponato, jumping, surf meccanico, pungiball, soccer dart, pesca delle anatre, carretto dei dolci e gazebo 4×4.',
  },
  {
    domanda: 'In quali zone lavorate?',
    risposta: `In tutta la Lombardia: ${ZONE.join(', ')}. Fuori regione su richiesta, con preventivo dedicato.`,
  },
  {
    domanda: 'Quanto costa noleggiare un’attrazione?',
    risposta:
      'Il toro meccanico parte da 400 € (pacchetto Standard, 4 ore, operatore incluso) e da 600 € il pacchetto Pro da 5 ore. Per le altre attrazioni il prezzo dipende da data, durata e distanza: ti rispondiamo con il prezzo esatto, di solito entro 10-30 minuti.',
  },
  {
    domanda: 'Montaggio e trasporto sono inclusi?',
    risposta:
      'Sì: portiamo l’attrazione in location, la montiamo, mettiamo in sicurezza l’area e a fine evento smontiamo e lasciamo lo spazio in ordine.',
  },
  {
    domanda: 'Lavorate con aziende e Comuni?',
    risposta:
      'Sì. Per le aziende emettiamo fattura e ci coordiniamo con location ed event manager; per Comuni, Pro Loco e sagre ti supportiamo con la documentazione necessaria in base al contesto.',
  },
  {
    domanda: 'Con quanto anticipo bisogna prenotare?',
    risposta:
      'Per i weekend e per il periodo di Natale conviene muoversi presto. Scrivici città e data su WhatsApp e ti diciamo subito se è disponibile.',
  },
]

const EVENTI = [
  { titolo: 'Eventi aziendali e team building', testo: 'Toro meccanico, Wipeout, calcio saponato e pungiball per sfide tra colleghi, con classifiche e premi. Fattura per l’azienda.' },
  { titolo: 'Comuni, Pro Loco e sagre', testo: 'Carosello, giostra a catene, autoscontro e jumping per riempire la piazza, con gestione ordinata del pubblico.' },
  { titolo: 'Natale in piazza e centri commerciali', testo: 'Albero di Natale gigante, carosello e pesca delle anatre per un villaggio di Natale completo, con un solo fornitore.' },
  { titolo: 'Feste private, compleanni e matrimoni', testo: 'Mini toro, scivolo gonfiabile, carretto dei dolci e gazebo per feste in giardino, in villa o in location.' },
]

export default function HomePage() {
  const testoWa = 'Ciao FuturoEventi, vorrei noleggiare un’attrazione per un evento.\n\nCittà:\nData:\nTipo evento:\n\nMi dite disponibilità e prezzo?'

  const elenco = {
    '@type': 'ItemList',
    name: 'Attrazioni a noleggio FuturoEventi',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Toro meccanico', url: `${BASE_URL}/toro-meccanico` },
      ...attrazioni.map((a, i) => ({ '@type': 'ListItem', position: i + 2, name: a.nome, url: `${BASE_URL}/noleggio/${a.slug}` })),
    ],
  }

  const grafo = [
    organizzazioneSchema(),
    sitoSchema(),
    {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/`,
      url: `${BASE_URL}/`,
      name: TITOLO,
      description: DESCRIZIONE,
      inLanguage: 'it-IT',
      isPartOf: { '@id': `${BASE_URL}/#sito` },
      about: { '@id': `${BASE_URL}/#organizzazione` },
    },
    elenco,
    faqSchema(FAQ),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(grafo)} />
      <SiteHeader testoWhatsapp={testoWa} />
      <main className="min-h-screen bg-fe-dark">
        <section className="section-padding">
          <div className="container-custom grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">Milano e tutta la Lombardia</span>
              <h1 className="mt-3 text-4xl md:text-6xl font-bold text-white font-display leading-tight">
                Noleggio giostre, gonfiabili e toro meccanico per eventi
              </h1>
              <p className="mt-6 text-lg text-white/65 leading-relaxed">
                FuturoEventi noleggia attrazioni per eventi aziendali, Comuni, sagre e feste private in tutta la Lombardia.
                Le portiamo in location, le montiamo, mettiamo in sicurezza l’area e a fine evento smontiamo noi.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappHref(testoWa)} target="_blank" rel="noopener" className="btn-whatsapp">Chiedi disponibilità su WhatsApp</a>
                <a href={`tel:${telefonoE164}`} className="btn-secondary">Chiama {copy.contact.phone}</a>
              </div>
              <p className="mt-3 text-sm text-white/45">Rispondiamo con disponibilità e prezzo, di solito entro 10-30 minuti.</p>
            </div>
            <Link href="/toro-meccanico" className="group block rounded-3xl border border-cyan-400/30 bg-white/[0.05] p-6 hover:bg-white/[0.08]">
              <div className="relative aspect-[4/3]">
                <Image src="/catalog/toro-meccanico.png" alt="Noleggio toro meccanico per eventi a Milano - FuturoEventi" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
              </div>
              <h2 className="mt-4 text-2xl font-bold text-white font-display">Toro meccanico e Last Man Standing</h2>
              <p className="mt-2 text-white/60">L’attrazione più richiesta: da €400 con operatore, montaggio e smontaggio inclusi.</p>
              <span className="mt-3 inline-block text-cyan-300 group-hover:underline">Prezzi e pacchetti del toro meccanico →</span>
            </Link>
          </div>
        </section>

        <section id="attrazioni" className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">Tutte le attrazioni a noleggio</h2>
            <p className="mt-3 text-white/55">Ogni attrazione ha la sua scheda con eventi adatti, domande frequenti e richiesta di disponibilità.</p>
            <ul className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {attrazioni.map((a) => (
                <li key={a.slug}>
                  <Link href={`/noleggio/${a.slug}`} className="group block rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-cyan-400/25 hover:bg-white/[0.06]">
                    <div className="relative aspect-[3/4]">
                      <Image src={a.immagine} alt={`Noleggio ${a.nome} - FuturoEventi`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-contain p-3" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-white">Noleggio {a.nome.toLowerCase()}</h3>
                      <span className="text-xs text-white/45">{a.categoria}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">Attrazioni per ogni tipo di evento</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {EVENTI.map((e) => (
                <div key={e.titolo} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <h3 className="text-xl font-bold text-white">{e.titolo}</h3>
                  <p className="mt-2 text-white/65 leading-relaxed">{e.testo}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">Zone servite in Lombardia</h2>
            <p className="mt-4 text-white/65 leading-relaxed max-w-3xl">
              Portiamo le nostre attrazioni a {ZONE.join(', ')}: dal centro di Milano all’hinterland (Monza, Rho, Sesto San Giovanni),
              dalle ville sul Lago di Como alle piazze della Bergamasca e del Bresciano. Fuori regione su richiesta, con preventivo dedicato.
            </p>
          </div>
        </section>

        <section id="domande" className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">Domande frequenti sul noleggio di giostre e attrazioni</h2>
            <div className="mt-8 space-y-4">
              {FAQ.map((q) => (
                <div key={q.domanda} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-semibold text-white">{q.domanda}</h3>
                  <p className="mt-2 text-white/65 leading-relaxed">{q.risposta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom rounded-3xl border border-cyan-400/20 bg-white/[0.04] p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white font-display">Vuoi sapere se è libero per la tua data?</h2>
            <p className="mt-3 text-white/60">Scrivici città, data e tipo di evento: ti rispondiamo con disponibilità e prezzo.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={whatsappHref(testoWa)} target="_blank" rel="noopener" className="btn-whatsapp">Scrivi su WhatsApp</a>
              <a href={`mailto:${copy.contact.email}`} className="btn-secondary">{copy.contact.email}</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
