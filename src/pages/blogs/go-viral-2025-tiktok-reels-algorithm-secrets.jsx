import React from "react";
import SEO from "../../common/seo";
import GoViralTiktokReelsAs from "../../components/blogs/go-viral-2025-tiktok-reels-algorithm-secrets";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Go Viral in 2025: TikTok & Reels Algorithm Secrets You Need to Know",
    "description": "Uncover TikTok & Instagram Reels algorithm secrets for 2025. Learn expert social video marketing strategies to boost visibility, engagement & brand growth.",
    "author": {
      "@type": "Person",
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
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://martechspacecastle.com/blogs/go-viral-2025-tiktok-reels-algorithm-secrets"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/11/tiktok-reels-algorithm-secrets-blog-banner.jpg",
    "datePublished": "2025-11-03",
    "dateModified": "2025-11-03",
    "keywords": [
      "TikTok and Reels algorithm 2025",
      "social video marketing",
      "TikTok marketing strategy",
      "Instagram Reels tips",
      "branding social media",
      "short-form video content"
    ],
    "articleSection": "Social Media Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Go Viral in 2025: TikTok & Reels Algorithm Secrets for Marketers"}
        metades={
          "Uncover TikTok & Instagram Reels algorithm secrets for 2025. Learn expert social video marketing strategies to boost visibility, engagement & brand growth."
        }
      />
      <GoViralTiktokReelsAs />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
