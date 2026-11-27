import React from "react";
import SEO from "../common/seo";
import MarTechCon from "../components/marketing-technology-consultation";
import Wrapper from "../layout/wrapper";
import HomeSchema from "../common/schema-seo/home-schema";

const index = () => {

  const marketingTechnologyServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://martechspacecastle.com/marketing-technology-consultation/#service",
    "name": "Marketing Technology Consultation",
    "description":
      "Marketing technology consulting services helping businesses select, implement, optimize, and automate marketing systems, CRM platforms, analytics tools, AI marketing solutions, and lead generation technologies.",
    "serviceType": "Marketing Technology Consulting",
    "provider": {
      "@type": "Organization",
      "@id": "https://martechspacecastle.com/#organization",
      "name": "Martech Space Castle"
    },
    "audience": {
      "@type": "Audience",
      "audienceType": "Startups, Businesses, Marketing Teams"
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
    "url": "https://martechspacecastle.com/marketing-technology-consultation/"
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
        "name": "Marketing Technology Consultation",
        "item": "https://martechspacecastle.com/marketing-technology-consultation/"
      }
    ]
  };

  return (
    <Wrapper>
      <SEO
        pageTitle={"Top Marketing Technology Consultants in Mohali | Martech Guidance"}
        metades={
          "Need help with marketing tech? We guide startups & SMBs in Mohali with smart tools, platforms, and strategies to scale effectively."
        }
      />

      <MarTechCon />

      <HomeSchema data={marketingTechnologyServiceSchema} />
      <HomeSchema data={breadcrumbSchema} />
    </Wrapper>
  );
};

export default index;