import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
// eslint-disable-next-line no-unused-vars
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
            <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" width="5rem">
              <path
                d="M130 304c-34 0-62-27-62-60 0-31 24-56 54-60 10-52 55-90 109-90 46 0 87 27 105 69 8-3 17-5 26-5 45 0 82 35 82 78s-37 78-82 78H130z"
                fill="none"
                stroke="currentColor"
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="256" cy="214" r="28" fill="currentColor" />
              <path d="M212 286c0-27 20-46 44-46s44 19 44 46v8h-88z" fill="currentColor" />
              <path d="M190 318v40" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <path d="M256 318v58" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <path d="M322 318v40" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              <circle cx="190" cy="394" r="12" fill="currentColor" />
              <circle cx="256" cy="412" r="12" fill="currentColor" />
              <circle cx="322" cy="394" r="12" fill="currentColor" />
            </svg>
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
