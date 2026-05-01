import { Card } from "@/components";
import { Typography } from "@/packages/core";

function ChooseUsCard({ card }) {
  const { title, img, path, description } = card;
  return (
    <Card
      className="rounded-[8px] overflow-hidden"
      img={img}
      imgWrapperClass="w-full h-[200px] md:h-[160px] xl:h-[160px] relative rounded-[8px]"
      imgAlt="Blog">
      <div className="mt-4 md:mt-8">
        {title && (
          <Typography
            size={22}
            className="mb-2 text-black-900 md:mb-3 line-clamp-2">
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            size={18}
            className="mt-3 text-black-600 xl:mt-5 line-clamp-4 xl:leading-30">
            {description}
          </Typography>
        )}
      </div>
    </Card>
  );
}

export default ChooseUsCard;
