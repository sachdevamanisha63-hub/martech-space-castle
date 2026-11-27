import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Page from './page';

const Error = () => {
  return (
    <>
      <Header />
      <Page />
      <CTA />
      <Footer />
    </>
  );
};

export default Error;
