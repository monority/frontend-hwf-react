import React, { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Footer from '../../components/ui/display/Footer'

const ContactPage = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const selectedPlan = searchParams.get('plan')
    const intent = searchParams.get('intent')
    const track = searchParams.get('track')

    const planLabel = useMemo(() => {
        if (selectedPlan === 'starter' || selectedPlan === 'pro' || selectedPlan === 'team') {
            return t(`pricingPage.${selectedPlan}.name`)
        }
        return ''
    }, [selectedPlan, t])

    const initialMessage = useMemo(() => {
        if (planLabel) {
            return t('contactPage.form.prefillMessage', { plan: planLabel })
        }
        if (intent === 'demo') {
            if (track) {
                const trackLabel = t(`demoPage.tracks.${track}.title`)
                return t('contactPage.form.prefillDemoTrackMessage', { track: trackLabel })
            }
            return t('contactPage.form.prefillDemoMessage')
        }
        if (intent === 'start') {
            return t('contactPage.form.prefillStartMessage')
        }
        if (intent === 'help') {
            return t('contactPage.form.prefillHelpMessage')
        }
        return ''
    }, [intent, planLabel, t, track])

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: initialMessage,
    })
    const [errors, setErrors] = useState({})
    const [submitState, setSubmitState] = useState('idle')

    const channelKeys = ['sales', 'support', 'partners']
    const meetingSlots = ['slot1', 'slot2', 'slot3']

    const validateForm = () => {
        const nextErrors = {}
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!formData.name.trim()) {
            nextErrors.name = t('contactPage.form.errors.nameRequired')
        } else if (formData.name.trim().length < 2) {
            nextErrors.name = t('contactPage.form.errors.nameShort')
        }

        if (!formData.email.trim()) {
            nextErrors.email = t('contactPage.form.errors.emailRequired')
        } else if (!emailRegex.test(formData.email.trim())) {
            nextErrors.email = t('contactPage.form.errors.emailInvalid')
        }

        if (formData.company.trim() && formData.company.trim().length < 2) {
            nextErrors.company = t('contactPage.form.errors.companyShort')
        }

        if (!formData.message.trim()) {
            nextErrors.message = t('contactPage.form.errors.messageRequired')
        } else if (formData.message.trim().length < 12) {
            nextErrors.message = t('contactPage.form.errors.messageShort')
        }

        return nextErrors
    }

    const handleChange = (field) => (event) => {
        const value = event.target.value
        setFormData((prev) => ({ ...prev, [field]: value }))
        setErrors((prev) => ({ ...prev, [field]: '' }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setSubmitState('idle')
        const nextErrors = validateForm()

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors)
            return
        }

        setErrors({})
        setSubmitState('loading')

        try {
            await new Promise((resolve) => setTimeout(resolve, 850))
            if (typeof navigator !== 'undefined' && !navigator.onLine) {
                throw new Error('offline')
            }

            setSubmitState('success')
            setFormData({
                name: '',
                email: '',
                company: '',
                message: initialMessage,
            })
            const source = intent || (selectedPlan ? 'pricing' : 'contact')
            const nextParams = new URLSearchParams()
            nextParams.set('source', source)

            const utmSource = searchParams.get('utm_source')
            const utmMedium = searchParams.get('utm_medium')
            const utmCampaign = searchParams.get('utm_campaign')

            if (utmSource) nextParams.set('utm_source', utmSource)
            if (utmMedium) nextParams.set('utm_medium', utmMedium)
            if (utmCampaign) nextParams.set('utm_campaign', utmCampaign)

            navigate(`/contact/success?${nextParams.toString()}`, { replace: true })
        } catch {
            setSubmitState('error')
        }
    }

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

            <section id="contact-page-meeting" aria-labelledby="contact-page-meeting-title">
                <div className="container contact-page__meeting-container">
                    <h2 id="contact-page-meeting-title" className="contact-page__section-title">
                        {t('contactPage.meeting.title')}
                    </h2>
                    <p className="contact-page__meeting-text">{t('contactPage.meeting.subtitle')}</p>
                    <div className="contact-page__meeting-slots" role="list" aria-label={t('contactPage.meeting.listLabel')}>
                        {meetingSlots.map((slot) => (
                            <article key={slot} role="listitem" className="contact-page__meeting-slot">
                                <p className="contact-page__meeting-day">{t(`contactPage.meeting.${slot}.day`)}</p>
                                <p className="contact-page__meeting-time">{t(`contactPage.meeting.${slot}.time`)}</p>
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

                    <form className="contact-page__form" onSubmit={handleSubmit} noValidate>
                        {planLabel && (
                            <p className="contact-page__plan-hint" role="status">
                                {t('contactPage.form.selectedPlan', { plan: planLabel })}
                            </p>
                        )}

                        <label className="contact-page__field">
                            <span>{t('contactPage.form.name')}</span>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={handleChange('name')}
                                placeholder={t('contactPage.form.namePlaceholder')}
                                aria-invalid={Boolean(errors.name)}
                            />
                            {errors.name && <small className="contact-page__error">{errors.name}</small>}
                        </label>

                        <label className="contact-page__field">
                            <span>{t('contactPage.form.email')}</span>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={handleChange('email')}
                                placeholder={t('contactPage.form.emailPlaceholder')}
                                aria-invalid={Boolean(errors.email)}
                            />
                            {errors.email && <small className="contact-page__error">{errors.email}</small>}
                        </label>

                        <label className="contact-page__field">
                            <span>{t('contactPage.form.company')}</span>
                            <input
                                type="text"
                                value={formData.company}
                                onChange={handleChange('company')}
                                placeholder={t('contactPage.form.companyPlaceholder')}
                                aria-invalid={Boolean(errors.company)}
                            />
                            {errors.company && <small className="contact-page__error">{errors.company}</small>}
                        </label>

                        <label className="contact-page__field contact-page__field--full">
                            <span>{t('contactPage.form.message')}</span>
                            <textarea
                                rows="6"
                                value={formData.message}
                                onChange={handleChange('message')}
                                placeholder={t('contactPage.form.messagePlaceholder')}
                                aria-invalid={Boolean(errors.message)}
                            />
                            {errors.message && <small className="contact-page__error">{errors.message}</small>}
                        </label>

                        <div className="contact-page__status" aria-live="polite">
                            {submitState === 'loading' && (
                                <p className="contact-page__status-text contact-page__status-text--loading">
                                    {t('contactPage.form.status.loading')}
                                </p>
                            )}
                            {submitState === 'success' && (
                                <p className="contact-page__status-text contact-page__status-text--success">
                                    {t('contactPage.form.status.success')}
                                </p>
                            )}
                            {submitState === 'error' && (
                                <p className="contact-page__status-text contact-page__status-text--error">
                                    {t('contactPage.form.status.error')}
                                </p>
                            )}
                        </div>

                        <div className="contact-page__submit">
                            <Button variant="primary" size="lg" type="submit" isLoading={submitState === 'loading'}>
                                {t('contactPage.form.submit')}
                            </Button>
                        </div>
                    </form>
                </div>
            </section>

            <Footer />
        </>
    )
}

export default ContactPage
