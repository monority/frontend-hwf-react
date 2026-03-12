import React from 'react'
import { useTranslation } from 'react-i18next'

const Hero = () => {
	const { t } = useTranslation()

	return (
		<section id="hero" className="hero" aria-labelledby="hero-title">
			<div className="container hero__container">

			</div>
		</section>
	)
}

export default Hero