import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function NewBlogCard({ data }) {
  const { description, title, img, alt } = data;

  return (
    <div className="h-full bg-grey-100 hover:bg-[linear-gradient(110deg,rgba(58,119,238,1)_0%,rgba(103,40,245,1)_32.73%,rgba(12,179,183,1)_64.29%,rgba(0,235,210,1)_100%)] rounded-[8px] p-[2px]">
      <div className="relative h-full gap-6 p-5 text-center bg-white md:text-left rounded-[6px]">
        <div className="relative w-[80px] h-[80px] flex-shrink-0 flex-auto m-auto md:m-0 rounded-[8px] overflow-hidden">
          {img && (
            <Image
              src={getImageSrc(img)}
              alt={alt}
              fill
              className="w-full"
              sizes="auto"
            />
          )}
        </div>
        <div>
          {title && (
            <Typography size={24} className="mt-4 text-black-700 md:mt-0">
              {title}
            </Typography>
          )}
          {description && (
            <Typography size={18} className="mt-2 text-black-600 xl:mt-3">
              {description}
            </Typography>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewBlogCard;
