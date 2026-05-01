import Script from "next/script";
import React from "react";

function FaqSchema({ faq }) {
  const { accordionContent, accordionData } = faq ?? {};
  const faqData = accordionData ?? accordionContent ?? [];
  const faqSchema = faqData?.map(({ title, content }) => ({
    "@type": "Question",
    name: title,
    acceptedAnswer: {
      "@type": "Answer",
      text: content,
    },
  }));
  return (
    <Script
      id="schema-faq"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: `{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": ${JSON.stringify(faqSchema)}
      }`,
      }}
    />
  );
}

export default FaqSchema;
