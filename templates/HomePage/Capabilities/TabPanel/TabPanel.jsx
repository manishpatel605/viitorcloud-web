import { Animation, CapabilityCard } from "@/components";
import { Typography } from "@/packages/core";

function TabPanel({ data }) {
  const { descriptionBlock, details } = data;
  return (
    <div className="h-full">
      {descriptionBlock && <CapabilityCard data={descriptionBlock} />}
      {Boolean(details?.length) && (
        <div className="px-4 py-5 md:py-0 md:px-0">
          <div className="hidden md:block h-[1px] bg-grey-100 w-full xl:my-15 md:my-10 my-5 " />
          <div className="grid grid-cols-12 xl:gap-8 md:gap-4 gap-y-8 gap-x-0">
            {details?.map(({ title, description }, index) => {
              return (
                <div className="col-span-12 md:col-span-6" key={index}>
                  <Typography as="h4" size={24} className="text-black-900">
                    {title}
                  </Typography>
                  <Typography size={18} className="mt-3 text-black-800 xl:mt-5">
                    {description}
                  </Typography>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default TabPanel;
