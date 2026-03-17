import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Footer from '../../components/ui/display/Footer'

const DemoPage = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()

    const demoTracks = ['operations', 'sales', 'support']

    return (
        <>
            <section id="demo-page-hero" aria-labelledby="demo-page-title">
                <div className="container extra-page__hero-container">
                    <p className="extra-page__eyebrow">{t('demoPage.eyebrow')}</p>
                    <h1 id="demo-page-title" className="extra-page__title">{t('demoPage.title')}</h1>
                    <p className="extra-page__subtitle">{t('demoPage.subtitle')}</p>
                </div>
            </section>

            <section id="demo-page-tracks" aria-labelledby="demo-page-tracks-title">
                <div className="container extra-page__section-container">
                    <h2 id="demo-page-tracks-title" className="extra-page__section-title">
                        {t('demoPage.tracksTitle')}
                    </h2>
                    <div className="extra-page__grid extra-page__grid--3" role="list" aria-label={t('demoPage.tracksLabel')}>
                        {demoTracks.map((track) => (
                            <article key={track} role="listitem" className="extra-page__card">
                                <h3 className="extra-page__card-title">{t(`demoPage.tracks.${track}.title`)}</h3>
                                <p className="extra-page__card-text">{t(`demoPage.tracks.${track}.text`)}</p>
                                <Button
                                    variant="primary"
                                    onClick={() => {
                                        const params = new URLSearchParams(searchParams)
                                        params.set('intent', 'demo')
                                        params.set('track', track)
                                        params.set('utm_source', params.get('utm_source') || 'website')
                                        params.set('utm_medium', params.get('utm_medium') || 'cta')
                                        params.set('utm_campaign', params.get('utm_campaign') || 'demo_funnel')
                                        navigate(`/contact?${params.toString()}`)
                                    }}
                                >
                                    {t('demoPage.trackCta')}
                                </Button>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default DemoPage
