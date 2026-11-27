import React from "react";
import SEO from "../../common/seo";
import WhatsAppMarketingForClinics from "@/src/components/blogs/whatsapp-marketing-guide-2026-for-clinics-cafes-marketing-consultants";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
    const blogPosting = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "WhatsApp Marketing Guide 2026 for Clinics, Cafes & Marketing Consultants",
        "description": "Learn WhatsApp marketing strategies for clinics, cafes & consultants. Boost bookings, leads & customer trust with proven 2026 tactics.",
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
            "@id": "https://martechspacecastle.com/blogs/whatsapp-marketing-2026-local-businesses-india"
        },
        "datePublished": "2025-12-19",
        "dateModified": "2025-12-19",
        "keywords": [
            "WhatsApp marketing",
            "WhatsApp business strategy",
            "WhatsApp marketing India",
            "local business marketing India",
            "WhatsApp marketing tips for SMEs"
        ],
        "articleSection": "Digital Marketing & Local Business Growth",
        "inLanguage": "en",
    };

    return (
        <Wrapper>
            <SEO
                pageTitle={"WhatsApp Marketing Guide 2026 for Clinics, Cafes & Marketing Consultants"}
                metades={
                    "Learn WhatsApp marketing strategies for clinics, cafes & consultants. Boost bookings, leads & customer trust with proven 2026 tactics."
                }
            />
            <WhatsAppMarketingForClinics />
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;
