import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import enCommon from './locales/en/common.json'
import frCommon from './locales/fr/common.json'

const STORAGE_KEY = 'site-language'
const SUPPORTED_LANGUAGES = ['en', 'fr']

const normalizeLanguage = (value) => {
    if (!value || typeof value !== 'string') return 'en'
    if (SUPPORTED_LANGUAGES.includes(value)) return value

    const short = value.slice(0, 2).toLowerCase()
    if (SUPPORTED_LANGUAGES.includes(short)) return short

    return 'en'
}

const getStoredLanguage = () => {
    try {
        return normalizeLanguage(window.localStorage.getItem(STORAGE_KEY))
    } catch {
        return null
    }
}

const getBrowserLanguage = () => {
    if (typeof navigator === 'undefined') return 'en'
    return normalizeLanguage(navigator.language)
}

const initialLanguage = getStoredLanguage() || getBrowserLanguage()

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: enCommon },
        fr: { translation: frCommon },
    },
    lng: initialLanguage,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES,
    interpolation: {
        escapeValue: false,
    },
})

if (typeof document !== 'undefined') {
    document.documentElement.lang = initialLanguage
}

i18n.on('languageChanged', (language) => {
    if (typeof document !== 'undefined') {
        document.documentElement.lang = language
    }

    try {
        window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
        // Ignore storage write failures.
    }
})

export default i18n
