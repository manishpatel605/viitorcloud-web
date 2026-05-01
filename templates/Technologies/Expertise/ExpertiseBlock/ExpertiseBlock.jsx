import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
function ExpertiseBlock({ data, className }) {
  const { title, content, img } = data ?? {};
  return (
    <div className={className}>
      <div className="mb-6 xl:mb-15 lg:mb-10">
        <Image
          src={getImageSrc(img)}
          alt="title"
          width={200}
          height={80}
          objectFit="contain"
          className="mb-6"
          style={{ width: "auto", height: "80px" }}
        />
      </div>
      <Typography
        className="mb-3 font-semibold uppercase text-black-900"
        size={24}>
        {title}
      </Typography>
      <Typography
        className="text-black-600 min-h-[96px] xl:min-h-fit line-clamp-4"
        size={18}>
        {content}
      </Typography>
    </div>
  );
}

export default ExpertiseBlock;
