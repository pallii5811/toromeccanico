'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { copy } from '../copy'
import { trackWhatsAppClick } from './tracking'

type Props = {
  city: string
  whatsappContext?: { date?: string; eventType?: string; packageName?: string }
}

export default function SafetySection({ city, whatsappContext }: Props) {
  const whatsappHref = useMemo(() => {
    const message = encodeURIComponent(
      copy.whatsappMessage({ city, date: whatsappContext?.date, eventType: whatsappContext?.eventType, packageName: whatsappContext?.packageName })
    )
    return `https://wa.me/${copy.contact.whatsapp.replace(/\D/g, '')}?text=${message}`
  }, [city, whatsappContext?.date, whatsappContext?.eventType, whatsappContext?.packageName])

  return (
    <section className="relative section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="accent-bar" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">{copy.safetyV2.kicker}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">{copy.safetyV2.title}</h2>
            <p className="mt-4 text-lg text-white/55 leading-relaxed">{copy.safetyV2.subtitle}</p>

            <div className="mt-8 space-y-3">
              {copy.safetyV2.checklist.map((c) => (
                <div key={c} className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <CheckCircle2 size={18} className="mt-0.5 text-cyan-400 shrink-0" />
                  <div className="text-sm text-white/65 leading-relaxed">{c}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 glass-card p-6">
              <div className="text-sm font-semibold text-white">{copy.safetyV2.alwaysTitle}</div>
              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                {copy.safetyV2.alwaysBullets.map((b) => (
                  <div key={b} className="flex gap-3">
                    <div className="mt-2 h-2 w-2 rounded-full bg-cyan-400 shrink-0" />
                    <div className="text-sm text-white/55 leading-relaxed">{b}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6"
            >
              <div className="text-sm font-semibold text-white">{copy.safetyV2.onSite.title}</div>
              <div className="mt-5 divide-y divide-white/8 overflow-hidden rounded-xl border border-white/10">
                {copy.safetyV2.onSite.items.map((it) => (
                  <div key={it.label} className="grid grid-cols-2 gap-3 px-4 py-3">
                    <div className="text-xs font-semibold text-white/45">{it.label}</div>
                    <div className="text-xs text-white/75">{it.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4">
                <div className="text-sm font-semibold text-white">{copy.safetyV2.meteoTitle}</div>
                <div className="mt-2 text-sm text-white/50 leading-relaxed">{copy.safetyV2.meteoText}</div>
              </div>

              <button
                type="button"
                onClick={() => { trackWhatsAppClick(city); window.open(whatsappHref, '_blank') }}
                className="btn-whatsapp w-full mt-6 inline-flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                {copy.safetyV2.microCta}
              </button>
              <div className="mt-2 text-xs text-white/35">{copy.safetyV2.microCtaNote}</div>
            </motion.div>
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {copy.safetyV2.trustStrip.map((t) => (
            <div key={t.title} className="glass-card p-5">
              <div className="text-sm font-semibold text-white">{t.title}</div>
              <div className="mt-2 text-sm text-white/50 leading-relaxed">{t.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
