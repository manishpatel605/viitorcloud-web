import ContactModal from "@/components/FooterText/ContactModal";
import { IMAGE_URL } from "@/config";
import {
  CrossRightArrow,
  FixedPrice,
  People,
  SmallArrowRight,
  Watch,
} from "@/icons";
import { Typography } from "@/packages/core";
import findIcons from "@/utils/icons";
import Image from "next/image";
const svgJSON = {
  People: People,
  FixedPrice: FixedPrice,
  Watch: Watch,
};
function ModelBlock({ content }) {
  const {
    title,
    paragraph,
    list,
    buttonLabel = "schedule call",
  } = content ?? {};
  const image = `${IMAGE_URL}${content?.icon}`;
  const isHttpsImage = content?.icon?.match("/") ?? false;
  const SvgIcon =
    findIcons(content?.icon, "xl:h-20 h-16 text-grey-500") ?? null;
  return (
    <div className="flex flex-col min-h-full p-4 bg-black-800 xl:p-8 rounded-[8px] border border-black-700 group hover:border-indigo-800">
      <div
        className={`flex xl:h-20 h-16  ${
          !isHttpsImage ? "text-grey-500" : ""
        }`}>
        {!isHttpsImage ? (
          SvgIcon
        ) : (
          <Image src={image} alt="image" width={60} height={50} />
        )}
      </div>
      <div className="mb-5 xl:mb-10">
        <Typography
          className="text-grey-100 xl:pt-10 pt-8 xl:pb-6 pb-4 !uppercase"
          size={22}>
          {title}
        </Typography>
        <Typography className="mt-auto text-grey-500" size={18}>
          {paragraph}
        </Typography>
      </div>
      {Boolean(list?.length) && (
        <div className="[&>*:last-child]:mb-0 mt-auto mb-5 xl:mb-0">
          {list.map((item, index) => {
            return (
              <Typography
                size={20}
                key={index}
                className="flex items-center mb-3 xl:leading-30 xl:mb-4 text-grey-500">
                <span className="mr-4 text-grey-500 ">
                  <SmallArrowRight size={20} />
                </span>
                {item}
              </Typography>
            );
          })}
        </div>
      )}
      <div className="hidden xl:block">
        <div className="py-[1px] bg-black-700 w-[80px] mb-1 mt-10" />
        <div className="flex items-center justify-between">
          <ContactModal
            button={buttonLabel}
            intent="label"
            iconClass="!ml-1"
            size="normal"
            buttonWrapperClass=""
            endIcon={<CrossRightArrow className="w-5" />}
            className="text-white group-hover:text-indigo-800 md:!text-body6 !text-body7 uppercase !px-0"
          />
        </div>
      </div>
    </div>
  );
}

export default ModelBlock;
