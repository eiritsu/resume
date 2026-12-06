import { useState, useEffect, useCallback } from 'react'
import { Menu, X, Sun, Moon, Printer, ArrowUpRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profileMeta } from '../data/resumeData'

const navItems = [
  { id: 'perspective', num: '01', label: '架构主张' },
  { id: 'opensource', num: '02', label: '开源项目' },
  { id: 'enterprise', num: '03', label: '企业项目' },
  { id: 'experience', num: '04', label: '工作履历' },
  { id: 'capabilities', num: '05', label: '能力矩阵' },
]

export function Navigation() {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('perspective')

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    )
    navItems.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68
      window.scrollTo({ top, behavior: 'smooth' })
    }
    setMobileOpen(false)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
        isScrolled
          ? 'bg-[var(--bg-page)]/95 backdrop-blur-md border-[var(--border-rule)] py-3'
          : 'bg-[var(--bg-page)]/80 backdrop-blur-sm border-transparent py-4'
      }`}
    >
      <nav className="editorial-container flex items-center justify-between gap-4" aria-label="主导航">
        {/* Masthead Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex items-center gap-2.5 group"
        >
          <span className="inline-block w-2.5 h-2.5 bg-[var(--accent-signal)] shrink-0" />
          <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--text-primary)]">
            {profileMeta.monogram}
          </span>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] text-[var(--text-muted)]">
            // DOSSIER 2026
          </span>
        </a>

        {/* Center Editorial Index */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const active = activeId === item.id
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`group flex items-baseline gap-1.5 text-xs transition-colors pb-0.5 border-b ${
                  active
                    ? 'border-[var(--accent-signal)] text-[var(--text-primary)] font-semibold'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="font-mono text-[10px] text-[var(--accent-signal)]">{item.num}</span>
                <span className="tracking-wide">{item.label}</span>
              </button>
            )
          })}
        </div>

        {/* Right Utility Actions */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-rule)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] font-mono text-[10px] tracking-[0.14em] uppercase transition-colors"
            aria-label="切换纸感/暗墨主题"
          >
            {theme === 'light' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
            <span>{theme === 'light' ? 'INK' : 'PAPER'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-rule)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] font-mono text-[10px] tracking-[0.14em] uppercase transition-colors"
            aria-label="打印或导出 PDF"
          >
            <Printer className="w-3 h-3" />
            <span>PRINT</span>
          </button>

          <a
            href={`mailto:${profileMeta.email}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent-signal)] hover:text-white font-mono text-[10px] tracking-[0.14em] uppercase transition-colors"
          >
            <span>CONTACT</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 border border-[var(--border-rule)] text-[var(--text-primary)]"
            aria-label="切换主题"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 border border-[var(--border-rule)] text-[var(--text-primary)]"
            aria-label="菜单"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-rule)] bg-[var(--bg-page)] px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full flex items-center justify-between py-2 border-b border-[var(--border-rule)] text-left text-sm"
            >
              <span className="text-[var(--text-primary)] font-medium">{item.label}</span>
              <span className="font-mono text-xs text-[var(--accent-signal)]">{item.num}</span>
            </button>
          ))}
          <a
            href={`mailto:${profileMeta.email}`}
            className="block pt-2 font-mono text-xs text-[var(--text-secondary)]"
          >
            {profileMeta.email}
          </a>
        </div>
      )}
    </header>
  )
}
