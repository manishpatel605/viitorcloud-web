"use client";
import { Typography } from "@/packages/core";
import Card from "../Card";

function CaseStudyCard({ content }) {
  return (
    <div className="py-2 xl:py-0">
      <Card
        className="rounded-[3px] overflow-hidden cursor-pointer "
        img={content?.img}
        imgWrapperClass="w-full h-[200px] md:h-[250px] xl:h-[300px] relative"
        intent="black"
        imgAlt="Blog"
        onClick={() => window?.open(content?.path, "_blank")}>
        <div className="px-3 py-3 md:px-8 xl:py-15 md:py-8 bg-black-900">
          <Typography
            size={18}
            className="mb-2 text-grey-500 xl:mb-3 line-clamp-2">
            {content?.subTitle}
          </Typography>
          <Typography
            size={20}
            className="text-white line-clamp-3 xl:leading-30">
            {content?.title}
          </Typography>
        </div>
      </Card>
    </div>
  );
}

export default CaseStudyCard;
