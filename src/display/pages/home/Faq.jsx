import React from 'react'
import { useTranslation } from 'react-i18next'

const Faq = () => {
    const { t } = useTranslation()

    const items = [
        {
            id: '01',
            question: t('faq.item1.question'),
            answer: t('faq.item1.answer'),
        },
        {
            id: '02',
            question: t('faq.item2.question'),
            answer: t('faq.item2.answer'),
        },
        {
            id: '03',
            question: t('faq.item3.question'),
            answer: t('faq.item3.answer'),
        },
        {
            id: '04',
            question: t('faq.item4.question'),
            answer: t('faq.item4.answer'),
        },
    ]

    return (
        <section id="faq" aria-labelledby="faq-title">
            <div className="container faq__container">
                <div className="faq__intro">
                    <p className="faq__eyebrow">{t('faq.eyebrow')}</p>
                    <h2 id="faq-title" className="faq__title">
                        {t('faq.title')}
                    </h2>
                    <p className="faq__subtitle">{t('faq.subtitle')}</p>
                </div>

                <div className="faq__grid" role="list" aria-label={t('faq.listLabel')}>
                    {items.map((item) => (
                        <article key={item.id} role="listitem" className="faq__card">
                            <div className="faq__card-head">
                                <span className="faq__index" aria-hidden="true">{item.id}</span>
                                <h3 className="faq__question">{item.question}</h3>
                            </div>
                            <p className="faq__answer">{item.answer}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Faq
