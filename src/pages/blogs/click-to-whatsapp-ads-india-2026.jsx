import React from "react";
import SEO from "../../common/seo";
import ClickToWhatsAppAds from "@/src/components/blogs/click-to-whatsapp-ads-in-india-2026-the-highest-roi-funnel-for-local-businesses";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Click-to-WhatsApp Ads in India (2026): The Highest ROI Funnel for Local Businesses",
  "description": "Generate real leads with Click-to-WhatsApp Ads in India. Learn how local businesses use this high-ROI funnel to convert chats into customers in 2026.",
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
    "@id": "https://martechspacecastle.com/blogs/click-to-whatsapp-ads-india-2026"
  },
  "datePublished": "2026-05-05",
  "dateModified": "2026-05-05",
  "keywords": [
    "click to whatsapp ads India",
    "whatsapp marketing strategy",
    "digital marketing consultant India",
    "lead generation for local businesses",
    "whatsapp ads ROI",
    "marketing consultant India",
    "digital marketing solutions India"
  ],
  "articleSection": "Digital Marketing",
  "inLanguage": "en"
};


  return (
    <Wrapper>
      <SEO 
        pageTitle={"Click-to-WhatsApp Ads in India (2026): Highest ROI for Local Businesses"}
        metades={
          "Generate real leads with Click-to-WhatsApp Ads in India. Learn how local businesses use this high-ROI funnel to convert chats into customers in 2026."
        }
      />
    <ClickToWhatsAppAds/>
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
