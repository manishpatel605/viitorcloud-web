import { Animation, Video } from "@/components";
import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const settings = {
  className: "md:-mr-8 -mr-3 ",
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  initialSlide: 0,
  arrows: false,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 0,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
async function ManagementSlider({ sectionWrapper, id }) {
  const data = await getData();
  const { body } = data;
  const { details } = body?.managementSliderSection ?? {};
  return (
    <Section className={sectionWrapper} id={id}>
      <div className="container">
        {Boolean(details?.length) && (
          <SliderComponent size={1} sliderSettings={settings}>
            {details?.map((detail) => (
              <React.Fragment key={detail?.title}>
                <div className="pr-3 md:pr-8">
                  <div className="grid grid-cols-12">
                    <div className="col-span-12 lg:col-span-8">
                      {detail?.imgPath && (
                        <div className="w-full xl:h-[420px] h-[300px] relative rounded-[8px] overflow-hidden">
                          <Image
                            src={detail?.imgPath}
                            alt={detail?.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      {detail?.videoPath && (
                        <div className="w-full xl:h-[420px] h-auto relative rounded-[8px] overflow-hidden">
                          <Video
                            url={detail?.videoPath}
                            controls={true}
                            autoPlay={detail?.videoAutoPlay ?? true}
                            muted={false}
                            className="rounded-[8px]"
                          />
                        </div>
                      )}
                    </div>
                    <div className="col-span-12 lg:col-span-4">
                      <div className="mt-5 lg:ml-10 lg:mt-0 ">
                        <Typography
                          size={18}
                          className="mb-3 lg:mb-5 text-black-800"
                        >
                          {detail?.subtitle}
                        </Typography>
                        <Typography
                          size={30}
                          className="mb-3 font-medium gradient-text-2"
                        >
                          {detail?.title}
                        </Typography>
                        <Typography
                          size={18}
                          className="mb-5 lg:mb-10 text-black-600"
                        >
                          {detail?.description}
                        </Typography>
                        {detail?.buttonLabel && (
                          <>
                            {/* <ContactModal
                              title={detail?.popupTitle}
                              button={detail?.buttonLabel}
                              intent="label"
                              className="pl-0 font-medium bg-transparent text-black-900"
                              endIcon={
                                <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                              }
                            /> */}
                            {/* )} */}
                            <Link
                              href={detail?.buttonPath}
                              passHref
                              target="_blank"
                            >
                              <Button
                                intent="label"
                                label={detail?.buttonLabel}
                                size="medium2"
                                type="button"
                                aria-label={detail?.buttonLabel}
                                className="pl-0 font-semibold bg-transparent text-black-900 min-h-fit"
                                endIcon={
                                  <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                                }
                              />
                            </Link>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </SliderComponent>
        )}
      </div>
    </Section>
  );
}

export default ManagementSlider;
