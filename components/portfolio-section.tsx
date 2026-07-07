'use client'

import { motion } from 'framer-motion'
import SectionHeader from './ui/section-header'

const portfolio = [
  {
    title: 'Eurovision 2022',
    subtitle: 'Il palcoscenico mondiale',
    description:
      'Abbiamo partecipato alla produzione di uno degli eventi più iconici dell\'anno, portando la nostra competenza tecnica su scala internazionale.',
    gradient: 'from-blue-600/30 via-purple-600/20 to-pink-500/20',
    accent: 'cyan',
  },
]

const collaborations = [
  { name: 'Ghali', role: 'Special Setups' },
  { name: 'Fedez', role: 'Event Production' },
  { name: 'Achille Lauro', role: 'Scenic Design' },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative section-padding overflow-hidden">
      <div className="container-custom relative z-10">
        <SectionHeader
          kicker="Portfolio"
          title="I grandi nomi ci scelgono"
          subtitle="Partner tecnici per artisti e produzioni che non accettano compromessi."
          align="center"
        />

        {/* Eurovision feature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 relative rounded-2xl border border-white/10 overflow-hidden"
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${portfolio[0].gradient}`} />
          <div className="absolute inset-0 bg-[#030712]/60" />

          <div className="relative grid lg:grid-cols-2 min-h-[320px]">
            <div className="relative h-64 lg:h-auto overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#030712]/80 lg:bg-gradient-to-r lg:from-transparent lg:to-[#030712]" />
            </div>

            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-[3px] rounded-full bg-cyan-400" />
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">{portfolio[0].title}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white font-display">{portfolio[0].subtitle}</h3>
              <p className="mt-4 text-white/60 leading-relaxed">{portfolio[0].description}</p>
              <p className="mt-6 text-sm text-cyan-400/80 italic">
                FuturoEventi: dove la visione diventa realtà.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Collaborations */}
        <div className="mt-12">
          <div className="flex items-center gap-3 mb-8 justify-center">
            <div className="h-8 w-[3px] rounded-full bg-cyan-400" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">Collaborazioni di prestigio</span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {collaborations.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center transition-all duration-500 hover:border-cyan-400/25 hover:bg-white/[0.06] hover:shadow-[0_0_40px_-15px_rgba(34,211,238,0.2)]"
              >
                <div className="text-2xl md:text-3xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors">
                  {c.name}
                </div>
                <div className="mt-2 text-sm text-white/45">{c.role}</div>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-white/40 italic">
            Partner tecnici per artisti che non accettano compromessi.
          </p>
        </div>
      </div>
    </section>
  )
}
