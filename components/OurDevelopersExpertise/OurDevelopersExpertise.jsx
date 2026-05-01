import { IMAGE_URL } from "@/config";
import { Check } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
async function OurDevelopersExpertise({ isServicePage }) {
  const data = await getData();
  const { body } = data;
  const {
    developerExpertise: { title, content, contentList },
  } = body;

  return (
    <Section>
      <div className="container">
        <div className="grid justify-between xl:grid-cols-12">
          <div className="col-span-12 xl:col-span-6 xl:pr-5 ">
            {title && (
              <Typography
                className="mb-6 font-light text-black-900"
                as="h4"
                size={54}>
                {title?.first} {title?.second}
              </Typography>
            )}
            {content && (
              <Typography
                className="xl:mb-[60px] md:mb-10 mb-8  text-black-700 "
                size={20}>
                {content}
              </Typography>
            )}
            {contentList && (
              <div className="flex-wrap md:flex">
                {contentList?.map((content, index) => {
                  return (
                    <Typography
                      className={`xl:mb-8 mb-4 xl:leading-30 pr-8 text-black-700 flex w-full md:inline-flex ${
                        !isServicePage && "md:w-1/2 "
                      }`}
                      size={20}
                      key={index}>
                      <span className="xl:mr-4 xl:w-5 w-4 mr-3 xl:pt-1.5 pt-2 text-verdigris-900">
                        <Check className="w-4 xl:w-5" />
                      </span>{" "}
                      {content}
                    </Typography>
                  );
                })}
              </div>
            )}
          </div>
          <div className="hidden xl:col-span-1 xl:block"></div>
          <div className="col-span-12 xl:col-span-5">
            <Image
              src={`${IMAGE_URL}/media/images/developer-expertise.webp`}
              width={1920}
              height={350}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
              alt="person"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default OurDevelopersExpertise;
