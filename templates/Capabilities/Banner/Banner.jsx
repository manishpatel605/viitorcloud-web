import { Breadcrumb, CommonBanner } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop } from "@/icons";
import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function Banner({ showBackButton = true }) {
  const { body } = await getData();
  const { title, button, description, img, alt, imgM, path } = body?.hero ?? {};

  return (
    <CommonBanner
      id="main-banner"
      wrapperClass="min-h-100dvh h-100dvh md:min-h-[680px] md:h-[680px]"
      backgroundImage={img}
      backgroundImageMobile={imgM}
      backgroundImgClass="object-position-banner"
      alt={title}
    >
      <div className="container z-[1]">
        <div className="grid grid-cols-12">
          <div className="col-span-12 xl:col-span-7">
            <div className="text-left">
              {showBackButton && (
                <div className="mb-3">
                  <Breadcrumb />
                </div>
              )}
              {title && (
                <Typography
                  as="h1"
                  className="mb-3 font-medium text-white xl:mb-6 md:mb-4"
                  size={64}
                >
                  {title}
                </Typography>
              )}
              {description && (
                <Typography className="text-white" size={20}>
                  {description}
                </Typography>
              )}
              {button && path && (
                <div className="block mt-6 xl:mt-10 md:hidden">
                  <ContactModal
                    button={button}
                    intent="label"
                    className="pl-0 mt-4 text-white bg-transparent xl:mt-6"
                    endIcon={
                      <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </CommonBanner>
  );
}
export default Banner;
