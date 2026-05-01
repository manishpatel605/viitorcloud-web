import { Animation } from "@/components";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function Cards({ cardsInfo }) {
  const { block_1, block_2, block_3, block_4, block_5 } = cardsInfo;
  return (
    <div className="grid h-full grid-cols-12 md:gap-4 gap-x-0 gap-y-4">
      <div className="lg:col-span-4 lg:min-h-[462px] md:min-h-[250px] col-span-12 h-full">
        {block_1 && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className="relative h-full">
            <div className="relative h-full overflow-hidden rounded-[8px]">
              {block_1?.img && (
                <Image
                  src={getImageSrc(block_1?.img)}
                  alt="image1"
                  fill
                  sizes="auto"
                  className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
                />
              )}
              <div className="md:p-[30px] p-4 relative pointer-events-none">
                <Typography
                  size={54}
                  className="flex items-center font-light text-indigo-800">
                  {block_1?.count} {block_1?.sign}
                </Typography>
                <Typography
                  size={20}
                  className="flex items-center text-grey-100">
                  {block_1?.description}
                </Typography>
              </div>
            </div>
          </Animation>
        )}
      </div>
      <div className="col-span-12 lg:col-span-8">
        <div className="grid grid-cols-12 md:gap-4 gap-x-0 gap-y-4">
          <div className="h-full col-span-6">
            {block_2 && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="relative h-full">
                <div className="xl:min-h-[329px] lg:min-h-[344px] md:min-h-[314px] min-h-[340px] relative  md:mr-0 mr-2 overflow-hidden rounded-[8px]">
                  {block_2?.img && (
                    <Image
                      src={getImageSrc(block_2?.img)}
                      alt="image1"
                      fill
                      sizes="auto"
                      className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
                    />
                  )}
                  <div className="md:p-[30px] p-4 relative pointer-events-none">
                    <Typography
                      size={20}
                      className="flex items-center text-grey-100">
                      {block_2?.title}
                    </Typography>
                    <Typography
                      size={54}
                      className="flex items-center font-light text-indigo-800">
                      {block_2?.count} {block_2?.sign}
                    </Typography>
                    <Typography
                      size={20}
                      className="flex items-center text-grey-100 xl:leading-30">
                      {block_2?.description}
                    </Typography>
                  </div>
                </div>
              </Animation>
            )}
          </div>
          <div className="col-span-6">
            {block_3 && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="relative">
                <div className="mb-4 min-h-[149px] relative md:ml-0 ml-2 overflow-hidden rounded-[8px]">
                  {block_2?.img && (
                    <Image
                      src={getImageSrc(block_2?.img)}
                      alt="image1"
                      fill
                      className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
                      sizes="auto"
                    />
                  )}
                  <div className="md:p-[30px] p-4 relative pointer-events-none">
                    <Typography
                      size={20}
                      className="flex items-center text-grey-100">
                      {block_3?.title}
                    </Typography>
                    <Typography
                      size={54}
                      className="flex items-center font-light text-indigo-800">
                      {block_3?.count}
                    </Typography>
                  </div>
                </div>
              </Animation>
            )}
            {block_4 && (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="relative">
                <div className="md:min-h-[149px] min-h-[176px] relative md:ml-0 ml-2 overflow-hidden rounded-[8px]">
                  {block_4?.img && (
                    <Image
                      src={getImageSrc(block_4?.img)}
                      alt="image1"
                      fill
                      sizes="auto"
                      className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
                    />
                  )}
                  <div className="md:p-[30px] p-4 relative pointer-events-none">
                    <Typography
                      size={18}
                      className="flex items-center text-grey-100">
                      {block_4?.title}
                    </Typography>
                    <Typography
                      size={18}
                      className="flex items-center font-light text-indigo-800">
                      {block_4?.description}
                    </Typography>
                  </div>
                </div>
              </Animation>
            )}
          </div>
        </div>
        <Animation
          data-aos="fade-up"
          data-aos-duration="500"
          className="relative">
          <div className="bg-black-900 mt-4 min-h-[150px] relative overflow-hidden rounded-[8px]">
            {block_5?.img && (
              <Image
                src={getImageSrc(block_5?.img)}
                alt="image1"
                fill
                sizes="auto"
                className="object-cover w-full h-full transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
              />
            )}
            <div className="md:p-[30px] p-4 relative pointer-events-none">
              <Typography size={18} className="flex items-center text-grey-100">
                {block_5?.title}
              </Typography>
              <Typography
                size={54}
                className="flex items-center font-light text-indigo-800">
                {block_5?.count}
                {block_5?.sign}
              </Typography>
            </div>
          </div>
        </Animation>
      </div>
    </div>
  );
}

export default Cards;
