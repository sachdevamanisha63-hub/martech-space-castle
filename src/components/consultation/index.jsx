import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import ConsultationBook from './Consultation';

const Consultation = () => {
  return (
    <>
      <Header />
      <ConsultationBook />
      <CTA />
      <Footer />
    </>
  );
};

export default Consultation;
