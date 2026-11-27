import React from "react";
import SEO from "../../common/seo";
import AIForMarketing from "@/src/components/blogs/ai-for-marketing-in-2026-how-businesses-can-scale-content-effortlessly";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "AI for Marketing in 2026: How Businesses Can Scale Content Effortlessly",
    "description": "Learn how AI, content strategy, and Google’s E-E-A-T framework shape trust and rankings in 2025. Discover how to build authority, authenticity, and high-quality content that performs.",
    "author": {
      "@type": "Person",
      "name": "Divya Bansal"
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
      "@id": "https://martechspacecastle.com/blogs/ai-for-marketing-in-2026-how-businesses-can-scale-content-effortlessly"
    },
    "datePublished": "2026-04-02",
    "dateModified": "2026-04-02",
    "keywords": [
      "ai",
      "content strategy",
      "EEAT"
    ],
    "articleSection": "AI for Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"AI for Marketing in 2026: How Businesses Can Scale Content Effortlessly"}
        metades={
          "Learn how AI, content strategy, and Google’s E-E-A-T framework shape trust and rankings in 2025. Discover how to build authority, authenticity, and high-quality content that performs."
        }
      />
      <AIForMarketing />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
