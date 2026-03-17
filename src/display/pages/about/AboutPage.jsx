import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const AboutPage = () => {
    const { t } = useTranslation()

    const values = ['ownership', 'clarity', 'reliability']
    const timeline = ['2022', '2023', '2024', '2025']

    return (
        <>
            <section id="about-page-hero" aria-labelledby="about-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('aboutPage.eyebrow')}</p>
                    <h1 id="about-page-title" className="extra-page__title">{t('aboutPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('aboutPage.subtitle')}</p>
                </div>
            </section>

            <section id="about-page-values" aria-labelledby="about-values-title">
                <div className="container extra-page__section-container">
                    <h2 id="about-values-title" className="extra-page__section-title">{t('aboutPage.valuesTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--3" role="list" aria-label={t('aboutPage.valuesLabel')}>
                        {values.map((value) => (
                            <article key={value} role="listitem" className="extra-page__card">
                                <h3 className="extra-page__card-title">{t(`aboutPage.values.${value}.title`)}</h3>
                                <p className="extra-page__card-text">{t(`aboutPage.values.${value}.text`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="about-page-timeline" aria-labelledby="about-timeline-title">
                <div className="container extra-page__section-container">
                    <h2 id="about-timeline-title" className="extra-page__section-title">{t('aboutPage.timelineTitle')}</h2>
                    <ol className="extra-page__timeline" aria-label={t('aboutPage.timelineLabel')}>
                        {timeline.map((year) => (
                            <li key={year} className="extra-page__timeline-item">
                                <span className="extra-page__timeline-year">{year}</span>
                                <p className="extra-page__timeline-text">{t(`aboutPage.timeline.${year}`)}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section id="about-page-metrics" aria-labelledby="about-metrics-title">
                <div className="container extra-page__section-container">
                    <h2 id="about-metrics-title" className="extra-page__section-title">{t('aboutPage.metricsTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--4" role="list" aria-label={t('aboutPage.metricsLabel')}>
                        {['clients', 'tasks', 'countries', 'uptime'].map((metric) => (
                            <article key={metric} role="listitem" className="extra-page__metric-card">
                                <p className="extra-page__metric-value">{t(`aboutPage.metrics.${metric}.value`)}</p>
                                <p className="extra-page__metric-label">{t(`aboutPage.metrics.${metric}.label`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default AboutPage
