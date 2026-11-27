import React from "react";
import SEO from "../../common/seo";
import PurposeDrivenBrandingBrandsWithValues from "../../components/blogs/purpose-driven-branding-brands-with-values-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Purpose-Driven Branding: How “Brands with Values” Are Dominating Global Markets",
    "description": "Explore how purpose-driven branding helps global brands build loyalty, trust, and growth. Learn how values-based positioning dominates markets in 2025.",
    
    "author": {
      "@type": "Person",
      "name": "Gursimran Singh"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Martech Space Castle",
      "logo": {
        "@type": "ImageObject",
        "url": "https://martechspacecastle.com/wp-content/uploads/2025/03/Martech-logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://martechspacecastle.com/blog/purpose-driven-branding-brands-with-values-2025"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/10/purpose-driven-branding-blog-banner.jpg",
    "datePublished": "2025-10-01",
    "dateModified": "2025-10-01",
    "keywords": ["purpose-driven branding", "brands with values", "value-based positioning", "brand strategy 2025", "brand purpose"],
    "articleSection": "Brand Strategy & Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Purpose-Driven Branding: Why Brands with Values Win in 2025"}
        metades={
          "Discover how purpose-driven branding builds trust, loyalty, and value. Learn how values-based positioning helps brands dominate global markets in 2025."
        }
      />
      <PurposeDrivenBrandingBrandsWithValues />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
