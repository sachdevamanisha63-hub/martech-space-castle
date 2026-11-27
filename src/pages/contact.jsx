import React from "react";
import SEO from "../common/seo";
import Contact from "../components/contact";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Contact Martech Space Castle | Marketing Technology Consultants"}
        metades={
          "Need help with branding, growth, or tech strategy? Contact our marketing consultants in Mohali for expert guidance."
        }
      />
      <Contact />
    </Wrapper>
  );
};

export default index;
