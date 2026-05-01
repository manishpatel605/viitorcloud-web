import { CommonBanner } from "@/components";
import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
async function Banner() {
  const { body } = await getData();
  const { title, description, videoPath } = body?.hero ?? {};
  return (
    <CommonBanner
      id="main-banner"
      wrapperClass="min-h-100dvh h-100dvh xl:min-h-screen xl:h-screen md:min-h-[600px] lg:min-h-[840px] lg:h-[840px] relative"
      innerWrapperClass="min-h-100dvh h-100dvh xl:min-h-screen xl:h-screen md:min-h-[600px] lg:min-h-[840px] lg:h-[840px] w-full z-[-1]"
      videoPath={videoPath}>
      <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" />
      <div className="container z-[1] h-full">
        <div className="flex flex-col items-center justify-end h-full pb-5 text-center md:pb-14">
          {title && (
            <Typography
              as="h1"
              className="mb-3 font-medium text-white xl:mb-6 md:mb-4"
              size={64}>
              {title}
            </Typography>
          )}
          {description && (
            <Typography className="text-white" size={20}>
              {description}
            </Typography>
          )}
        </div>
      </div>
    </CommonBanner>
  );
}
export default Banner;
