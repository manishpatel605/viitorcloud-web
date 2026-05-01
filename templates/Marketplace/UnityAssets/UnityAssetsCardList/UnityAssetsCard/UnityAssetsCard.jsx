import { Typography } from "@/packages/core";
import { renderStars } from "@/templates/Marketplace/PluginSlider/PluginSliderCard/PluginSliderCard";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function UnityAssetsCard({ assetsDetail, star }) {
  const videoRef = useRef(false);

  return (
    <Link href={assetsDetail.path}>
      <div className="w-full h-[218px] relative mb-5 rounded-[8px] overflow-hidden">
        {assetsDetail.type === "image" ? (
          <Image
            src={getImageSrc(assetsDetail?.img)}
            alt={assetsDetail.title}
            fill
            className="object-cover"
          />
        ) : assetsDetail.type === "video" ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            className="object-cover w-full h-full">
            <source src={getImageSrc(assetsDetail?.img)} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : null}
      </div>
      {assetsDetail.title && (
        <Typography size={20} className="text-black-900">
          {assetsDetail.title}
        </Typography>
      )}
      <div className="flex">
        <div className="flex items-center gap-2 mr-3">
          {renderStars(star, assetsDetail.rating)}
        </div>
        {assetsDetail.downloadCount && (
          <Typography size={18} className="text-black-700">
            ({assetsDetail.downloadCount})
          </Typography>
        )}
      </div>
      <div className="flex">
        {assetsDetail.price && (
          <Typography size={18} className="capitalize text-crayola-900">
            {assetsDetail.price}
          </Typography>
        )}
        {assetsDetail.discount && (
          <Typography size={18} className="ml-3 line-through text-grey-500">
            {assetsDetail.discount}
          </Typography>
        )}
      </div>
    </Link>
  );
}
