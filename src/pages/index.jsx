import React from "react";
import SEO from "../common/seo";
import HomeOne from "../components/home";
import HomeSchema from "../common/schema-seo/home-schema";
import Wrapper from "../layout/wrapper";

const Home = () => {

  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://martechspacecastle.com/#organization",
        "name": "Martech Space Castle",
        "url": "https://martechspacecastle.com/",
        "logo": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png",
        "sameAs": [
          "https://www.linkedin.com/company/martech-space-castle",
          "https://www.facebook.com/people/MarTech-Space-Castle/61575262660326",
          "https://www.instagram.com/martechspacecastle"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+919896952985",
          "contactType": "customer service",
          "areaServed": "IN"
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://martechspacecastle.com/#localbusiness",
        "name": "Martech Space Castle",
        "image": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png",
        "url": "https://martechspacecastle.com/",
        "telephone": "+919896952985",
        "description": "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with smart, data-backed strategies today.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Mohali Citi Center 2, 242-4th floor, F Block, Gmada Aerocity",
          "addressLocality": "Mohali",
          "addressRegion": "Punjab",
          "postalCode": "140306",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 30.6360645,
          "longitude": 76.7573506
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "09:00",
            "closes": "18:00"
          }
        ],
        "sameAs": [
          "https://www.linkedin.com/company/martech-space-castle",
          "https://www.facebook.com/people/MarTech-Space-Castle/61575262660326",
          "https://www.instagram.com/martechspacecastle"
        ]
      },
      {
        "@type": "Service",
        "@id": "https://martechspacecastle.com/#service1",
        "serviceType": "Marketing Technology Consulting",
        "provider": {
          "@id": "https://martechspacecastle.com/#localbusiness"
        },
        "description": "We guide startups and small businesses with technology-driven marketing strategies to achieve brand growth and performance."
      },
      {
        "@type": "Service",
        "@id": "https://martechspacecastle.com/#service2",
        "serviceType": "Creative and Branding",
        "provider": {
          "@id": "https://martechspacecastle.com/#localbusiness"
        },
        "description": "Highlight your brand's identity consistently across all platforms with expert creative and branding services."
      },
      {
        "@type": "Service",
        "@id": "https://martechspacecastle.com/#service3",
        "serviceType": "Website Development",
        "provider": {
          "@id": "https://martechspacecastle.com/#localbusiness"
        },
        "description": "Launch a customizable, secure, and fast website with perfect UI/UX strategy."
      },
      {
        "@type": "Service",
        "@id": "https://martechspacecastle.com/#service4",
        "serviceType": "Digital Marketing",
        "provider": {
          "@id": "https://martechspacecastle.com/#localbusiness"
        },
        "description": "Create a relatable brand language and deliver it across every digital platform to engage your target audience."
      },
      {
        "@type": "Service",
        "@id": "https://martechspacecastle.com/#service5",
        "serviceType": "Software and App Development",
        "provider": {
          "@id": "https://martechspacecastle.com/#localbusiness"
        },
        "description": "Get end-to-end encrypted, custom software that simplifies workflow, accelerates launches, and future-proofs your digital growth."
      }
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://martechspacecastle.com/",
    "name": "Martech Space Castle",
    "image": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png",
    "url": "https://martechspacecastle.com/",
    "telephone": "+91 9896952985",
    "email": "support@martechspacecastle.com",
    "foundingDate": "2025-03",
    "founder": {
      "@type": "Person",
      "name": "Gursimran Singh"
    },
    "description": "Martech Space Castle is an AI-focused Marketing & Technology Consulting company in Mohali helping businesses grow through SEO, AI SEO, digital marketing, branding, website development, automation, lead generation, PPC, Local SEO, Technical SEO, Google Business Profile optimization, AEO, GEO, and scalable growth consulting solutions.",
    "sameAs": [
      "https://www.linkedin.com/company/martech-space-castle/",
      "https://www.facebook.com/MartechSpaceCastle/",
      "https://www.instagram.com/martechspacecastle/",
      "https://x.com/MarTechSpace",
      "https://www.youtube.com/@MarTechSpaceCastle",
      "https://in.pinterest.com/martechspacecastle/"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Mohali Citi Center 2, 242-4th Floor, F Block, GMADA Aerocity",
      "addressLocality": "Sahibzada Ajit Singh Nagar",
      "addressRegion": "Punjab",
      "postalCode": "140306",
      "addressCountry": {
        "@type": "Country",
        "name": "IN"
      }
    },
    "areaServed": [
      "Mohali",
      "Chandigarh",
      "Panchkula",
      "Punjab",
      "India"
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Monday",
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Tuesday",
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Wednesday",
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Thursday",
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Friday",
        "opens": "09:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "knowsAbout": [
      "Marketing Technology Consulting",
      "Marketing Strategy Consulting",
      "AI SEO",
      "Answer Engine Optimization",
      "Generative Engine Optimization",
      "Search Engine Optimization",
      "Local SEO",
      "Technical SEO",
      "Google Business Profile Optimization",
      "Digital Marketing",
      "Content Marketing",
      "Lead Generation",
      "PPC Management",
      "Social Media Marketing",
      "Website Development",
      "Marketing Automation",
      "Brand Strategy",
      "UI UX Design",
      "Conversion Rate Optimization",
      "Analytics Consulting"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://martechspacecastle.com/#website",
    "url": "https://martechspacecastle.com/",
    "name": "Martech Space Castle",
    "description":
      "Martech Space Castle is an AI-focused Marketing & Technology Consulting company helping businesses grow through SEO, AI SEO, AEO, GEO, digital marketing, branding, website development, automation, lead generation, and growth consulting services.",
    "publisher": {
      "@id": "https://martechspacecastle.com/#organization"
    },
    "inLanguage": "en-IN",
    "keywords": [
      "Marketing Consultant",
      "Marketing Technology Consultant",
      "AI SEO Consultant",
      "AI SEO Agency",
      "Digital Marketing Consultant",
      "Marketing Consultant for Startups",
      "Brand Strategy Consultant",
      "Growth Consultant",
      "SEO Consultant in Mohali",
      "Local SEO Consultant",
      "AEO Services",
      "GEO Services",
      "Marketing Technology Consultant in Mohali"
    ]
  };

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://martechspacecastle.com/#professionalservice",
    "name": "Martech Space Castle",
    "url": "https://martechspacecastle.com/",
    "logo": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png",
    "image": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png",
    "foundingDate": "2025-03",
    "founder": {
      "@type": "Person",
      "name": "Gursimran Singh"
    },
    "description":
      "Martech Space Castle is an AI-focused Marketing & Technology Consulting company in Mohali helping businesses grow through SEO, AI SEO, digital marketing, branding, website development, and automation solutions.",
    "telephone": "+919896952985",
    "email": "support@martechspacecastle.com"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://martechspacecastle.com/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What does Martech Space Castle do?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Martech Space Castle provides marketing technology consulting, AI SEO, SEO, digital marketing, branding, website development, automation solutions, lead generation, PPC, Local SEO, and growth consulting services."
        }
      },
      {
        "@type": "Question",
        "name": "What is AI SEO?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "AI SEO focuses on improving visibility across AI-powered search platforms, AI Overviews, answer engines, and generative search systems."
        }
      }
    ]
  };

  return (
    <Wrapper>
      <SEO
        pageTitle={"Best Marketing Technology Consultant in Mohali | Chandigarh"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />
      <HomeOne />
      <HomeSchema type="Organization" data={organizationSchema} />
      <HomeSchema data={websiteSchema} />
      <HomeSchema data={professionalServiceSchema} />
      <HomeSchema data={faqSchema} />
      <HomeSchema type="LocalBusiness" data={localBusinessSchema} />
    </Wrapper>
  );
};

export default Home;
