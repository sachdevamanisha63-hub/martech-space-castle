import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import Faq from './Faq';

const FAQ = () => {
  return (
    <>
      <Header />
      <Hero />
      <Faq />
      <CTA />
      <Footer />
    </>
  );
};

export default FAQ;
