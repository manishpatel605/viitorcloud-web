import { Typography } from "@/packages/core";
import Card from "../Card";

function SmallCards({
  content,
  innerBox = "mt-4 xl:mt-8 md:mt-6",
  imageWrapperClass = "h-[200px] md:h-[250px] xl:h-[300px]",
  titleWrap,
}) {
  const { subTitle, title, img, imgAlt } = content ?? {};
  return (
    <Card
      className={`rounded-[8px] overflow-hidden`}
      img={img}
      imgWrapperClass={`w-full relative ${imageWrapperClass}`}
      imgAlt={imgAlt || "thinking"}>
      <div className={innerBox}>
        {subTitle && (
          <Typography
            size={16}
            className="mb-2 text-black-600 xl:mb-3 line-clamp-1">
            {subTitle}
          </Typography>
        )}
        {title && (
          <Typography
            size={18}
            className={`mb-2 text-black-900 xl:mb-5 line-clamp-2 ${titleWrap}`}>
            {title}
          </Typography>
        )}
      </div>
    </Card>
  );
}

export default SmallCards;
