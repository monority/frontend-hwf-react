import React from 'react';
import { Helmet } from 'react-helmet-async';
import Footer from './display/components/ui/display/Footer';
import Examples from './display/pages/home/Examples';
import Faq from './display/pages/home/Faq';
import Hero from './display/pages/home/Hero';
import Pricing from './display/pages/home/Pricing';
import Powered from './display/pages/home/Powered';
import Steps from './display/pages/home/Steps';

const App = () => {
  return (
    <>
      <Helmet>
        <title>HumanWorkForce - AI-Powered Recruitment Platform</title>
        <meta
          name="description"
          content="HumanWorkForce is a modern React application for exploring and presenting model content with a fast, lightweight interface."
        />
        <meta property="og:title" content="HumanWorkForce - AI-Powered Recruitment Platform" />
        <meta
          property="og:description"
          content="Discover vetted human specialists for your business projects with our AI-driven platform."
        />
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
  );
};

export default App;
