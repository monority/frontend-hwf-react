import React from 'react'
import { Helmet } from 'react-helmet-async'
import Footer from '@components/ui/display/Footer'
import Examples from '@pages/home/Examples'
import Faq from '@pages/home/Faq'
import Hero from '@pages/home/Hero'
import Pricing from '@pages/home/Pricing'
import Powered from '@pages/home/Powered'
import Steps from '@pages/home/Steps'

const App = () => {
	return (
		<>
			<Helmet>
				<title>HumanWorkForce - AI Recruiter Platform</title>
				<meta name="description" content="HumanWorkForce is a modern React application for exploring and presenting model content with a fast, lightweight interface." />
				<meta property="og:title" content="HumanWorkForce - AI Recruiter Platform" />
				<meta property="og:description" content="Discover vetted human specialists matched by our AI recruiter platform." />
				<meta property="og:type" content="website" />
			</Helmet>
			<div className="body__background" />
			<Hero />
			<Powered />
			<Steps />
			<Examples />
			<Pricing />
			<Faq />
			<Footer />
		</>
	)
}

export default App
