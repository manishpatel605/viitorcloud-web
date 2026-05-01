"use client";
import { useGetMaxHeight } from "@/hooks";
import { ArrowRight } from "@/icons";
import { IconButton, Typography } from "@/packages/core";

export default function ServiceSmallCard({
  titleSize = 22,
  titleClass = "",
  data = [],
  areaLabel = "next",
  contentSize = 18,
  contentClass = "",
  className = "",
}) {
  const { headingRefs, maxHeight } = useGetMaxHeight();

  const handleLink = (path) => {
    window.open(`${path}`, "_blank");
  };

  return (
    <>
      {data.map((data, index) => (
        <div
          className={`flex flex-col bg-verdigris-900 p-7 rounded-[3px] h-full ${className}`}
          key={index}>
          <Typography
            ref={(el) => (headingRefs.current[index] = el)}
            style={{ minHeight: `${maxHeight}px` }}
            className={`text-white ${titleClass}`}
            size={titleSize}>
            {data?.name}
          </Typography>
          <Typography
            className={`text-white mt-5 mb-7 ${contentClass}`}
            size={contentSize}>
            {data?.content}
          </Typography>
          <IconButton
            intent="whiteFill"
            className="mt-auto w-fit "
            aria-label={areaLabel}
            size="medium"
            onClick={() => handleLink(data?.link)}
            icon={<ArrowRight className="xl:w-[26px] w-5" />}
          />
        </div>
      ))}
    </>
  );
}
