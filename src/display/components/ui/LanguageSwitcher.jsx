import React from 'react'
import { useTranslation } from 'react-i18next'

const LanguageSwitcher = ({ className = '' }) => {
    const { i18n, t } = useTranslation()
    const activeLang = i18n.resolvedLanguage?.slice(0, 2) === 'fr' ? 'fr' : 'en'

    return (
        <div className={`lang-switch ${className}`.trim()} role="group" aria-label={t('global.languageSwitchLabel')}>
            <button
                type="button"
                className={`lang-switch__btn ${activeLang === 'en' ? 'is-active' : ''}`}
                onClick={() => i18n.changeLanguage('en')}
                aria-pressed={activeLang === 'en'}
            >
                EN
            </button>
            <button
                type="button"
                className={`lang-switch__btn ${activeLang === 'fr' ? 'is-active' : ''}`}
                onClick={() => i18n.changeLanguage('fr')}
                aria-pressed={activeLang === 'fr'}
            >
                FR
            </button>
        </div>
    )
}

export default LanguageSwitcher
