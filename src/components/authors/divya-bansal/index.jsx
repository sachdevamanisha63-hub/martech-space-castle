import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Divya from './Divya';
import About from './About';
// import Hero from './components/Hero';


const DivyaBansal = () => {
  return (
    <>
      <Header />
      {/* <Hero /> */}
      <About />
      <Divya />
      <CTA />
      <Footer />
    </>
  );
};

export default DivyaBansal;
