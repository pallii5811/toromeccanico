'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Sparkles, ArrowRight } from 'lucide-react'
import { copy } from '../copy'
import { trackWhatsAppClick } from './tracking'
import FuturisticBg from './futuristic-bg'

interface FinalCTAProps {
  city: string
  onQuoteClick: () => void
  whatsappContext?: { date?: string; eventType?: string; packageName?: string }
}

export default function FinalCTA({ city, onQuoteClick, whatsappContext }: FinalCTAProps) {
  const handleWhatsAppClick = () => {
    trackWhatsAppClick(city)
    const message = encodeURIComponent(
      copy.whatsappMessage({
        city,
        date: whatsappContext?.date,
        eventType: whatsappContext?.eventType,
        packageName: whatsappContext?.packageName,
      })
    )
    window.open(`https://wa.me/${copy.contact.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank')
  }

  return (
    <section className="relative section-padding overflow-hidden">
      <FuturisticBg variant="subtle" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden text-center py-16 md:py-20 px-6"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-400/8 rounded-full blur-3xl" />

          <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight">
            Sei pronto per il futuro?
          </h2>
          <p className="mt-4 text-lg text-white/55 max-w-xl mx-auto">
            {copy.finalCta.subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="btn-whatsapp inline-flex items-center justify-center gap-2 text-lg"
            >
              <MessageCircle size={22} />
              {copy.finalCta.cta.whatsapp}
            </button>
            <button
              type="button"
              onClick={onQuoteClick}
              className="btn-secondary inline-flex items-center justify-center gap-2 text-lg"
            >
              <Sparkles size={20} className="text-cyan-400" />
              {copy.finalCta.cta.quote}
            </button>
          </div>

          <a
            href="https://futuroeventi.it"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-8 py-3.5 text-base font-bold text-fe-dark shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)] transition hover:bg-cyan-300 hover:shadow-[0_0_50px_-8px_rgba(34,211,238,0.8)]"
          >
            FUTUROEVENTI.IT
            <ArrowRight size={18} />
          </a>

          <div className="mt-6 inline-flex items-center gap-2 text-sm text-emerald-400/80">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {copy.finalCta.softCountdown}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
