import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from "./Hero";
import WhyChoose from "./WhyChoose";
import Faqs from "./Faqs";
import Skills from "./Skills";
import CourseDetails from "./CourseDetails";
import Journey from "./Journey";
import SkillsJoin from "./Skill-join";
import StartCareer from "./StartCareer";


const DigitalMarketing = () => {
  return (
    <>
      <Header />
      <Hero />
      <Skills/>
       <WhyChoose/>  
      <CourseDetails/>
      <SkillsJoin/>
      <Journey/>
      <Faqs/>
      <StartCareer/>
      <CTA />
      <Footer />
    </>
  );
};

export default DigitalMarketing;
