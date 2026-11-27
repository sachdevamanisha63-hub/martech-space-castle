import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import MartechSc from './Martech';
import About from './About';
// import Hero from './components/Hero';


const MartechSpaceCastle = () => {
  return (
    <>
      <Header />
      {/* <Hero /> */}
      <About />
      <MartechSc />
      <CTA />
      <Footer />
    </>
  );
};

export default MartechSpaceCastle;
