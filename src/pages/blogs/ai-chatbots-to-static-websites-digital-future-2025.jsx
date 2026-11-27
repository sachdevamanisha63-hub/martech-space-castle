import React from "react";
import SEO from "../../common/seo";
import AiChatbotsToStaticWebsitesDigitalFuture from "../../components/blogs/ai-chatbots-to-static-websites-digital-future-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "AI Chatbots to Static Sites: What’s Next for Digital 2025?",
    "description": "Discover how AI chatbots, automation, and smart web systems are replacing static sites in 2025. Explore trends in AI web development, personalization, and digital innovation.",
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
      "@id": "https://martechspacecastle.com/blogs/ai-chatbots-to-static-websites-digital-future-2025"
    },
    "datePublished": "2025-11-26",
    "dateModified": "2025-11-26",
    "keywords": [
      "static website generators",
      "ai in web development",
      "ai marketing tools",
      "website automation tools"
    ],
    "articleSection": "AI & Web Development",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"AI Chatbots to Static Sites: What’s Next for Digital 2025?"}
        metades={
          "Discover how AI chatbots, automation, and smart web systems are replacing static sites in 2025. Explore trends in AI web development, personalization, and digital innovation."
        }
      />
      <AiChatbotsToStaticWebsitesDigitalFuture />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
