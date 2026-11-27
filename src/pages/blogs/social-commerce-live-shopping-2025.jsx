import React from "react";
import SEO from "../../common/seo";
import SocialCommerceLiveShopping2025 from "../../components/blogs/social-commerce-live-shopping-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Social Commerce & Live Shopping: How Brands Sell in 2025",
    "description": "Explore how social commerce and live shopping are reshaping eCommerce in 2025. Learn how brands use influencers, live selling, and immersive tech to boost conversions.",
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
      "@id": "https://martechspacecastle.com/blogs/social-commerce-live-shopping-2025"
    },
    "datePublished": "2025-12-10",
    "dateModified": "2025-12-10",
    "keywords": [
      "social commerce",
      "live shopping",
      "ecommerce business",
      "live commerce",
      "social selling",
      "future of ecommerce"
    ],
    "articleSection": "Ecommerce & Digital Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Social Commerce & Live Shopping: How Brands Sell in 2025"}
        metades={
          "Explore how social commerce and live shopping are reshaping e-commerce in 2025. Learn how brands use influencers, live selling, and immersive tech to boost conversions."
        }
      />
      <SocialCommerceLiveShopping2025 />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
