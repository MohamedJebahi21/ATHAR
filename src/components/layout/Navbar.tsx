import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Compass, Globe, Menu, X } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { LANGUAGE_META } from '../../i18n/translations'
import type { Language } from '../../types/heritage'
import { cn } from '../../lib/utils'

const LANG_KEYS: Language[] = ['ar', 'fr', 'en', 'de', 'it']

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const solid = scrolled || !isHome

  const navItems = [
    { to: '/atlas', label: t.nav.atlas3d },
    { to: '/explore', label: t.nav.exploreMap },
    { to: '/sites', label: t.nav.historicalSites },
    { to: '/regions', label: t.nav.regions },
    { to: '/about', label: t.nav.aboutTunisia },
  ]

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-[1000] transition-all duration-300',
        solid
          ? 'bg-ivory-50/95 backdrop-blur-md border-b border-navy-900/10 shadow-card'
          : 'bg-gradient-to-b from-navy-950/75 via-navy-950/35 to-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <span
            className={cn(
              'w-9 h-9 rounded-xl flex items-center justify-center transition-colors shadow-sm',
              solid ? 'bg-navy-900 text-sand-light' : 'bg-ivory-50/15 text-ivory-50 border border-white/25 backdrop-blur-sm'
            )}
          >
            <Compass className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </span>
          <div className="flex flex-col leading-tight">
            <span
              className={cn(
                'font-display text-lg font-semibold tracking-tight',
                solid ? 'text-navy-900' : 'text-ivory-50'
              )}
            >
              {t.brand}
            </span>
            <span
              className={cn(
                'text-[10px] font-medium tracking-[0.08em] uppercase',
                solid ? 'text-navy-600' : 'text-ivory-200/85'
              )}
            >
              {t.brandSubtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'px-3.5 py-2 rounded-full text-sm font-medium transition-all',
                  solid
                    ? isActive
                      ? 'bg-navy-900 text-ivory-50'
                      : 'text-navy-800 hover:bg-ivory-200/80'
                    : isActive
                    ? 'bg-white/20 text-white backdrop-blur-sm'
                    : 'text-ivory-100 hover:bg-white/15'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors',
                solid
                  ? 'bg-ivory-100 border-navy-900/12 text-navy-900 hover:bg-ivory-200'
                  : 'bg-white/15 border-white/25 text-ivory-50 hover:bg-white/25 backdrop-blur-sm'
              )}
              aria-label="Select language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{LANGUAGE_META[language].label}</span>
              <ChevronDown className="w-3 h-3 opacity-75" />
            </button>
            {langOpen && (
              <div className="absolute end-0 mt-2 w-40 rounded-xl bg-ivory-50 border border-navy-900/12 shadow-elevated py-1.5 overflow-hidden z-[1100]">
                {LANG_KEYS.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setLanguage(code)
                      setLangOpen(false)
                    }}
                    className={cn(
                      'w-full px-3.5 py-2 text-start text-xs font-medium flex items-center justify-between transition-colors',
                      language === code
                        ? 'bg-med-tint text-med-deep font-semibold'
                        : 'text-navy-800 hover:bg-ivory-100'
                    )}
                  >
                    <span>{LANGUAGE_META[code].native}</span>
                    <span className="text-[10px] font-mono text-navy-600">{LANGUAGE_META[code].label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={cn(
              'md:hidden p-2 rounded-xl transition-colors',
              solid ? 'text-navy-900 hover:bg-ivory-200' : 'text-ivory-50 hover:bg-white/15'
            )}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-ivory-50 border-b border-navy-900/10 shadow-elevated px-4 py-4 space-y-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors',
                  isActive ? 'bg-navy-900 text-ivory-50' : 'text-navy-800 hover:bg-ivory-200/70'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
