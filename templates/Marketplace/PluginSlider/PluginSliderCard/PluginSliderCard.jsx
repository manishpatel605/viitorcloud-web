import { Button, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export const renderStars = (star, rating) => {
  const { fillStart, blankStar, halfStar } = star;

  const stars = [];
  const totalStars = 5;

  for (let i = 1; i <= totalStars; i++) {
    if (i <= +rating) {
      // Full star
      stars.push(
        <Image
          key={i}
          src={getImageSrc(fillStart)}
          alt="Full Star"
          width={20}
          height={20}
        />
      );
    } else if (i - 0.5 === +rating) {
      // Half star
      stars.push(
        <Image
          key={i}
          src={getImageSrc(halfStar)}
          alt="Half Star"
          width={20}
          height={20}
        />
      );
    } else {
      // Blank star
      stars.push(
        <Image
          key={i}
          src={getImageSrc(blankStar)}
          alt="Blank Star"
          width={20}
          height={20}
        />
      );
    }
  }

  return stars;
};

async function PluginSliderCard({ data, star }) {
  const { icon, title, img, downloadCount, description, button, path, rating } =
    data;

  return (
    <div className="w-full lg-auto lg:h-[366px] bg-violet-700 rounded-[8px] overflow-hidden">
      <div className="grid grid-cols-12 gap-4 md:gap-8">
        <div className="col-span-12 lg:col-span-9">
          {img && (
            <div className="w-full h-[366px] relative">
              <Image src={img} alt={title} className="object-cover" fill />
            </div>
          )}
        </div>
        <div className="col-span-12 px-5 py-5 lg:col-span-3 lg:px-0 md:py-10">
          <div className="flex mb-5">
            {icon && (
              <Image
                src={icon}
                alt="icon"
                width={24}
                height={24}
                className="mr-3"
              />
            )}
            {title && (
              <Typography className="text-capitalize text-black-900" size={22}>
                {title}
              </Typography>
            )}
          </div>

          <div className="flex">
            <div className="flex items-center gap-2 mr-3">
              {renderStars(star, rating)}
            </div>
            {downloadCount && (
              <Typography size={18} className="text-black-700">
                ({downloadCount})
              </Typography>
            )}
          </div>
          {description && (
            <Typography
              size={20}
              className="py-4 pr-2 text-black-800 line-clamp-4 md:py-8">
              {description}
            </Typography>
          )}
          {button && (
            <Link href={path} passHref>
              <Button label={button} size="normal" intent="whiteFill">
                {button}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
export default PluginSliderCard;
