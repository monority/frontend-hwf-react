import React from 'react'
import { useTranslation } from 'react-i18next'

const Hero = () => {
	const { t } = useTranslation()

	return (
		<section id="hero" className="hero" aria-labelledby="hero-title">
			<div className="container hero__container">
				<p className="hero__eyebrow" role="doc-subtitle">
					{t('hero.eyebrow')}
				</p>

				<h1 id="hero-title" className="hero__title">
					{t('hero.titleMain')}
					<span className="hero__title-accent">{t('hero.titleAccent')}</span>
				</h1>

				<p className="hero__lead">{t('hero.lead')}</p>

				<div className="hero__actions" aria-label={t('hero.actionsLabel')}>
					<a className="btn btn--primary hero__cta" href="#roles">
						{t('hero.primaryCta')}
					</a>
					<a className="btn btn--ghost hero__cta" href="#process">
						{t('hero.secondaryCta')}
					</a>
				</div>

				<ul className="hero__highlights" aria-label={t('hero.highlightsLabel')}>
					{t('hero.highlights', { returnObjects: true }).map((highlight) => (
						<li className="hero__highlight-item" key={highlight}>
							{highlight}
						</li>
					))}
				</ul>
			</div>
		</section>
	)
}

export default Hero