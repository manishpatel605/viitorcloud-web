import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function Banner() {
  const { body } = await getData();
  const {
    ctoSpeaks: { title, description, name, ctoImg },
  } = body;
  return (
    <Section className="overflow-hidden">
      <div className="container">
        <div className="flex flex-wrap justify-center gap-5 overflow-hidden lg:flex-nowrap">
          <div className="order-2 w-full text-center lg:w-9/12 lg:text-left lg:order-1">
            <Animation data-aos="fade-up" data-aos-duration="500">
              {title && (
                <div className="flex items-center h-full">
                  <Typography
                    as="h4"
                    className="mb-3 xl:mb-0 md:mb-4 text-capitalize"
                    size={30}>
                    {title}
                  </Typography>
                </div>
              )}
            </Animation>
          </div>
          <div className="order-1 w-full text-center lg:w-3/12 lg:order-2">
            <Animation data-aos="fade-up" data-aos-duration="500">
              <div className="flex flex-col items-center justify-center w-full text-center lg:items-end lg:justify-end">
                <div className="w-[180px] h-[180px] relative rounded-[8px] overflow-hidden">
                  <Image
                    src={getImageSrc(ctoImg)}
                    className="object-cover mx-auto mb-4 lg:ml-auto lg:mr-0"
                    alt={name}
                    fill
                  />
                </div>
                <div className="mt-2 w-[180px]">
                  {name && (
                    <Typography className="text-black" size={20}>
                      {name}
                    </Typography>
                  )}
                  {description && (
                    <Typography className="text-grey-500" size={16}>
                      {description}
                    </Typography>
                  )}
                </div>
              </div>
            </Animation>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Banner;
