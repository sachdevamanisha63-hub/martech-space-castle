import React from "react";
import SEO from "../../common/seo";
import AiEraEeatContentThatRanks from "../../components/blogs/ai-era-eeat-content-that-ranks";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Building Trust in the AI Era: Authority, E-E-A-T & Content That Ranks",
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
      "@id": "https://martechspacecastle.com/blogs/ai-era-eeat-content-that-ranks"
    },
    "datePublished": "2025-12-02",
    "dateModified": "2025-12-02",
    "keywords": [
      "ai",
      "content strategy",
      "EEAT"
    ],
    "articleSection": "AI & Content Strategy",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Building Trust in the AI Era: Authority, E-E-A-T & Content That Ranks"}
        metades={
          "Learn how AI, content strategy, and Google’s E-E-A-T framework shape trust and rankings in 2025. Discover how to build authority, authenticity, and high-quality content that performs."
        }
      />
      <AiEraEeatContentThatRanks />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
