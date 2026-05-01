import { CommonBanner } from "@/components";
import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
async function Banner() {
  const { body } = await getData();
  const {
    hero: { title, videoPath, description },
  } = body;

  return (
    <CommonBanner
      id="main-banner"
      wrapperClass="banner-shadow xl:h-[calc(100vh_-_80px)] xl:min-h-[600px] md:min-h-[600px] md:h-[600px] min-h-[calc(100vh_-_66px)] h-[350px] flex items-end relative justify-center"
      innerWrapperClass="xl:h-[calc(100vh_-_80px)] w-full z-[-1]  xl:min-h-[600px] md:min-h-[600px] md:h-[600px]  min-h-[calc(100vh_-_66px)] h-[350px]"
      videoPath={videoPath}
    >
      <div className="container mb-10 text-center lg:mb-20">
        {title && (
          <Typography
            as="h1"
            className="mb-4 font-light text-white md:mb-6"
            size={54}
          >
            {title}
          </Typography>
        )}
        {description && (
          <Typography className="font-light capitalize text-grey-100" size={22}>
            {description}
          </Typography>
        )}
      </div>
    </CommonBanner>
  );
}
export default Banner;
