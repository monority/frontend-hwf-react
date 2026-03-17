import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const ResourcesPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <section id="resources-page-hero" aria-labelledby="resources-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('resourcesPage.eyebrow')}</p>
                    <h1 id="resources-page-title" className="extra-page__title">{t('resourcesPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('resourcesPage.subtitle')}</p>
                </div>
            </section>

            <section id="resources-page-library" aria-labelledby="resources-library-title">
                <div className="container extra-page__section-container">
                    <h2 id="resources-library-title" className="extra-page__section-title">{t('resourcesPage.libraryTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--3" role="list" aria-label={t('resourcesPage.libraryLabel')}>
                        {['docs', 'playbooks', 'academy'].map((resource) => (
                            <article key={resource} role="listitem" className="extra-page__card">
                                <h3 className="extra-page__card-title">{t(`resourcesPage.library.${resource}.title`)}</h3>
                                <p className="extra-page__card-text">{t(`resourcesPage.library.${resource}.text`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ResourcesPage
