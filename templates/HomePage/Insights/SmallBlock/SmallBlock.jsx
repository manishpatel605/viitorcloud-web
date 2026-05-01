import { ArrowTop } from "@/icons";
import { Button, Typography, SliderComponent } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

const settings = {
  className: "md:-mr-8 -mr-3",
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 3,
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

function SmallBlock({ data }) {
  const { subtitle, title, img, alt, path, description, button } = data ?? {};
  return (
    <SliderComponent sliderSettings={settings} size={3}>
    <div className="relative h-[520px] w-full overflow-hidden rounded-[8px]">
      <div className="absolute inset-0 bg-black-900/50 z-[1] block" />
      {img && (
        <Image
          src={getImageSrc(img)}
          alt={alt}
          fill
          sizes="auto"
          className="object-cover md:blur-md"
        />
      )}
      <div className="absolute p-8 z-[2] h-full">
        <Link
          href={path}
          className="flex flex-col h-full"
          target="_blank"
          passHref>
          {subtitle && (
            <Typography size={16} className="pb-4 uppercase text-grey-100">
              {subtitle}
            </Typography>
          )}
          {title && (
            <Typography size={22} className="pb-6 text-white text-normal">
              {title}
            </Typography>
          )}
          {description && (
            <Typography
              size={18}
              className="text-grey-100 text-normal content-block">
              {description}
            </Typography>
          )}
          {button && (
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
          )}
        </Link>
      </div>
    </div>
    </SliderComponent>
  );
}

export default SmallBlock;
