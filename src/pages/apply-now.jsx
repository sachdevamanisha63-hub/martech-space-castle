import React from "react";
import SEO from "../common/seo";
import Wrapper from "../layout/wrapper";
import ApplyNow from "../components/apply-now";
const index = () => {
  return (
    <Wrapper>
      {/* <SEO 
        pageTitle={"Contact Martech Space Castle | Marketing Technology Consultants"}
        metades={
          "Need help with branding, growth, or tech strategy? Contact our marketing consultants in Mohali for expert guidance."
        }
      /> */}
      <ApplyNow/>
      
    </Wrapper>
  );
};

export default index;
