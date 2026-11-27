import React from "react";
import SEO from "../../common/seo";
import WhatsappMarketing2026LocalBusinessesIndia from "../../components/blogs/whatsapp-marketing-2026-local-businesses-india";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "WhatsApp Marketing 2026: Ultimate Strategy for Local Businesses",
    "description": "Learn how WhatsApp marketing in India helps local businesses grow in 2026. Discover WhatsApp business strategy, tips for SMEs, and customer engagement tactics.",
    "author": {
      "@type": "Person",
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
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://martechspacecastle.com/blogs/whatsapp-marketing-2026-local-businesses-india"
    },
    "datePublished": "2025-12-19",
    "dateModified": "2025-12-19",
    "keywords": [
      "WhatsApp marketing",
      "WhatsApp business strategy",
      "WhatsApp marketing India",
      "local business marketing India",
      "WhatsApp marketing tips for SMEs"
    ],
    "articleSection": "Digital Marketing & Local Business Growth",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"WhatsApp Marketing 2026: Ultimate Strategy for Local Businesses"}
        metades={
          "Learn how WhatsApp marketing in India helps local businesses grow in 2026. Discover WhatsApp business strategy, tips for SMEs, and customer engagement tactics."
        }
      />
      <WhatsappMarketing2026LocalBusinessesIndia />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
