import { Animation } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function Journey() {
  const { body } = await getData();
  const { description, alt, buttonLabel, img } = body?.journey ?? {};

  return (
    <Section className="overflow-hidden bg-turquoise-700/40">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-x-8 md:gap-y-0 gap-y-4">
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="col-span-12 overflow-hidden md:col-span-5 rounded-[8px]">
            <Image
              src={getImageSrc(img)}
              alt={alt}
              width={493}
              height={375}
              className="w-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
            />
          </Animation>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <div className="flex flex-col justify-center h-full">
              {description && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography
                    size={30}
                    className="mb-4 text-black-800 xl:mb-10 md:mb-6">
                    {description}
                  </Typography>
                </Animation>
              )}
              {buttonLabel && (
                <ContactModal
                  button={buttonLabel}
                  intent="primaryFillWhite"
                  className="w-full md:w-[350px] justify-center"
                  endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default Journey;
