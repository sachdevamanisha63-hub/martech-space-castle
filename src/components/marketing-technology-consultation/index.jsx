import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import Service2 from './Service2';
import Service from './Service';
import Service1 from './Service1';

const MarTechCon = () => {
  return (
    <>
      <Header />
      <Hero />
      <Service1 />
      <Service />
      <Service2 />
      <CTA />
      <Footer />
    </>
  );
};

export default MarTechCon;
