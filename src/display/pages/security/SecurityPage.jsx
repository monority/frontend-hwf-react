import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const SecurityPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <section id="security-page-hero" aria-labelledby="security-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('securityPage.eyebrow')}</p>
                    <h1 id="security-page-title" className="extra-page__title">{t('securityPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('securityPage.subtitle')}</p>
                </div>
            </section>

            <section id="security-page-pillars" aria-labelledby="security-pillars-title">
                <div className="container extra-page__section-container">
                    <h2 id="security-pillars-title" className="extra-page__section-title">{t('securityPage.pillarsTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--3" role="list" aria-label={t('securityPage.pillarsLabel')}>
                        {['encryption', 'access', 'audit'].map((pillar) => (
                            <article key={pillar} role="listitem" className="extra-page__card">
                                <h3 className="extra-page__card-title">{t(`securityPage.pillars.${pillar}.title`)}</h3>
                                <p className="extra-page__card-text">{t(`securityPage.pillars.${pillar}.text`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="security-page-compliance" aria-labelledby="security-compliance-title">
                <div className="container extra-page__section-container">
                    <h2 id="security-compliance-title" className="extra-page__section-title">{t('securityPage.complianceTitle')}</h2>
                    <div className="extra-page__chips" aria-label={t('securityPage.complianceLabel')}>
                        <span>GDPR</span>
                        <span>SOC 2</span>
                        <span>ISO 27001</span>
                        <span>Data Processing Agreement</span>
                    </div>
                    <p className="extra-page__lead-text">{t('securityPage.complianceText')}</p>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default SecurityPage
