import { Animation } from "@/components";
import Form from "@/components/FooterText/Form";

import { Section, Typography } from "@/packages/core";
import React from "react";

function NewContactSection({ sectionClass, id }) {
  return (
    <Section id={id} className={`${sectionClass} overflow-hidden`}>
      <div className="container">
        <div className="grid grid-cols-12 lg:gap-8 gap-y-8">
          <div className="col-span-12 lg:col-span-5">
            <Animation
              className="mb-4 md:mb-6"
              data-aos="fade-up"
              data-aos-duration="500"
            >
              <Typography className="text-black-900" as="h4" size={54}>
                Have a query, an idea, or want to connect?
              </Typography>
            </Animation>
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-offset="50"
            >
              <Typography size={20} className="text-black-600">
                Fill out this form to drop us an email, and we will reach out to
                shape something extraordinary.
              </Typography>
            </Animation>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Form
              variant="tertiary"
              selectVariant="greyRing"
              privacyText="text-black-800"
              buttonVariant="primaryFillWhite"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default NewContactSection;
