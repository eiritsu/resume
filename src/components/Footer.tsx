import { ArrowUp, ArrowUpRight, GitBranch, Mail } from 'lucide-react'
import { profileMeta } from '../data/resumeData'

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="py-12 bg-[var(--bg-page)]">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--border-rule)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[var(--accent-signal)]" />
              <span className="font-mono text-sm font-semibold tracking-[0.18em] uppercase text-[var(--text-primary)]">
                {profileMeta.monogram}
              </span>
            </div>
            <p className="font-mono text-xs text-[var(--text-muted)] mt-2">
              {profileMeta.rolePrimary} · {profileMeta.roleSecondary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
            <a
              href={`mailto:${profileMeta.email}`}
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-signal)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{profileMeta.email}</span>
            </a>

            <a
              href={profileMeta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-signal)] transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>{profileMeta.githubHandle}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <button
              onClick={scrollToTop}
              className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border-rule)] text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              aria-label="返回顶部"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 mono-meta text-[10px]">
          <span>© 2026 YOEIRITSU — SWISS EDITORIAL ARCHITECTURE DOSSIER</span>
          <span>OPEN SOURCE ECOSYSTEM × ENTERPRISE PRODUCTION INFRA</span>
        </div>
      </div>
    </footer>
  )
}
