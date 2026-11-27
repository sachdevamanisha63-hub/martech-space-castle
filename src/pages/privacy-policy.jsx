import React from "react";
import SEO from "../common/seo";
import PrivacyPolicy from "../components/privacy-policy";
import Wrapper from "../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Privacy Policy | Martech Space Castle – Marketing Technology Consultant"}
        metades={
          "Read our privacy policy to understand how we handle your personal information and website data securely and responsibly."
        }
      />
      <PrivacyPolicy />
    </Wrapper>
  );
};

export default index;
