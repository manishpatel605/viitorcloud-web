import { Typography } from "@/packages/core";

function VisionCard({ cardData }) {
  const { title, content } = cardData;
  return (
    <div className="bg-black-800 xl:py-6 xl:px-8 p-4 rounded-[8px]">
      {title && (
        <Typography className="text-indigo-800" size={30}>
          {title}
        </Typography>
      )}
      {content && (
        <Typography
          className="mt-2 text-grey-100 xl:leading-40 xl:mt-3"
          size={20}>
          {content}
        </Typography>
      )}
    </div>
  );
}

export default VisionCard;
