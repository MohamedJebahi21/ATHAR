import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { Language } from '../types/heritage'
import { LANGUAGE_META, TRANSLATIONS, type Translations } from './translations'

interface LanguageContextValue {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  dir: 'ltr' | 'rtl'
  isRtl: boolean
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = 'discover-tunisia-lang-v2'

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null
      if (saved && saved in TRANSLATIONS) return saved
    } catch {
      // ignore storage errors
    }
    return 'ar'
  })

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore storage errors
    }
  }

  const dir = LANGUAGE_META[language].dir

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = dir
    document.title =
      language === 'ar'
        ? 'كنوز تونس 3D — اكتشف تونس · أطلس أثر للتراث والسياحة'
        : `${TRANSLATIONS[language].brand} — ${TRANSLATIONS[language].brandSubtitle}`
  }, [language, dir])

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
      dir,
      isRtl: dir === 'rtl',
    }),
    [language, dir]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
