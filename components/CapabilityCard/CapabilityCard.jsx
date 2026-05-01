import { ArrowTop } from "@/icons";
import { Button, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

function CapabilityCard({ data }) {
  const { title, description, button, path, img, subTitle, list } = data;
  return (
    <div className="xl:p-8 md:p-6 p-5 md:bg-violet-700  bg-turquoise-700 rounded-[8px] h-full grid grid-cols-12 xl:gap-8 md:gap-4">
      <div className="col-span-12 lg:col-span-7">
        {description && (
          <Typography size={18} className="text-black-700">
            {description}
          </Typography>
        )}
        {button && path && (
          <Link href={path} passHref>
            <Button
              label={button}
              intent="label"
              size="medium2"
              className="pl-0 mt-3 font-semibold bg-transparent xl:mt-6 text-black-900"
              endIcon={
                <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
              }
              type="button"
            />
          </Link>
        )}
      </div>
      <div className="lg:col-span-5 col-span-12 relative before:absolute before:hidden lg:before:block before:content-[''] before:w-[1px] before:h-full before:bg-grey-100 before:top-0 lg:before:border-l before:left-0 before:border-grey-500 pl-0 lg:pl-8 mt-5 md:mt-0">
        {/* <div className="w-full h-[205px] relative rounded-[8px] mb-5 overflow-hidden"> */}
        {/* {img && (
            <Image
              src={getImageSrc(img)}
              alt="image"
              fill
              sizes="auto"
              className="object-cover"
            />
          )} */}
        {/* </div> */}
        {/* {title && (
          <Typography size={18} className="mb-2 text-black-900">
            {title}
          </Typography>
        )} */}
        {/* {subTitle && (
          <Typography size={16} className="text-black-600">
            {subTitle}
          </Typography>
        )} */}
        {list && (
          <div className="flex flex-col gap-2">
            {list.map((item, index) => (
              <Typography key={index} size={16}>
                {item}
              </Typography>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CapabilityCard;
