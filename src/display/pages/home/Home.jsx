import React from 'react';
import HeroModern from './HeroModern';
import Examples from './Examples';
import Steps from './Steps';
import Pricing from './Pricing';
import Faq from './Faq';
import Powered from './Powered';

const Home = () => {
  return (
    <main role="main">
      <HeroModern />
      <Examples />
      <Steps />
      <Pricing />
      <Faq />
      <Powered />
    </main>
  );
};

export default Home;
