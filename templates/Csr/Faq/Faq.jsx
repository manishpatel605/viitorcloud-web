import CommonAccordion from "@/components/CommonAccordion";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";

export default async function Faq({
  titleClass,
  id,
  wrapperClass = "bg-turquoise-700/40",
}) {
  const { body } = await getData();
  const { faqData } = body ?? {};
  const { title, accordionData, description } = faqData ?? {};
  return (
    <Section id={id} className={wrapperClass}>
      <div className="container">
        <div className="mb-6 xl:mb-10 md:mb-8">
          <Typography className={`${titleClass}`} as="h4" size={54}>
            {title}
          </Typography>
          {Boolean(description?.length) &&
            description?.map((content, index) => (
              <Typography
                key={index}
                size={20}
                className="mt-4 mb-4 xl:mt-6 md:mb-10 xl:mb-15 text-black-800">
                {content}
              </Typography>
            ))}
        </div>
        <CommonAccordion accordionData={accordionData} />
      </div>
    </Section>
  );
}
