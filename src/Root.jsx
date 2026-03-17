import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import useLenis from './cfg/useLenis'
import Header from './display/components/ui/display/Header'
import ContactPage from './display/pages/contact/ContactPage'
import FeaturesPage from './display/pages/features/FeaturesPage'
import PricingPage from './display/pages/pricing/PricingPage'
import App from './App'

const Root = () => {
	useLenis()

	return (
		<BrowserRouter>
			<Header />
			<main>
				<Routes>
					<Route path="/" element={<App />} />
					<Route path="/features" element={<FeaturesPage />} />
					<Route path="/pricing" element={<PricingPage />} />
					<Route path="/contact" element={<ContactPage />} />
				</Routes>
			</main>
		</BrowserRouter>
	)
}

export default Root

