import React from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../LanguageSwitcher'

const Header = () => {
	const { t } = useTranslation()

	return (
		<header id="header" className="site-header">
			<div className="container site-header__container">
				<div className="site-header__branding">
					<p className="site-header__name">{t('global.siteName')}</p>
					<p className="site-header__tagline">{t('global.siteTagline')}</p>
				</div>
				<LanguageSwitcher className="site-header__switch" />
			</div>
		</header>
	)
}

export default Header