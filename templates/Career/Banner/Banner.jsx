import { Breadcrumb, CommonBanner } from "@/components";
import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function Banner({ breadcrumb = true }) {
  const { body } = await getData();
  const { title, description, bannerImg, bannerImgMobile, alt } =
    body?.hero ?? {};
  return (
    <CommonBanner
      id="career-main-banner"
      wrapperClass="pt-20 hidden md:flex banner-shadow min-h-100dvh h-100dvh md:min-h-[550px] md:h-[550px]"
      backgroundImage={bannerImg}
      backgroundImageMobile={bannerImgMobile}
      alt={alt}>
      <div className="container z-[1]">
        <div className="grid grid-cols-12">
          <div className="col-span-12 xl:col-span-7">
            <div className="text-left">
              {breadcrumb && (
                <div className="mb-3">
                  <Breadcrumb />
                </div>
              )}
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
        </div>
      </div>
    </CommonBanner>
  );
}

export default Banner;
