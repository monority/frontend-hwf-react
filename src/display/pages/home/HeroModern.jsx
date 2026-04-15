import React, { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import Button from '@components/utils/ui/Button'
import Card from '@components/ui/element/Card'
import { motion } from 'framer-motion'

const HeroModern = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const [activeIndex, setActiveIndex] = useState(0)
    const intervalRef = useRef(null)

    const features = [
        {
            title: t('heroModern.feature1.title'),
            description: t('heroModern.feature1.description'),
            icon: '🚀',
            color: 'var(--accent)'
        },
        {
            title: t('heroModern.feature2.title'),
            description: t('heroModern.feature2.description'),
            icon: '🎯',
            color: 'var(--success)'
        },
        {
            title: t('heroModern.feature3.title'),
            description: t('heroModern.feature3.description'),
            icon: '⚡',
            color: 'var(--warning)'
        }
    ]

    const stats = [
        { value: '98%', label: t('heroModern.stats.satisfaction') },
        { value: '24h', label: t('heroModern.stats.deployment') },
        { value: '500+', label: t('heroModern.stats.specialists') },
        { value: '99.9%', label: t('heroModern.stats.uptime') }
    ]

    // Auto-rotate features
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % features.length)
        }, 3000)

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }
    }, [features.length])

    return (
        <section id="hero-modern" aria-labelledby="hero-modern-title">
            <div className="hero-modern__container">
                {/* Background elements */}
                <div className="hero-modern__bg">
                    <div className="hero-modern__gradient" />
                    <div className="hero-modern__grid" />
                    <div className="hero-modern__orbs">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="hero-modern__orb" style={{
                                '--delay': `${i * 0.5}s`,
                                '--size': `${20 + i * 8}px`,
                                '--opacity': 0.1 + i * 0.05
                            }} />
                        ))}
                    </div>
                </div>

                {/* Main content */}
                <div className="hero-modern__content">
                    {/* Badge */}
                    <motion.div
                        className="hero-modern__badge"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="hero-modern__badge-text">
                            {t('heroModern.badge')}
                        </span>
                        <div className="hero-modern__badge-pulse" />
                    </motion.div>

                    {/* Title */}
                    <motion.h1
                        id="hero-modern-title"
                        className="hero-modern__title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <span className="hero-modern__title-line">
                            {t('heroModern.title.line1')}
                        </span>
                        <span className="hero-modern__title-line hero-modern__title-highlight">
                            {t('heroModern.title.line2')}
                        </span>
                        <span className="hero-modern__title-line">
                            {t('heroModern.title.line3')}
                        </span>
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
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <Button
                            variant="primary"
                            size="xl"
                            onClick={() => navigate('/contact?intent=start')}
                            className="hero-modern__cta-primary"
                        >
                            {t('heroModern.cta.primary')}
                            <span className="hero-modern__cta-icon">→</span>
                        </Button>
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

                    {/* Stats */}
                    <motion.div
                        className="hero-modern__stats"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {stats.map((stat, index) => (
                            <div key={index} className="hero-modern__stat">
                                <div className="hero-modern__stat-value">{stat.value}</div>
                                <div className="hero-modern__stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Features Carousel */}
                    <motion.div
                        className="hero-modern__features"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <div className="hero-modern__features-header">
                            <h3 className="hero-modern__features-title">
                                {t('heroModern.features.title')}
                            </h3>
                            <div className="hero-modern__features-indicators">
                                {features.map((_, index) => (
                                    <button
                                        key={index}
                                        className={`hero-modern__indicator ${index === activeIndex ? 'active' : ''}`}
                                        onClick={() => {
                                            setActiveIndex(index)
                                            if (intervalRef.current) {
                                                clearInterval(intervalRef.current)
                                                intervalRef.current = setInterval(() => {
                                                    setActiveIndex((prev) => (prev + 1) % features.length)
                                                }, 3000)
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
                                        scale: index === activeIndex ? 1 : 0.95
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div
                                        className="hero-modern__feature-icon"
                                        style={{ backgroundColor: feature.color }}
                                    >
                                        {feature.icon}
                                    </div>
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
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <p className="hero-modern__trusted-label">
                            {t('heroModern.trusted.label')}
                        </p>
                        <div className="hero-modern__trusted-logos">
                            {['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple'].map((company, index) => (
                                <div key={index} className="hero-modern__trusted-logo">
                                    {company}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default HeroModern