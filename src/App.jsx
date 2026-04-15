import React from 'react'
import { Helmet } from 'react-helmet-async'
import Footer from '@components/ui/display/Footer'
import Home from '@pages/home/Home'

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
			<Home />
			<Footer />
		</>
	)
}

export default App
