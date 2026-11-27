import React from "react";
import SEO from "../../common/seo";
import BlockchainFutureWebDevelopment from "../../components/blogs/blockchain-future-web-development";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Blockchain-Powered Apps: Securing Web Development Beyond 2025",
    "description": "Explore how blockchain applications, web3 development, and blockchain security are shaping the future of web development. Learn key trends, dApps, and secure solutions.",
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
      "@id": "https://martechspacecastle.com/blogs/blockchain-future-web-development"
    },
    "datePublished": "2025-12-05",
    "dateModified": "2025-12-05",
    "keywords": [
      "blockchain applications",
      "blockchain security",
      "web3 development",
      "web3 developer"
    ],
    "articleSection": "Blockchain & Web Development",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Blockchain-Powered Apps: Securing Web Development Beyond 2025"}
        metades={
          "Explore how blockchain applications, web3 development, and blockchain security are shaping the future of web development. Learn key trends, dApps, and secure solutions."
        }
      />
      <BlockchainFutureWebDevelopment />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
