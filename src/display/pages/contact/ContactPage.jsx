import React from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Footer from '../../components/ui/display/Footer'

const ContactPage = () => {
    const { t } = useTranslation()

    const channelKeys = ['sales', 'support', 'partners']

    return (
        <>
            <section id="contact-page-hero" aria-labelledby="contact-page-title">
                <div className="container contact-page__hero-container">
                    <p className="contact-page__eyebrow">{t('contactPage.eyebrow')}</p>
                    <h1 id="contact-page-title" className="contact-page__title">{t('contactPage.title')}</h1>
                    <p className="contact-page__subtitle">{t('contactPage.subtitle')}</p>
                </div>
            </section>

            <section id="contact-page-channels" aria-labelledby="contact-page-channels-title">
                <div className="container contact-page__channels-container">
                    <h2 id="contact-page-channels-title" className="contact-page__section-title">
                        {t('contactPage.channelsTitle')}
                    </h2>
                    <div className="contact-page__channels" role="list" aria-label={t('contactPage.channelsLabel')}>
                        {channelKeys.map((key) => (
                            <article key={key} role="listitem" className="contact-page__channel-card">
                                <h3 className="contact-page__channel-title">{t(`contactPage.channels.${key}.title`)}</h3>
                                <p className="contact-page__channel-text">{t(`contactPage.channels.${key}.text`)}</p>
                                <p className="contact-page__channel-meta">{t(`contactPage.channels.${key}.meta`)}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="contact-page-form" aria-labelledby="contact-page-form-title">
                <div className="container contact-page__form-container">
                    <div className="contact-page__form-intro">
                        <h2 id="contact-page-form-title" className="contact-page__section-title">
                            {t('contactPage.formTitle')}
                        </h2>
                        <p className="contact-page__form-subtitle">{t('contactPage.formSubtitle')}</p>
                    </div>

                    <form className="contact-page__form" onSubmit={(e) => e.preventDefault()}>
                        <label className="contact-page__field">
                            <span>{t('contactPage.form.name')}</span>
                            <input type="text" placeholder={t('contactPage.form.namePlaceholder')} />
                        </label>

                        <label className="contact-page__field">
                            <span>{t('contactPage.form.email')}</span>
                            <input type="email" placeholder={t('contactPage.form.emailPlaceholder')} />
                        </label>

                        <label className="contact-page__field">
                            <span>{t('contactPage.form.company')}</span>
                            <input type="text" placeholder={t('contactPage.form.companyPlaceholder')} />
                        </label>

                        <label className="contact-page__field contact-page__field--full">
                            <span>{t('contactPage.form.message')}</span>
                            <textarea rows="6" placeholder={t('contactPage.form.messagePlaceholder')} />
                        </label>

                        <div className="contact-page__submit">
                            <Button variant="primary" size="lg">{t('contactPage.form.submit')}</Button>
                        </div>
                    </form>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ContactPage
