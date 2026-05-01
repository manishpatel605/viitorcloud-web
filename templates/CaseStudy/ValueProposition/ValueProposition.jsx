import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";

async function ValueProposition() {
  const data = await getData();
  const {
    body: {
      valueProposition: { contentList, title, description },
    },
  } = data;

  return (
    <Section
      id="valueProposition"
      className="overflow-hidden bg-[linear-gradient(110deg,rgba(58,119,238,0.10)_0%,rgba(103,40,245,0.10)_32.73%,rgba(12,179,183,0.10)_64.29%,rgba(0,235,210,0.10)_100%)]">
      <div className="container" id="value-proposition">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={30} className="mb-4 text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        {Boolean(description?.length) &&
          description?.map((content, index) => (
            <Animation data-aos="fade-up" data-aos-duration="500" key={index}>
              <Typography size={20} className="text-black-700 mb-4">
                {content}
              </Typography>
            </Animation>
          ))}
        <ul>
          {Boolean(contentList?.length) &&
            contentList?.map((sentence, index) => {
              return (
                <li key={index} className="mb-4">
                  <Animation data-aos="fade-up" data-aos-duration="500">
                    <Typography
                      size={20}
                      className="relative text-black-700  flex ">
                      <span className="xl:mr-4 mr-3 xl:mt-2 mt-[6px] text-verdigris-900 bg-verdigris-900 rounded-full content-[' '] min-w-[12px] h-[12px]" />
                      <span className="pr-5">{sentence}</span>
                    </Typography>
                  </Animation>
                </li>
              );
            })}
        </ul>
      </div>
    </Section>
  );
}

export default ValueProposition;
