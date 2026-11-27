import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Contact from './Contact';
import Hero from './Hero';

// import Blog from './Blog';

const HomeOne = () => {
  return (
    <>
      <Header />
      <Hero />
      <Contact />
      <CTA />
      <Footer />
    </>
  );
};

export default HomeOne;
