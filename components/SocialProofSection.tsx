'use client'

import { motion } from 'framer-motion'
import { Quote, ShieldCheck } from 'lucide-react'
import { copy } from '../copy'

export default function SocialProofSection() {
  return (
    <section className="relative section-padding">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="accent-bar" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">{copy.socialProofV2.kicker}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white font-display">
              {copy.socialProofV2.title}
            </h2>
            <p className="mt-4 text-lg text-white/55 leading-relaxed">{copy.socialProofV2.subtitle}</p>

            <div className="mt-8 glass-card p-6">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                  <ShieldCheck size={18} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{copy.socialProofV2.logosKicker}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {copy.socialProofV2.logos.map((l: string) => (
                      <span key={l} className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/65">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 text-xs text-white/35">{copy.socialProofV2.note}</div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4">
              {copy.socialProofV2.featured.map((t, idx) => (
                <motion.div
                  key={`${t.name}-${t.company}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-cyan-400/20 transition-all duration-500"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <Quote size={18} className="text-cyan-400/60" />
                  </div>
                  <div className="mt-4 text-sm text-white/60 leading-relaxed">{t.text}</div>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="mt-1 text-xs text-white/40">{t.role} · {t.company}</div>
                    </div>
                    <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      5.0/5
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
