import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";

async function Overview() {
  const { body } = await getData();
  const {
    overview: { title, description },
  } = body;
  return (
    <Section id="overview" className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={30} className="mb-4 text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(description) && (
          <div className="[&>*:last-child]:mb-0">
            {description?.map((content, index) => (
              <Animation data-aos="fade-up" data-aos-duration="500" key={index}>
                <Typography
                  size={20}
                  className="xl:leading-40 mb-3 text-black-700">
                  {content}
                </Typography>
              </Animation>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

export default Overview;
