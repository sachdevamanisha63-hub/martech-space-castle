import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import About from './About';
import Hero from './Hero';
import Service from './Service';
import Solution from './Solution';
import Work from './Work';
import Testimonial from './Testimonial';
import Blog1 from './Blog1';
import Contact from './Contact';
import RecentClients from "./clients";
import WhyChoose from "./Whychoose";
import BusinessChallenges from "./Businesschallenges";
import Banner from "./Banner";
import VideoBanner from "./VideoBanner";

const HomeOne = () => {
  return (
    <>
      <Header />
      {/* <VideoBanner/> */}
      <Banner/>
      <Hero />
      <Service />
      <About />
      <Contact />
      <Work />
      <Solution />
      <RecentClients/>
      <BusinessChallenges/>
      <WhyChoose/>
      <Testimonial />
      <Blog1 />
      <CTA />
      <Footer />
    </>
  );
};

export default HomeOne;
