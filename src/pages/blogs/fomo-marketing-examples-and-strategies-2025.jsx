import React from "react";
import SEO from "../../common/seo";
import FomoMarketingExamplesandStrategies from "../../components/blogs/fomo-marketing-examples-and-strategies-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "10 Real FOMO Marketing Examples & Strategies for 2025",
    "description": "Explore 10 real-world FOMO marketing examples brands use in 2025. Learn how fear of missing out, social proof, and smart digital tactics boost conversions instantly.",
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
      "@id": "https://martechspacecastle.com/blogs/fomo-marketing-examples-and-strategies-2025"
    },
    "datePublished": "2025-11-17",
    "dateModified": "2025-11-17",
    "keywords": [
      "fear of missing out marketing",
      "social proof marketing",
      "digital marketing tactics",
      "strategies of digital marketing"
    ],
    "articleSection": "Digital Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"10 Real FOMO Marketing Examples & Strategies for 2025"}
        metades={
          "Explore 10 real-world FOMO marketing examples brands use in 2025. Learn how fear of missing out, social proof, and smart digital tactics boost conversions instantly."
        }
      />
      <FomoMarketingExamplesandStrategies />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
