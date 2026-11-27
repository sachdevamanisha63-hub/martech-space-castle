import React from "react";
import SEO from "../../common/seo";
import ApiFirstDesignMachineLearningModernWebArchitecture from "../../components/blogs/api-first-design-machine-learning-modern-web-architecture";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "API-First Design + Machine Learning: The Combo That Will Future-Proof Every Digital Platform in 2025",
    "description": "Learn how API-first design and machine learning power modern web architecture. Discover scalable systems, ML APIs, and future-ready digital platforms for 2025.",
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
      "@id": "https://martechspacecastle.com/blogs/api-first-design-machine-learning-modern-web-architecture"
    },
    "datePublished": "2025-11-24",
    "dateModified": "2025-11-24",
    "keywords": [
      "api first design",
      "web platform architecture",
      "modern web architecture",
      "ai for developers",
      "machine learning api"
    ],
    "articleSection": "Technology & AI",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"API-First Design + ML: Smarter Web Architecture for 2025"}
        metades={
          "Learn how API-first design and machine learning power modern web architecture. Discover scalable systems, ML APIs, and future-ready digital platforms for 2025."
        }
      />
      <ApiFirstDesignMachineLearningModernWebArchitecture />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
