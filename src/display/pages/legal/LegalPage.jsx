import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const LegalPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <section id="legal-page-hero" aria-labelledby="legal-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('legalPage.eyebrow')}</p>
                    <h1 id="legal-page-title" className="extra-page__title">{t('legalPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('legalPage.subtitle')}</p>
                </div>
            </section>

            <section id="legal-page-docs" aria-labelledby="legal-docs-title">
                <div className="container extra-page__section-container">
                    <h2 id="legal-docs-title" className="extra-page__section-title">{t('legalPage.docsTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--3" role="list" aria-label={t('legalPage.docsLabel')}>
                        {['terms', 'privacy', 'cookies'].map((doc) => (
                            <article key={doc} role="listitem" className="extra-page__card">
                                <h3 className="extra-page__card-title">{t(`legalPage.docs.${doc}.title`)}</h3>
                                <p className="extra-page__card-text">{t(`legalPage.docs.${doc}.text`)}</p>
                            </article>
                        ))}
                    </div>
                    <p className="extra-page__lead-text">{t('legalPage.updated')}</p>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default LegalPage
