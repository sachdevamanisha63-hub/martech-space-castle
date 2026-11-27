import React from "react";
import SEO from "../../common/seo";
import BusinessGrowthStrategies from "@/src/components/blogs/10-business-growth-strategies-every-indian-sme-should-follow";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
    const blogPosting = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/business-growth-strategies-indian-smes/#article",
  "headline": "10 Business Growth Strategies Every Indian SME Should Follow",
  "description": "Discover 10 proven business growth strategies for Indian SMEs. Learn how a business growth consultant helps businesses improve marketing, visibility, and sustainable growth.",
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
  "articleSection": "Business Consulting",
  "keywords": "Business Growth Strategies, business growth consultant, business strategy consultant, SME growth strategy, business growth consulting firms, marketing consulting services",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/business-growth-strategies-indian-smes/"
  },
  "inLanguage": "en-IN"
};

    return (
        <Wrapper>
            <SEO
                pageTitle={"10 Business Growth Strategies Every Indian SME Should Follow (2026) "}
                metades={
                    "Discover 10 proven business growth strategies for Indian SMEs. Learn how a business growth consultant helps improve visibility, marketing, and long-term business growth."
                }
            />
           <BusinessGrowthStrategies/>
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;
