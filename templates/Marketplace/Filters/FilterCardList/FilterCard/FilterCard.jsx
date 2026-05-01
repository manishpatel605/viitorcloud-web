import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export default function FilterCard({ filterDetail }) {
  return (
    <Link href={filterDetail.path}>
      <div className="h-[300px] relative rounded-[8px]">
        {filterDetail.img && (
          <Image
            src={getImageSrc(filterDetail?.img)}
            alt={filterDetail?.title}
            fill
          />
        )}
        {filterDetail.smallImage && (
          <div className="absolute transform -translate-x-1/2 -bottom-12 left-1/2">
            <Image
              src={getImageSrc(filterDetail?.smallImage)}
              alt={filterDetail?.title}
              width={100}
              height={100}
            />
          </div>
        )}
      </div>
      <div className="text-center mt-14">
        {filterDetail.title && (
          <Typography size={20} className="text-black-900 line-clamp-1">
            {filterDetail.title}
          </Typography>
        )}
        {filterDetail.subTitle && (
          <Typography size={18} className="text-black-700">
            {filterDetail.subTitle}
          </Typography>
        )}
      </div>
    </Link>
  );
}
