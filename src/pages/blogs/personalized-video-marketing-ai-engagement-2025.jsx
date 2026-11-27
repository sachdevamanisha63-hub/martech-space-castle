import React from "react";
import SEO from "../../common/seo";
import PersonalizedVideoMarketingAiEngagement from "../../components/blogs/personalized-video-marketing-ai-engagement-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Personalized Video Marketing in 2025: Boost Engagement with AI-Powered Personalization",
    "description": "Learn how AI-powered personalized video marketing increases engagement, conversions, and emotional connection. Explore how brands use video personalization, key tools, and real-world case studies.",
    "author": {
      "@type": "Person",
      "name": "Martech Space Castle"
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
      "@id": "https://martechspacecastle.com/blogs/personalized-video-marketing-ai-engagement-2025"
    },
    "datePublished": "2025-11-19",
    "dateModified": "2025-11-19",
    "keywords": [
      "personalized video marketing",
      "ai video personalization",
      "video marketing",
      "customer engagement",
      "personalization in marketing"
    ],
    "articleSection": "Marketing & Personalization",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"AI Personalized Video Marketing for Higher Engagement"}
        metades={
          "Discover how AI-powered personalized video marketing boosts engagement, conversions, and customer trust. Learn key strategies, tools, and real brand success examples."
        }
      />
      <PersonalizedVideoMarketingAiEngagement />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
