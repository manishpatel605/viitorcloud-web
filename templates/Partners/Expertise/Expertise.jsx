import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function Expertise() {
  const data = await getData();
  const { body } = data;
  const { title, description, expertiseList, img, imgalt } =
    body?.ourExpertise ?? {};
  return (
    <Section className="overflow-hidden">
      <div className="container">
        <div className="flex flex-wrap justify-between">
          <div className="w-full md:w-5/12">
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              className="w-full h-[250px] md:h-full md:mb-0 mb-5 relative overflow-hidden rounded-[8px]">
              {img && (
                <Image
                  src={getImageSrc(img)}
                  fill
                  sizes="auto"
                  alt={imgalt}
                  className="object-cover transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
                />
              )}
            </Animation>
          </div>
          <div className="w-full md:w-1/2 md:pl-7">
            {title && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography className="mb-6" as="h3" size={54}>
                  {title}
                </Typography>
              </Animation>
            )}
            {description && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="mb-4 xl:mb-10 md:mb-8 text-black-600"
                  size={20}>
                  {description}
                </Typography>
              </Animation>
            )}
            <Animation data-aos="fade-up" data-aos-duration="500">
              <ul className="md:columns-2">
                {Boolean(expertiseList?.length) &&
                  expertiseList?.map((list, index) => {
                    return (
                      <li key={index} className="relative pl-4 mb-4 md:pl-6">
                        <div className="absolute w-[5px] h-[5px] md:w-3 md:h-3 bg-verdigris-900 rounded-full top-[9px] md:top-2 left-0 content-['']"></div>
                        <Typography
                          size={20}
                          className="flex font-normal text-black-700">
                          {list}
                        </Typography>
                      </li>
                    );
                  })}
              </ul>
            </Animation>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Expertise;
