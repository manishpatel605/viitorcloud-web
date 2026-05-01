import { Typography } from "@/packages/core";

function TabPanel({ tabData, index }) {
  return (
    <div
      key={index}
      className="py-3 border-b border-grey-100 md:border-b-0 md:py-0 ">
      <div className="hidden w-20 border-b-2 border-verdigris-900 md:block " />
      <div className="items-center hidden md:flex xl:pt-5 md:pt-4 ">
        <Typography
          className="mr-3 font-light text-black-700 xl:mr-5"
          size={54}>
          0{index + 1}
        </Typography>
        <Typography className="text-black-700" size={20}>
          {tabData?.title}
        </Typography>
      </div>
      <Typography size={18} className="text-black-600 xl:mt-6 md:mt-4 ">
        {tabData?.content}
      </Typography>
    </div>
  );
}

export default TabPanel;
