import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Animation from "../Animation";

async function HireSection({ sectionClass, id, titleSize = 54 }) {
  const data = await getData();
  const { body } = data;
  const { title, content, contentImg, contentImgAlt } =
    body?.requestQuote ?? {};

  return (
    <Section className={`${sectionClass} overflow-hidden`} id={id}>
      <div className="container mx-auto ">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-6 text-black-900"
              as="h2"
              size={titleSize}>
              {title?.first} {title?.second}
            </Typography>
          </Animation>
        )}
        {content &&
          content.map((content, index) => {
            return (
              <Animation key={index} data-aos="fade-up" data-aos-duration="500">
                <Typography
                  size={20}
                  className="mb-3 font-normal text-black-700">
                  {content}
                </Typography>
              </Animation>
            );
          })}
        {contentImg && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mt-5 xl:mt-10">
            <Image
              src={getImageSrc(contentImg)}
              width={576}
              height={158}
              alt={contentImgAlt}
            />
          </Animation>
        )}
      </div>
    </Section>
  );
}
export default HireSection;
