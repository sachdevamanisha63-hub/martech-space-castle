import React from "react";
import SEO from "../../common/seo";
import SeoForMultiChannelMarketing from "../../components/blogs/seo-for-multi-channel-marketing";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "SEO for Multi-Channel Marketing: Connect Content, Social & Search",
    "description": "Learn how to integrate SEO with content, social, and paid channels for a powerful omnichannel marketing strategy. Discover key tactics to drive unified brand growth.",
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
      "@id": "https://martechspacecastle.com/blogs/seo-for-multi-channel-marketing"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/11/seo-for-multi-channel-marketing-blog-banner.jpg",
    "datePublished": "2025-11-07",
    "dateModified": "2025-11-07",
    "keywords": [
      "content marketing",
      "omnichannel marketing strategy",
      "integrated marketing strategy",
      "multi-channel SEO",
      "SEO integration",
      "digital marketing 2025"
    ],
    "articleSection": "SEO & Digital Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"SEO for Multi-Channel Marketing: Connect Content, Social & Search (2025 Guide)"}
        metades={
          "Learn how to integrate SEO with content, social, and paid channels for a powerful omnichannel marketing strategy. Discover key tactics to drive unified brand growth."
        }
      />
      <SeoForMultiChannelMarketing />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
