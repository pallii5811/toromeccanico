import Link from 'next/link'
import { copy } from '../copy'
import { attrazioni } from '../data/attrazioni'
import { ZONE, telefonoE164, whatsappHref } from '../lib/seo'

export function SiteHeader({ testoWhatsapp }: { testoWhatsapp: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#030712]/80 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="text-lg font-bold tracking-tight font-display" aria-label="FuturoEventi, home">
            <span className="text-gradient">FUTURO EVENTI</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Menu principale">
            <Link href="/toro-meccanico" className="px-3.5 py-2 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5">Toro Meccanico</Link>
            <Link href="/#attrazioni" className="px-3.5 py-2 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5">Attrazioni</Link>
            <Link href="/toro-meccanico#packages" className="px-3.5 py-2 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5">Prezzi</Link>
            <Link href="/#domande" className="px-3.5 py-2 text-sm text-white/60 hover:text-white rounded-lg hover:bg-white/5">Domande</Link>
          </nav>
          <a
            href={whatsappHref(testoWhatsapp)}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] py-12 text-sm text-white/50">
      <div className="container-custom grid gap-10 md:grid-cols-3">
        <div>
          <div className="font-display font-bold text-gradient text-lg">FUTURO EVENTI</div>
          <p className="mt-3 leading-relaxed">
            Noleggio toro meccanico, giostre, gonfiabili e attrazioni per eventi in Lombardia.
          </p>
          <p className="mt-3">
            Telefono e WhatsApp: <a className="text-white/80 hover:text-white" href={`tel:${telefonoE164}`}>{copy.contact.phone}</a>
            <br />
            Email: <a className="text-white/80 hover:text-white" href={`mailto:${copy.contact.email}`}>{copy.contact.email}</a>
          </p>
        </div>
        <nav aria-label="Attrazioni a noleggio">
          <div className="font-semibold text-white/80">Attrazioni a noleggio</div>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
            <li><Link className="hover:text-white" href="/toro-meccanico">Toro meccanico</Link></li>
            {attrazioni.map((a) => (
              <li key={a.slug}><Link className="hover:text-white" href={`/noleggio/${a.slug}`}>{a.nome}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <div className="font-semibold text-white/80">Zone servite</div>
          <p className="mt-3 leading-relaxed">{ZONE.join(' · ')}. Fuori regione su richiesta.</p>
          <p className="mt-6 text-white/35">© {new Date().getFullYear()} FuturoEventi · Tutti i diritti riservati</p>
        </div>
      </div>
    </footer>
  )
}
