import React from "react";
import Footer from "@/src/layout/Footer/Footer";
import Header from "@/src/layout/TopBar/Header";
import CTA from '@/src/layout/CTA';
import Hero from "./Hero";
import Career3 from "./Career3";
import Career1 from "./Career1";
import Career2 from "./Career2";
import Faqs from "./Faqs";
import Career4 from "./Carrer4";

const Career = () => {
    return (
        <>
            <Header />
            <Hero />
            <Career1 />
            <Career3 />
            <Career2 />
            <Faqs />
            <Career4 />
            <CTA />
            <Footer />
        </>
    );
};

export default Career;
