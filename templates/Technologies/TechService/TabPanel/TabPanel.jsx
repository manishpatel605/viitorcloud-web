import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function TabPanel({ data }) {
  const { title, description, img } = data?.descriptionBlock ?? {};
  return (
    <div className="p-4 md:p-0">
      <div className="w-full h-[60px] relative rounded-[8px] mb-5 overflow-hidden xl:mb-10  mt-1">
        {img && (
          <Image
            src={getImageSrc(img)}
            alt="image"
            fill
            sizes="auto"
            className="object-contain object-left"
          />
        )}
      </div>
      {title && (
        <Typography size={30} className="text-black-900">
          {title}
        </Typography>
      )}
      {description && (
        <Typography size={18} className="mt-3 text-grey-500">
          {description}
        </Typography>
      )}
    </div>
  );
}

export default TabPanel;
