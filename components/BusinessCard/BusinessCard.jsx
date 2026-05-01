import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export default function BusinessCard({ businessCard }) {
  const { img, imgAlt, path, onClick, title, subTitle } = businessCard;
  return (
    <Link href={path} passHref>
      <div className="overflow-hidden">
        {img && (
          <div className="relative h-48 overflow-hidden md:h-80">
            <Image
              src={getImageSrc(img)}
              alt={imgAlt}
              fill
              className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
              sizes="auto"
            />
          </div>
        )}
        {title && (
          <Typography size={24} className="mt-5 text-black-900 line-clamp-2">
            {title}
          </Typography>
        )}
      </div>
    </Link>
  );
}
