import React from "react";
import SEO from "../../common/seo";
import MartechSpaceCastle from "../../components/authors/martech-space-castle";
import Wrapper from "../../layout/wrapper";

const index = () => {
  return (
    <Wrapper>
      <SEO 
        pageTitle={"Meet Our Marketing Technology Experts | Martech Space Castle Authors"}
        metades={
          "Learn from industry experts in marketing technology, brand strategy, and consulting. Discover insights from Martech Space Castle’s top consultants."
        }
      />
      <MartechSpaceCastle />
    </Wrapper>
  );
};

export default index;
