import { TriangleRightArrow } from "@/icons";
import { Typography } from "@/packages/core";
import Link from "next/link";
import OfferingCard from "../OfferingCard";
import { Animation } from "@/components";

function Panel({ data }) {
  const { card, relatedInfo } = data?.details ?? {};
  return (
    <div className="p-6 bg-white md:bg-transparent md:p-0">
      <OfferingCard cardData={card} />
      <div className="xl:my-10 my-6 bg-grey-100 w-full h-[1px] block"></div>
      <div className="grid grid-cols-12 gap-y-8 md:gap-8">
        {relatedInfo?.map(({ title, description }, index) => {
          return (
            <div key={index} className="col-span-12 md:col-span-6">
              {title && (
                <Animation
                  data-aos="fade-up"
                  data-aos-duration="500"
                  className="flex items-center">
                  <Typography
                    size={24}
                    as="h4"
                    className="mr-4 text-black-700 group-hover:text-verdigris-900">
                    {title}
                  </Typography>
                  {/* <TriangleRightArrow className="text-black-900 group-hover:text-verdigris-900" /> */}
                </Animation>
              )}
              {description && (
                <Animation data-aos="fade-up" data-aos-duration="500">
                  <Typography size={18} className="text-black-600">
                    {description}
                  </Typography>
                </Animation>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Panel;
