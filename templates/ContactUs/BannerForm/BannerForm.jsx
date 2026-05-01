import { Breadcrumb, CommonBanner } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop, Calender, Watch } from "@/icons";
import { Typography } from "@/packages/core";
import NewContactSection from "@/templates/HomePage/NewContactSection";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Form from "../Form";
async function BannerForm({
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
    qrCode,
    bannerDataList,
  } = body?.hero ?? {};

  return (
    <div>
      <div
        id="main-banner"
        className="min-h-screen md:min-h-[840px] xl:min-h-screen flex items-center pt-28 lg:pt-32 pb-7 md:pb-0 md:items-center relative"
      >
        <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" />
        {bgImage && bgImageMobile && (
          <div className="absolute top-0 left-0 z-[-1] w-full h-full">
            <div className="relative w-full h-full">
              <picture>
                <source
                  media="(max-width: 767px)"
                  srcSet={getImageSrc(bgImageMobile)}
                />
                <source
                  media="(min-width: 768px)"
                  srcSet={getImageSrc(bgImage)}
                />
                <Image
                  src={getImageSrc(bgImage)} // Default image
                  alt={"bg-images"}
                  quality={100}
                  fill
                  unoptimized
                  priority
                  className={`object-cover object-right-top `}
                />
              </picture>
            </div>
          </div>
        )}
        <div className="container z-[1]">
          <div className="grid grid-cols-12 mb-4 gap-7">
            <div className="col-span-12 lg:col-span-7">
              {breadcrumb && (
                <div className="hidden mb-5 lg:block lg:mb-10">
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
                      className="flex items-center gap-2 mb-0 text-grey-500"
                    >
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
                    optimize="false"
                  />
                </div>
              )}
              <div className="text-left">
                {title && (
                  <Typography
                    className="mb-3 font-medium text-white xl:mb-15 md:mb-7"
                    size={40}
                  >
                    {title}
                  </Typography>
                )}
                {/* {description && (
                  <Typography className="text-white" size={20}>
                    {description}
                  </Typography>
                )} */}
                <div className="flex gap-5 lg:gap-8">
                  {bannerDataList?.map((data, index) => {
                    return (
                      <div
                        key={index}
                        className="pr-5 lg:pr-8 relative after:absolute after:content-[''] aftre:w-[1px] after:h-[80%] after:border after:top-1/2 after:-translate-y-1/2 after:right-0 after:border-grey-200/40 last:after:hidden"
                      >
                        <Typography className="font-medium uppercase text-verdigris-900 text-body-8 lg:text-body3">
                          {data.description1}
                        </Typography>
                        <Typography className="font-medium uppercase text-grey-200 text-body-8 lg:text-body3">
                          {data.description2}
                        </Typography>
                      </div>
                    );
                  })}
                </div>
                <div className="flex flex-row-reverse items-center justify-end gap-3 mt-5 lg:mt-10">
                  <Typography
                    size={24}
                    className="flex-1 w-auto font-medium text-white lg:w-1/2 lg:flex-none"
                  >
                    Scan to Engage – Share Your Thoughts, Follow Us, and Stay
                    Connected Across Platforms!
                  </Typography>
                  <div className="relative flex items-center justify-center w-24 h-24 p-2 bg-white rounded-lg lg:w-36 lg:h-36 lg:p-3">
                    <Image
                      src={getImageSrc(qrCode)}
                      alt="QR image"
                      fill
                      className="w-full h-full p-2 lg:p-3"
                    />
                  </div>
                </div>
                {dateAndTime && (
                  <Typography
                    size={16}
                    className="flex gap-3 mb-0 text-grey-500"
                  >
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
            <div className="col-span-12 lg:col-span-4">
              <Form
                variant="tertiary"
                selectVariant="greyRing"
                privacyText="text-black-800"
                buttonVariant="primaryFillWhite"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BannerForm;
