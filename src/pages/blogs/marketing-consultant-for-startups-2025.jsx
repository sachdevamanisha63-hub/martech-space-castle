import React from "react";
import SEO from "../../common/seo";
import McfsbUps from "../../components/blogs/marketing-consultant-for-startups-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Why Startups Need Marketing Technology Consultants in 2025",
    "description": "Discover why startups in 2025 can’t ignore marketing tech consultants. Learn how experts optimize tools, cut costs, and drive growth in a competitive market.",
    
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
      "@id": "https://martechspacecastle.com/blog/marketing-consultant-for-startups-2025"
    },
    datePublished: "2025-09-01",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Why Startups Need Marketing Technology Consultants in 2025"}
        metades={
          "Discover why startups in 2025 can’t ignore marketing tech consultants. Learn how experts optimize tools, cut costs, and drive growth in a competitive market."
        }
      />
      <McfsbUps />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
