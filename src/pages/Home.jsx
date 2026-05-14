import React from 'react';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import AboutSection from '../components/sections/AboutSection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import BestProductShowcase from '../components/sections/BestProductShowcase';
import Products from '../components/sections/Products';
import Testimonials from '../components/sections/Testimonials';
import Goals from '../components/sections/Goals';
import ElectionProgramme from '../components/sections/ElectionProgramme';
import Enquiry from '../components/sections/Enquiry';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <Stats />
      <AboutSection />
      <WhyChooseUs />
      <BestProductShowcase />
      <Products />
      <Testimonials />
      <Goals />
      <ElectionProgramme />
      <Enquiry />
      <Contact />
    </>
  );
};

export default Home;
