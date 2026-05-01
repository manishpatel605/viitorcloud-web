import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Animation from "../Animation";
import ContactModal from "../FooterText/ContactModal";
import ResponsiveContentRenderer from "../ResponsiveContentRenderer";
import MobileModel from "./MobileModel";
import ModelBlock from "./ModelBlock";
async function HiringModel({
  gridClass = "grid gap-4 xl:grid-cols-3 md:grid-cols-2 xl:gap-8",
  buttonDisable = "true",
  buttonDisableClass,
  titleTag = "h4",
}) {
  const data = await getData();
  const { body } = data;
  const {
    pricingModel: {
      sliderContent,
      button = "Get Free Quotes",
      hiringModels: { title, content },
      popupTitle,
    },
  } = body;

  return (
    <Section className="relative bg-right-top hiring-section bg-black-800">
      <div className="container">
        <div className="grid gap-4 xl:grid-cols-12">
          <div className="col-span-12">
            {title && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography
                  className="mb-6 font-light text-white xl:mb-8"
                  as={titleTag}
                  size={54}>
                  {title?.first} {title?.second}
                </Typography>
              </Animation>
            )}
            {content && (
              <Animation data-aos="fade-up" data-aos-duration="500">
                <Typography className=" text-grey-100 xl:leading-40" size={20}>
                  {content}
                </Typography>
              </Animation>
            )}
          </div>
        </div>
        <ResponsiveContentRenderer showInMobile={true} showInTablet={true}>
          {Boolean(sliderContent?.slide?.length) && (
            <div className="pt-8 pb-0 md:pt-10 indicator white">
              <MobileModel slide={sliderContent?.slide} />
            </div>
          )}
        </ResponsiveContentRenderer>
        <ResponsiveContentRenderer showInDesktop={true}>
          {Boolean(sliderContent?.slide?.length) && (
            <div className={`${"pt-8 xl:pt-20"} `}>
              <div className={gridClass}>
                {sliderContent?.slide.map((slide, index) => {
                  return <ModelBlock content={slide} key={index} />;
                })}
              </div>
            </div>
          )}
        </ResponsiveContentRenderer>
        {buttonDisable && (
          <div className={` ${buttonDisableClass}  pt-5 xl:pt-0 mt-8 xl:mt-20`}>
            <ContactModal
              title={popupTitle}
              button={button}
              intent="primaryFill"
              className="w-full md:w-[350px] justify-center mt-5 lg:mt-0 ml-0 md:mx-5"
              endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
              buttonWrapperClass="text-center"
            />
          </div>
        )}
      </div>
    </Section>
  );
}

export default HiringModel;
