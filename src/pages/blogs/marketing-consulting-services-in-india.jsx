import React from "react";
import SEO from "../../common/seo";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";
import TopMarketingConsulting from "@/src/components/blogs/top-marketing-consulting-services-every-business-needs-in-2026-complete-guide";

const index = () => {
    const blogPosting = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": "https://martechspacecastle.com/blogs/top-marketing-consulting-services-2026/#article",
        "headline": "Top Marketing Consulting Services Every Business Needs in 2026 (Complete Guide)",
        "description": "Discover the top marketing consulting services in 2026, including brand strategy, SEO, AI SEO, Local SEO, performance marketing, Martech consulting, and lead generation strategies for business growth.",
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
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://martechspacecastle.com/blogs/top-marketing-consulting-services-2026/"
        },
        "articleSection": "Marketing Consulting",
        "keywords": [
          "marketing consulting services",
          "marketing consulting firms",
          "marketing consultant services",
          "marketing strategy consultant",
          "digital marketing solutions",
          "digital marketing experts",
          "brand strategy consulting",
          "SEO services",
          "AI SEO",
          "AEO",
          "Local SEO",
          "Performance Marketing",
          "Martech Consulting",
          "Lead Generation Strategy"
        ],
        "inLanguage": "en-IN"
      }      
;

    return (
        <Wrapper>
            <SEO
                pageTitle={"Top Marketing Consulting Services in India | Martech Space Castle "}
                metades={
                    "Explore the top marketing consulting services in India, including branding, SEO, AI SEO, AEO, Local SEO, PPC, Martech, and lead generation to grow your business."
                }
            />
           <TopMarketingConsulting/>
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;
