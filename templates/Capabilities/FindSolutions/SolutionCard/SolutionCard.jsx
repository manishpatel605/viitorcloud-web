import Card from "@/components/Card";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";

function SolutionCard({ slide }) {
  const { title, subTitle, img } = slide ?? {};
  return (
    <Card
      className="rounded-[8px] bg-white min-h-full min-w-full"
      img={getImageSrc(img)}
      imgAlt={title}
      imgWrapperClass="min-h-[140px] w-full rounded-[8px]">
      <div className="flex flex-col py-5">
        {subTitle && (
          <Typography className={`text-black-900 mb-3`} size={20}>
            {subTitle}
          </Typography>
        )}
        {title && (
          <Typography
            className={`text-black-600 xl:leading-30 line-clamp-5`}
            size={18}>
            {title}
          </Typography>
        )}
      </div>
    </Card>
  );
}

export default SolutionCard;
