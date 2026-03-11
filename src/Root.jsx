import React from 'react'
import Hero from './display/pages/home/Hero'
import useLenis from './cfg/useLenis'

const Root = () => {
	useLenis()

	return (
		<>
			<header id="header" />
			<main>
				<Hero />
			</main>
			<footer id="footer" />
		</>
	)
}

export default Root;

