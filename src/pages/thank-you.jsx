import React from "react";
import SEO from "../common/seo";
import ThankYou from "../components/thank-you";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Thank You | Marketing Tech Consultants"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />
      <ThankYou />
    </Wrapper>
  );
};

export default index;
