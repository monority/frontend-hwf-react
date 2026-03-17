import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const UseCasesPage = () => {
    const { t } = useTranslation()
    const useCases = ['support', 'sales', 'ops', 'marketing']

    return (
        <>
            <section id="use-cases-page-hero" aria-labelledby="use-cases-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('useCasesPage.eyebrow')}</p>
                    <h1 id="use-cases-page-title" className="extra-page__title">{t('useCasesPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('useCasesPage.subtitle')}</p>
                </div>
            </section>

            <section id="use-cases-page-list" aria-labelledby="use-cases-list-title">
                <div className="container extra-page__section-container">
                    <h2 id="use-cases-list-title" className="extra-page__section-title">{t('useCasesPage.listTitle')}</h2>
                    <div className="extra-page__stack" role="list" aria-label={t('useCasesPage.listLabel')}>
                        {useCases.map((key) => (
                            <article key={key} role="listitem" className="extra-page__case-card">
                                <div className="extra-page__case-top">
                                    <h3 className="extra-page__card-title">{t(`useCasesPage.items.${key}.title`)}</h3>
                                    <span className="extra-page__case-tag">{t(`useCasesPage.items.${key}.tag`)}</span>
                                </div>
                                <p className="extra-page__card-text">{t(`useCasesPage.items.${key}.context`)}</p>
                                <div className="extra-page__before-after">
                                    <p><strong>{t('useCasesPage.beforeLabel')}:</strong> {t(`useCasesPage.items.${key}.before`)}</p>
                                    <p><strong>{t('useCasesPage.afterLabel')}:</strong> {t(`useCasesPage.items.${key}.after`)}</p>
                                </div>
                                <div className="extra-page__chips">
                                    <span>{t(`useCasesPage.items.${key}.metric1`)}</span>
                                    <span>{t(`useCasesPage.items.${key}.metric2`)}</span>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default UseCasesPage
