"use client";
import { useGetMaxHeight } from "@/hooks";
import { Typography } from "@/packages/core";

const CommonBlock = ({ data }) => {
  const { headingRefs, maxHeight } = useGetMaxHeight();
  return (
    <>
      {data?.map((data, index) => (
        <div
          key={index}
          className="flex flex-col xl:pt-6 md:pt-5 pt-4   xl:mb-[30px]   border-t-2 border-verdigris-900 ">
          <Typography
            className="text-black-700 xl:leading-30 font-normal !uppercase xl:pb-5 md:pb-3 pb-2"
            as="h4"
            ref={(el) => (headingRefs.current[index] = el)}
            size={20}
            style={{ minHeight: `${maxHeight}px` }}>
            {data?.title}
          </Typography>
          <Typography className="text-black-600" size={18}>
            {data?.content}
          </Typography>
        </div>
      ))}
    </>
  );
};

export default CommonBlock;
