import { Typography } from "@/packages/core";
import Image from "next/image";

import { IMAGE_URL } from "@/config";
import findIcons from "@/utils/icons";

function SliderBlock({ service, serviceBlockLarge }) {
  const image = `${IMAGE_URL}${service?.img}`;
  const isHttpsImage = service?.img?.match("/") ?? false;
  const SvgIcon =
    findIcons(service?.img, "xl:h-[60px] h-[40px] fill-white") ?? null;
  return (
    <div className="flex-col items-center justify-center w-full ">
      <div className="flex justify-center xl:h-[80px] h-[40px] xl:w-[auto] w-[40px] items-center mx-auto">
        {!isHttpsImage ? (
          <>{SvgIcon}</>
        ) : (
          <Image src={image} alt="image" width={60} height={60} />
        )}
      </div>
      <Typography
        className="mx-auto mt-4 text-center text-white capitalize"
        size={18}>
        {service?.title}
      </Typography>
      <Typography
        className="mx-auto mt-4 text-center capitalize text-grey-500"
        size={16}>
        {service?.content}
      </Typography>
    </div>
  );
}

export default SliderBlock;
