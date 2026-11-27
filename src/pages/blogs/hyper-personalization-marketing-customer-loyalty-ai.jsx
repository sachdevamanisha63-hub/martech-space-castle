import React from "react";
import SEO from "../../common/seo";
import HyperPersonalization from "@/src/components/blogs/hyper-personalization-marketing-customer-loyalty-ai";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
      "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/hyper-personalization-marketing-customer-loyalty-ai/#article",
  "headline": "5 Hyper-Personalization Strategies That Increase Customer Loyalty",
  "description": "Learn 5 hyper-personalization strategies using AI to improve customer loyalty, engagement, and repeat purchases.",
  "author": {
    "@type": "Organization",
    "name": "Martech Space Castle"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Martech Space Castle",
    "logo": {
      "@type": "ImageObject",
      "url": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png"
    }
  },
  "articleSection": "AI Marketing",
  "keywords": "hyper-personalization marketing, AI hyper-personalization, customer loyalty strategies, personalized content marketing, AI marketing consultant",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/hyper-personalization-marketing-customer-loyalty-ai/"
  },
  "inLanguage": "en-IN"

  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"5 Hyper-Personalization Strategies to Improve Customer Loyalty (AI Marketing)"}
        metades={
          "Learn 5 powerful hyper-personalization marketing strategies to increase customer loyalty using AI. Improve engagement, retention, and repeat purchases with smart personalization techniques."
        }
      />
      <HyperPersonalization/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
