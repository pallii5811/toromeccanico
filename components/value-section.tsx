'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import SectionHeader from './ui/section-header'

const values = [
  { label: 'Trasparenza', value: '100%' },
  { label: 'Qualità Tecnica', value: 'Premium' },
  { label: 'Sostenibilità', value: 'Certificata' },
]

export default function ValueSection() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyan-400/5 rounded-full blur-3xl" />

          <div className="grid lg:grid-cols-2 gap-10 p-8 md:p-12 lg:p-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeader
                kicker="Valore senza compromessi"
                title="Prezzi onesti e competitivi"
                subtitle="La nostra tecnologia ci permette di abbattere i costi operativi, offrendo un prezzo finale imbattibile senza sacrificare la qualità."
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col justify-center"
            >
              {values.map((v, i) => (
                <div
                  key={v.label}
                  className={`flex items-center justify-between py-5 ${i < values.length - 1 ? 'border-b border-white/8' : ''}`}
                >
                  <span className="text-white/60">{v.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-semibold text-white">{v.value}</span>
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400/15">
                      <Check size={14} className="text-cyan-400" />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
