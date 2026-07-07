'use client'

import { useMemo } from 'react'
import { MessageCircle } from 'lucide-react'
import { copy } from '../copy'
import { trackWhatsAppClick } from './tracking'

type Props = {
  city: string
  whatsappContext?: { date?: string; eventType?: string; packageName?: string }
}

const navLinks = [
  { href: '#toro-meccanico', label: 'Toro Meccanico' },
  { href: '#catalogo', label: 'Catalogo' },
  { href: '#packages', label: 'Prezzi' },
  { href: '#faq', label: 'FAQ' },
]

export default function TopBar({ city, whatsappContext }: Props) {
  const whatsappHref = useMemo(() => {
    const message = encodeURIComponent(
      copy.whatsappMessage({
        city,
        date: whatsappContext?.date,
        eventType: whatsappContext?.eventType,
        packageName: whatsappContext?.packageName,
      })
    )
    const phone = copy.contact.whatsapp.replace(/\D/g, '')
    return `https://wa.me/${phone}?text=${message}`
  }, [city, whatsappContext?.date, whatsappContext?.eventType, whatsappContext?.packageName])

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#030712]/80 backdrop-blur-xl">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#" className="group inline-flex items-center gap-3" aria-label="FuturoEventi">
            <div className="text-lg font-bold tracking-tight font-display">
              <span className="text-gradient">FUTURO EVENTI</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm text-white/50 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => { trackWhatsAppClick(city); window.open(whatsappHref, '_blank') }}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_30px_-8px_rgba(16,185,129,0.6)] transition hover:bg-emerald-400"
            aria-label="Scrivi su WhatsApp"
          >
            <MessageCircle size={18} />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>
        </div>
      </div>
    </header>
  )
}
