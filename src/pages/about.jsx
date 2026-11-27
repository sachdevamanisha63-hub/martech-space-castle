import React from "react";
import SEO from "../common/seo";
import AboutUs from "../components/about-us";
import Wrapper from "../layout/wrapper";
import Head from "next/head";

const index = () => {
  return (
    <Wrapper>
      <SEO
        pageTitle={"About Marketing Technology Consultant in Mohali | Chandigarh"}
        metades={
          "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
        }
      />

      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              /* ================= ABOUT PAGE SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "AboutPage",
                "@id": "https://martechspacecastle.com/about/#aboutpage",
                "url": "https://martechspacecastle.com/about/",
                "name": "About Martech Space Castle",
                "description":
                  "Learn about Martech Space Castle, an AI-focused Marketing & Technology Consulting company in Mohali helping startups, businesses, and brands grow through AI SEO, digital marketing, branding, website development, automation, and growth consulting services.",
                "mainEntity": {
                  "@id": "https://martechspacecastle.com/#organization"
                },
                "inLanguage": "en-IN"
              },

              /* ================= ORGANIZATION SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://martechspacecastle.com/#organization",
                "name": "Martech Space Castle",
                "alternateName": "MarTech Space Castle",
                "url": "https://martechspacecastle.com/",
                "logo":
                  "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png",
                "foundingDate": "2025-03",
                "founder": {
                  "@type": "Person",
                  "name": "Gursimran Singh"
                },
                "description":
                  "Martech Space Castle is an AI-focused Marketing & Technology Consulting company in Mohali helping businesses grow through SEO, AI SEO, digital marketing, branding, website development, automation solutions, AEO, GEO, Local SEO, Technical SEO, Google Business Profile optimization, lead generation, PPC, social media marketing, UI/UX, analytics, CRO, and scalable business growth strategies.",
                "sameAs": [
                  "https://www.linkedin.com/company/martech-space-castle/",
                  "https://www.facebook.com/MartechSpaceCastle/",
                  "https://www.instagram.com/martechspacecastle/",
                  "https://x.com/MarTechSpace",
                  "https://www.youtube.com/@MarTechSpaceCastle",
                  "https://in.pinterest.com/martechspacecastle/"
                ]
              },

              /* ================= BREADCRUMB SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "@id": "https://martechspacecastle.com/about/#breadcrumb",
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
                    "name": "About",
                    "item": "https://martechspacecastle.com/about/"
                  }
                ]
              }
            ])
          }}
        />
      </Head>

      <AboutUs />
    </Wrapper>
  );
};

export default index;