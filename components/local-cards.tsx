'use client'

import { MapPin } from 'lucide-react'
import { copy } from '../copy'

type Props = {
  onQuoteClick: () => void
}

export default function LocalCards({ onQuoteClick }: Props) {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-white/55">
            {copy.local.kicker}
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-white">
            {copy.local.title}
          </h2>
          <p className="mt-4 text-lg text-white/55 leading-relaxed">{copy.local.subtitle}</p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {copy.local.cards.map((c) => (
            <div key={c.city} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/55">
                  <MapPin size={14} />
                  {c.city}
                </div>
              </div>

              <div className="mt-3 text-sm text-white/55 leading-relaxed">{c.line}</div>

              <div className="mt-5 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/55"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onQuoteClick()}
                  className="w-full rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-fe-dark transition hover:bg-cyan-300"
                  aria-label={copy.local.quoteCta}
                >
                  {copy.local.quoteCta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
