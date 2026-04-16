import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import useLenis from './cfg/useLenis';
import Header from './display/components/ui/display/Header';
import ScrollToTop from './display/components/utils/ScrollToTop';
import App from './App';

const AboutPage = React.lazy(() => import('./display/pages/about/AboutPage'));
const ContactPage = React.lazy(() => import('./display/pages/contact/ContactPage'));
const ContactSuccessPage = React.lazy(() => import('./display/pages/contact/ContactSuccessPage'));
const DemoPage = React.lazy(() => import('./display/pages/demo/DemoPage'));
const FeaturesPage = React.lazy(() => import('./display/pages/features/FeaturesPage'));
const IntegrationsPage = React.lazy(() => import('./display/pages/integrations/IntegrationsPage'));
const LegalPage = React.lazy(() => import('./display/pages/legal/LegalPage'));
const NotFoundPage = React.lazy(() => import('./display/pages/NotFoundPage'));
const PricingPage = React.lazy(() => import('./display/pages/pricing/PricingPage'));
const ResourcesPage = React.lazy(() => import('./display/pages/resources/ResourcesPage'));
const SecurityPage = React.lazy(() => import('./display/pages/security/SecurityPage'));
const TestimonialsPage = React.lazy(() => import('./display/pages/testimonials/TestimonialsPage'));
const ThankYouPage = React.lazy(() => import('./display/pages/ThankYouPage'));
const UseCasesPage = React.lazy(() => import('./display/pages/use-cases/UseCasesPage'));

const Root = () => {
  useLenis();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <main>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/demo" element={<DemoPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/use-cases" element={<UseCasesPage />} />
            <Route path="/integrations" element={<IntegrationsPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/success" element={<ContactSuccessPage />} />
            <Route path="/thank-you" element={<ThankYouPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
    </BrowserRouter>
  );
};

export default Root;
