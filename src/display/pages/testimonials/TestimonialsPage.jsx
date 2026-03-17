import React from 'react'
import { useTranslation } from 'react-i18next'
import Footer from '../../components/ui/display/Footer'

const TestimonialsPage = () => {
    const { t } = useTranslation()

    return (
        <>
            <section id="testimonials-page-hero" aria-labelledby="testimonials-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('testimonialsPage.eyebrow')}</p>
                    <h1 id="testimonials-page-title" className="extra-page__title">{t('testimonialsPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('testimonialsPage.subtitle')}</p>
                </div>
            </section>

            <section id="testimonials-page-list" aria-labelledby="testimonials-list-title">
                <div className="container extra-page__section-container">
                    <h2 id="testimonials-list-title" className="extra-page__section-title">{t('testimonialsPage.listTitle')}</h2>
                    <div className="extra-page__grid extra-page__grid--3" role="list" aria-label={t('testimonialsPage.listLabel')}>
                        {['case1', 'case2', 'case3'].map((item) => (
                            <article key={item} role="listitem" className="extra-page__card">
                                <p className="extra-page__quote">{t(`testimonialsPage.items.${item}.quote`)}</p>
                                <p className="extra-page__card-title">{t(`testimonialsPage.items.${item}.author`)}</p>
                                <p className="extra-page__card-text">{t(`testimonialsPage.items.${item}.role`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default TestimonialsPage
