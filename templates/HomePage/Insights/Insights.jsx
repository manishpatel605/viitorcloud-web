import { Animation, ResponsiveContentRenderer } from "@/components";
import { ArrowRight, ArrowTop } from "@/icons";
import { Button, Section, SliderComponent, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";
import Image from "next/image";
import { getImageSrc } from "@/utils";
// const settings = {
//   className: "md:-mr-8 -mr-3",
//   dots: true,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 3,
//   slidesToScroll: 1,
//   initialSlide: 0,
//   autoplay: true,
//   arrows: false,
//   responsive: [
//     {
//       breakpoint: 1199,
//       settings: {
//         slidesToShow: 3,
//       },
//     },
//     {
//       breakpoint: 991,
//       settings: {
//         slidesToShow: 2,
//       },
//     },
//     ,
//     {
//       breakpoint: 767,
//       settings: {
//         slidesToShow: 2,
//       },
//     },
//     {
//       breakpoint: 575,
//       settings: {
//         slidesToShow: 1,
//       },
//     },
//   ],
// };
const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  initialSlide: 0,
  autoplay: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
export default async function Insights() {
  const data = await getData();
  const { body } = data;
  const {
    title,
    largeBlockContent,
    button,
    path,
    smallBlockContent,
    smallBlockButton,
    smallBlockPath,
    smallBlockSubtitle,
    smallBlockTitle,
    smallBlockDescription,
    smallBlockImage,
    smallBlockAlt,
  } = body?.insights ?? {};

  return (
    <Section className="overflow-hidden bg-turquoise-700/40">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography
              className="text-center text-black-900"
              size={54}
              as="h3"
            >
              {title}
            </Typography>
          </Animation>
        )}
        <Animation data-aos="fade-up" data-aos-duration="500" className="py-10">
          {/* <ResponsiveContentRenderer showInDesktop={true}>
            <LargeBlock sliderData={largeBlockContent} />
          </ResponsiveContentRenderer> */}
          {/* <ResponsiveContentRenderer showInTablet={true} showInMobile={true}> */}
          <SliderComponent sliderSettings={settings} size={3}>
            {largeBlockContent?.map((item, index) => (
              <div className="pr-3 h-full md:pr-8" key={index}>
                <div className="relative h-[200px] md:h-[520px] w-full overflow-hidden rounded-[8px]">
                  <div className="absolute inset-0 bg-black-900/40 z-[1] block bg-blend-multiply" />
                  {/* <div className="absolute inset-0 bg-black-900/50 z-[1] block h-full bg-blend-multiply" /> */}
                  {item?.img && (
                    <Image
                      src={getImageSrc(item?.img)}
                      alt={item?.alt}
                      fill
                      sizes="auto"
                      className="object-cover bg-blend-multiply"
                    />
                  )}
                  <div className="absolute p-8 z-[2] h-full bg-black-900/40">
                    <Link
                      href={item?.path}
                      className="flex flex-col h-full"
                      target="_blank"
                      passHref
                    >
                      {item?.subtitle && (
                        <Typography
                          size={16}
                          className="pb-4 uppercase text-grey-100"
                        >
                          {item?.subtitle}
                        </Typography>
                      )}
                      {title && (
                        <Typography
                          size={22}
                          className="pb-6 text-white text-normal"
                        >
                          {item?.title}
                        </Typography>
                      )}
                      {/* {item?.description && (
            <Typography
              size={18}
              className="text-grey-100 text-normal content-block">
              {item?.description}
            </Typography>
          )} */}
                      {/* {button && (
            <div className="mt-auto text-right">
              <Button
                label={button}
                intent="label"
                size="medium2"
                className="!min-h-fit !p-0 mt-3 font-semibold text-white bg-transparent xl:mt-6"
                endIcon={
                  <ArrowTop className=" text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                }
                type="button"
              />
            </div>
          )} */}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </SliderComponent>
          {/* </ResponsiveContentRenderer> */}
        </Animation>
        {button && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="text-center"
          >
            <Link href={path} passHref target="_blank">
              <Button
                intent="primaryFillWhite"
                label="Uncover Insights"
                size="medium2"
                className="w-full md:w-[350px] justify-center "
              />
            </Link>
          </Animation>
        )}
      </div>
    </Section>
  );
}
