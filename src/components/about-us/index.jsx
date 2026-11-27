import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import About from './About';
import Hero from './Hero';
import Service from './Service';
import Testimonial from './Testimonial';
import Blog1 from './Blog1';

// import Blog from './Blog';

const AboutUs = () => {
  return (
    <>
      <Header />
      <Hero />
      <Service />
      <About />
      <Testimonial />
      <Blog1 />
      {/* <Blog /> */}
      <CTA />
      <Footer />
    </>
  );
};

export default AboutUs;
