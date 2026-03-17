import React from 'react'
import { useTranslation } from 'react-i18next'

const Footer = () => {
	const { t } = useTranslation()
	const year = new Date().getFullYear()

	return (
		<footer id="footer" aria-labelledby="footer-title">
			<div className="container footer__container">
				<div className="footer__intro">
					<h2 id="footer-title" className="footer__brand">{t('global.siteName')}</h2>
					<p className="footer__tagline">{t('global.siteTagline')}</p>
				</div>

				<div className="footer__grid" role="list" aria-label={t('footer.columnsLabel')}>
					<div className="footer__col" role="listitem">
						<p className="footer__col-title">{t('footer.product.title')}</p>
						<ul className="footer__links">
							<li>{t('header.features')}</li>
							<li>{t('header.pricing')}</li>
							<li>{t('footer.product.roadmap')}</li>
						</ul>
					</div>

					<div className="footer__col" role="listitem">
						<p className="footer__col-title">{t('footer.company.title')}</p>
						<ul className="footer__links">
							<li>{t('footer.company.about')}</li>
							<li>{t('footer.company.careers')}</li>
							<li>{t('header.contact')}</li>
						</ul>
					</div>

					<div className="footer__col" role="listitem">
						<p className="footer__col-title">{t('footer.resources.title')}</p>
						<ul className="footer__links">
							<li>{t('footer.resources.docs')}</li>
							<li>{t('footer.resources.status')}</li>
							<li>{t('footer.resources.community')}</li>
						</ul>
					</div>
				</div>

				<div className="footer__bottom">
					<p>{t('footer.rights', { year })}</p>
				</div>
			</div>
		</footer>
	)
}

export default Footer