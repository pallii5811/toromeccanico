'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import { copy } from '../copy'
import SectionHeader from './ui/section-header'

type Props = {
  onQuoteClick: () => void
  onPackageSelect?: (packageName: string) => void
}

export default function PackagesSection({ onQuoteClick, onPackageSelect }: Props) {
  const [openOption, setOpenOption] = useState<string | null>(null)

  const optionDetails = useMemo(() => {
    const list = copy.packages.optionsDetails ?? []
    return new Map(list.map((o) => [o.label, o.description]))
  }, [])

  return (
    <section id="packages" className="relative section-padding overflow-hidden">
      <div className="container-custom relative z-10">
        <SectionHeader
          kicker={copy.packages.kicker}
          title={copy.packages.title}
          subtitle={copy.packages.subtitle}
        />

        <div className="mt-12 grid lg:grid-cols-3 gap-5">
          {copy.packages.plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={
                'relative rounded-2xl border p-7 transition-all duration-500 ' +
                (p.highlight
                  ? 'border-cyan-400/30 bg-white/[0.06] shadow-[0_0_60px_-15px_rgba(34,211,238,0.25)] scale-[1.02]'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]')
              }
            >
              {p.highlight && (
                <div className="absolute -top-3 left-6">
                  <span className="rounded-full bg-cyan-400 px-3 py-1 text-[11px] font-bold text-fe-dark uppercase tracking-wide">
                    {copy.packages.highlightBadge}
                  </span>
                </div>
              )}

              <div className="text-xs font-semibold tracking-wider text-white/40 uppercase">{p.name}</div>
              <div className="mt-3 text-4xl font-bold text-white font-display">{p.priceFrom}</div>
              <div className="mt-2 text-sm text-white/50">{p.durationLine}</div>

              <ul className="mt-6 space-y-3">
                {p.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-cyan-400" />
                    <span className="text-sm text-white/60 leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => { onPackageSelect?.(p.name); onQuoteClick() }}
                className={
                  'mt-7 w-full rounded-xl px-4 py-3.5 text-sm font-semibold transition ' +
                  (p.highlight
                    ? 'bg-cyan-400 text-fe-dark hover:bg-cyan-300 shadow-[0_0_30px_-5px_rgba(34,211,238,0.5)]'
                    : 'border border-white/15 bg-white/5 text-white hover:bg-white/10')
                }
              >
                {copy.packages.quoteCta}
              </button>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-sm text-white/40 leading-relaxed max-w-3xl">{copy.packages.pricingNote}</p>

        {/* Options */}
        <div className="mt-10 glass-card p-6">
          <div className="text-sm font-semibold text-white">{copy.packages.optionsTitle}</div>
          <p className="mt-1 text-sm text-white/45">{copy.packages.optionsSubtitle}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {copy.packages.options.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOpenOption((prev) => (prev === o ? null : o))}
                className={
                  'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ' +
                  (openOption === o
                    ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
                    : 'border-white/10 bg-white/5 text-white/55 hover:text-white/75')
                }
              >
                {o}
                <ChevronDown size={12} className={openOption === o ? 'rotate-180 transition' : 'transition'} />
              </button>
            ))}
          </div>
          {openOption && optionDetails.get(openOption) && (
            <p className="mt-4 text-sm text-white/55 rounded-xl bg-white/[0.03] border border-white/8 px-4 py-3">
              {optionDetails.get(openOption)}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
