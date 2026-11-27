import React from "react";
import SEO from "../../common/seo";
import RoiOmc from "../../components/blogs/roi-of-marketing-consultant";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "The ROI of a Marketing Consultant for Small Businesses in 2025",
    "description": "Discover how marketing consultants maximize ROI for small businesses. Save costs, avoid pitfalls, and turn every rupee spent into measurable growth.",
    
    "author": {
      "@type": "Person",
      "name": "Divya Bansal"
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
      "@id": "https://martechspacecastle.com/blog/roi-of-marketing-consultant"
    },
    datePublished: "2025-09-10",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"The ROI of a Marketing Consultant for Small Businesses in 2025"}
        metades={
          "Discover how marketing consultants maximize ROI for small businesses. Save costs, avoid pitfalls, and turn every rupee spent into measurable growth."
        }
      />
      <RoiOmc />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
