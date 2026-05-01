import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { Fragment } from "react";

export default function KeyPoints({ keyPoints }) {
  return (
    <Section className="overflow-hidden bg-grey-100/40">
      <div className="container">
        {Boolean(keyPoints?.length) &&
          keyPoints?.map(
            (
              {
                mainTitle: [mainTitle],
                descriptionTop,
                descriptionBottom,
                points,
              },
              index
            ) => (
              <Fragment key={index}>
                {mainTitle && (
                  <Animation data-aos="fade-up" data-aos-duration="500">
                    <Typography as="h2" size={30} className="mt-5 mb-4">
                      {mainTitle}
                    </Typography>
                  </Animation>
                )}
                {Boolean(descriptionTop?.length) && (
                  <Animation
                    className="my-6"
                    data-aos="fade-up"
                    data-aos-duration="500">
                    {descriptionTop?.map((description, index) => (
                      <Typography key={index} size={20} className="mb-5">
                        {description}
                      </Typography>
                    ))}
                  </Animation>
                )}
                {Boolean(points?.length) && (
                  <Animation data-aos="fade-up" data-aos-duration="500">
                    <ul className="[&>*:last-child]:mb-0 md:my-10 my-6 pl-5">
                      {points?.map((contentPoints, index) => (
                        <li key={index} className="relative pl-4 mb-4 md:pl-6">
                          <div className="absolute w-[5px] h-[5px] md:w-2 md:h-2 bg-verdigris-900 rounded-full top-[8px] md:top-[8px] lg:top-[7.5px] xl:top-[10.5px] left-0 content-['']"></div>
                          <Typography
                            size={20}
                            className="flex font-normal text-black-900">
                            {contentPoints}
                          </Typography>
                        </li>
                      ))}
                    </ul>
                  </Animation>
                )}
                {Boolean(descriptionBottom?.length) && (
                  <Animation
                    data-aos="fade-up"
                    data-aos-duration="500"
                    className="[&>*:last-child]:mb-0 my-6">
                    {descriptionBottom?.map((description, index) => (
                      <Typography key={index} size={20} className="mb-5">
                        {description}
                      </Typography>
                    ))}
                  </Animation>
                )}
              </Fragment>
            )
          )}
      </div>
    </Section>
  );
}
