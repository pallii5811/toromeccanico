type Props = {
  kicker?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
}

export default function SectionHeader({ kicker, title, subtitle, align = 'left', light }: Props) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : ''
  const titleColor = light ? 'text-white' : 'text-white'
  const subColor = light ? 'text-white/60' : 'text-white/55'

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {kicker && (
        <div className="flex items-center gap-3 mb-5">
          <div className="h-8 w-[3px] rounded-full bg-gradient-to-b from-cyan-400 to-cyan-400/20" />
          <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">{kicker}</span>
        </div>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.1] ${titleColor}`}>
        {title}
      </h2>
      {subtitle && <p className={`mt-4 text-base md:text-lg leading-relaxed ${subColor}`}>{subtitle}</p>}
    </div>
  )
}
