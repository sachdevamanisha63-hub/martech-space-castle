import React from "react";
import SEO from "../../common/seo";
import ShortFormVideoVsAiPrmgc from "../../components/blogs/short-form-video-vs-ai-podcasts-roi-marketing-consulting";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Short-Form Video vs AI Podcasts: Which Content Gives 800%+ ROI for Agencies?",
    "description": "Explore the ROI battle between short-form videos and AI podcasts. Learn how marketing consulting companies combine both formats for maximum brand visibility and engagement in 2025.",
    "author": {
      "@type": "Person",
      "name": "Gursimran Singh"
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
      "@id": "https://martechspacecastle.com/blog/short-form-video-vs-ai-podcasts-roi-marketing-consulting"
    },
    "image": "https://martechspacecastle.com/wp-content/uploads/2025/10/shortform-vs-ai-podcast-blog-banner.jpg",
    "datePublished": "2025-10-16",
    "dateModified": "2025-10-16",
    "keywords": [
      "marketing consulting companies",
      "marketing and consulting",
      "business marketing consultant",
      "short-form video marketing",
      "AI podcast strategy",
      "ROI-driven marketing 2025"
    ],
    "articleSection": "Marketing Strategy & ROI",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Short-Form Video vs AI Podcasts: Which Delivers 800%+ ROI?"}
        metades={
          "Discover which content—short videos or AI podcasts—drives 800%+ ROI. Learn how marketing consulting firms use both to boost brand growth in 2025."
        }
      />
      <ShortFormVideoVsAiPrmgc />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
