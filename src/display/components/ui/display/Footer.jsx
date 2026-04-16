import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer id="footer" aria-labelledby="footer-title">
      <div className="container footer__container">
        <div className="footer__intro">
          <h2 id="footer-title" className="footer__brand">
            {t('global.siteName')}
          </h2>
          <p className="footer__tagline">{t('global.siteTagline')}</p>
        </div>

        <div className="footer__grid" role="list" aria-label={t('footer.columnsLabel')}>
          <div className="footer__col" role="listitem">
            <p className="footer__col-title">{t('footer.product.title')}</p>
            <ul className="footer__links">
              <li>
                <Link to="/features">{t('header.features')}</Link>
              </li>
              <li>
                <Link to="/pricing">{t('header.pricing')}</Link>
              </li>
              <li>
                <Link to="/integrations">{t('footer.product.roadmap')}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col" role="listitem">
            <p className="footer__col-title">{t('footer.company.title')}</p>
            <ul className="footer__links">
              <li>
                <Link to="/about">{t('footer.company.about')}</Link>
              </li>
              <li>
                <Link to="/contact?intent=careers">{t('footer.company.careers')}</Link>
              </li>
              <li>
                <Link to="/contact">{t('header.contact')}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col" role="listitem">
            <p className="footer__col-title">{t('footer.resources.title')}</p>
            <ul className="footer__links">
              <li>
                <Link to="/resources">{t('footer.resources.docs')}</Link>
              </li>
              <li>
                <Link to="/security">{t('footer.resources.status')}</Link>
              </li>
              <li>
                <Link to="/testimonials">{t('footer.resources.community')}</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{t('footer.rights', { year })}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
