import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import AboutUs from '../components/sections/AboutUs';
import Services from '../components/sections/Services';
import Portfolio from '../components/sections/Portfolio';
import Testimonials from '../components/sections/Testimonials';
import Pricing from '../components/sections/Pricing';
import CallToAction from '../components/sections/CallToAction';
import ScrollToTop from '../components/ui/ScrollToTop';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <Services />
        <Portfolio />
        <Testimonials />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home;