import React from "react";
import SEO from "../../common/seo";
import CommunityDrivenCtefm from "../../components/blogs/community-driven-content-tribe-economy-for-marketers";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Community-Driven Content: The New 'Tribe' Economy for Marketers",
    "description": "Explore how community-driven content and the 'Tribe' economy are transforming modern marketing. Learn how brand management consultants and digital marketing strategists build communities that drive loyalty and growth.",
    "author": {
      "@type": "Person",
      "name": "Martech Space Castle"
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
      "@id": "https://martechspacecastle.com/blog/community-driven-content-tribe-economy-for-marketers"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/10/community-driven-content-tribe-economy.jpg",
    "datePublished": "2025-10-28",
    "dateModified": "2025-10-28",
    "keywords": [
      "content marketing strategist",
      "digital marketing consulting services",
      "brand management consultant",
      "community-driven content",
      "tribe economy marketing",
      "brand community building"
    ],
    "articleSection": "Brand Strategy & Marketing Trends",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Community-Driven Content: The New “Tribe” Economy for Marketers"}
        metades={
          "Discover how community-driven content and the new “Tribe” economy redefine marketing. See how brand management consultants boost engagement and loyalty."
        }
      />
      <CommunityDrivenCtefm />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
