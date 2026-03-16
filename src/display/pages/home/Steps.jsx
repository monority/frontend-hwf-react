import React from 'react'
import { useTranslation } from 'react-i18next'
import Card from '../../components/ui/element/Card'
import Button from '../../components/utils/ui/Button'

const Steps = () => {
    const { t } = useTranslation()

    const steps = [
        {
            number: '01',
            title: t('steps.step1.title'),
            description: t('steps.step1.description'),
        },
        {
            number: '02',
            title: t('steps.step2.title'),
            description: t('steps.step2.description'),
        },
        {
            number: '03',
            title: t('steps.step3.title'),
            description: t('steps.step3.description'),
        },
    ]

    return (
        <section id="steps" aria-labelledby="steps-title">
            <div className="container steps__container">
                <div className="steps__intro">
                    <h2 id="steps-title" className="steps__title">
                        {t('steps.title')}
                        <span className="steps__title-highlight"> {t('steps.titleHighlight')}</span>
                    </h2>
                    <p className="steps__subtitle">
                        {t('steps.subtitle')}
                    </p>
                </div>

                <ol className="steps__list" aria-label={t('steps.listLabel')}>
                    {steps.map((step) => (
                        <li key={step.number} className="steps__item">
                            <Card
                                className="steps__card"
                                hoverable
                                title={
                                    <div className="steps__card-header">
                                        <span className="steps__number" aria-hidden="true">
                                            {step.number}
                                        </span>
                                        <span className="steps__card-title">{step.title}</span>
                                    </div>
                                }
                            >
                                <p className="steps__card-desc">{step.description}</p>
                            </Card>
                        </li>
                    ))}
                </ol>
                <div className="steps__button">
                    <Button variant="primary" size="lg">
                        {t('steps.learnMore')}
                    </Button>
                </div>
            </div>

        </section>
    )
}

export default Steps
