import React from "react";
import SEO from "../../common/seo";
import VoiceSearchOptimizationFgb from "../../components/blogs/voice-search-optimization-for-global-brands";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Voice Search Optimization: New SEO Frontier for Global Brands",
    "description": "Discover how voice search optimization is transforming SEO for global brands. Learn top strategies for voice search marketing, local SEO, and schema for voice-first ranking.",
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
      "@id": "https://martechspacecastle.com/blogs/voice-search-optimization-for-global-brands"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/11/voice-search-optimization-blog-banner.jpg",
    "datePublished": "2025-11-12",
    "dateModified": "2025-11-12",
    "keywords": [
      "voice search optimization",
      "seo for voice search",
      "voice search marketing",
      "voice-first SEO",
      "voice assistant optimization"
    ],
    "articleSection": "SEO & Digital Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Voice Search Optimization: The New SEO Frontier for Global Brands (2025 Guide)"}
        metades={
          "Discover how voice search optimization is transforming SEO for global brands. Explore key strategies for voice marketing, local SEO, and schema to boost voice-first rankings."
        }
      />
      <VoiceSearchOptimizationFgb />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
