import React from "react";
import SEO from "../common/seo";
import FAQ from "../components/faq";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Frequently Asked Questions | Martech & Startup Marketing Experts"}
        metades={
          "Find answers to common questions about marketing tech, brand strategy, and startup consulting at Martech Space Castle."
        }
      />
      <FAQ />
    </Wrapper>
  );
};

export default index;
