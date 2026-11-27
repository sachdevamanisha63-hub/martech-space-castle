import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import Hero from "./Hero";
import CTA from '@/src/layout/CTA';
import ApplyForm from "./Apply-Form";

const ApplyNow = () => {
  return (
    <>
      <Header />
      <Hero/>
      <ApplyForm/>
      <CTA />
      <Footer />
    </>
  );
};

export default ApplyNow;
