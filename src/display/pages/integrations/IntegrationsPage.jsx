import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const IntegrationsPage = () => {
    const { t } = useTranslation()
    const categories = ['crm', 'support', 'workspace', 'data']

    return (
        <>
            <section id="integrations-page-hero" aria-labelledby="integrations-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('integrationsPage.eyebrow')}</p>
                    <h1 id="integrations-page-title" className="extra-page__title">{t('integrationsPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('integrationsPage.subtitle')}</p>
                </div>
            </section>

            <section id="integrations-page-categories" aria-labelledby="integrations-categories-title">
                <div className="container extra-page__section-container">
                    <h2 id="integrations-categories-title" className="extra-page__section-title">{t('integrationsPage.categoriesTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--4" role="list" aria-label={t('integrationsPage.categoriesLabel')}>
                        {categories.map((category) => (
                            <article key={category} role="listitem" className="extra-page__card">
                                <h3 className="extra-page__card-title">{t(`integrationsPage.categories.${category}.title`)}</h3>
                                <p className="extra-page__card-text">{t(`integrationsPage.categories.${category}.text`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="integrations-page-status" aria-labelledby="integrations-status-title">
                <div className="container extra-page__section-container">
                    <h2 id="integrations-status-title" className="extra-page__section-title">{t('integrationsPage.statusTitle')}</h2>
                    <div className="extra-page__table-wrap">
                        <table className="extra-page__table" aria-label={t('integrationsPage.statusLabel')}>
                            <thead>
                                <tr>
                                    <th>{t('integrationsPage.table.integration')}</th>
                                    <th>{t('integrationsPage.table.category')}</th>
                                    <th>{t('integrationsPage.table.status')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {['hubspot', 'salesforce', 'zendesk', 'notion', 'slack', 'snowflake'].map((tool) => (
                                    <tr key={tool}>
                                        <td>{t(`integrationsPage.tableRows.${tool}.name`)}</td>
                                        <td>{t(`integrationsPage.tableRows.${tool}.category`)}</td>
                                        <td>{t(`integrationsPage.tableRows.${tool}.status`)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default IntegrationsPage
