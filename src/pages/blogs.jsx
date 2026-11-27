import React from "react";
import SEO from "../common/seo";
import Blog from "../components/blogs";
import Wrapper from "../layout/wrapper";
import Head from "next/head";

const index = () => {
  return (
    <Wrapper>
      <SEO
        pageTitle={"Marketing Tech Blogs for Startups & Businesses"}
        metades={
          "Read expert blogs on marketing technology, branding, and startup growth strategies from consultants at Martech Space Castle."
        }
      />
      
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              /* ================= COLLECTION PAGE SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "CollectionPage",
                "@id": "https://martechspacecastle.com/blogs/#collectionpage",
                "url": "https://martechspacecastle.com/blogs/",
                "name":
                  "Marketing Technology, AI SEO & Digital Marketing Blogs",
                "description":
                  "Explore expert blogs on AI SEO, SEO, Local SEO, Google Business Profile Optimization, WhatsApp Marketing, Reddit SEO, Digital Marketing, Branding, Marketing Technology, Marketing Strategy, Automation, Lead Generation, and business growth insights from Martech Space Castle.",
                "isPartOf": {
                  "@id": "https://martechspacecastle.com/#website"
                },
                "about": [
                  { "@type": "Thing", "name": "AI SEO" },
                  { "@type": "Thing", "name": "Answer Engine Optimization" },
                  { "@type": "Thing", "name": "Generative Engine Optimization" },
                  { "@type": "Thing", "name": "Marketing Technology" },
                  { "@type": "Thing", "name": "Digital Marketing" },
                  { "@type": "Thing", "name": "Local SEO" },
                  {
                    "@type": "Thing",
                    "name": "Google Business Profile Optimization"
                  },
                  { "@type": "Thing", "name": "WhatsApp Marketing" },
                  { "@type": "Thing", "name": "Reddit SEO" },
                  { "@type": "Thing", "name": "Marketing Strategy" }
                ],
                "publisher": {
                  "@id": "https://martechspacecastle.com/#organization"
                },
                "inLanguage": "en-IN"
              },

              /* ================= BREADCRUMB SCHEMA ================= */
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "@id": "https://martechspacecastle.com/blogs/#breadcrumb",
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
                    "name": "Blogs",
                    "item": "https://martechspacecastle.com/blogs/"
                  }
                ]
              }
            ])
          }}
        />
      </Head>

      <Blog />
    </Wrapper>
  );
};

export default index;