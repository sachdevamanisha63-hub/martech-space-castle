import React from "react";
import SEO from "../../common/seo";
import DontIgnoreThisWordPressPlugin from "@/src/components/blogs/don-t-ignore-this-wordpress-plugin-warning-4-000-sites-already-at-risk-of-complete-takeover";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://martechspacecastle.com/blogs/wordpress-plugin-warning-4000-sites-at-risk/#article",
  "headline": "Don't Ignore This WordPress Plugin Warning: 4,000 Sites Already at Risk of Complete Takeover",
  "description": "A critical Everest Forms Pro vulnerability (CVE-2026-3300) is being actively exploited. Learn how attackers are targeting WordPress sites and how to secure your website.",
  "author": {
    "@type": "Person Name",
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
  "datePublished": "2026-06-08",
  "dateModified": "2026-06-08",
  "articleSection": "Website Security",
  "keywords": "WordPress Security, WordPress Plugin Vulnerability, CVE-2026-3300, Everest Forms Pro, Cybersecurity",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://martechspacecastle.com/blogs/wordpress-plugin-warning-4000-sites-at-risk/"
  },
  "inLanguage": "en-IN"
};

  return (
    <Wrapper>
      <SEO 
        pageTitle={"WordPress Plugin Warning: 4,000 Sites at Risk of Complete Takeover"}
        metades={
          "A critical vulnerability in Everest Forms Pro is being actively exploited. Learn how CVE-2026-3300 works, the risks involved, and how to secure your WordPress website immediately."
        }
      />
      <DontIgnoreThisWordPressPlugin/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
