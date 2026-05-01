import { Typography } from "@/packages/core";

function DetailCard({ data }) {
  const { tabTitle, details } = data ?? {};
  const {
    title,
    percentage,
    sign,
    description,
    link,
    bottomTitle,
    bottomDescription,
    signWord,
  } = details ?? {};

  return (
    <div className="bg-white p-5 h-full flex flex-col rounded-[8px]">
      {tabTitle && (
        <Typography size={20} className="mb-2 text-crayola-900">
          {tabTitle}
        </Typography>
      )}
      {title && (
        <Typography size={18} className="text-black-600 md:min-h-[150px]">
          {title}
        </Typography>
      )}
      <div className="md:min-h-[160px] lg:min-h-[170px] xl:min-h-[180px]">
        <div className="flex items-end">
          <Typography size={30} className="text-verdigris-900">
            {percentage}
            {sign}
          </Typography>
          <Typography className="ml-1 uppercase text-verdigris-900" size={20}>
            {signWord}
          </Typography>
        </div>
        {description && (
          <Typography size={18} className="text-black-600 line-clamp-5">
            {description}
          </Typography>
        )}
      </div>
      <div className="flex border-t  border-grey-100 pt-[10px] mt-auto">
        <Typography size={16} className="text-grey-500">
          {bottomTitle}
        </Typography>
        <Typography className="ml-1 capitalize text-black-600" size={16}>
          {bottomDescription}
        </Typography>
      </div>
    </div>
  );
}

export default DetailCard;
