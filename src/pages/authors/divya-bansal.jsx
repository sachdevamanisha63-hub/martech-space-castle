import React from "react";
import SEO from "../../common/seo";
import DivyaBansal from "../../components/authors/divya-bansal";
import Wrapper from "../../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Divya Bansal – Brand & Technology Consultant"}
        metades={
          "Learn from Divya Bansal’s expertise in branding, martech solutions, and strategic consulting for startups and SMBs in Mohali and beyond."
        }
      />
      <DivyaBansal />
    </Wrapper>
  );
};

export default index;
