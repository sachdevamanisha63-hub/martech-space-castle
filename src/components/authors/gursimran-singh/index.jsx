import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Gursimran from './Gursimran';
import About from './About';
// import Hero from './components/Hero';


const GursimranSingh = () => {
  return (
    <>
      <Header />
      {/* <Hero /> */}
      <About />
      <Gursimran />
      <CTA />
      <Footer />
    </>
  );
};

export default GursimranSingh;
