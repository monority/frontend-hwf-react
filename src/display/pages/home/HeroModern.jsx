import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import Button from '@components/utils/ui/Button';
import Card from '@components/ui/element/Card';

const HeroModern = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const intervalRef = useRef(null);
  const containerRef = useRef(null);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useSpring(useTransform(scrollY, [0, 500], [1, 0.9]), { stiffness: 100, damping: 30 });

  const features = [
    {
      title: t('heroModern.features.feature1.title'),
      description: t('heroModern.features.feature1.description'),
      icon: '🚀',
      color: 'var(--accent)',
    },
    {
      title: t('heroModern.features.feature2.title'),
      description: t('heroModern.features.feature2.description'),
      icon: '🎯',
      color: 'var(--success)',
    },
    {
      title: t('heroModern.features.feature3.title'),
      description: t('heroModern.features.feature3.description'),
      icon: '⚡',
      color: 'var(--warning)',
    },
  ];

  const stats = [
    { value: '98%', label: t('heroModern.stats.satisfaction'), icon: '⭐' },
    { value: '24h', label: t('heroModern.stats.deployment'), icon: '⚡' },
    { value: '500+', label: t('heroModern.stats.specialists'), icon: '👥' },
    { value: '99.9%', label: t('heroModern.stats.uptime'), icon: '🛡️' },
  ];

  const floatingElements = [
    { id: 1, icon: '🚀', x: '10%', y: '20%', delay: 0, duration: 6 },
    { id: 2, icon: '💡', x: '85%', y: '15%', delay: 1, duration: 8 },
    { id: 3, icon: '🎯', x: '15%', y: '70%', delay: 2, duration: 7 },
    { id: 4, icon: '⚡', x: '80%', y: '65%', delay: 0.5, duration: 5 },
    { id: 5, icon: '🌟', x: '50%', y: '85%', delay: 1.5, duration: 9 },
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Auto-rotate features
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % features.length);
    }, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [features.length]);

  return (
    <section id="hero-modern" aria-labelledby="hero-modern-title" ref={containerRef}>
      <motion.div
        className="hero-modern__container"
        style={{ opacity, scale }}
      >
        {/* Background elements */}
        <motion.div className="hero-modern__grid" style={{ y: y1 }} />
        <div className="hero-modern__orbs">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="hero-modern__orb"
              style={{
                '--delay': `${i * 0.5}s`,
                '--size': `${20 + i * 8}px`,
                '--opacity': 0.1 + i * 0.05,
              }}
              animate={{
                x: (mousePosition.x - 0.5) * 30 * (i + 1),
                y: (mousePosition.y - 0.5) * 30 * (i + 1),
              }}
              transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            />
          ))}
        </div>

        {/* Floating elements */}
        <div className="hero-modern__floating">
          {floatingElements.map((el) => (
            <motion.div
              key={el.id}
              className="hero-modern__floating-element"
              style={{
                left: el.x,
                top: el.y,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: el.duration,
                delay: el.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {el.icon}
            </motion.div>
          ))}
        </div>

        {/* Main content */}
        <motion.div
          className="hero-modern__content"
          style={{ y: y2 }}
        >
          {/* Badge */}
          <motion.div
            className="hero-modern__badge"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              className="hero-modern__badge-text"
              animate={{
                backgroundPosition: ['0%', '100%', '0%'],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              {t('heroModern.badge')}
            </motion.span>
            <motion.div
              className="hero-modern__badge-pulse"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Title */}
          <motion.h1
            id="hero-modern-title"
            className="hero-modern__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, type: 'spring', stiffness: 100 }}
          >
            <motion.span
              className="hero-modern__title-line"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {t('heroModern.title.line1')}
            </motion.span>
            <motion.span
              className="hero-modern__title-line hero-modern__title-highlight"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              {t('heroModern.title.line2')}
            </motion.span>
            <motion.span
              className="hero-modern__title-line"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {t('heroModern.title.line3')}
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="hero-modern__subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t('heroModern.subtitle')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="hero-modern__cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, type: 'spring', stiffness: 100 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="primary"
                size="xl"
                onClick={() => navigate('/contact?intent=start')}
                className="hero-modern__cta-primary"
              >
                <motion.span
                  className="hero-modern__cta-icon"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
                {t('heroModern.cta.primary')}
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                as={Link}
                to="/demo"
                variant="outline"
                size="xl"
                className="hero-modern__cta-secondary"
              >
                {t('heroModern.cta.secondary')}
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="hero-modern__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, type: 'spring', stiffness: 100 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="hero-modern__stat"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 200 }}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
              >
                <motion.div
                  className="hero-modern__stat-icon"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {stat.icon}
                </motion.div>
                <motion.div
                  className="hero-modern__stat-value"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  {stat.value}
                </motion.div>
                <div className="hero-modern__stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Features Carousel */}
          <motion.div
            className="hero-modern__features"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: 'spring', stiffness: 100 }}
          >
            <div className="hero-modern__features-header">
              <h3 className="hero-modern__features-title">{t('heroModern.features.title')}</h3>
              <div className="hero-modern__features-indicators">
                {features.map((_, index) => (
                  <button
                    key={index}
                    className={`hero-modern__indicator ${index === activeIndex ? 'active' : ''}`}
                    onClick={() => {
                      setActiveIndex(index);
                      if (intervalRef.current) {
                        clearInterval(intervalRef.current);
                        intervalRef.current = setInterval(() => {
                          setActiveIndex(prev => (prev + 1) % features.length);
                        }, 3000);
                      }
                    }}
                    aria-label={`Go to feature ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="hero-modern__features-carousel">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className={`hero-modern__feature ${index === activeIndex ? 'active' : ''}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{
                    opacity: index === activeIndex ? 1 : 0.3,
                    x: index === activeIndex ? 0 : 20,
                    scale: index === activeIndex ? 1 : 0.95,
                  }}
                  transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
                  whileHover={{ scale: index === activeIndex ? 1.02 : 1 }}
                >
                  <motion.div
                    className="hero-modern__feature-icon"
                    style={{ backgroundColor: feature.color }}
                    animate={{
                      rotate: index === activeIndex ? [0, 360] : 0,
                      scale: index === activeIndex ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      duration: index === activeIndex ? 0.6 : 0,
                      repeat: index === activeIndex ? Infinity : 0,
                      repeatDelay: 2,
                    }}
                  >
                    {feature.icon}
                  </motion.div>
                  <div className="hero-modern__feature-content">
                    <h4 className="hero-modern__feature-title">{feature.title}</h4>
                    <p className="hero-modern__feature-description">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Trusted by */}
          <motion.div
            className="hero-modern__trusted"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, type: 'spring', stiffness: 100 }}
          >
            <motion.p
              className="hero-modern__trusted-label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {t('heroModern.trusted.label')}
            </motion.p>
            <motion.div
              className="hero-modern__trusted-logos"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple'].map((company, index) => (
                <motion.div
                  key={index}
                  className="hero-modern__trusted-logo"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + index * 0.1, type: 'spring', stiffness: 200 }}
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                    backgroundColor: 'color-mix(in oklch, var(--accent) 10%, transparent)',
                    borderColor: 'color-mix(in oklch, var(--accent) 30%, transparent)',
                  }}
                >
                  {company}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroModern;
