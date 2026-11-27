import React from "react";
import SEO from "../common/seo";
import Error from "../components/error";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"404 | Marketing Tech Consultants"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />
      <Error />
    </Wrapper>
  );
};

export default index;
