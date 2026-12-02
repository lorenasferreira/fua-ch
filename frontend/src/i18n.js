import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import de from './locales/de.json'
import fr from './locales/fr.json'

export const languages = [
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'fr', name: 'Français' },
]

const storageKey = 'fua-language'
const supportedLngs = languages.map(({ code }) => code)
let initialLanguage = 'en'

try {
  const saved = localStorage.getItem(storageKey)
  if (supportedLngs.includes(saved)) initialLanguage = saved
} catch {
  // The selector still works when the browser blocks storage.
}

function updateDocument(language) {
  document.documentElement.lang = language
  document.title = i18n.t('meta.title')
  document.querySelector('meta[name="description"]').content = i18n.t('meta.description')
  try {
    localStorage.setItem(storageKey, language)
  } catch {
    // Keep the active language for this visit.
  }
}

i18n.on('languageChanged', updateDocument)
i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, de: { translation: de }, fr: { translation: fr } },
  lng: initialLanguage,
  fallbackLng: 'en',
  supportedLngs,
  interpolation: { escapeValue: false },
})
