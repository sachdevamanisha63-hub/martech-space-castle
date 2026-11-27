import React from "react";
import SEO from "../../common/seo";
import RightDigitalMarketingConsultant from "@/src/components/blogs/how-to-choose-the-right-digital-marketing-consultant-for-your-business";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
    const blogPosting = {
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": "https://martechspacecastle.com/blogs/how-to-choose-digital-marketing-consultant/#article",
        "headline": "How to Choose the Right Digital Marketing Consultant for Your Business",
        "description": "Learn how to choose the right digital marketing consultant for your business. Discover the key qualities to look for, questions to ask, red flags to avoid, and how marketing consultants help businesses achieve sustainable growth.",
        "author": {
            "@type": "Person",
            "name": "Gursimran Singh"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Martech Space Castle",
            "logo": {
                "@type": "ImageObject",
                "url": "https://martechspacecastle.com/_next/static/media/MarTech-Black-Logo.1d4b0538.png"
            }
        },
        "datePublished": "2026-06-15",
        "dateModified": "2026-06-15",
        "articleSection": "Digital Marketing Consulting",
        "keywords": "digital marketing consultant, digital marketing consultant near me, marketing consultant near me, hire digital marketing consultant, marketing consulting services, local marketing consultant, digital marketing experts",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://martechspacecastle.com/blogs/how-to-choose-digital-marketing-consultant/"
        },
        "inLanguage": "en-IN"
    };

    return (
        <Wrapper>
            <SEO
                pageTitle={"How to Choose the Right Digital Marketing Consultant for Your Business"}
                metades={
                    "Learn how to choose the right digital marketing consultant for your business. Discover key qualities, red flags, important questions to ask, and expert tips before hiring."
                }
            />
            <RightDigitalMarketingConsultant />
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;
