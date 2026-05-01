import { CommonBanner } from "@/components";
import { Typography } from "@/packages/core";
import ButtonImg from "@/public/images/tech-service-button.gif";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";

async function Banner({ titleSize = 80 }) {
  const { body } = await getData();
  const {
    title,
    titleHighlight1,
    titleHighlight2,
    videoPath,
    titleSubstance,
    description,
    mobileVideoPath,
  } = body?.hero ?? {};

  return (
    <CommonBanner
      id="main-banner"
      wrapperClass="min-h-screen h-screen xl:min-h-screen xl:h-screen md:min-h-[600px] h-[600px] lg:min-h-[840px] lg:h-[840px] relative !pb-0"
      innerWrapperClass="min-h-screen h-screen xl:min-h-screen xl:h-screen md:min-h-[600px] md:h-[600px] lg:min-h-[840px] lg:h-[840px] w-full z-[-1]"
      videoPath={`${videoPath}`}
      mobileVideoPath={`${mobileVideoPath}`}
    >
      <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" />
      <div className="container z-[1] h-full ">
        <div className="flex flex-col items-center justify-center h-full text-center">
          {title && (
            <div className="relative w-full">
              <div className="border border-indigo-800 absolute top-[50%] translate-y-[-50%] left-0 lg:w-[10%] md:w-[5%] w-0 md:block hidden" />
              <Typography
                as="h1"
                className="text-white !uppercase w-full md:w-[85%]  lg:w-[76%] mx-auto font-semibold"
                size={titleSize}
              >
                {title}{" "}
                <span className="text-indigo-800">{titleHighlight1}</span>{" "}
                {titleSubstance}{" "}
                <span className="text-indigo-800">{titleHighlight2}</span>
              </Typography>
              <div className="border border-indigo-800 absolute top-[50%] translate-y-[-50%] right-0 lg:w-[10%] md:w-[5%] w-0 md:block hidden" />
            </div>
          )}
          {description && (
            <Typography className="mt-4 text-white lg:mt-8" size={30}>
              {description}
            </Typography>
          )}
        </div>
      </div>
      <div
        className="absolute w-10  bottom-[30px] left-[50%] translate-x-[-50%] z-[1]"
        id="approach"
      >
        <Link href="#approach">
          <Image src={ButtonImg} width={24} height={40} alt="button-img" />
        </Link>
      </div>
    </CommonBanner>
  );
}

export default Banner;
