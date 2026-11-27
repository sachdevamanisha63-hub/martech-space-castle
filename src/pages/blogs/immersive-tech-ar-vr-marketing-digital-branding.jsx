import React from "react";
import SEO from "../../common/seo";
import ImmersiveTechArVrMarketingDigitalBranding from "../../components/blogs/immersive-tech-ar-vr-marketing-digital-branding";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Immersive Tech in Marketing: How AR/VR Build Experience-Driven Brands",
    "description": "Discover how AR marketing and VR branding are transforming digital branding. Learn how immersive tech helps brands create experience-driven marketing that converts.",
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
      "@id": "https://martechspacecastle.com/blogs/immersive-tech-ar-vr-marketing-digital-branding"
    },
    "datePublished": "2025-12-15",
    "dateModified": "2025-12-15",
    "keywords": [
      "AR marketing",
      "VR brand",
      "digital branding",
      "immersive tech marketing",
      "experience-driven marketing",
      "AR VR branding"
    ],
    "articleSection": "Digital Marketing & Brand Experience",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Immersive Tech in Marketing: How AR/VR Build Experience-Driven Brands"}
        metades={
          "Discover how AR marketing and VR branding are transforming digital branding. Learn how immersive tech helps brands create experience-driven marketing that converts."
        }
      />
      <ImmersiveTechArVrMarketingDigitalBranding />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
