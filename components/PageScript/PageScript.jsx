import Script from "next/script";
import React from "react";

function PageScript({ body }) {
  return (
    <>
      {body?.schema && (
        <Script
          id={body?.schema?.name}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: `{
        "@context": "https://schema.org/",
        "@type": "CreativeWorkSeries",
        "name": "${body?.schema?.name}",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "${body?.schema?.ratingValue}",
          "reviewCount": ${body?.schema?.ratingCount}
        }
    }`,
          }}
        />
      )}
    </>
  );
}

export default PageScript;
