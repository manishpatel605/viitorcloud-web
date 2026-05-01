import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import ProcessBlock from "@/components/OurHiringProcess/ProcessBlock";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";

async function Benefit({ id, sectionClass = "bg-grey-100/40" }) {
  const { body } = await getData();

  const { title, description, steps, popup } = body?.benefit ?? {};

  return (
    <Section className={`${sectionClass} overflow-hidden`} id={id}>
      <div className="container">
        {title && (
          <Animation>
            <Typography
              className="mb-4 text-black-900 xl:mb-10 md:mb-6"
              as="h2"
              size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(description?.length) &&
          description?.map((content, index) => (
            <Typography
              key={index}
              size={20}
              className="mb-4 md:mb-4 text-black-600">
              {content}
            </Typography>
          ))}
        <div className="grid grid-cols-1 mt-10 md:grid-cols-2 lg:grid-cols-4 xl:mt-0 md:gap-8 gap-y-4">
          {Boolean(steps?.length) && (
            <ProcessBlock
              data={steps}
              className="flex flex-col pl-2 xl:pl-0 md:pl-0"
            />
          )}
        </div>

        {popup && (
          <ContactModal
            button={popup?.buttonLabel}
            title={popup?.popupTitle}
            intent="primaryFillWhite"
            className="w-full md:w-[350px] justify-center mt-5 lg:mt-0 ml-0"
            endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
            buttonWrapperClass="text-center mt-5"
          />
        )}
      </div>
    </Section>
  );
}

export default Benefit;
