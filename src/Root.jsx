import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import useLenis from './cfg/useLenis'
import Header from './display/components/ui/display/Header'
import Home from './display/pages/home/Home'
import App from './App'

const Root = () => {
	useLenis()

	return (
		<BrowserRouter>
			<Header />
			<main>
				<Routes>
					<Route path="/" element={<App />} />
				</Routes>
			</main>
		</BrowserRouter>
	)
}

export default Root

