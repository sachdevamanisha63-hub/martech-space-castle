import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import Service from './Service';

const InteractiveContentSfv = () => {
  return (
    <>
      <Header />
      <Hero />
      <Service />
      <CTA />
      <Footer />
    </>
  );
};

export default InteractiveContentSfv;
