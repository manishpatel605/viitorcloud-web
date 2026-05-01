import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import Animation from "../Animation";

export default function BrandingSection({ data, id }) {
  const { title, content, logos, buttonLabel, buttonPath } = data ?? {};
  return (
    <Section id={id} className="overflow-hidden">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography as="h3" size={54} className="text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        {content && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="mt-6 text-black-600" size={20}>
              {content}
            </Typography>
          </Animation>
        )}
        <div className="grid grid-cols-12 mt-5 md:gap-8 gap-y-8 gap-x-0 md:mt-10">
          {logos?.map((logo, index) => (
            <Animation
              data-aos="fade-up"
              data-aos-duration="500"
              key={index}
              className="col-span-6 lg:col-span-2 md:col-span-4">
              {logo?.link ? (
                <Link href={logo?.link} passHref>
                  <div className="block relative w-[170px] h-[80px]">
                    <Image
                      fill
                      src={getImageSrc(logo?.path)}
                      alt={logo?.altName}
                      className="object-contain"
                      sizes="180px"
                    />
                  </div>
                </Link>
              ) : (
                <div className="block relative w-[170px] h-[80px]">
                  <Image
                    fill
                    src={getImageSrc(logo?.path)}
                    alt={logo?.altName}
                    className="object-contain"
                    sizes="180px"
                  />
                </div>
              )}
            </Animation>
          ))}
        </div>
        {buttonLabel && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="mt-5 md:mt-10">
            <Link href={buttonPath} passHref>
              <Button
                intent="primaryFillWhite"
                label={buttonLabel}
                size="medium2"
                className="w-full md:w-[350px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}></Button>
            </Link>
          </Animation>
        )}
      </div>
    </Section>
  );
}
