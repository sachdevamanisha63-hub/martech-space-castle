import React from "react";
import { JsonLd } from "react-schemaorg";


const HomeSchema = ({ type, data }) => {
  
  return (
    // <JsonLd>
    //   {{
    //     "@context": "http://schema.org",
    //     "@type": type,
    //     ...data,
    //   }}
    // </JsonLd>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};

export default HomeSchema;
