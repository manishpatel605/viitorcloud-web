import { Card } from "@/components";
import { Typography } from "@/packages/core";
import React from "react";

function CardBook({ slide }) {
  const { title, subTitle, img } = slide;
  return (
    <Card
      className="rounded-[8px] bg-white min-h-full min-w-full"
      img={`${img}`}
      imgAlt={title}
      imgWrapperClass="min-h-[160px] w-full rounded-[8px]">
      <div className="flex flex-col py-5">
        {subTitle && (
          <div>
            <Typography className={`text-black-900 mb-3`} size={22}>
              {subTitle}
            </Typography>
          </div>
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

export default CardBook;
