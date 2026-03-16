import React from 'react'
import Hero from './display/pages/home/Hero'
import Powered from './display/pages/home/Powered'
import Steps from './display/pages/home/Steps'

const App = () => {
	return (
		<>
			<div className="body__background" />
			<Hero />
			<Powered />
			<Steps />
		</>
	)
}

export default App
