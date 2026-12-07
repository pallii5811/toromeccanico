'use client'

import { useCallback, useState } from 'react'
import Image from 'next/image'
import { copy } from '../copy'
import Hero from './hero'
import TopBar from './top-bar'
import StickyCTA from './sticky-cta'
import ToroSpotlight from './toro-spotlight'
import CatalogSection from './catalog-section'
import TechSection from './tech-section'
import PortfolioSection from './portfolio-section'
import ValueSection from './value-section'
import QuoteFormSection, { focusQuoteForm } from './quote-form-section'
import PackagesSection from './packages-section'
import WhyItWorksSection from './WhyItWorksSection'
import SocialProofSection from './SocialProofSection'
import HowItWorksStepper from './HowItWorksStepper'
import SafetySection from './SafetySection'
import FAQAccordion from './faq-accordion'
import FinalCTA from './cta-section'
import LocalCards from './local-cards'

export default function ToroMeccanicoLanding() {
  const [city, setCity] = useState(copy.cities[0]?.value ?? 'Milano')
  const [packageName, setPackageName] = useState<string | undefined>(undefined)
  const [quoteContext, setQuoteContext] = useState<{ date?: string; eventType?: string }>({})

  const onQuoteClick = useCallback(() => {
    focusQuoteForm()
  }, [])

  const whatsappCtx = {
    date: quoteContext.date,
    eventType: quoteContext.eventType,
    packageName,
  }

  return (
    <main className="min-h-screen bg-fe-dark">
      <TopBar city={city} whatsappContext={whatsappCtx} />

      <Hero
        city={city}
        onCityChange={setCity}
        onQuoteClick={onQuoteClick}
        whatsappContext={whatsappCtx}
      />

      {/* Toro Meccanico centrale con prezzi — requisito cliente */}
      <ToroSpotlight city={city} onQuoteClick={onQuoteClick} whatsappContext={whatsappCtx} />

      <div className="fe-divider" />

      <CatalogSection />

      <div className="fe-divider" />

      <TechSection />

      <ValueSection />

      <PortfolioSection />

      <WhyItWorksSection onQuoteClick={onQuoteClick} />

      <QuoteFormSection
        city={city}
        onCityChange={setCity}
        packageName={packageName}
        onContextChange={setQuoteContext}
      />

      <PackagesSection onQuoteClick={onQuoteClick} onPackageSelect={setPackageName} />

      <SocialProofSection />

      <HowItWorksStepper onQuoteClick={onQuoteClick} />

      {/* Gallery */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex items-center gap-3 mb-5">
            <div className="accent-bar" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">Gallery</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-display">{copy.gallery.title}</h2>
          <p className="mt-3 text-white/50">{copy.gallery.subtitle}</p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
            {copy.gallery.images.map((img) => (
              <div key={img.src} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] aspect-[4/5] hover:border-cyan-400/20 transition-all duration-500">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SafetySection city={city} whatsappContext={whatsappCtx} />

      <FAQAccordion city={city} whatsappContext={whatsappCtx} />

      <LocalCards onQuoteClick={onQuoteClick} />

      <FinalCTA city={city} onQuoteClick={onQuoteClick} whatsappContext={whatsappCtx} />

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-10">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/35">
          <div className="font-display font-bold text-gradient">FUTURO EVENTI</div>
          <div>
            <a href={`tel:+${copy.contact.phone.replace(/\D/g, '')}`} className="hover:text-white">{copy.contact.phone}</a>
            {' · '}
            <a href={`mailto:${copy.contact.email}`} className="hover:text-white">{copy.contact.email}</a>
            {' · '}
            <a href="/#attrazioni" className="hover:text-white">Tutte le attrazioni</a>
          </div>
          <div>© {new Date().getFullYear()} FuturoEventi · Tutti i diritti riservati</div>
        </div>
      </footer>

      <StickyCTA city={city} onQuoteClick={onQuoteClick} whatsappContext={whatsappCtx} />
    </main>
  )
}
