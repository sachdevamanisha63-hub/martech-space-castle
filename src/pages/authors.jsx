import React from "react";
import SEO from "../common/seo";
import Authors from "../components/authors";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Meet Our Marketing Technology Experts | Authors"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />
      <Authors />
    </Wrapper>
  );
};

export default index;
