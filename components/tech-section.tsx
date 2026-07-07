'use client'

import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'
import SectionHeader from './ui/section-header'

const specs = [
  { label: 'Risparmio energetico', value: '90%' },
  { label: 'Riduzione rumore', value: '-60dB' },
  { label: 'Efficienza motore', value: 'A++' },
]

export default function TechSection() {
  return (
    <section id="tecnologia" className="relative section-padding overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader
              kicker="Tecnologia Inverter"
              title="90% di risparmio energetico"
              subtitle="Utilizziamo motori a inverter di ultima generazione. Meno rumore, meno calore, massimo rispetto per l'ambiente."
            />

            <div className="mt-8 space-y-4">
              {[
                'Motori silenziosi per eventi in centro città',
                'Consumo ridotto del 90% rispetto ai motori tradizionali',
                'Minore impatto termico e ambientale',
                'Affidabilità superiore e manutenzione ridotta',
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15">
                    <Check size={12} className="text-cyan-400" />
                  </div>
                  <span className="text-sm text-white/65 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400/15 to-violet-500/10 rounded-3xl blur-2xl" />

            <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 border border-cyan-400/20">
                  <Zap size={28} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-500 font-display">
                    90%
                  </div>
                  <div className="text-sm text-white/50 mt-1">Risparmio Energetico</div>
                </div>
              </div>

              <div className="space-y-0">
                {specs.map((s, i) => (
                  <div
                    key={s.label}
                    className={`flex items-center justify-between py-4 ${i < specs.length - 1 ? 'border-b border-white/8' : ''}`}
                  >
                    <span className="text-sm text-white/60">{s.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{s.value}</span>
                      <Check size={14} className="text-cyan-400" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-cyan-400/5 border border-cyan-400/15 p-4">
                <p className="text-xs text-white/50 leading-relaxed">
                  Tecnologia green certificata per eventi sostenibili. Ideale per comuni, aziende e location sensibili al rumore.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
