import React from "react";
import SEO from "../../common/seo";
import AiVsHumanCreativityMarketing from "../../components/blogs/ai-vs-human-creativity-marketing-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "AI vs Human Creativity: Who Wins in Marketing 2025?",
    "description": "Explore how generative AI and human creativity shape marketing in 2025. Learn where AI excels, where humans lead, and why the future belongs to blended creativity.",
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
      "@id": "https://martechspacecastle.com/blogs/ai-vs-human-creativity-marketing-2025"
    },
    "datePublished": "2025-11-21",
    "dateModified": "2025-11-21",
    "keywords": [
      "generative ai in marketing",
      "ai content vs human content",
      "ai marketing 2025",
      "human creativity in marketing"
    ],
    "articleSection": "Marketing & AI",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"AI vs Human Creativity: Who Wins in Marketing 2025?"}
        metades={
          "Explore how generative AI and human creativity shape marketing in 2025. Learn where AI excels, where humans lead, and why the future belongs to blended creativity."
        }
      />
      <AiVsHumanCreativityMarketing />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
