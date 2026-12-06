import { ArrowDownRight, ArrowUpRight, GitBranch } from 'lucide-react'
import { profileMeta } from '../data/resumeData'

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section id="top" className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 swiss-grid-bg border-b border-[var(--border-rule)]">
      <div className="editorial-container">
        {/* Main 12-Column Swiss Exhibition Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 8 Columns: Display Typography & Thesis */}
          <div className="lg:col-span-8">
            <h1 className="font-serif text-6xl sm:text-7xl md:text-[5.5rem] leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)] mb-5">
              {profileMeta.monogram}
            </h1>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-7">
              <span className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--accent-signal)]">
                {profileMeta.rolePrimary}
              </span>
              <span className="text-sm font-mono text-[var(--text-muted)]">/</span>
              <span className="text-lg sm:text-xl font-medium text-[var(--text-primary)]">
                {profileMeta.roleSecondary}
              </span>
            </div>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-[1.75] max-w-2xl mb-9">
              {profileMeta.tagline}
            </p>

            {/* Clean Typographic CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollTo('opensource')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent-signal)] hover:text-white text-xs font-mono tracking-[0.14em] uppercase transition-colors"
              >
                <span>01 开源项目</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => scrollTo('enterprise')}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-page)] text-xs font-mono tracking-[0.14em] uppercase transition-colors"
              >
                <span>02 企业内项目</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={profileMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 border border-[var(--border-rule)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] text-xs font-mono transition-colors"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>{profileMeta.githubHandle}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right 4 Columns: Exhibition Index Plate */}
          <div className="lg:col-span-4 border-t-2 border-[var(--border-strong)] bg-[var(--bg-plate)] border-x border-b border-x-[var(--border-rule)] border-b-[var(--border-rule)]">
            <div className="px-5 py-3 border-b border-[var(--border-rule)] flex items-center justify-between">
              <span className="mono-meta text-[10px]">SYSTEM TELEMETRY</span>
              <span className="font-mono text-[10px] text-[var(--accent-signal)]">PROD SPEC</span>
            </div>
            <div className="divide-y divide-[var(--border-rule)]">
              {profileMeta.stats.map((stat) => (
                <div key={stat.code} className="px-5 py-4 flex items-baseline justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
                      {stat.code}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-1">
                      {stat.label}
                    </div>
                  </div>
                  <div className="font-mono text-xl sm:text-2xl font-semibold tracking-tight text-[var(--text-primary)] tabular-nums shrink-0">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
