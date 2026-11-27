import React from "react";
import SEO from "../../common/seo";
import AISEO from "@/src/components/blogs/ai-seo-vs-geo-vs-aeo-vs-sxo-guide-2026";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
    const blogPosting = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://martechspacecastle.com/blogs/ai-seo-vs-geo-vs-aeo-vs-sxo-guide-2026/#blogposting",
  "headline": "AI SEO vs GEO vs AEO vs SXO: The Complete 2026 Guide for Businesses",
  "description": "Understand AI SEO, GEO, AEO and SXO in 2026. Explore their key differences and learn how businesses can improve Google rankings, AI search visibility and website conversions.",
  "author": {
    "@type": "Person",
    "name": "Gursimran Singh"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Martech Space Castle",
    "url": "https://martechspacecastle.com/",
    "logo": {
      "@type": "ImageObject",
      "url": "https://martechspacecastle.com/_next/static/media/Martech-Black-Logo.1d4b0538.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/ai-seo-vs-geo-vs-aeo-vs-sxo-guide-2026/"
  },
  "articleSection": "AI SEO",
  "keywords": "AI SEO, AI SEO Optimization, AI Search Optimization, Google AI Overviews, ChatGPT SEO, Entity SEO, AI Citation, GEO, AEO, SXO",
  "inLanguage": "en-IN"
};


    return (
        <Wrapper>
            <SEO
                pageTitle={"AI SEO vs GEO vs AEO vs SXO: Complete Guide for 2026 "}
                metades={
                    " Understand AI SEO, GEO, AEO and SXO in 2026. Explore their key differences and learn how businesses can improve Google rankings, AI search visibility and website conversions."
                }
            />
           <AISEO/>
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;





