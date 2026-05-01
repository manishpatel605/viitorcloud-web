import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function GoalsCard({ cardData, cardKey, totalCard }) {
  const {
    img,
    alt,
    title,
    description,
    button,
    buttonPath,
    listTitle,
    popupTitle,
  } = cardData ?? {};
  return (
    <div className="flex flex-col md:flex-col md:h-[330px]">
      <div className="block md:hidden">
        <div className="relative pl-5 mb-10">
          <div className="absolute top-0  h-full w-1 left-0 contents-[' '] bg-crayola-900 " />
          <div className={`mr-5 cursor-pointer min-w-fit`}>
            <Typography className="mb-[10px]" size={20}>
              <Typography as="span" className="font-semibold text-crayola-900">
                0{cardKey + 1}{" "}
              </Typography>
              <Typography as="span" className="font-semibold text-black-900">
                - 0{totalCard}{" "}
              </Typography>
            </Typography>
            <Typography className="text-black-900" size={18}>
              {listTitle}
            </Typography>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:mt-8">
        {img && (
          <div className="lg:w-[226px] lg:h-[140px] md:h-[120px] md:w-[180px] w-full h-[250px] relative overflow-hidden md:inline-flex rounded-[8px]">
            <Image
              src={getImageSrc(img)}
              alt={alt}
              fill
              sizes="auto"
              className="object-cover transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
            />
          </div>
        )}
        <div className="lg:w-[calc(100%_-_226px)] md:w-[calc(100%_-_180px)] md:pl-5 h-fit my-5 md:my-0">
          {title && (
            <Typography size={20} as="h3" className="text-black-700">
              {title}
            </Typography>
          )}
          {description && (
            <Typography size={18} className="text-black-600 line-clamp-3">
              {description}
            </Typography>
          )}
          {button && buttonPath && (
            <ContactModal
              title={popupTitle}
              button={button}
              intent="label"
              className="pl-0 font-medium bg-transparent text-black-900"
              endIcon={
                <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default GoalsCard;
