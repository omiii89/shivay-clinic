'use client'

import { useEffect, useRef, useState } from 'react'
import { Globe } from 'lucide-react'

declare global {
  interface Window {
    google?: {
      translate: {
        TranslateElement: new (
          options: {
            pageLanguage: string
            includedLanguages?: string
            autoDisplay?: boolean
            layout?: number
          },
          elementId: string,
        ) => void
      }
    }
    googleTranslateElementInit?: () => void
  }
}

const LANGUAGES: { code: string; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'pa', label: 'ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'ur', label: 'اردو (Urdu)' },
  { code: 'ar', label: 'العربية (Arabic)' },
  { code: 'fr', label: 'Français (French)' },
  { code: 'es', label: 'Español (Spanish)' },
  { code: 'de', label: 'Deutsch (German)' },
  { code: 'zh-CN', label: '中文 (Chinese)' },
  { code: 'ru', label: 'Русский (Russian)' },
  { code: 'ja', label: '日本語 (Japanese)' },
]

function getCurrentLang(): string {
  if (typeof document === 'undefined') return 'en'
  const match = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/)
  return match ? decodeURIComponent(match[1]) : 'en'
}

function setGoogleTranslateCookie(lang: string): void {
  // Clear all existing googtrans cookies
  document.cookie = 'googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 UTC;'
  
  // Set new cookie if not English
  if (lang !== 'en') {
    document.cookie = `googtrans=/en/${lang};path=/;max-age=31536000`
  }
}

function applyTranslation(lang: string): void {
  console.log('[v0] Applying translation to:', lang)
  
  // Method 1: Use Google Translate API if available
  if (window.google?.translate) {
    try {
      window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          autoDisplay: false,
        },
        'google_translate_element',
      )
    } catch (e) {
      console.log('[v0] Could not reinitialize via API')
    }
  }
  
  // Method 2: Set cookie and reload (fallback)
  setGoogleTranslateCookie(lang)
  window.location.reload()
}

export function LanguageSwitcher() {
  const [lang, setLang] = useState('en')
  const initialized = useRef(false)

  useEffect(() => {
    setLang(getCurrentLang())

    if (initialized.current) return
    initialized.current = true

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate) return
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: LANGUAGES.map((l) => l.code).join(','),
          autoDisplay: false,
        },
        'google_translate_element',
      )
    }

    if (!document.getElementById('google-translate-script')) {
      const script = document.createElement('script')
      script.id = 'google-translate-script'
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value
    setLang(next)
    applyTranslation(next)
  }

  return (
    <div className="relative">
      {/* Hidden element required by the Google Translate API */}
      <div id="google_translate_element" className="sr-only" aria-hidden="true" />

      <label className="relative flex items-center gap-1.5">
        <span className="sr-only">Select language</span>
        <Globe
          className="pointer-events-none absolute left-2.5 h-4 w-4 text-muted-foreground"
          aria-hidden="true"
        />
        <select
          value={lang}
          onChange={handleChange}
          className="notranslate h-9 w-9 cursor-pointer appearance-none rounded-md border border-border bg-background py-1.5 pl-8 pr-1 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring sm:w-auto sm:pr-7 lg:w-auto lg:pr-7"
          translate="no"
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-2 hidden h-4 w-4 text-muted-foreground sm:block"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </label>
    </div>
  )
}
