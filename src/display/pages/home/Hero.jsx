import React from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../../components/utils/ui/Button'
import Textarea from '../../components/utils/ui/Textarea'

const Hero = () => {
	const { t } = useTranslation()

	return (
		<section id="hero" aria-labelledby="hero-title">
			<div className="container hero__container">
				<div className="hero__content">
					<div className="element">
						<h1 id="hero-title" className="hero__title">
							{t('hero.title')}
						</h1>
					</div>
					<div className="element">
						<p className="hero__subtitle">
							{t('hero.subtitle')}
						</p>
					</div>
					<div className="hero__interaction">
						<div className="element">
							<Button variant="primary" size="lg" onClick={() => alert('Get Started clicked')}>
								{t('hero.getStarted')}
							</Button>
						</div>
						<div className="element">
							<Button variant="secondary" size="lg" onClick={() => alert('Get Started clicked')}>
								{t('hero.ourAis')}
							</Button>
						</div>

					</div>
				</div>
				<div className="container__prompt">
					<Textarea
						placeholder={t('hero.textareaPlaceholder')}
						size="lg"
						variant="prompt"
						containerClassName="hero__prompt"
					/>
				</div>

			</div>
		</section>
	)
}

export default Hero