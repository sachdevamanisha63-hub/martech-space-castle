import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import Blog from './Blog';
// import TestimonialUs from './Testimonial';

const Testimonial = () => {
  return (
    <>
      <Header />
      <Hero />
      <Blog />
      <CTA />
      <Footer />
    </>
  );
};

export default Testimonial;
