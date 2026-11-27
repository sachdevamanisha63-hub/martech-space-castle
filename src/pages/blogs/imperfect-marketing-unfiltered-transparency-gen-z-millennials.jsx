import React from "react";
import SEO from "../../common/seo";
import ImperfectMarketingUnfilteredTransparencyGenzMillennials from "../../components/blogs/imperfect-marketing-unfiltered-transparency-gen-z-millennials";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Imperfect Marketing: Why Unfiltered Transparency Is a Magnet for Gen Z and Millennials",
    "description": "Explore how imperfect marketing and unfiltered transparency help brands connect deeply with Gen Z and Millennials. Learn why authenticity beats perfection in 2025.",
    
    "author": {
      "@type": "Person",
      "name": "Divya Bansal"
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
      "@id": "https://martechspacecastle.com/blog/imperfect-marketing-unfiltered-transparency-gen-z-millennials"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/10/imperfect-marketing-blog-banner.jpg",
    "datePublished": "2025-10-07",
    "dateModified": "2025-10-07",
    "keywords": [
      "imperfect marketing",
      "unfiltered transparency",
      "Gen Z marketing strategy",
      "Millennial branding trends",
      "authentic marketing 2025",
      "marketing consulting firms"
    ],
    "articleSection": "Marketing Strategy & Branding",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Imperfect Marketing: Why Transparency Wins Gen Z & Millennials"}
        metades={
          "Discover how unfiltered transparency and imperfect marketing attract Gen Z & Millennials. See why being “real” now beats perfect in modern brand strategy."
        }
      />
      <ImperfectMarketingUnfilteredTransparencyGenzMillennials />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
