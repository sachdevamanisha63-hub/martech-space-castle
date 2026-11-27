import React from "react";
import SEO from "../../common/seo";
import RedditSeo from "@/src/components/blogs/reddit-seo-2026-how-to-rank-on-google-using-subreddit-power";
import Wrapper from "../../layout/wrapper";
import HomeSchema from "../../common/schema-seo/home-schema";

const index = () => {
    const blogPosting = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "Reddit SEO 2026: How to Rank on Google Using Subreddit Power",
        "description": "Learn Reddit SEO strategies to rank on Google using subreddits. Drive traffic, boost engagement, and grow your visibility in 2026.",
        "author": {
            "@type": "Person",
            "name": "MarTech Space Castle"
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
            "@id": "https://martechspacecastle.com/blogs/ai-for-marketing-in-2026-how-businesses-can-scale-content-effortlessly"
        },
        "datePublished": "2026-04-02",
        "dateModified": "2026-04-02",
        "keywords": [
            "ai",
            "content strategy",
            "EEAT"
        ],
        "articleSection": "Reddit SEO 2026",
        "inLanguage": "en",
    };

    return (
        <Wrapper>
            <SEO
                pageTitle={"Reddit SEO 2026: How to Rank on Google Using Subreddit Power"}
                metades={
                    "Learn Reddit SEO strategies to rank on Google using subreddits. Drive traffic, boost engagement, and grow your visibility in 2026."
                }
            />
            <RedditSeo />
            <HomeSchema type="BlogPosting" data={blogPosting} />
        </Wrapper>
    );
};

export default index;
