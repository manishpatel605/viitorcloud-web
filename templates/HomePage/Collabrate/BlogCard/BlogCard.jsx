import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function BlogCard({ data }) {
  const { description, title, img, alt } = data;

  return (
    <div className="relative gap-6 text-center md:flex md:text-left">
      <div className="relative w-[80px] xl:w-[110px] h-[80px] xl:h-[110px] flex-shrink-0 flex-auto m-auto md:m-0 rounded-[8px] overflow-hidden">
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
          <Typography size={30} className="mt-4 text-black-700 md:mt-0">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mt-2 text-black-600 xl:mt-3">
            {description}
          </Typography>
        )}
      </div>
    </div>
  );
}

export default BlogCard;
