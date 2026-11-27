import React from "react";
import SEO from "../common/seo";
import Service from "../components/service";
import Wrapper from "../layout/wrapper";
import Head from "next/head";

const index = () => {
  return (
    <Wrapper>
      <SEO
        pageTitle={
          "Marketing & Technology Consulting Services for Startups | Mohali Experts"
        }
        metades={
          "Explore expert consulting services in marketing, technology, branding & strategy. Ideal for startups & small businesses in Mohali looking to scale fast."
        }
      />

      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              /* ================= SERVICE SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "Service",
                "@id": "https://martechspacecastle.com/service/#service",
                "name": "Marketing & Technology Consulting Services",
                "url": "https://martechspacecastle.com/service/",
                "description":
                  "Martech Space Castle provides AI-focused marketing and technology consulting services including AI SEO, SEO, AEO, GEO, Local SEO, Technical SEO, Google Business Profile Optimization, Digital Marketing, PPC, Social Media Marketing, Website Development, Branding, Marketing Automation, Lead Generation, UI/UX, CRO, Analytics, and Martech Consulting for startups, businesses, and growing brands.",
                "serviceType": [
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
                  "Brand Strategy Consulting",
                  "UI UX Design",
                  "Conversion Rate Optimization",
                  "Analytics Consulting"
                ],
                "provider": {
                  "@type": "Organization",
                  "@id": "https://martechspacecastle.com/#organization",
                  "name": "Martech Space Castle"
                },
                "audience": {
                  "@type": "Audience",
                  "audienceType":
                    "Startups, Small Businesses, Growing Brands, Local Businesses, Enterprises"
                },
                "areaServed": [
                  { "@type": "City", "name": "Mohali" },
                  { "@type": "City", "name": "Chandigarh" },
                  { "@type": "City", "name": "Panchkula" },
                  { "@type": "Country", "name": "India" }
                ]
              },

              /* ================= FAQ SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "@id": "https://martechspacecastle.com/service/#faq",
                "mainEntity": [
                  {
                    "@type": "Question",
                    "name": "What services does Martech Space Castle provide?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Martech Space Castle provides marketing technology consulting, AI SEO, SEO, AEO, GEO, Local SEO, Technical SEO, Google Business Profile optimization, digital marketing, PPC, social media marketing, branding, website development, automation, lead generation, analytics, and CRO services."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do you provide AI SEO services?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Yes. We help businesses improve visibility across AI-powered search systems, answer engines, AI Overviews, and generative search platforms through AI SEO, AEO, GEO, entity optimization, and structured content strategies."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do you work with startups and small businesses?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Yes. We work with startups, local businesses, and growing brands by creating customized marketing and technology strategies focused on growth, visibility, leads, and conversions."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "Do you offer website development services?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Yes. We provide website design, website development, UI UX consulting, landing page creation, and conversion-focused web solutions."
                    }
                  },
                  {
                    "@type": "Question",
                    "name": "What makes Martech Space Castle different?",
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text":
                        "Martech Space Castle combines marketing consulting, technology consulting, AI SEO, automation, branding, and growth-focused strategies to help businesses adapt to modern search behavior and AI-powered discovery platforms."
                    }
                  }
                ]
              },

              /* ================= BREADCRUMB SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "@id": "https://martechspacecastle.com/service/#breadcrumb",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://martechspacecastle.com/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Services",
                    "item": "https://martechspacecastle.com/service/"
                  }
                ]
              }
            ])
          }}
        />
      </Head>

      <Service />
    </Wrapper>
  );
};

export default index;