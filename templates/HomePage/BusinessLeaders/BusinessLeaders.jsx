import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

export default async function BusinessLeaders({ sectionClass }) {
  const data = await getData();
  const { body } = data;
  const { title, button, path, description, img, label } =
    body?.businessLeaders ?? {};

  return (
    <Section className={`py-10 lg:py-20 overflow-hidden ${sectionClass}`}>
      <div className="container">
        <div className="grid grid-cols-12">
          <div className="order-2 col-span-12 mt-5 md:col-span-9 md:order-1 md:mt-0">
            {label && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-offset="50">
                <Typography
                  size={18}
                  className="w-[74px] h-[34px] text-black-700 bg-violet-700/40 flex items-center justify-center rounded-[3px] mb-3">
                  {label}
                </Typography>
              </Animation>
            )}
            {title && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-offset="50">
                <Typography
                  size={54}
                  className="text-black-900 mb-3 md:mb-6 max-w-full md:max-w-[900px]">
                  {title}
                </Typography>
              </Animation>
            )}
            {description && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-offset="50">
                <Typography size={20} className="text-black-600">
                  {description}
                </Typography>
              </Animation>
            )}
            {button && path && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-offset="50">
                <Link href={path} passHref target="_blank">
                  <Button
                    intent="primaryFillWhite"
                    label={button}
                    size="medium2"
                    className="w-full md:w-[350px] justify-center mt-5 md:mt-10"
                    endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                  />
                </Link>
              </Animation>
            )}
          </div>
          <div className="relative order-1 col-span-12 md:col-span-3 md:order-2">
            <Animation data-aos="fade-up" data-aos-duration="500">
              <div className="pr-16 md:pr-0">
                {img && (
                  <Image
                    src={getImageSrc(img)}
                    unoptimized
                    alt="image"
                    className="mx-auto md:mr-0"
                    width={240}
                    height={230}
                  />
                )}
              </div>
            </Animation>
          </div>
        </div>
      </div>
    </Section>
  );
}
