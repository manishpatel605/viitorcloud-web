import { IMAGE_URL } from "@/config";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Animation from "../Animation";

async function Role(props) {
  const data = await getData();
  const { body } = data;
  const {
    role: { title, content, contentImg, contentImgAlt },
  } = body;

  return (
    <Section className={`${props.sectionClass} overflow-hidden`} id={props?.id}>
      <div className="container mx-auto">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mb-6 text-black-900" as="h2" size={54}>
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
                  className="mb-3 font-normal text-black-800">
                  {content}
                </Typography>
              </Animation>
            );
          })}
        {contentImg && (
          <Animation
            className="mt-5 xl:mt-10"
            data-aos="fade-up"
            data-aos-duration="500">
            <Image
              src={`${IMAGE_URL}${contentImg}`}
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
export default Role;
