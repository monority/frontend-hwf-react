import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Footer from '../../components/ui/display/Footer'

const ContactSuccessPage = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const source = searchParams.get('source') || 'contact'
    const query = searchParams.toString()

    return (
        <>
            <section id="contact-success-page" aria-labelledby="contact-success-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('contactSuccessPage.eyebrow')}</p>
                    <h1 id="contact-success-title" className="extra-page__title">{t('contactSuccessPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('contactSuccessPage.subtitle')}</p>
                    <p className="contact-success__source">{t('contactSuccessPage.source', { source })}</p>
                    <div className="features-page__actions">
                        <Button variant="primary" size="lg" onClick={() => navigate('/')}>
                            {t('contactSuccessPage.primaryCta')}
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate(`/thank-you${query ? `?${query}` : ''}`)}>
                            {t('contactSuccessPage.secondaryCta')}
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ContactSuccessPage
