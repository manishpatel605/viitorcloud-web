import { Breadcrumb, CommonBanner } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop, Calender, Watch } from "@/icons";
import { Typography } from "@/packages/core";
import NewContactSection from "@/templates/HomePage/NewContactSection";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Form from "../Form";
async function Banner({
  breadcrumb = true,
  titleSize = 64,
  sectionHeight = "min-h-100dvh h-100dvh md:min-h-[680px] md:h-[680px]",
  smallImgWrapper,
  bannerWrapper = "",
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
    smallImg,
    dateAndTime,
    bannerDataList,
  } = body?.hero ?? {};

  return (
    <CommonBanner
      id="main-banner"
      wrapperClass={`banner-shadow ${bannerWrapper}  ${sectionHeight}`}
      backgroundImage={bgImage}
      backgroundImageMobile={bgImageMobile}
      backgroundImgClass="object-position-banner"
      alt="contact us">
      <div className="container z-[1]">
        <div className="grid grid-cols-12">
          <div className="col-span-12 xl:col-span-7">
            {breadcrumb && (
              <div className="mb-3">
                <Breadcrumb />
              </div>
            )}
            {(category || date) && (
              <div className="flex items-center mb-2 gap-x-5 md:mb-4">
                {category && (
                  <Typography size={20} className="text-indigo-800">
                    {category}
                  </Typography>
                )}
                {date && (
                  <Typography
                    size={18}
                    className="flex items-center gap-2 mb-0 text-grey-500">
                    <Watch width="16" height="16" className="text-grey-500" />
                    {date}
                  </Typography>
                )}
              </div>
            )}
            {smallImg && (
              <div className={`relative ${smallImgWrapper}`}>
                <Image
                  src={getImageSrc(smallImg)}
                  sizes="auto"
                  className="object-contain w-full h-full"
                  alt="logo"
                  optimize="false"
                />
              </div>
            )}
            <div className="text-left">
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
                <Typography size={16} className="flex gap-3 mb-0 text-grey-500">
                  <Calender width="20" height="22" className="text-grey-500" />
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
    </CommonBanner>
  );
}
export default Banner;
