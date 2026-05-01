"use client";
import ContactModal from "@/components/FooterText/ContactModal";
import { CrossRightArrow } from "@/icons";
import { SliderComponent, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SliderBanner({ sliderHero }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const { hero, buttonImg } = sliderHero ?? {};
  const settings = {
    className: "md:-mr-8 -mr-3",
    autoplay: true,
    infinite: true,
    dots: true,
    autoplaySpeed: 7000,
    pauseOnHover: false,
    beforeChange: (current, next) => {
      setActiveSlide(next);
    },
  };

  const buttonFirst = hero?.[activeSlide]?.buttonLabelFirst;
  const buttonSecond = hero?.[activeSlide]?.buttonLabelSecond;
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="relative home-banner">
      <SliderComponent size={1} sliderSettings={settings} className="white">
        {hero?.map(
          (
            {
              title,
              description,
              button,
              path,
              bgImage,
              bgImageMobile,
              card,
              buttonLabelFirst,
              buttonLabelSecond,
              videoSrc,
              title2,
              detailsLinkContent,
              detailsLink,
              topContent,
            },
            index
          ) => (
            <div key={index}>
              <div
                id="main-banner"
                className="min-h-100dvh md:min-h-[600px] lg:min-h-[840px] xl:min-h-screen flex items-end pb-8 md:pb-0 md:items-center relative banner-shadow responsive-shadow"
              >
                {/* <div className="absolute top-0 left-0 w-full h-full header-shadow-video-banner" /> */}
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
                          className={`object-cover`}
                        />
                      </picture>
                    </div>
                  </div>
                )}
                <div className="container z-[1]">
                  <div>
                    <div className="text-left w-full md:w-[50%]">
                      {topContent && (
                        <Typography
                          className="mb-3 text-[#00EBD2] xl:leading-30 xl:mb-6 md:mb-4 py-1 px-5 rounded-full border border-[#00EBD2] max-w-fit bg-[#00EBD21A]"
                          size={16}
                        >
                          {topContent}
                        </Typography>
                      )}
                      {(title || title2) && (
                        <>
                          <Typography
                            as={"h1"}
                            className="hidden mb-3 font-semibold text-white uppercase xl:mb-6 md:mb-4 md:block"
                            size={40}
                          >
                            {title} <br />
                            {title2}
                          </Typography>
                          <Typography
                            as={"h1"}
                            className="block mb-3 font-semibold text-white uppercase xl:mb-6 md:mb-4 md:hidden"
                            size={64}
                          >
                            {title} <br />
                            {title2}
                          </Typography>
                        </>
                      )}

                      {description && (
                        <Typography
                          className="mb-3 text-grey-100 xl:leading-30 xl:mb-6 md:mb-4"
                          size={18}
                        >
                          {description}
                        </Typography>
                      )}

                      {detailsLinkContent && (
                        <div className="mt-4">
                          <Typography
                            className="mb-3 text-grey-100 xl:leading-30 xl:mb-6 md:mb-4"
                            size={18}
                          >
                            {detailsLinkContent}
                          </Typography>
                        </div>
                      )}
                    </div>
                    <div
                      className={`flex w-auto h-auto gap-4 mt-10   ${
                        showModal ? "z-[111]" : "z-[1]"
                      }`}
                    >
                      {buttonFirst && (
                        <Link
                          href={buttonFirst?.buttonPath}
                          target="_blank"
                          className="lg:h-[50px] md:h-[50px] bg-crayola-900 inline-flex px-4 items-center rounded-[8px]  group hover:bg-white"
                        >
                          <Typography
                            className="text-white uppercase group-hover:text-black-900"
                            size={16}
                          >
                            {buttonFirst?.buttonLabel}
                          </Typography>
                        </Link>
                      )}
                      {buttonSecond && (
                        <>
                          <ContactModal
                            button="Contact Us"
                            intent="label"
                            childrenClass="inline-flex"
                            title=""
                            smallTitle={buttonSecond?.smallTitle}
                            smallDescription={buttonSecond?.smallDescription}
                            showModal={showModal}
                            setShowModal={setShowModal}
                          >
                            <div
                              target="_blank"
                              className="cursor-pointer lg:h-[50px] md:h-[50px] bg-verdigris-900 inline-flex px-4 items-center rounded-[8px] group hover:bg-white"
                            >
                              <Typography
                                className="text-white uppercase group-hover:text-black-900"
                                size={16}
                              >
                                {buttonSecond?.buttonLabel}
                              </Typography>
                            </div>
                          </ContactModal>
                          {/* <Link
            href={buttonSecond?.buttonPath}
            target="_blank"
            className="lg:h-[58px] md:h-[50px] bg-verdigris-900 inline-flex px-4 items-center rounded-tr-[8px] lg:min-w-[280px] md:min-w-[240px] group hover:bg-white">
            <Typography
              className="text-white uppercase group-hover:text-black-900"
              size={18}>
              {buttonSecond?.buttonLabel}
            </Typography>
            <CrossRightArrow className="ml-auto text-white group-hover:text-black-900" />
          </Link> */}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        )}
      </SliderComponent>

      {/* <div
        className="absolute w-10  bottom-[40px] hidden md:block"
        id="approach"
      >
        <div className="container">
          <Link href="#approach">
            <Image
              src={getImageSrc(buttonImg)}
              width={24}
              height={40}
              alt="button-img"
            />
          </Link>
        </div>
      </div> */}
    </div>
  );
}
