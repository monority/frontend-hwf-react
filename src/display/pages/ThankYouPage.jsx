import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../components/utils/ui/Button'
import Footer from '../components/ui/display/Footer'

const ThankYouPage = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const source = searchParams.get('source') || 'contact'
    const slots = ['slot1', 'slot2', 'slot3', 'slot4']

    return (
        <>
            <section id="thank-you-page" aria-labelledby="thank-you-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('thankYouPage.eyebrow')}</p>
                    <h1 id="thank-you-title" className="extra-page__title">{t('thankYouPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('thankYouPage.subtitle')}</p>
                    <p className="contact-success__source">{t('thankYouPage.source', { source })}</p>
                </div>
            </section>

            <section id="thank-you-calendar" aria-labelledby="thank-you-calendar-title">
                <div className="container extra-page__section-container">
                    <h2 id="thank-you-calendar-title" className="extra-page__section-title">
                        {t('thankYouPage.calendarTitle')}
                    </h2>
                    <div className="thank-you__calendar" role="list" aria-label={t('thankYouPage.calendarLabel')}>
                        {slots.map((slot) => (
                            <article key={slot} role="listitem" className="thank-you__slot">
                                <p className="thank-you__slot-day">{t(`thankYouPage.${slot}.day`)}</p>
                                <p className="thank-you__slot-time">{t(`thankYouPage.${slot}.time`)}</p>
                                <Button variant="secondary" size="sm">
                                    {t('thankYouPage.slotCta')}
                                </Button>
                            </article>
                        ))}
                    </div>
                    <div className="features-page__actions">
                        <Button variant="primary" size="lg" onClick={() => navigate('/')}>
                            {t('thankYouPage.primaryCta')}
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate('/resources')}>
                            {t('thankYouPage.secondaryCta')}
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ThankYouPage
