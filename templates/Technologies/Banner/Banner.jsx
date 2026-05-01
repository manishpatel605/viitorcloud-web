import { Breadcrumb, CommonBanner } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { Calender, CrossRightArrow, Watch } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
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
    img,
    bgImage,
    bgImageMobile,
    category,
    date,
    button,
    path,
    smallImg,
    dateAndTime,
    popupTitle,
  } = body?.hero ?? {};

  return (
    <CommonBanner
      id="main-banner"
      wrapperClass={`banner-shadow responsive-shadow ${bannerWrapper}  ${sectionHeight}`}
      backgroundImgClass="object-position-banner"
      alt="contact us">
      <div className="container z-[1] md:h-auto h-full">
        <div className="grid h-full grid-cols-12">
          <div className="order-2 col-span-12 md:col-span-7 md:order-1 z-[1]">
            <div className="flex flex-col justify-end h-full md:justify-center">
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
                    fill
                    sizes="auto"
                    className="object-contain w-full h-full"
                    alt="logo"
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
                  <ContactModal
                    button={button}
                    title={popupTitle}
                    endIcon={<CrossRightArrow className="xl:w-[26px] w-5" />}
                    buttonWrapperClass="mt-6 lg:mt-10"
                    intent="primaryFill"
                    className="w-full md:w-[350px] max-w-[350px] justify-center min-h-[48px]"
                  />
                )}
              </div>
            </div>
          </div>
          <div className="z-0 absolute md:relative top-[40%] left-[50%] md:top-auto md:left-auto md:translate-x-[0] md:translate-y-0 translate-x-[-50%] translate-y-[-50%] order-1 col-span-12 md:block md:col-span-5 md:order-2 ">
            <div className="py-10 md:mb-0 xl:w-[388px] md:w-[250px] md:h-[250px] lg:w-[320px] lg:h-[300px] w-[250px] h-[250px] xl:h-[388px] relative md:ml-auto md:mr-0 mx-auto rounded-[8px] overflow-hidden">
              <Image
                src={getImageSrc(img)}
                sizes="auto"
                fill
                alt={title}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </CommonBanner>
  );
}
export default Banner;
