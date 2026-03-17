import React from 'react'
import { useTranslation } from 'react-i18next'

const TECH_ENTERPRISES = [
    'Google',
    'Microsoft',
    'Amazon',
    'Apple',
    'NVIDIA',
    'Salesforce',
    'Oracle',
    'SAP',
    'Adobe',
    'IBM',
    'Cisco',
    'ServiceNow',
    'Snowflake',
    'Palantir',
    'Shopify',
    'Spotify',
    'Airbnb',
    'Uber',
    'Stripe',
    'Atlassian',
]

// Shuffled once at module load - stable across all re-renders.
const RANDOM_PARTNERS = TECH_ENTERPRISES
    .slice()
    .sort(() => Math.random() - 0.5)
    .slice(0, 8)

const Powered = () => {
    const { t } = useTranslation()

    return (
        <section id="powered" aria-labelledby="powered-title">
            <div className="container powered__container">
                <div className="powered__intro">
                    <h2 id="powered-title" className="powered__title">
                        {t('powered.title')}
                    </h2>
                    <p className="powered__text">
                        {t('powered.text')}
                    </p>
                </div>

                <ul className="powered__list" aria-label={t('powered.listLabel')}>
                    {RANDOM_PARTNERS.map((enterprise) => (
                        <li key={enterprise} className="powered__pill">
                            {enterprise}
                        </li>
                    ))}
                </ul>

            </div>
        </section>
    )
}

export default Powered
