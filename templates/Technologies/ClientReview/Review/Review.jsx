import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function Review({ review }) {
  const { logo, description, position, address, logoAlt } = review ?? {};
  return (
    <div>
      {logo && (
        <div className="relative mb-4 xl:mb-10 md:md-6">
          <Image
            src={getImageSrc(logo)}
            alt={logoAlt}
            width={120}
            height={50}
            style={{ width: "auto", height: "50px" }}
          />
        </div>
      )}
      {description && (
        <Typography
          className="mb-4 text-black-900 xl:mb-10 md:md-6 lg:w-[80%]"
          size={24}>
          {description}
        </Typography>
      )}
      {(position || address) && (
        <div className="my-4 xl:my-8 md:my-6">
          {position && (
            <Typography className="text-black-800" size={20}>
              {position}
            </Typography>
          )}
          {address && (
            <Typography className="font-semibold text-black-800 " size={20}>
              {address}
            </Typography>
          )}
        </div>
      )}
    </div>
  );
}

export default Review;
