import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

async function NicheTechnology() {
  const data = await getData();
  const { body } = data;
  const {
    title,
    description,
    firm: { firmTitle, firmDescription, button, path, img, imgalt },
  } = body?.nicheTechnology ?? {};
  return (
    <Section>
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mb-6" as="h2" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="mb-4 xl:mb-15 md:mb-10 text-black-600"
              size={20}>
              {description}
            </Typography>
          </Animation>
        )}
        <div className="flex flex-wrap rounded-[8px] overflow-hidden">
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="w-full md:w-1/2 bg-violet-700 p-7">
            {firmTitle && (
              <Typography className="mb-6 text-black-700" as="h3" size={30}>
                {firmTitle}
              </Typography>
            )}
            {firmDescription && (
              <Typography
                className="mb-4 xl:mb-10 md:mb-8 text-black-600"
                size={20}>
                {firmDescription}
              </Typography>
            )}
            {button && (
              <Link href={path} passHref>
                <Button
                  label={button}
                  className="lg:w-[350px] justify-center"
                  intent="primaryFillWhite"
                  size="medium2"
                  endIcon={<ArrowRight />}
                />
              </Link>
            )}
          </Animation>
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="w-full md:w-1/2">
            <div className="relative w-full overflow-hidden md:h-full h-42">
              <Image
                src={getImageSrc(img)}
                fill
                sizes="auto"
                alt={imgalt}
                className="object-cover transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
              />
            </div>
          </Animation>
        </div>
      </div>
    </Section>
  );
}

export default NicheTechnology;
