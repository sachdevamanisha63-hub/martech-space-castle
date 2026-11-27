import React from "react";
import SEO from "../common/seo";
import Wrapper from "../layout/wrapper";
import Career from "../components/career";
const index = () => {
  return (
    <Wrapper>
      {/* <SEO 
        pageTitle={"Contact Martech Space Castle | Marketing Technology Consultants"}
        metades={
          "Need help with branding, growth, or tech strategy? Contact our marketing consultants in Mohali for expert guidance."
        }
      /> */}
      <Career/>
     
    </Wrapper>
  );
};

export default index;
