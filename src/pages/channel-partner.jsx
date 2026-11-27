import React from "react";
import SEO from "../common/seo";
import Wrapper from "../layout/wrapper";
import HomeSchema from "../common/schema-seo/home-schema";
import ChannelPartner from "../components/channel-partner";
const index = () => {

    const ChannelPartnerSchema = {

    };

    const breadcrumbSchema = {

    };

    return (
        <Wrapper>
            <SEO
                pageTitle={"Marketing Technology Consultant in Mohali | Chandigarh"}
                metades={
                    "Join the top marketing technology and brand consulting firm in Mohali. Get expert solutions for startups & SMBs to grow fast with data-backed strategies."
                }
            />
            <ChannelPartner />
            <HomeSchema data={ChannelPartnerSchema} />
            <HomeSchema data={breadcrumbSchema} />
        </Wrapper>
    );
};

export default index;