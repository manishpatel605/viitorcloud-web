import { Typography } from "@/packages/core";

function Panel({ tabs }) {
  const {
    title,
    percentage,
    sign,
    signWord,
    description,
    button,
    link,
    bottomTitle,
    bottomDescription,
  } = tabs;
  return (
    <div className="p-6 bg-black-700 md:p-0 md:bg-transparent">
      <Typography className="text-grey-100" size={22}>
        {title}
      </Typography>
      <div className="pt-8 pb-10">
        <div className="grid grid-cols-12">
          <div className="col-span-12 md:col-span-5">
            <div className="flex items-end">
              <Typography size={64} className="text-white">
                {percentage}
                {sign}
              </Typography>
              <Typography className="ml-1 text-white uppercase" size={20}>
                {signWord}
              </Typography>
            </div>
            <Typography size={18} className="text-grey-100">
              {description}
            </Typography>
          </div>
          {/* <div className="col-span-12 md:col-span-6 md:col-start-7">
            <div className="flex h-full mt-3 md:justify-end md:mt-0">
              <Button
                label={button}
                intent="label"
                className="min-h-0 pl-0 mt-auto text-white bg-transparent"
                endIcon={
                  <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
                }
                type="button"
              />
            </div>
          </div> */}
        </div>
      </div>
      <div className="md:bg-black-600 w-full h-[1px] block" />
      <div className="flex mt-2">
        <Typography size={16} className="text-grey-100">
          {bottomTitle}
        </Typography>
        <Typography size={16} className="text-grey-500">
          {bottomDescription}
        </Typography>
      </div>
    </div>
  );
}

export default Panel;
