import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from './Hero';
import Channel1 from "./Channel1";
import Channel2 from "./Channel2";
import Channel3 from "./Channel3";
// import Channel4 from "./Channel4";
import DigitalEcosystem from "./DigitalEcosystem";
import CompetitiveEdge from "./CompetitiveEdge";
import HowWeWorkTogether from "./HowWeWorkTogether";
import WhoCanPartner from "./WhoCanPartner";
import BusinessHappens from "./Business-Happens";
import Journey from "./Journey";
import GlobalVision from "./Global-Vision";
import LetsBuild from "./Lets-build";
import Faqs from "./Faqs";
import Media_Gallery from "./MediaGallery";

const ChannelPartner = () => {
  return (
    <>
      <Header />
      <Hero />
      <Channel1/>
      <Channel2/>
      <Channel3/>
      <Media_Gallery/>
      {/* <Channel4/> */}
      <Journey/>
      
      <DigitalEcosystem/>
      <CompetitiveEdge/>
      <HowWeWorkTogether/>
      <WhoCanPartner/>
      <GlobalVision/>
      <BusinessHappens/>
      <Faqs/>
      <LetsBuild/>
      {/* <CTA /> */}
      <Footer />
    </>
  );
};

export default ChannelPartner;
