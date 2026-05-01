import { Animation } from "@/components";
import { Quote } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

export default async function LeadersBlog() {
  const { body } = await getData();
  const { img, description, alt, leadersName } = body?.leadersBlog ?? {};
  return (
    <Section className="overflow-hidden bg-white">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-8 gap-y-8 gap-x-0">
          <div className="col-span-12 md:col-span-4 xl:col-span-3">
            {img && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="md:w-full w-[250px] lg:h-[280px] md:h-[200px] h-[250px] mx-auto relative rounded-[8px] overflow-hidden"
              >
                <Image
                  src={getImageSrc(img)}
                  alt={alt}
                  unoptimized
                  fill
                  sizes="auto"
                  className="object-cover"
                />
              </Animation>
            )}
          </div>
          <div className="col-span-12 md:col-span-8 xl:col-span-9">
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              className="pb-0 xl:pt-8 xl:px-10 lg:pt-4 lg:px-0"
            >
              <div className="mb-3 text-verdigris-900">
                <Quote className="w-6 h-6 lg:w-[42px] lg:h-[42px]" />
              </div>
              {description && (
                <Typography size={24} className="text-black-900">
                  {description}
                </Typography>
              )}
              {leadersName && (
                <Typography size={20} className="mt-8 text-grey-500">
                  {leadersName}
                </Typography>
              )}
            </Animation>
          </div>
        </div>
      </div>
    </Section>
  );
}
