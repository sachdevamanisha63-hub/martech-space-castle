import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Blog from './Blog';
import Hero from './Hero';
import Service1 from './Service';
import ServiceCb from './Service-cb';
import ServiceWd from './Service-wd';
import ServiceDm from './Service-dm';
import ServiceSad from './Service-sad';

const Service = () => {
  return (
    <>
      <Header />
      <Hero />
      <Blog />
      <Service1 />
      <ServiceCb />
      <ServiceWd />
      <ServiceDm />
      <ServiceSad />
      <CTA />
      <Footer />
    </>
  );
};

export default Service;