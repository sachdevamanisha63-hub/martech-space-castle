import React from "react";
import SEO from "../../common/seo";
import GoogleSEOTrends from "@/src/components/blogs/google-seo-trends-in-india-2026-what-s-working-after-ai-search";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
    const blogPosting = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/google-seo-trends-india-2026/#article",
  "headline": "Google SEO Trends in India (2026): What's Working After AI Search",
  "description": "Explore the latest Google SEO trends in India for 2026. Learn how AI Search, Google algorithm updates, EEAT, technical SEO, and AI SEO are shaping search rankings.",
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
  "articleSection": "SEO",
  "keywords": "Google SEO Trends, SEO trends in India, Google algorithm updates, search trends 2026, AI Search, AI SEO, SEO consultant, marketing consulting services, digital marketing experts",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/google-seo-trends-india-2026/"
  },
  "inLanguage": "en-IN"
}
;

    return (
        <Wrapper>
            <SEO
                pageTitle={"Google SEO Trends in India (2026): What's Working After AI Search"}
                metades={
                    "Stay ahead with the latest Google SEO trends in India for 2026. Learn how AI Search, Google algorithm updates, EEAT, and AI SEO can improve your rankings."
                }
            />
           <GoogleSEOTrends/>
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;
