import React from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../LanguageSwitcher'
import DisplayMode from '../DisplayMode'

const Header = () => {
	const { t } = useTranslation();

	return (
		<header id="header-container">
			<div className="container header__container">
				<div className="header__branding">
				</div>
				<nav id="nav-container" role="navigation">
					<div className="element">
						<svg
							viewBox="0 0 512 512"
							xmlns="http://www.w3.org/2000/svg"
							width="5rem"
						>
							<path
								d="M130 304c-34 0-62-27-62-60 0-31 24-56 54-60 10-52 55-90 109-90 46 0 87 27 105 69 8-3 17-5 26-5 45 0 82 35 82 78s-37 78-82 78H130z"
								fill="none"
								stroke="currentColor"
								strokeWidth="18"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>

							<circle cx="256" cy="214" r="28" fill="currentColor" />

							<path
								d="M212 286c0-27 20-46 44-46s44 19 44 46v8h-88z"
								fill="currentColor"
							/>

							<path
								d="M190 318v40"
								stroke="currentColor"
								strokeWidth="18"
								strokeLinecap="round"
							/>
							<path
								d="M256 318v58"
								stroke="currentColor"
								strokeWidth="18"
								strokeLinecap="round"
							/>
							<path
								d="M322 318v40"
								stroke="currentColor"
								strokeWidth="18"
								strokeLinecap="round"
							/>

							<circle cx="190" cy="394" r="12" fill="currentColor" />
							<circle cx="256" cy="412" r="12" fill="currentColor" />
							<circle cx="322" cy="394" r="12" fill="currentColor" />
						</svg>
						<p className='element__title'>Human<strong>Work</strong>Force</p>
					</div>
					<ul className="header__nav-list">


						<li className="header__nav-item">
							<p>{t('header.features')}</p>
						</li>
						<li className="header__nav-item">
							<p>{t('header.pricing')}</p>
						</li>
						<li className="header__nav-item">
							<p>{t('header.contact')}</p>
						</li>
					</ul>
				</nav>
				<div className="header__actions">
					<DisplayMode />
					<LanguageSwitcher />
				</div>
			</div>
		</header>
	)
}

export default Header