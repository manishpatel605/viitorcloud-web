import { Breadcrumb, ResponsiveContentRenderer } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop, Calender, Watch } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
async function Banner({
  showBackButton = true,
  titleSize = 64,
  sectionHeightWrapper = "min-h-100dvh h-100dvh md:min-h-[580px] md:h-[580px]",
}) {
  const data = await getData();
  const { body } = data;
  const {
    title,
    description,
    bgImage,
    bgImageMobile,
    category,
    date,
    button,
    path,
    dateAndTime,
  } = body?.hero ?? {};

  return (
    <>
      {/* <div
        id="main-banner"
        className={`pb-20 lg:pb-0 flex items-end lg:items-center banner-shadow responsive-shadow relative ${sectionHeightWrapper}`}>
        {(bgImage || bgImageMobile) && (
          <>
            {bgImage && (
              <ResponsiveContentRenderer
                showInDesktop={true}
                showInTablet={true}>
                {bgImage && (
                  <div className="absolute top-0 right-0 z-[-1] w-full h-full flex">
                    <div className="hidden lg:block absolute z-[1] w-full h-full bg-[linear-gradient(90deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,0.9)_49.73%,rgba(0,0,0,0.4)_64.29%,rgba(0,235,210,0.04)_100%)] lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.5)_0%,rgba(0,0,0,1)_49.73%,rgba(0,0,0,0.4)_64.29%,rgba(0,235,210,0.04)_100%)]  contents-['']" />
                    <div className="relative w-full h-full ml-auto lg:w-1/2">
                      <Image
                        priority
                        src={getImageSrc(bgImage)}
                        alt="contact us"
                        className="object-cover"
                        fill
                      />
                    </div>
                  </div>
                )}
              </ResponsiveContentRenderer>
            )}
            {bgImageMobile && (
              <ResponsiveContentRenderer showInMobile={true}>
                {bgImageMobile && (
                  <div className="absolute top-0 left-0 z-[-1] w-full h-full">
                    <div className="relative w-full h-full">
                      <Image
                        priority
                        src={getImageSrc(bgImageMobile)}
                        alt="contact us"
                        className="object-cover"
                        fill
                      />
                    </div>
                  </div>
                )}
              </ResponsiveContentRenderer>
            )}
          </>
        )}
        <div className="container z-[1]">
          <div className="grid grid-cols-12">
            <div className="col-span-12 xl:col-span-7">
              <div className="flex items-center mb-2 gap-x-5 md:mb-4">
                {category && (
                  <Typography size={20} className="text-indigo-800">
                    {category}
                  </Typography>
                )}
                {date && (
                  <Typography
                    size={18}
                    className="flex gap-2 mb-0 text-grey-500">
                    <Watch width="16" height="26" className="text-grey-500" />
                    {date}
                  </Typography>
                )}
              </div>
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
                    size={titleSize}>
                    {title}
                  </Typography>
                )}
                {description && (
                  <Typography className="text-white" size={20}>
                    {description}
                  </Typography>
                )}
                {dateAndTime && (
                  <Typography
                    size={16}
                    className="flex gap-3 mb-0 text-grey-500">
                    <Calender
                      width="20"
                      height="22"
                      className="text-grey-500"
                    />
                    {dateAndTime}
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
      </div> */}

      <div className="py-20 bg-black-900  lg:h-[600px] flex items-center justify-center">
        <div className="container">
          <div className="grid grid-cols-12 items-center">
            <div className="col-span-12 lg:col-span-6">
            {showBackButton && (
                  <div className="mb-3">
                    <Breadcrumb />
                  </div>
                )}
              <div className="py-10 lg:pb-20 lg:pt-[80px]">
                {title && (
                  <Typography
                    as="h1"
                    className="font-medium text-center text-white lg:text-left"
                    size={titleSize}>
                    {title}
                  </Typography>
                )}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <div className="relative w-full min-h-[280px] h-[280px] lg:h-[340px] lg:min-h-[340px] rounded-[8px] overflow-hidden">
                <Image
                  priority
                  src={getImageSrc(bgImage)}
                  alt="contact us"
                  className="object-cover"
                  fill
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Banner;
