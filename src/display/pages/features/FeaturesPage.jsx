import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Footer from '../../components/ui/display/Footer'

const FeaturesPage = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    const featureKeys = ['orchestration', 'matching', 'quality', 'analytics', 'automation', 'security']
    const workflowKeys = ['brief', 'assemble', 'deliver']

    return (
        <>
            <section id="features-page-hero" aria-labelledby="features-page-title">
                <div className="container features-page__hero-container">
                    <p className="features-page__eyebrow">{t('featuresPage.eyebrow')}</p>
                    <h1 id="features-page-title" className="features-page__title">
                        {t('featuresPage.title')}
                    </h1>
                    <p className="features-page__subtitle">{t('featuresPage.subtitle')}</p>
                    <div className="features-page__actions">
                        <Button variant="primary" size="lg" onClick={() => navigate('/contact?intent=start')}>
                            {t('featuresPage.primaryCta')}
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate('/demo?utm_source=website&utm_medium=cta&utm_campaign=features_demo')}>
                            {t('featuresPage.secondaryCta')}
                        </Button>
                    </div>
                </div>
            </section>

            <section id="features-grid" aria-labelledby="features-grid-title">
                <div className="container features-page__grid-container">
                    <h2 id="features-grid-title" className="features-page__section-title">
                        {t('featuresPage.gridTitle')}
                    </h2>
                    <div className="features-page__grid" role="list" aria-label={t('featuresPage.gridLabel')}>
                        {featureKeys.map((key) => (
                            <article key={key} role="listitem" className="features-page__card">
                                <h3 className="features-page__card-title">{t(`featuresPage.items.${key}.title`)}</h3>
                                <p className="features-page__card-text">{t(`featuresPage.items.${key}.text`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="features-workflow" aria-labelledby="features-workflow-title">
                <div className="container features-page__workflow-container">
                    <h2 id="features-workflow-title" className="features-page__section-title">
                        {t('featuresPage.workflowTitle')}
                    </h2>
                    <ol className="features-page__workflow" aria-label={t('featuresPage.workflowLabel')}>
                        {workflowKeys.map((key, index) => (
                            <li key={key} className="features-page__workflow-item">
                                <span className="features-page__workflow-number">0{index + 1}</span>
                                <div>
                                    <h3 className="features-page__workflow-title">{t(`featuresPage.workflow.${key}.title`)}</h3>
                                    <p className="features-page__workflow-text">{t(`featuresPage.workflow.${key}.text`)}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default FeaturesPage
