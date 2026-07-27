import { createContext, useContext, useMemo, useState } from 'react'
import mr from './translations'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'waypoint_language'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || 'en'
    } catch {
      return 'en'
    }
  })

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'mr' : 'en'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // ignore storage errors (e.g. private browsing)
      }
      return next
    })
  }

  const t = useMemo(() => {
    return (text) => {
      if (language === 'mr' && mr[text]) return mr[text]
      return text
    }
  }, [language])

  const value = useMemo(
    () => ({ language, isMarathi: language === 'mr', toggleLanguage, t }),
    [language, t]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
