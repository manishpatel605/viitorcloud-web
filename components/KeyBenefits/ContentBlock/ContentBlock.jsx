import { Typography } from "@/packages/core";

function ContentBlock({ title, content, borderClassName }) {
  return (
    <div className="xl:p-8 p-6 bg-black-900/30 backdrop-blur-[10px] mb-4  rounded-[3px]">
      <Typography
        size={22}
        className={`mb-4 pl-4 relative text-white before:w-[2px] before:content:[' ']  before:absolute before:left-[0px] before:h-full ${borderClassName}`}>
        {title}
      </Typography>
      <Typography className="text-grey-100" size={18}>
        {content}
      </Typography>
    </div>
  );
}

export default ContentBlock;
