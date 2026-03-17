import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../components/utils/ui/Button'
import Footer from '../components/ui/display/Footer'

const NotFoundPage = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()

    return (
        <>
            <section id="not-found-page" aria-labelledby="not-found-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('notFound.eyebrow')}</p>
                    <h1 id="not-found-title" className="extra-page__title">{t('notFound.title')}</h1>
                    <p className="extra-page__subtitle">{t('notFound.subtitle')}</p>
                    <div className="features-page__actions">
                        <Button variant="primary" size="lg" onClick={() => navigate('/')}>
                            {t('notFound.primaryCta')}
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate('/contact?intent=help')}>
                            {t('notFound.secondaryCta')}
                        </Button>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default NotFoundPage
