import React from 'react'
import Examples from './display/pages/home/Examples'
import Faq from './display/pages/home/Faq'
import Hero from './display/pages/home/Hero'
import Pricing from './display/pages/home/Pricing'
import Powered from './display/pages/home/Powered'
import Steps from './display/pages/home/Steps'

const App = () => {
	return (
		<>
			<div className="body__background" />
			<Hero />
			<Powered />
			<Steps />
			<Examples />
			<Pricing />
			<Faq />
		</>
	)
}

export default App
