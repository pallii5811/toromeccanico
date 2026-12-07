import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { attrazioni, trovaAttrazione } from '../../../data/attrazioni'
import { BASE_URL, ZONE, briciole, faqSchema, jsonLd, organizzazioneSchema, sitoSchema, telefonoE164, whatsappHref } from '../../../lib/seo'
import { copy } from '../../../copy'
import { SiteFooter, SiteHeader } from '../../../components/site-chrome'

type Props = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return attrazioni.map((a) => ({ slug: a.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const a = trovaAttrazione(params.slug)
  if (!a) return {}
  const url = `${BASE_URL}/noleggio/${a.slug}`
  return {
    title: { absolute: a.titolo },
    description: a.descrizione,
    alternates: { canonical: url },
    openGraph: {
      title: a.titolo,
      description: a.descrizione,
      url,
      siteName: 'FuturoEventi',
      locale: 'it_IT',
      type: 'website',
      images: [{ url: a.immagine, alt: `Noleggio ${a.nome} - FuturoEventi` }],
    },
    twitter: { card: 'summary_large_image', title: a.titolo, description: a.descrizione, images: [a.immagine] },
  }
}

export default function PaginaAttrazione({ params }: Props) {
  const a = trovaAttrazione(params.slug)
  if (!a) notFound()

  const url = `${BASE_URL}/noleggio/${a.slug}`
  const testoWa = `Ciao FuturoEventi, vorrei noleggiare: ${a.nome}.\n\nCittà:\nData:\nTipo evento:\n\nMi dite disponibilità e prezzo?`
  const altre = attrazioni.filter((x) => x.slug !== a.slug && x.categoria === a.categoria).concat(attrazioni.filter((x) => x.slug !== a.slug && x.categoria !== a.categoria)).slice(0, 6)

  const servizio = {
    '@type': 'Service',
    '@id': `${url}#servizio`,
    name: `Noleggio ${a.nome}`,
    serviceType: `Noleggio ${a.nome.toLowerCase()} per eventi`,
    description: a.descrizione,
    url,
    image: `${BASE_URL}${a.immagine}`,
    category: a.categoria,
    provider: { '@id': `${BASE_URL}/#organizzazione` },
    areaServed: ZONE.map((name) => ({ '@type': 'AdministrativeArea', name })),
    audience: { '@type': 'Audience', audienceType: a.perChi.join(', ') },
  }

  const grafo = [
    organizzazioneSchema(),
    sitoSchema(),
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: a.titolo,
      description: a.descrizione,
      inLanguage: 'it-IT',
      isPartOf: { '@id': `${BASE_URL}/#sito` },
      primaryImageOfPage: `${BASE_URL}${a.immagine}`,
      mainEntity: { '@id': `${url}#servizio` },
    },
    servizio,
    briciole([
      { nome: 'Home', url: `${BASE_URL}/` },
      { nome: 'Attrazioni a noleggio', url: `${BASE_URL}/#attrazioni` },
      { nome: a.nome, url },
    ]),
    faqSchema(a.faq),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(grafo)} />
      <SiteHeader testoWhatsapp={testoWa} />
      <main className="min-h-screen bg-fe-dark">
        <section className="section-padding">
          <div className="container-custom">
            <nav aria-label="Percorso" className="text-sm text-white/45">
              <ol className="flex flex-wrap gap-2">
                <li><Link href="/" className="hover:text-white">Home</Link> /</li>
                <li><Link href="/#attrazioni" className="hover:text-white">Attrazioni</Link> /</li>
                <li aria-current="page" className="text-white/70">{a.nome}</li>
              </ol>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">{a.categoria}</span>
                <h1 className="mt-3 text-3xl md:text-5xl font-bold text-white font-display leading-tight">{a.h1}</h1>
                {a.intro.map((p) => (
                  <p key={p} className="mt-5 text-lg text-white/65 leading-relaxed">{p}</p>
                ))}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={whatsappHref(testoWa)} target="_blank" rel="noopener" className="btn-whatsapp">Chiedi disponibilità su WhatsApp</a>
                  <a href={`tel:${telefonoE164}`} className="btn-secondary">Chiama {copy.contact.phone}</a>
                </div>
                <p className="mt-3 text-sm text-white/45">Rispondiamo con disponibilità e prezzo, di solito entro 10-30 minuti.</p>
              </div>
              <div className="relative aspect-square rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
                <Image src={a.immagine} alt={`Noleggio ${a.nome} per eventi in Lombardia - FuturoEventi`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-6" />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-bold text-white font-display">Per quali eventi è adatto</h2>
              <ul className="mt-4 space-y-2 text-white/65">
                {a.perChi.map((x) => <li key={x}>• {x}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h2 className="text-xl font-bold text-white font-display">Perché sceglierlo</h2>
              <ul className="mt-4 space-y-2 text-white/65">
                {a.puntiForti.map((x) => <li key={x}>• {x}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold text-white font-display">Come funziona il noleggio</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-4 text-white/65">
              <li className="rounded-2xl border border-white/10 p-5"><strong className="text-white">1. Richiesta.</strong> Ci scrivi città, data e tipo di evento.</li>
              <li className="rounded-2xl border border-white/10 p-5"><strong className="text-white">2. Preventivo.</strong> Ti confermiamo disponibilità, spazio necessario e prezzo.</li>
              <li className="rounded-2xl border border-white/10 p-5"><strong className="text-white">3. Montaggio.</strong> Arriviamo in location, montiamo e mettiamo in sicurezza l’area.</li>
              <li className="rounded-2xl border border-white/10 p-5"><strong className="text-white">4. Smontaggio.</strong> A fine evento smontiamo e lasciamo lo spazio in ordine.</li>
            </ol>
            <p className="mt-6 text-white/55">
              Zone servite: {ZONE.join(', ')}. Fuori regione su richiesta. Per aziende emettiamo fattura.
            </p>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold text-white font-display">Domande frequenti sul noleggio {a.nome.toLowerCase()}</h2>
            <div className="mt-6 space-y-4">
              {a.faq.map((q) => (
                <div key={q.domanda} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-semibold text-white">{q.domanda}</h3>
                  <p className="mt-2 text-white/65 leading-relaxed">{q.risposta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold text-white font-display">Altre attrazioni da abbinare</h2>
            <ul className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
              <li>
                <Link href="/toro-meccanico" className="block rounded-2xl border border-cyan-400/30 bg-white/[0.05] p-5 hover:bg-white/[0.08]">
                  <span className="font-semibold text-white">Toro meccanico</span>
                  <span className="block text-sm text-cyan-300 mt-1">da €400, operatore incluso</span>
                </Link>
              </li>
              {altre.map((x) => (
                <li key={x.slug}>
                  <Link href={`/noleggio/${x.slug}`} className="block rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:bg-white/[0.06]">
                    <span className="font-semibold text-white">{x.nome}</span>
                    <span className="block text-sm text-white/45 mt-1">{x.categoria}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
