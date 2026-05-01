import { CommonBanner } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop } from "@/icons";
import { Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

async function MainBanner() {
  const { body } = await getData();
  const {
    hero: { title, description, img, imgM, alt, button, path },
  } = body;
  return (
    <CommonBanner
      id="main-banner"
      wrapperClass="banner-shadow min-h-screen h-screen xl:min-h-screen xl:h-screen md:min-h-[600px] lg:min-h-[840px] h-[600px] lg:h-[840px]"
      backgroundImage={img}
      backgroundImageMobile={imgM}
      alt={alt}
    >
      <div className="container z-[1]">
        <div className="grid grid-cols-12">
          <div className="col-span-12 xl:col-span-7">
            <div className="text-left">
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

export default MainBanner;
