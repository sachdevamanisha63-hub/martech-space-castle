import React from "react";
import SEO from "../../common/seo";
import AiContentStrategy from "@/src/components/blogs/content-strategy-for-chatgpt-gemini-google-ai-overviews-2026-ai-seo-guide-";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/content-strategy-chatgpt-gemini-google-ai-overviews/#article",
  "headline": "Content Strategy for ChatGPT, Gemini & Google AI Overviews (2026): AI SEO Guide",
  "description": "Learn how to build an AI content strategy that helps your business appear in ChatGPT, Gemini, and Google AI Overviews using AI SEO, structured data, topical authority, and Generative Engine Optimization (GEO).",
  "author": {
    "@type": "Organization",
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
  "articleSection": "AI SEO",
  "keywords": "AI content strategy, Content Strategy for ChatGPT, ChatGPT SEO, Gemini SEO, Google AI Overviews, AI SEO, Structured data, Generative AI for business, AI platforms, Generative Engine Optimization, GEO, digital marketing consultant, business growth consultant",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/content-strategy-chatgpt-gemini-google-ai-overviews/"
  },
  "inLanguage": "en-IN"
}

;

  return (
    <Wrapper>
      <SEO 
        pageTitle={"AI Content Strategy for ChatGPT, Gemini & Google AI Overviews "}
        metades={
          " Learn how to create an AI content strategy that helps your website appear in ChatGPT, Gemini, and Google AI Overviews using AI SEO, structured data, topical authority, and GEO best practices. "
        }
      />
      <AiContentStrategy/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
