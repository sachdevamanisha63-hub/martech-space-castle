import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Auth from './Auth';
import Hero from './Hero';


const Authors = () => {
  return (
    <>
      <Header />
      <Hero />
      <Auth />
      <CTA />
      <Footer />
    </>
  );
};

export default Authors;
