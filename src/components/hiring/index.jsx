import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import Join from "./Join";
import Hiring1 from "./Hiring1";
import Hiring2 from "./Hiring2";
import JobContentArea from "./Job-Content-Area";
import JobPostArea from "./Job-Post-Area";

const Hiring = () => {
  return (
    <>
      <Header />
      <Hero />
      <JobContentArea/>
      <JobPostArea/>
      <Join />
      <Hiring2 />
      <Hiring1 />
      <CTA />
      <Footer />
    </>
  );
};

export default Hiring;
