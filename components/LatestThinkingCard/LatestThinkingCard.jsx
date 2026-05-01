import { ArrowTop } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";
import Card from "../Card";

function LatestThinkingCard({
  content,
  innerBox = "mt-4",
  descWrap,
  titleWrap,
  imageWrapperClass = "h-[200px] md:h-[250px] xl:h-[300px] rounded-[8px]",
}) {
  const { subTitle, title, description, img, path, label, imgAlt } =
    content ?? {};
  return (
    <Card
      className={`rounded-[8px] overflow-hidden`}
      img={img}
      imgWrapperClass={`w-full relative  ${imageWrapperClass}`}
      imgAlt={imgAlt || "thinking"}>
      <div className={innerBox}>
        {subTitle && (
          <Typography
            size={18}
            className="mb-2 text-black-600 xl:mb-3 line-clamp-1">
            {subTitle}
          </Typography>
        )}
        {title && (
          <Typography
            size={22}
            className={`mb-2 text-black-900 xl:mb-3 line-clamp-1 ${titleWrap}`}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            size={18}
            className={`mb-3 text-black-600 xl:leading-30 xl:mb-3 line-clamp-2 ${descWrap}`}>
            {description}
          </Typography>
        )}
        {label && (
          <a
            href={`${path}`}
            target="_blank"
            rel="noopener noreferrer"
            legacyBehavior>
            <Button
              intent="label"
              label={label}
              size="medium"
              type="button"
              aria-label={label}
              className="pl-0 bg-transparent text-black-900"
              endIcon={
                <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
              }
            />
          </a>
        )}
      </div>
    </Card>
  );
}

export default LatestThinkingCard;
