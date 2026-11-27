import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import InternshipForm from "./Form";
import Faqs from "./Faqs";
import InternCTA from "./InternshipCta";
import Internship1 from "./Internship1";
import Internship2 from "./internship2";
import Digital from "./Digital";
import Sales from "./Sales";


const Internship = () => {
  return (
    <>
      <Header />
      <Hero />
      <Internship2/>
      <InternshipForm/>
      <Digital/>
      <Sales/>
      <Internship1/>
      <Faqs/>
      <InternCTA/>
      <CTA />
      <Footer />
    </>
  );
};

export default Internship;
