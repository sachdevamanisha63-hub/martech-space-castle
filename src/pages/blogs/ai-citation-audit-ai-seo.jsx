import React from "react";
import SEO from "../../common/seo";
import AiCitationAudit from "@/src/components/blogs/what-is-an-ai-citation-audit-what-can-it-tell-you-about-your-content";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/what-is-ai-citation-audit/#article",
  "headline": "What Is an AI Citation Audit & What Can It Tell You About Your Content?",
  "description": "Learn what an AI Citation Audit is, how it improves AI SEO, AI search visibility, and helps your content get cited by ChatGPT, Gemini, Perplexity, and Google AI Overviews.",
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
  "keywords": "AI Citation Audit, AI citation, AI Search Audits, AI SEO, AI SEO optimization, AI search optimization, Google AI Overviews, ChatGPT SEO, Gemini SEO, Perplexity AI, AI visibility, AI search ranking, AI models",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/what-is-ai-citation-audit/"
  },
  "inLanguage": "en-IN"
}
;

  return (
    <Wrapper>
      <SEO 
        pageTitle={"What Is an AI Citation Audit? Improve AI SEO & AI Visibility "}
        metades={
          " Learn what an AI Citation Audit is, how it improves AI SEO, AI search visibility, and helps your content get cited by ChatGPT, Gemini, Perplexity & Google AI Overviews."
        }
      />
      <AiCitationAudit/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
