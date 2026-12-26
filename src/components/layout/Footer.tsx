import React from 'react'
import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { LANGUAGE_META } from '../../i18n/translations'
import type { Language } from '../../types/heritage'

const LANG_KEYS: Language[] = ['ar', 'fr', 'en', 'de', 'it']

export const Footer: React.FC = () => {
  const { t, language, setLanguage } = useLanguage()
  const isAr = language === 'ar'

  return (
    <footer className="bg-navy-950 text-ivory-200 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-ivory-50/10 border border-white/15 flex items-center justify-center text-sand-light">
                <Compass className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold text-ivory-50">{t.brand}</div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-ivory-300/80">
                  {t.brandSubtitle}
                </div>
              </div>
            </Link>
            <p className="text-sm text-ivory-200/75 max-w-md leading-relaxed">
              {t.footer.tagline}
            </p>
            <p className="text-xs text-ivory-300/60 max-w-md leading-relaxed">
              {t.footer.accuracyNote}
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sand-light">
              {t.footer.explore}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/explore" className="text-ivory-200/80 hover:text-white transition-colors">
                  {t.nav.exploreMap}
                </Link>
              </li>
              <li>
                <Link to="/sites" className="text-ivory-200/80 hover:text-white transition-colors">
                  {t.nav.historicalSites}
                </Link>
              </li>
              <li>
                <Link to="/regions" className="text-ivory-200/80 hover:text-white transition-colors">
                  {t.nav.regions}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ivory-200/80 hover:text-white transition-colors">
                  {t.nav.aboutTunisia}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sand-light">
              {t.footer.heritage}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/sites/carthage" className="text-ivory-200/80 hover:text-white transition-colors">
                  {isAr ? 'قرطاج الأثرية' : 'Carthage'}
                </Link>
              </li>
              <li>
                <Link to="/sites/dougga" className="text-ivory-200/80 hover:text-white transition-colors">
                  {isAr ? 'دقّة (تيغّا)' : 'Dougga (Thugga)'}
                </Link>
              </li>
              <li>
                <Link to="/sites/el-jem-amphitheatre" className="text-ivory-200/80 hover:text-white transition-colors">
                  {isAr ? 'مدرّج قصر الجم' : 'El Jem Amphitheatre'}
                </Link>
              </li>
              <li>
                <Link to="/sites/great-mosque-kairouan" className="text-ivory-200/80 hover:text-white transition-colors">
                  {isAr ? 'جامع عقبة بن نافع بالقيروان' : 'Great Mosque of Kairouan'}
                </Link>
              </li>
              <li>
                <Link to="/sites/sidi-bou-said" className="text-ivory-200/80 hover:text-white transition-colors">
                  {isAr ? 'سيدي بوسعيد (يونسكو 2026)' : 'Sidi Bou Saïd (UNESCO 2026)'}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sand-light">
              {t.footer.languages}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {LANG_KEYS.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                    language === code
                      ? 'bg-ivory-50 text-navy-900 border-ivory-50'
                      : 'border-white/20 text-ivory-200 hover:bg-white/10'
                  }`}
                >
                  {LANGUAGE_META[code].native}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory-300/60">
          <span>{t.footer.rights}</span>
          <span className="font-mono">{t.footer.summaryLine}</span>
        </div>
      </div>
    </footer>
  )
}
