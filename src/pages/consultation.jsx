import React from "react";
import SEO from "../common/seo";
import Consultation from "../components/consultation";
import Wrapper from "../layout/wrapper";
import HomeSchema from "../common/schema-seo/home-schema";

const index = () => {

  const consultationServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://martechspacecastle.com/consultation/#service",
    "name": "Marketing & Technology Consultation",
    "description":
      "Marketing and technology consultation services helping startups, businesses, and brands improve growth, marketing performance, technology adoption, customer acquisition, and business scalability.",
    "serviceType": "Business Consulting",
    "provider": {
      "@type": "Organization",
      "@id": "https://martechspacecastle.com/#organization",
      "name": "Martech Space Castle"
    },
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "url": "https://martechspacecastle.com/consultation/"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://martechspacecastle.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Consultation",
        "item": "https://martechspacecastle.com/consultation/"
      }
    ]
  };

  return (
    <Wrapper>
      <SEO
        pageTitle={"Marketing Technology Consultant in Mohali | Chandigarh"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />

      <Consultation />

      <HomeSchema data={consultationServiceSchema} />
      <HomeSchema data={breadcrumbSchema} />
    </Wrapper>
  );
};

export default index;