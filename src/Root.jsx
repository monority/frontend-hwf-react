import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import useLenis from './cfg/useLenis'
import Header from './display/components/ui/display/Header'
import AboutPage from './display/pages/about/AboutPage'
import ContactPage from './display/pages/contact/ContactPage'
import ContactSuccessPage from './display/pages/contact/ContactSuccessPage'
import DemoPage from './display/pages/demo/DemoPage'
import FeaturesPage from './display/pages/features/FeaturesPage'
import IntegrationsPage from './display/pages/integrations/IntegrationsPage'
import LegalPage from './display/pages/legal/LegalPage'
import NotFoundPage from './display/pages/NotFoundPage'
import PricingPage from './display/pages/pricing/PricingPage'
import ResourcesPage from './display/pages/resources/ResourcesPage'
import SecurityPage from './display/pages/security/SecurityPage'
import TestimonialsPage from './display/pages/testimonials/TestimonialsPage'
import ThankYouPage from './display/pages/ThankYouPage'
import UseCasesPage from './display/pages/use-cases/UseCasesPage'
import ScrollToTop from './display/components/utils/ScrollToTop'
import App from './App'

const Root = () => {
	useLenis()

	return (
		<BrowserRouter>
			<ScrollToTop />
			<Header />
			<main>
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
			</main>
		</BrowserRouter>
	)
}

export default Root

