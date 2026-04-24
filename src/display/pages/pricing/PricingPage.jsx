import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/utils/ui/Button';
import Footer from '../../components/ui/display/Footer';
import Card from '../../components/ui/element/Card';

const PricingPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const plans = ['starter', 'pro', 'team'];
  const rows = ['workspaces', 'tasks', 'support', 'governance', 'analytics', 'onboarding'];

  return (
    <>
      <section id="pricing-page-hero" aria-labelledby="pricing-page-title">
        <div className="container pricing-page__hero-container">
          <p className="pricing-page__eyebrow">{t('pricingPage.eyebrow')}</p>
          <h1 id="pricing-page-title" className="pricing-page__title">
            {t('pricingPage.title')}
          </h1>
          <p className="pricing-page__subtitle">{t('pricingPage.subtitle')}</p>
        </div>
      </section>

      <section id="pricing-page-plans" aria-labelledby="pricing-page-plans-title">
        <div className="container pricing-page__plans-container">
          <h2 id="pricing-page-plans-title" className="pricing-page__section-title">
            {t('pricingPage.plansTitle')}
          </h2>
          <div className="pricing-page__plans" role="list" aria-label={t('pricingPage.plansLabel')}>
            {plans.map(plan => (
              <Card
                key={plan}
                featured={plan === 'pro'}
                badge={plan === 'pro' ? t('pricingPage.popular') : undefined}
                className={`pricing-page__card ${plan === 'pro' ? 'pricing-page__card--featured' : ''}`}
              >
                <h3 className="pricing-page__plan-name">{t(`pricingPage.${plan}.name`)}</h3>
                <p className="pricing-page__plan-text">{t(`pricingPage.${plan}.description`)}</p>
                <p className="pricing-page__price">
                  {t(`pricingPage.${plan}.price`)}
                  <span className="pricing-page__period">/{t('pricingPage.perMonth')}</span>
                </p>
                <ul
                  className="pricing-page__features"
                  aria-label={t(`pricingPage.${plan}.featuresLabel`)}
                >
                  <li>{t(`pricingPage.${plan}.feature1`)}</li>
                  <li>{t(`pricingPage.${plan}.feature2`)}</li>
                  <li>{t(`pricingPage.${plan}.feature3`)}</li>
                  <li>{t(`pricingPage.${plan}.feature4`)}</li>
                  <li>{t(`pricingPage.${plan}.feature5`)}</li>
                </ul>
                <Button
                  variant={plan === 'pro' ? 'primary' : 'secondary'}
                  fullWidth
                  onClick={() =>
                    navigate(
                      `/contact?plan=${plan}&intent=pricing&utm_source=website&utm_medium=pricing_card&utm_campaign=pricing_conversion`
                    )
                  }
                >
                  {t(`pricingPage.${plan}.cta`)}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing-page-compare" aria-labelledby="pricing-page-compare-title">
        <div className="container pricing-page__compare-container">
          <h2 id="pricing-page-compare-title" className="pricing-page__section-title">
            {t('pricingPage.compareTitle')}
          </h2>
          <div className="pricing-page__table-wrap">
            <table className="pricing-page__table" aria-label={t('pricingPage.compareLabel')}>
              <thead>
                <tr>
                  <th>{t('pricingPage.tableFeature')}</th>
                  <th>{t('pricingPage.starter.name')}</th>
                  <th>{t('pricingPage.pro.name')}</th>
                  <th>{t('pricingPage.team.name')}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row}>
                    <td>{t(`pricingPage.comparison.${row}.label`)}</td>
                    <td>{t(`pricingPage.comparison.${row}.starter`)}</td>
                    <td>{t(`pricingPage.comparison.${row}.pro`)}</td>
                    <td>{t(`pricingPage.comparison.${row}.team`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default PricingPage;
