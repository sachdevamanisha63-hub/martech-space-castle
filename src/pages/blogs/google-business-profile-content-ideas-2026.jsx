import React from "react";
import SEO from "../../common/seo";
import GoogleBusinessProfile from "@/src/components/blogs/google-business-profile-content-ideas-that-drive-calls";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
     "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Google Business Profile Content Ideas That Drive More Calls in 2026",
  "description": "Learn the best Google Business Profile content ideas to generate more calls, local leads, and customer inquiries in 2026. Proven GBP strategies for local businesses.",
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
    "@id": "https://martechspacecastle.com/blogs/google-business-profile-content-ideas-2026"
  },
  "image": "https://martechspacecastle.com/wp-content/uploads/2026/05/google-business-profile-content-ideas-blog.jpg",
  "datePublished": "2026-05-15",
  "dateModified": "2026-05-15",
  "keywords": [
    "google business profile content ideas",
    "GBP content strategy",
    "local SEO",
    "digital marketing company",
    "digital marketing services",
    "digital marketing agency",
    "GBP optimization",
    "Google Maps marketing"
  ],
  "articleSection": "Local SEO & Digital Marketing",
  "inLanguage": "en"
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Google Business Profile Content Ideas That Drive More Calls in 2026"}
        metades={
          "Learn the best Google Business Profile content ideas to generate more calls, local leads, and customer inquiries in 2026. Proven GBP strategies for local businesses."
        }
      />
      <GoogleBusinessProfile />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
