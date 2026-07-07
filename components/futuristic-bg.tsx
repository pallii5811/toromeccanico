'use client'

export default function FuturisticBg({ variant = 'default' }: { variant?: 'default' | 'subtle' }) {
  const opacity = variant === 'subtle' ? 'opacity-40' : 'opacity-100'

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${opacity}`} aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(34,211,238,0.12),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_90%_50%,rgba(167,139,250,0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_10%_80%,rgba(34,211,238,0.06),transparent)]" />

      {/* Perspective grid floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[45%]"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgba(34,211,238,0.03) 100%)',
          maskImage: 'linear-gradient(to bottom, transparent, black 40%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            transform: 'perspective(500px) rotateX(60deg)',
            transformOrigin: 'center bottom',
          }}
        />
      </div>

      {/* Wireframe ferris wheel - left */}
      <svg className="absolute left-[4%] top-[12%] w-32 h-32 md:w-48 md:h-48 text-cyan-400/20" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.3" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="50"
            x2={50 + 40 * Math.cos((deg * Math.PI) / 180)}
            y2={50 + 40 * Math.sin((deg * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="0.3"
          />
        ))}
        <line x1="50" y1="90" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Wireframe carousel - right */}
      <svg className="absolute right-[4%] top-[10%] w-28 h-28 md:w-40 md:h-40 text-violet-400/15" viewBox="0 0 100 100" fill="none">
        <polygon points="50,15 80,45 50,75 20,45" stroke="currentColor" strokeWidth="0.5" />
        <line x1="50" y1="15" x2="50" y2="5" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="50" cy="45" r="8" stroke="currentColor" strokeWidth="0.3" />
        {[0, 120, 240].map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="45"
            x2={50 + 25 * Math.cos((deg * Math.PI) / 180)}
            y2={45 + 25 * Math.sin((deg * Math.PI) / 180)}
            stroke="currentColor"
            strokeWidth="0.3"
          />
        ))}
      </svg>

      {/* Floating cubes */}
      <div className="absolute bottom-[18%] left-[8%] w-8 h-8 border border-cyan-400/20 rotate-45 bg-cyan-400/5 backdrop-blur-sm" />
      <div className="absolute bottom-[25%] right-[12%] w-6 h-6 border border-violet-400/15 rotate-12 bg-violet-400/5" />
      <div className="absolute top-[35%] right-[20%] w-4 h-4 border border-cyan-400/10 rotate-[30deg]" />

      <div className="absolute inset-0 fe-grain opacity-[0.18]" />
    </div>
  )
}
