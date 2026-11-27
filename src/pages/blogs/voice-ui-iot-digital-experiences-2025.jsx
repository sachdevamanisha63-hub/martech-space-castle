import React from "react";
import SEO from "../../common/seo";
import VoiceUiIotDigitalExperiences from "../../components/blogs/voice-ui-iot-digital-experiences-2025";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": "Voice UI & IoT in 2025: Designing Smarter, Seamless Digital Experiences",
    "description": "Explore how Voice UI and IoT are transforming digital experiences in 2025. Learn about voice user interface design, IoT innovation, benefits, challenges, and the future of connected experiences.",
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
      "@id": "https://martechspacecastle.com/blogs/voice-ui-iot-digital-experiences-2025"
    },
    "datePublished": "2025-11-14",
    "dateModified": "2025-11-14",
    "keywords": [
      "voice user interface design",
      "voice user interface",
      "internet of things design",
      "voice ui",
      "iot ui design"
    ],
    "articleSection": "Technology & Innovation",
    "inLanguage": "en",
  };

  return (
    <Wrapper>
      <SEO 
        pageTitle={"Voice UI & IoT in 2025: Designing Smarter, Seamless Digital Experiences"}
        metades={
          "Discover how Voice UI and IoT are transforming digital experiences in 2025. Learn about voice user interface design, IoT innovation, benefits, challenges, and future trends."
        }
      />
      <VoiceUiIotDigitalExperiences />
      <HomeSchema type="BlogPosting" data={blogPosting} />
    </Wrapper>
  );
};

export default index;
