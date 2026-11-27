import React from "react";
import SEO from "../../common/seo";
import SocialMediaPlanTaw from "../../components/blogs/social-media-plan-that-actually-works";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
     "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Stop Posting Randomly: Build a Social Media Plan That Actually Works",
    "description": "Stop random posting! Learn how to create a social media strategy with clear goals, content calendars, and proven tactics that boost engagement and ROI in 2025.",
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
      "@id": "https://martechspacecastle.com/blogs/social-media-plan-that-actually-works"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/11/social-media-plan-blog-banner.jpg",
    "datePublished": "2025-11-05",
    "dateModified": "2025-11-05",
    "keywords": [
      "social media strategy",
      "social media planning",
      "social media marketing strategy",
      "content calendar for social media",
      "social media marketing plan",
      "social media content strategy"
    ],
    "articleSection": "Social Media Marketing",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Stop Posting Randomly: Build a Social Media Strategy Plan That Actually Works"}
        metades={
          "Stop random posting! Learn how to create a social media strategy with clear goals, content calendars, and proven tactics that boost engagement and ROI in 2025."
        }
      />
      <SocialMediaPlanTaw />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
