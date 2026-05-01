import { getData } from "@/utils/useServer";
import Image from "next/image";
import { getImageSrc } from "@/utils";
import Link from "next/link";
import { Button } from "@/packages/core";
import { ArrowRight } from "@/icons";
async function Banner() {
  const { body } = await getData();
  const {
    title,
    description1,
    description2,
    descriptionTitle,
    subTitle,
    bgImage,
    bgImageMobile,
    button,
    path,
  } = body?.hero ?? {};
  return (
    <div
      id="main-banner"
      className="min-h-100dvh md:min-h-[600px] lg:min-h-[840px] xl:min-h-screen flex pb-20 md:pb-0 items-center relative">
      <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" />
      {bgImage && bgImageMobile && (
        <div className="absolute top-0 left-0 z-[-1] w-full h-full">
          <div className="relative w-full h-full">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={getImageSrc(bgImageMobile)}
              />
              <source
                media="(min-width: 768px)"
                srcSet={getImageSrc(bgImage)}
              />
              <Image
                src={getImageSrc(bgImage)} // Default image
                alt={"bg-images"}
                quality={100}
                fill
                unoptimized
                priority
                className={` object-right-top `}
              />
            </picture>
          </div>
        </div>
      )}
      <div className="container z-10">
        <div className="text-center ">
          <p className="text-body4 text-grey-200">{subTitle}</p>
          <div className="relative after:absolute after:border after:border-indigo-800 after:top-[50%] after:translate-y-[-50%] after:right-0 after:w-[200px] after:h-0 after:md:block after:hidden before:absolute before:border before:border-indigo-800 before:top-[50%] before:translate-y-[-50%] before:left-0 before:w-[200px] before:h-0 before:md:block before:hidden">
            <p className="gradient-text-blue text-font40 xl:text-h3 uppercase font-semibold max-w-3xl mx-auto mt-5">
              {title}
            </p>
          </div>
          <p className="text-body7 lg:text-body5 text-grey-100 mt-8 max-w-4xl mx-auto">
            {description1}
            <span className="uppercase font-semibold text-[#F9322C]">
              {descriptionTitle}
            </span>
            {description2}
          </p>
          {button && (
            <Link href={path} passHref target="_blank">
              <Button
                intent="primaryFillWhite"
                label={button}
                size="medium2"
                className="xl:mt-10 mt-7 w-full md:w-[350px] justify-center"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                type="button"
              />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
export default Banner;
