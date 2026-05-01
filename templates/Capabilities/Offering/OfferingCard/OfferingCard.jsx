import ContactModal from "@/components/FooterText/ContactModal";
import { ArrowTop } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";

function OfferingCard({ cardData }) {
  const { img, alt, title, description, button, buttonPath, popupTitle } =
    cardData ?? {};
  return (
    <div className="flex flex-col md:flex-row rounded-[8px] overflow-hidden">
      {img && (
        <div className="lg:w-[420px] lg:h-[265px] md:h-[200px] md:w-[300px] relative overflow-hidden hidden md:inline-flex">
          <Image
            src={getImageSrc(img)}
            alt={alt}
            fill
            sizes="auto"
            className="object-cover transition-transform duration-300 ease-in-out hover:transform hover:scale-105"
          />
        </div>
      )}
      <div className="lg:w-[calc(100%_-_420px)] md:w-[calc(100%_-_300px)] bg-crayola-700 xl:py-8 xl:px-10 md:p-6 p-6">
        {title && (
          <Typography size={30} as="h3" className="text-black-700">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={18} className="mt-3 text-black-600 line-clamp-3">
            {description}
          </Typography>
        )}
        {button && buttonPath && (
          <ContactModal
            button={button}
            title={popupTitle}
            intent="label"
            className="pl-0 mt-4 bg-transparent text-black-900"
            endIcon={
              <ArrowTop className="text-white p-0.5 w-[20px] h-[20px] rounded-full flex justify-center items-center bg-crayola-900 transform rotate-90" />
            }
          />
        )}
      </div>
    </div>
  );
}

export default OfferingCard;
