import React from "react";
import SEO from "../../common/seo";
import EeatUserIntentGoogleNavboostSeo from "../../components/blogs/eeat-user-intent-google-navboost-seo-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "E-E-A-T, User Intent & Google's Navboost: Ranking Faster Without “Exact Match” Keywords",
    "description": "Learn how E-E-A-T, user intent, and Google’s Navboost are reshaping SEO in 2025. Master semantic SEO and rank faster without relying on exact match keywords.",
    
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
      "@id": "https://martechspacecastle.com/blog/eeat-user-intent-google-navboost-seo-2025"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/10/eeat-user-intent-navboost-blog-banner.jpg",
    "datePublished": "2025-09-25",
    "dateModified": "2025-09-25",
    "keywords": ["EEAT SEO", "Google ranking factors", "semantic SEO", "Navboost", "user intent", "SEO 2025"],
    "articleSection": "SEO & Digital Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"E-E-A-T, User Intent & Navboost: The New Google Ranking Formula 2025"}
        metades={
          "Discover how E-E-A-T, user intent, and Google’s Navboost shape SEO in 2025. Boost rankings faster with semantic SEO — no keyword stuffing needed."
        }
      />
      <EeatUserIntentGoogleNavboostSeo />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
