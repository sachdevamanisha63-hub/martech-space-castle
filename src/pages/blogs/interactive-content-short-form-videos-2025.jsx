import React from "react";
import SEO from "../../common/seo";
import InteractiveContentSfv from "../../components/blogs/interactive-content-short-form-videos-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Interactive Content + Short-Form Videos: 2025’s Viral Growth Formula",
    "description": "Discover how interactive content and short-form videos are reshaping social media marketing in 2025. Learn video marketing trends that drive engagement and brand growth.",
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
      "@id": "https://martechspacecastle.com/blogs/interactive-content-short-form-videos-2025"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/11/interactive-content-short-form-videos-blog-banner.jpg",
    "datePublished": "2025-11-10",
    "dateModified": "2025-11-10",
    "keywords": [
      "social media video marketing",
      "social media content strategy",
      "video marketing trends",
      "interactive content marketing",
      "short-form video strategy",
      "viral marketing 2025"
    ],
    "articleSection": "Social Media Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Interactive Content + Short-Form Videos: 2025’s Viral Growth Formula"}
        metades={
          "Discover how interactive content and short-form videos are reshaping social media marketing in 2025. Learn video marketing trends that drive engagement and brand growth."
        }
      />
      <InteractiveContentSfv />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
