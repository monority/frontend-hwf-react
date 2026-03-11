import React from 'react'
import { useTranslation } from 'react-i18next'
import Hero from './display/pages/home/Hero'
import useLenis from './cfg/useLenis'
import LanguageSwitcher from './display/components/ui/LanguageSwitcher'

const Root = () => {
	const { t } = useTranslation()

	useLenis()

	return (
		<>
			<header id="header" className="site-header">
				<div className="container site-header__container">
					<div className="site-header__branding">
						<p className="site-header__name">{t('global.siteName')}</p>
						<p className="site-header__tagline">{t('global.siteTagline')}</p>
					</div>
					<LanguageSwitcher className="site-header__switch" />
				</div>
			</header>
			<main>
				<Hero />
			</main>
			<footer id="footer" />
		</>
	)
}

export default Root;

