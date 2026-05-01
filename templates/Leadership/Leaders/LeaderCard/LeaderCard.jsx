import { Animation } from "@/components";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import findIcons from "@/utils/icons";
import Image from "next/image";
import Link from "next/link";

async function LeaderCard({ cardData }) {
  const { img, title, subTitle, link, icon } = cardData;
  const svgIcon = findIcons(icon, "w-5 h-5");
  return (
    <Animation className="bg-white p-5 rounded-[8px]" data-aos="fade-up">
      {img && (
        <div className="h-[260px] w-full relative  rounded-[8px] overflow-hidden">
          <Image
            src={getImageSrc(img)}
            alt="image"
            fill
            className="object-cover"
          />
        </div>
      )}
      {title && (
        <Typography size={22} className="mt-5 text-black-900">
          {title}
        </Typography>
      )}
      {subTitle && (
        <Typography size={18} className="mb-5 text-black-600">
          {subTitle}
        </Typography>
      )}
      {link && (
        <Link
          href={`${link}`}
          className="block text-crayola-900"
          target="_blank">
          {svgIcon}
        </Link>
      )}
      {/* <LeaderShipPopup data={cardData} button="Read more" /> */}
    </Animation>
  );
}

export default LeaderCard;
