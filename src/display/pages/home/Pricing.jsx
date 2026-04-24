import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/utils/ui/Button';
import Card from '../../components/ui/element/Card';

const Pricing = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const plans = [
    {
      key: 'starter',
      featured: false,
      variant: 'secondary',
    },
    {
      key: 'pro',
      featured: true,
      variant: 'primary',
    },
    {
      key: 'team',
      featured: false,
      variant: 'secondary',
    },
  ];

  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <div className="container pricing__container">
        <div className="pricing__intro">
          <p className="pricing__eyebrow">{t('pricing.eyebrow')}</p>
          <h2 id="pricing-title" className="pricing__title">
            {t('pricing.title')}
          </h2>
          <p className="pricing__subtitle">{t('pricing.subtitle')}</p>
        </div>

        <div className="pricing__grid" role="list" aria-label={t('pricing.listLabel')}>
          {plans.map(plan => (
            <Card
              key={plan.key}
              featured={plan.featured}
              badge={plan.featured ? t('pricing.popular') : undefined}
              header={
                <>
                  <h3 className="pricing__plan-name">{t(`pricing.${plan.key}.name`)}</h3>
                  <p className="pricing__plan-desc">{t(`pricing.${plan.key}.description`)}</p>
                </>
              }
              className="pricing__card"
            >
              <p className="pricing__price-line">
                <span className="pricing__price">{t(`pricing.${plan.key}.price`)}</span>
                <span className="pricing__period">/{t('pricing.perMonth')}</span>
              </p>

              <Button
                variant={plan.variant}
                size="md"
                fullWidth
                onClick={() => navigate(`/pricing`)}
              >
                {t(`pricing.${plan.key}.cta`)}
              </Button>

              <ul className="pricing__features" aria-label={t(`pricing.${plan.key}.featuresLabel`)}>
                <li>{t(`pricing.${plan.key}.feature1`)}</li>
                <li>{t(`pricing.${plan.key}.feature2`)}</li>
                <li>{t(`pricing.${plan.key}.feature3`)}</li>
                <li>{t(`pricing.${plan.key}.feature4`)}</li>
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
