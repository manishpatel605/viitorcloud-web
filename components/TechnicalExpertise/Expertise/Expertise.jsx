import { Chip, Typography } from "@/packages/core";

function Expertise({ expertise }) {
  return (
    <div className="pt-4 pb-4 border-b xl:pt-8 xl:pb-5 border-grey-100">
      <Typography className="mb-3 xl:mb-6 text-black-800" size={20}>
        {expertise?.title}
      </Typography>
      <div className="flex flex-wrap">
        {expertise.details.map((detail, index) => {
          return (
            <Chip
              className="xl:mr-3 xl:mb-3 mr-2 mb-2 !py-0 !px-2.5 inline-flex bg-grey-100/40"
              intent="grey"
              label={detail}
              key={index}
              size="medium"
            />
          );
        })}
      </div>
    </div>
  );
}

export default Expertise;
