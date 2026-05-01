import { CrossRightArrow } from "@/icons";
import { Button, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";

export default function Card({ experience, index }) {
  const { imgPath, titleFirst, titleSecond, alt, path, button } = experience;
  const classAppend = index === 0 || index === 1 ? "bottom-0" : "top-0";
  return (
    <div
      className={`flex overflow-hidden relative flex-col justify-between items-center w-full rounded-lg ease-in-out group md:block md:p-9`}
    >
      {/* {imgPath && (
        <div className="h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105">
          
          
        </div>
      )} */}
      {/* <div
        className={`absolute px-4 my-6 w-full uppercase xl:px-8 md:my-8 z-[2] h-fit ${classAppend}`}>
        {titleFirst && (
          <Typography size={40} className="font-light text-white">
            {titleFirst}
          </Typography>
        )}
        {titleSecond && (
          <Typography size={40} className="font-semibold text-white">
            {titleSecond}
          </Typography>
        )}
      </div>
      <div className="absolute z-[2] w-auto px-4 my-6 right-[5%] bottom-[-100%] group-hover:bottom-[10%] transition-position duration-700 ease-in-out">
        <CrossRightArrow className="text-white" />
      </div> */}
      {imgPath && (
        <div className="relative w-[48px] h-[48px] mb-3">
          <Image src={getImageSrc(imgPath)} alt={alt} fill sizes={48} />
        </div>
      )}
      {titleFirst && (
        <Typography size={22} className="py-3 font-bold text-black-900">
          {titleFirst}
        </Typography>
      )}
      {titleSecond && (
        <Typography
          size={18}
          className="font-normal text-center text-black-600 md:text-left"
        >
          {titleSecond}
        </Typography>
      )}
      {button && (
        <Link href={path} target="_blank" className="flex mt-6">
          <button
            className="rounded-[6px] transition duration-300 ease-in-out inline-flex items-center hover:text-crayola-900 text-body6 px-6 min-h-[48px] md:pl-0 font-medium bg-transparent text-black-900"
            type="button"
          >
            {button}
            <span className="ml-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 15.75l7.5-7.5 7.5 7.5"
                ></path>
              </svg>
            </span>
          </button>
        </Link>
      )}
    </div>
  );
}
