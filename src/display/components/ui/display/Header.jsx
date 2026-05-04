import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import LanguageSwitcher from '../LanguageSwitcher';
import DisplayMode from '../DisplayMode';

const NAV_ITEMS = [
  { key: 'features', path: '/features' },
  { key: 'pricing', path: '/pricing' },
  { key: 'contact', path: '/contact' },
];

const COMPANY_ITEMS = [
  { key: 'about', path: '/about' },
  { key: 'useCases', path: '/use-cases' },
  { key: 'integrations', path: '/integrations' },
  { key: 'security', path: '/security' },
  { key: 'resources', path: '/resources' },
  { key: 'legal', path: '/legal' },
  { key: 'testimonials', path: '/testimonials' },
];

const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const headerRef = useRef(null);
  const isCompanyRouteActive = COMPANY_ITEMS.some(
    ({ path }) => location.pathname === path || location.pathname.startsWith(`${path}/`)
  );

  useEffect(() => {
    const handleOutside = e => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsOpen(false);
        setIsCompanyOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Close menus when navigating — safe pattern, effect is cheap and intentional.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsCompanyOpen(false);

    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header id="header-container" ref={headerRef}>
      <div className="container header__container">
        <nav id="nav-container" role="navigation">
          <Link to="/" className="element" onClick={() => setIsOpen(false)}>
            <svg xmlns="http://www.w3.org/2000/svg" version="1" width="3remrem" height="5rem" viewBox="0 0 254 254" preserveAspectRatio="xMidYMid meet"><metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:dc="http://purl.org/dc/elements/1.1/"><rdf:Description><dc:creator>RealFaviconGenerator</dc:creator><dc:source>https://realfavicongenerator.net</dc:source></rdf:Description></rdf:RDF></metadata><defs>
              <radialGradient id="hwfGradient" cx="50%" cy="40%" r="80%" fx="50%" fy="30%">
                <stop offset="0%" stop-color="#4febeb"></stop>
                <stop offset="60%" stop-color="#50e9a9" stop-opacity="0.7"></stop>
                <stop offset="100%" stop-color="#16161a" stop-opacity="0.9"></stop>
              </radialGradient>
            </defs><g fill="url(#hwfGradient)" stroke="none">
                <path d="M24.5 54.9c-18.7 9.6-12 36.2 9.1 36.2 14.1 0 23.2-14.2 17.6-27.6-4-9.7-16.8-13.8-26.7-8.6z"></path>
                <path d="M188.5 55.1c-18 10.9-9 37.7 12.1 36 21.2-1.8 25.2-30.8 5.2-37.6-6.3-2-12.1-1.5-17.3 1.6z"></path>
                <path d="M116.3 59.8c-16.1 4.6-30.3 19.9-32.3 34.9-0.5 2.8-0.9 6.3-1.3 7.8l-0.5 2.6-6.9-3.2c-14.9-7-35.1-3.4-46.3 8.2-10.6 11-12 17.3-11.5 49.8 0.4 25.6 0.4 25.9 3.8 33.1 11.7 25.2 43.5 31.7 64.1 13.2 9.3-8.2 12.6-15.3 13.4-29.7 1.3-20.2 7.8-26.3 29.2-27.8 27.1-2 44.2-18.1 44.5-42.1 0.2-30.4-27.5-52.2-56.2-44z m20.3 25c11.3 5.7 15.1 19.7 8.1 29-4.6 5.9-8 7.3-20.2 8.2-30.9 2.2-50.7 22.4-50.7 51.5 0 18.6-19.5 25.7-29.4 10.8-3.5-5.1-3.2-50.2 0.2-54.7 8.9-12 26.3-7.2 28.6 7.8l0.8 5.4 3.9-5.6c4.9-6.9 12.9-13.2 21.7-17.1 8.7-3.9 8.7-3.9 8.7-14.1 0-16.5 13.9-26.4 27.5-19.2z"></path>
                <path d="M188.6 104.9c-6.3 1.5-7.8 3-7.8 7.3 0 2.1-0.9 6.9-2.2 10.7-7.1 22.1-26.7 35.5-52 35.5-15.8 0-26.1 15.5-13.7 20.9 7.7 3.4 8 3.7 12.2 10.6 27.3 46.1 95.7 36.4 111.6-15.9 4.5-15.1 3.5-41.1-2.1-52-8-15.7-28.5-24.8-46-20.9z m17 25.1c7.1 3.6 8.5 8.2 8.1 26.1-0.3 14.3-0.7 17-3.1 21.5-11.5 21.5-39.1 27-56.8 11.2-5.9-5.3-7.2-7.4-4.4-7.4 3.2 0 16.4-7.2 21.2-11.7 6.2-5.8 10.9-15.2 12.1-23.7 1.8-14.2 12.1-21.3 22.9-15z"></path>

              </g></svg>
            <p className="element__title">
              Human<strong>Work</strong>Force
            </p>
          </Link>
          <ul className="header__nav-list">
            {NAV_ITEMS.map(item => (
              <li key={item.key} className="header__nav-item">
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `header__nav-link${isActive ? ' is-active' : ''}`}
                >
                  {t(`header.${item.key}`)}
                </NavLink>
              </li>
            ))}
            <li className={`header__nav-item header__company${isCompanyOpen ? ' is-open' : ''}`}>
              <button
                type="button"
                className={`header__company-trigger${isCompanyRouteActive ? ' is-active' : ''}`}
                onClick={() => setIsCompanyOpen(v => !v)}
                aria-expanded={isCompanyOpen}
              >
                {t('header.company')}
              </button>
              {isCompanyOpen && (
                <div className="header__company-menu" role="menu">
                  <p className="header__company-menu-title">{t('header.companyMenuTitle')}</p>
                  {COMPANY_ITEMS.map(item => (
                    <NavLink
                      key={item.key}
                      to={item.path}
                      className={({ isActive }) =>
                        `header__company-link${isActive ? ' is-active' : ''}`
                      }
                      onClick={() => setIsCompanyOpen(false)}
                    >
                      <span className="header__company-link-title">{t(`header.${item.key}`)}</span>
                      <span className="header__company-link-text">
                        {t(`header.companyItems.${item.key}`)}
                      </span>
                    </NavLink>
                  ))}
                </div>
              )}
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          <div className="header__desktop-tools">
            <DisplayMode />
            <LanguageSwitcher />
          </div>
          <button
            className={`burger${isOpen ? ' is-open' : ''}`}
            onClick={() => setIsOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            <motion.span
              animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            />
            <motion.span
              animate={isOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            />
            <motion.span
              animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          >
            <ul className="mobile-nav__list">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.key}
                  className="mobile-nav__item"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055 + 0.06, duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `mobile-nav__link${isActive ? ' is-active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {t(`header.${item.key}`)}
                  </NavLink>
                </motion.li>
              ))}
              <li className="mobile-nav__section-title">{t('header.company')}</li>
              {COMPANY_ITEMS.map((item, i) => (
                <motion.li
                  key={item.key}
                  className="mobile-nav__item"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: (NAV_ITEMS.length + i) * 0.055 + 0.1,
                    duration: 0.18,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => `mobile-nav__link${isActive ? ' is-active' : ''}`}
                    onClick={() => setIsOpen(false)}
                  >
                    {t(`header.${item.key}`)}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="mobile-nav__tools"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
              <DisplayMode />
              <LanguageSwitcher />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
