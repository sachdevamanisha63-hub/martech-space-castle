import React from "react";
import SEO from "../../common/seo";
import InstagramLeadGeneration from "@/src/components/blogs/instagram-lead-generation-small-businesses-2026";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
      "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Instagram Lead Generation Strategy for Small Businesses in 2026",
  "description": "Learn how small businesses can turn Instagram likes into real leads using Reels, DMs, Stories, and smart lead generation strategies in 2026.",
  "author": {
    "@type": "Person",
    "name": "Gursimran Singh"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Martech Space Castle",
    "logo": {
      "@type": "ImageObject",
      "url": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/instagram-lead-generation-small-businesses-2026"
  },
   "datePublished": "2026-05-25",
  "dateModified": "2026-05-25",
  "keywords": [
    "brand strategy consultant",
    "social media marketing agency for small business",
    "Instagram lead generation",
    "Instagram marketing strategy",
    "social media lead generation",
    "Instagram sales funnel",
    "Instagram leads for small business",
    "digital marketing strategy 2026"
  ],
  "articleSection": "Social Media Marketing & Lead Generation",
  "inLanguage": "en"

  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Instagram Lead Generation for Small Businesses (2026)"}
        metades={
          "Learn how small businesses can turn Instagram likes into real leads using Reels, DMs, Stories, and smart lead generation strategies in 2026."
        }
      />
     <InstagramLeadGeneration/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
