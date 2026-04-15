import React, { Suspense, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import useLenis from '@cfg/useLenis'
import Header from '@components/ui/display/Header'
import ScrollToTop from '@components/utils/ScrollToTop'
import ErrorBoundary from '@/components/ErrorBoundary'
import App from './App'

const AboutPage = React.lazy(() => import('@pages/about/AboutPage'))
const ContactPage = React.lazy(() => import('@pages/contact/ContactPage'))
const ContactSuccessPage = React.lazy(() => import('@pages/contact/ContactSuccessPage'))
const DemoPage = React.lazy(() => import('@pages/demo/DemoPage'))
const FeaturesPage = React.lazy(() => import('@pages/features/FeaturesPage'))
const IntegrationsPage = React.lazy(() => import('@pages/integrations/IntegrationsPage'))
const LegalPage = React.lazy(() => import('@pages/legal/LegalPage'))
const NotFoundPage = React.lazy(() => import('@pages/NotFoundPage'))
const PricingPage = React.lazy(() => import('@pages/pricing/PricingPage'))
const ResourcesPage = React.lazy(() => import('@pages/resources/ResourcesPage'))
const SecurityPage = React.lazy(() => import('@pages/security/SecurityPage'))
const TestimonialsPage = React.lazy(() => import('@pages/testimonials/TestimonialsPage'))
const ThankYouPage = React.lazy(() => import('@pages/ThankYouPage'))
const UseCasesPage = React.lazy(() => import('@pages/use-cases/UseCasesPage'))

const Root = () => {
	useLenis()

	// Précharger les pages importantes pour améliorer les performances
	useEffect(() => {
		// Précharger les pages critiques
		const preloadPages = [
			import('@pages/contact/ContactPage'),
			import('@pages/demo/DemoPage'),
			import('@pages/pricing/PricingPage'),
			import('@pages/features/FeaturesPage')
		]

		preloadPages.forEach(preload => preload.catch(() => { }))
	}, [])

	return (
		<BrowserRouter>
			<ScrollToTop />
			<Header />
			<main>
				<ErrorBoundary>
					<Suspense fallback={<div className="loading-spinner">Loading...</div>}>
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
				</ErrorBoundary>
			</main>
		</BrowserRouter>
	)
}

export default Root

