import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";

async function Objective() {
  const data = await getData();
  const {
    body: {
      objective: { title, description },
    },
  } = data;
  return (
    <Section
      id="objective"
      className="bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={30} className="mb-4 text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        <div className="[&>*:last-child]:mb-0">
          {Boolean(description?.length) &&
            description?.map((content, index) => (
              <Animation data-aos="fade-up" data-aos-duration="500" key={index}>
                <Typography
                  size={20}
                  className="text-black-700 xl:leading-40 mb-4">
                  {content}
                </Typography>
              </Animation>
            ))}
        </div>
      </div>
    </Section>
  );
}

export default Objective;
