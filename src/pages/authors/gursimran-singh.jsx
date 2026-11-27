import React from "react";
import SEO from "../../common/seo";
import GursimranSingh from "../../components/authors/gursimran-singh";
import Wrapper from "../../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Gursimran Singh – Marketing Technology Consultant & Author | Mohali"}
        metades={
          "Read expert insights from Gursimran Singh – a marketing technology consultant guiding startups with data-driven strategies, brand growth & innovation."
        }
      />
      <GursimranSingh />
    </Wrapper>
  );
};

export default index;
