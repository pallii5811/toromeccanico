'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Camera, Sparkles, Target, Users, Zap } from 'lucide-react'
import Image from 'next/image'
import { copy } from '../copy'

type Props = {
  onQuoteClick: () => void
}

const iconFor = (key: string) => {
  switch (key) {
    case 'zap':
      return <Zap size={18} aria-hidden="true" />
    case 'users':
      return <Users size={18} aria-hidden="true" />
    case 'camera':
      return <Camera size={18} aria-hidden="true" />
    case 'target':
      return <Target size={18} aria-hidden="true" />
    default:
      return <Sparkles size={18} aria-hidden="true" />
  }
}

export default function WhyItWorksSection({ onQuoteClick }: Props) {
  return (
    <section className="relative section-padding">
      <div className="fe-divider absolute inset-x-0 top-0" />
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="accent-bar" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">{copy.whyItWorksV2.kicker}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
              {copy.whyItWorksV2.title}
            </h2>
            <p className="mt-4 text-lg text-white/55 leading-relaxed">{copy.whyItWorksV2.subtitle}</p>

            <div className="mt-8 space-y-3">
              {copy.whyItWorksV2.trustBullets.map((b: string) => (
                <div key={b} className="flex gap-3">
                  <div className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />
                  <div className="text-sm text-white/65 leading-relaxed">{b}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">
              {copy.whyItWorksV2.features.map((f: (typeof copy.whyItWorksV2.features)[number], idx: number) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={
                    'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur transition ' +
                    'hover:-translate-y-1 hover:border-cyan-400/20 hover:shadow-[0_0_40px_-15px_rgba(34,211,238,0.2)]'
                  }
                >
                  <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-br from-cyan-400/5 via-transparent to-violet-400/5" />

                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-cyan-300">
                        {f.badge}
                      </div>
                      <div className="mt-4 flex items-center gap-3 text-white">
                        <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cyan-400">
                          {iconFor(f.icon)}
                        </div>
                        <div className="text-base font-semibold">{f.title}</div>
                      </div>
                    </div>
                  </div>

                  <div className="relative mt-3 text-sm text-white/55 leading-relaxed">{f.description}</div>
                  {f.note && <div className="relative mt-3 text-xs text-white/40">{f.note}</div>}
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
                {copy.whyItWorksV2.mediaRail.map((m: (typeof copy.whyItWorksV2.mediaRail)[number]) => (
                  <div
                    key={m.label}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_0_40px_-15px_rgba(34,211,238,0.2)]"
                  >
                    <div className="relative aspect-[4/5] w-full">
                      <Image src={m.src} alt={m.label} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                      <div className="pointer-events-none absolute inset-0 opacity-15 transition group-hover:opacity-100 bg-[radial-gradient(circle_at_18%_22%,rgba(34,211,238,0.22),transparent_48%),radial-gradient(circle_at_72%_32%,rgba(167,139,250,0.18),transparent_52%)]" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                        {m.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-fe-dark shadow-[0_0_30px_-5px_rgba(34,211,238,0.5)] transition hover:bg-cyan-300"
                aria-label={copy.whyItWorksV2.microCta}
              >
                {copy.whyItWorksV2.microCta}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <div className="mt-3 text-xs text-white/40">{copy.whyItWorksV2.microCtaNote}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="fe-divider absolute inset-x-0 bottom-0" />
    </section>
  )
}
