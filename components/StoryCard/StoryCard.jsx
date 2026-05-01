"use client";
import { Typography } from "@/packages/core";
import Card from "../Card";

function StoryCard({
  content,
  titleSize = 18,
  titleClass = "text-black-900",
  descriptionClass = "text-black-900 xl:leading-30",
  descriptionSize = 20,
  imgClass = "rounded-[8px]",
}) {
  const { subTitle, title, img, path } = content ?? {};

  return (
    <Card
      className={`rounded-[8px] overflow-hidden group ${
        path && `cursor-pointer`
      }`}
      img={img}
      imgWrapperClass={`w-full h-[200px] md:h-[250px] xl:h-[300px] relative ${imgClass}`}
      imgAlt="Blog"
      onClick={() => path && window?.open(path, "_blank")}>
      <div className="mt-4 md:mt-6">
        {subTitle && (
          <Typography
            size={titleSize}
            className={`${titleClass} md:mb-3 mb-2 line-clamp-2`}>
            {subTitle}
          </Typography>
        )}
        {title && (
          <Typography size={descriptionSize} className={`${descriptionClass}`}>
            {content?.title}
          </Typography>
        )}
      </div>
    </Card>
  );
}

export default StoryCard;
