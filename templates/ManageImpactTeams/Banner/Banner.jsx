import { getData } from "@/utils/useServer";
import Image from "next/image";
import { getImageSrc } from "@/utils";
import Link from "next/link";
import { Button } from "@/packages/core";
import { ArrowRight } from "@/icons";
import BannerVideo from "./BannerVideo";
async function Banner() {
  const { body } = await getData();
  const { title, description1, subTitle, button, buttonImg, path, whyUsText } =
    body?.hero ?? {};
  return (
    <div
      id="main-banner"
      className="min-h-100dvh md:min-h-[600px] lg:min-h-[840px] xl:min-h-screen flex pb-20 md:pb-0 items-center relative"
    >
      <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" />
      <div className="videoWrapper absolute top-0 left-0 h-full w-full z-[-1]">
        <BannerVideo />
      </div>
      <div className="container z-10">
        <div className="text-center ">
          <p className="text-body4 text-grey-200">{subTitle}</p>
          <div className="relative ">
            <p className="max-w-2xl mx-auto mt-5 font-semibold text-white uppercase text-font40 xl:text-h3">
              {title}
            </p>
          </div>
          <p className="max-w-2xl mx-auto mt-8 text-body7 lg:text-body5 text-grey-100">
            {description1}
          </p>
          {button && (
            <Link href={path} passHref target="_blank">
              <Button
                intent="primaryFillWhite"
                label={button}
                size="medium2"
                className="justify-center xl:mt-10 mt-7"
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                type="button"
              />
            </Link>
          )}
        </div>
      </div>
      <div className="absolute bottom-[30px] hidden md:block" id="approach">
        <div className="flex flex-col items-center justify-center ">
          <p className="mb-1 text-white text-font20 xl:text-h6">{whyUsText}</p>
          <Link href="#approach">
            <Image
              src={getImageSrc(buttonImg)}
              width={60}
              height={60}
              alt="button-img"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Banner;
