"use client";

import Animation from "@/components/Animation";
import { useGetMaxHeight } from "@/hooks";
import { Typography } from "@/packages/core";
import findIcons from "@/utils/icons";

function ProcessBlock({ data, className }) {
  const { headingRefs, maxHeight } = useGetMaxHeight();

  return (
    <>
      {data.map((data, index) => {
        let SvgIcon = null;
        if (data?.icon) {
          SvgIcon = findIcons(data?.icon);
        }
        return (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            className={className}
            key={data.title}>
            <div>
              {SvgIcon}
              <div className="bg-verdigris-900  block h-0.5  xl:my-6 my-3 w-full content[' ']">
                &nbsp;
              </div>
              <Typography
                className="mb-5 uppercase black-700"
                size={20}
                ref={(el) => (headingRefs.current[index] = el)}
                style={{ minHeight: `${maxHeight}px` }}>
                {data.title}
              </Typography>
            </div>
            <div>
              <Typography className="text-black-600" size={18}>
                {data.content}
              </Typography>
            </div>
          </Animation>
        );
      })}
    </>
  );
}

export default ProcessBlock;
