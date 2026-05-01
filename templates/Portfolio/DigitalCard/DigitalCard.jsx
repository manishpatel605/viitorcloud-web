import Animation from "@/components/Animation";
import { Chip, Typography } from "@/packages/core";
import Image from "next/image";

function DigitalCard({ card, wrapperClass }) {
  const { imgPath, title, alt, subTitle, category, displayCategory } = card;
  return (
    <Animation
      data-aos="fade-up"
      data-aos-duration="500"
      className={`relative xl:h-[360px] rounded-[8px] md:h-[300px] h-[250px] w-full  ease-in-out overflow-hidden border-2 border-transparent  group hover:border-crayola-900 ${wrapperClass}`}>
      {imgPath && (
        <div className="h-full transition-transform duration-300 ease-in-out group-hover:transform group-hover:scale-105">
          {/* <div className="absolute z-[1] bottom-0 block portfolio-card-hover group-hover:h-full w-full h-0 duration-500 transition-height-opacity "></div> */}
          <div className="absolute z-[1] block portfolio-card  h-full w-full bottom-0 duration-200 transition-height-opacity " />
          <div className="relative w-full h-full">
            <Image
              src={imgPath}
              alt={title}
              fill
              sizes={283}
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
      {displayCategory && (
        <Chip
          size="small"
          intent="blueDark"
          label={displayCategory}
          className="absolute top-0 w-auto right-0  z-[1] h-fit m-2 rounded-[60px] font-normal"
        />
      )}
      <div className="absolute bottom-0 w-full  z-[1] h-fit md:p-8 p-4">
        {title && (
          <Typography size={24} className="text-white">
            {title}
          </Typography>
        )}
        {subTitle && (
          <div className="duration-500 transition-height-opacity group-hover:max-h-[100px] group-hover:opacity-100 max-h-0 opacity-0">
            <Typography size={16} className="pt-3 text-white ">
              {subTitle}
            </Typography>
          </div>
        )}
      </div>
    </Animation>
  );
}

export default DigitalCard;
