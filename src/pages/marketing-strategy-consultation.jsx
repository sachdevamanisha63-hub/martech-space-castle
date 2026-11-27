import React from "react";
import SEO from "../common/seo";
import MarStrCon from "../components/marketing-strategy-consultation";
import Wrapper from "../layout/wrapper";
import HomeSchema from "../common/schema-seo/home-schema";

const index = () => {

  const marketingStrategyServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://martechspacecastle.com/marketing-strategy-consultation/#service",
    "name": "Marketing Strategy Consultation",
    "description":
      "Marketing strategy consulting services for startups, small businesses, and growing brands. We help businesses develop customer acquisition strategies, brand positioning, growth plans, marketing roadmaps, and performance-focused marketing systems.",
    "serviceType": "Marketing Strategy Consulting",
    "provider": {
      "@type": "Organization",
      "@id": "https://martechspacecastle.com/#organization",
      "name": "Martech Space Castle"
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Startups, Small Businesses, Growing Brands"
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Mohali"
      },
      {
        "@type": "City",
        "name": "Chandigarh"
      },
      {
        "@type": "City",
        "name": "Panchkula"
      },
      {
        "@type": "Country",
        "name": "India"
      }
    ],
    "url": "https://martechspacecastle.com/marketing-strategy-consultation/"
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
        "name": "Marketing Strategy Consultation",
        "item": "https://martechspacecastle.com/marketing-strategy-consultation/"
      }
    ]
  };

  return (
    <Wrapper>
      <SEO
        pageTitle={"Marketing Strategy Consultation for Startups & SMBs | Mohali"}
        metades={
          "Get expert marketing strategy consultation from top consultants in Mohali. We guide startups & small businesses with data-driven, tech-enabled growth plans."
        }
      />

      <MarStrCon />

      <HomeSchema data={marketingStrategyServiceSchema} />
      <HomeSchema data={breadcrumbSchema} />
    </Wrapper>
  );
};

export default index;