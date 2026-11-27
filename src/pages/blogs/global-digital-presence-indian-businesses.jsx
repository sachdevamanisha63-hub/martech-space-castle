import React from "react";
import SEO from "../../common/seo";
import GlobalDigital from "../../components/blogs/global-digital-presence-indian-businesses";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/global-digital-presence-indian-businesses/#article",
  "headline": "Why Indian Businesses Need a Global Digital Presence to Compete Internationally",
  "description": "Discover why Indian businesses need a global digital presence to reach international customers. Explore global digital marketing, international SEO, branding and AI-powered growth strategies.",
  "author": {
    "@type": "Person",
    "name": "Gursimran Singh"
  },
  "publisher": {
    "@type": "Organization",
    "@id": "https://martechspacecastle.com/#organization",
    "name": "Martech Space Castle",
    "url": "https://martechspacecastle.com/",
    "logo": {
      "@type": "ImageObject",
      "url": "https://martechspacecastle.com/_next/static/media/Martech-Black-Logo.1d4b0538.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/global-digital-presence-indian-businesses/"
  },
  "articleSection": "Global Digital Marketing",
  "keywords": [
    "Global Digital Presence",
    "Global Digital Marketing Agency",
    "International SEO Services",
    "Digital Marketing Services in India",
    "Best Digital Marketing Company in India",
    "International Business Expansion",
    "Digital Marketing Agency",
    "Global Digital Marketing",
    "International Brand Visibility",
    "AI-Powered Marketing"
  ],
  "inLanguage": "en-IN"
};

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Global Digital Presence: Why Indian Businesses Need It"}
        metades={
          "Discover why Indian businesses need a global digital presence. Explore international SEO, global branding, AI marketing and technology for international growth."
        }
      />
      <GlobalDigital/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
