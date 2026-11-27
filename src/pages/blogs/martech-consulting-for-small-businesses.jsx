import React from "react";
import SEO from "../../common/seo";
import McfsBusines from "../../components/blogs/martech-consulting-for-small-businesses";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How Martech Consulting Helps Small Businesses Compete Like Big Brands",
  "description": "MarTech Space Castle empowers small businesses with AI, automation, and smart tools to compete with big brands, boost growth, and scale marketing impact.",
  
  "author": {
    "@type": "Person",
    "name": "MarTech Space Castle"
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
    "@id": "https://martechspacecastle.com/blog/martech-consulting-for-small-businesses"
  },

    datePublished: "2025-09-05",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"How Martech Consulting Helps Small Businesses Compete Like Big Brands"}
        metades={
          "MarTech Space Castle empowers small businesses with AI, automation, and smart tools to compete with big brands, boost growth, and scale marketing impact."
        }
      />
      <McfsBusines />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
