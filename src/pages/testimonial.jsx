import React from "react";
import SEO from "../common/seo";
import Testimonial from "../components/testimonial";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Testimonial | Marketing Tech Consultants"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />
      <Testimonial />
    </Wrapper>
  );
};

export default index;
