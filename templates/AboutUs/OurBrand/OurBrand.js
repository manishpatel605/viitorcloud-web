import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function OurBrand({ id }) {
  const data = await getData();
  const { body } = data;
  const { title, content, subTitle, brand } = body?.ourBrand ?? {};

  return (
    <Section id={id} className="overflow-hidden bg-violet-700/20">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mb-4 text-black-900 xl:mb-6" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        {subTitle && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="text-black-900 xl:leading-40" size={22}>
              {subTitle}
            </Typography>
          </Animation>
        )}
        {content && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="text-black-700" size={20}>
              {content}
            </Typography>
          </Animation>
        )}
        {brand && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mt-6 xl:mt-10">
            <div className="relative w-[120px] h-[120px]">
              <Image
                src={getImageSrc(brand)}
                fill
                alt="brand"
                className="object-contain"
                sizes="auto"
              />
            </div>
          </Animation>
        )}
      </div>
    </Section>
  );
}

export default OurBrand;
