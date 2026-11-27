import React from "react";
import SEO from "../common/seo";
import TermsCondition from "../components/terms-condition";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Terms & Conditions | Marketing Tech Consultants"}
        metades={
          "Understand the terms of service, disclaimers, and legal responsibilities for using Martech Space Castle’s website and consultancy."
        }
      />
      <TermsCondition />
    </Wrapper>
  );
};

export default index;
