import React from 'react'
import { useTranslation } from 'react-i18next'

const Examples = () => {
    const { t } = useTranslation()

    const examples = [
        {
            id: '01',
            eyebrow: t('examples.item1.eyebrow'),
            title: t('examples.item1.title'),
            prompt: t('examples.item1.prompt'),
            result: t('examples.item1.result'),
            metrics: [t('examples.item1.metric1'), t('examples.item1.metric2')],
        },
        {
            id: '02',
            eyebrow: t('examples.item2.eyebrow'),
            title: t('examples.item2.title'),
            prompt: t('examples.item2.prompt'),
            result: t('examples.item2.result'),
            metrics: [t('examples.item2.metric1'), t('examples.item2.metric2')],
        },
        {
            id: '03',
            eyebrow: t('examples.item3.eyebrow'),
            title: t('examples.item3.title'),
            prompt: t('examples.item3.prompt'),
            result: t('examples.item3.result'),
            metrics: [t('examples.item3.metric1'), t('examples.item3.metric2')],
        },
    ]

    return (
        <section id="examples" aria-labelledby="examples-title">
            <div className="container examples__container">
                <div className="examples__intro">
                    <p className="examples__eyebrow">{t('examples.eyebrow')}</p>
                    <h2 id="examples-title" className="examples__title">
                        {t('examples.title')}
                    </h2>
                    <p className="examples__subtitle">{t('examples.subtitle')}</p>
                </div>

                <div className="examples__stack" aria-label={t('examples.stackLabel')}>
                    {examples.map((example) => (
                        <article key={example.id} className="examples__panel">
                            <div className="examples__panel-topbar" aria-hidden="true">
                                <span className="examples__dot examples__dot--rose" />
                                <span className="examples__dot examples__dot--amber" />
                                <span className="examples__dot examples__dot--emerald" />
                                <span className="examples__panel-id">{example.id}</span>
                            </div>

                            <div className="examples__panel-grid">
                                <div className="examples__brief">
                                    <span className="examples__label">{example.eyebrow}</span>
                                    <h3 className="examples__panel-title">{example.title}</h3>
                                    <p className="examples__panel-text">{example.prompt}</p>
                                </div>

                                <div className="examples__output">
                                    <span className="examples__label">{t('examples.outputLabel')}</span>
                                    <p className="examples__panel-text examples__panel-text--strong">
                                        {example.result}
                                    </p>
                                    <div className="examples__metrics">
                                        {example.metrics.map((metric) => (
                                            <span key={metric} className="examples__metric">
                                                {metric}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Examples
