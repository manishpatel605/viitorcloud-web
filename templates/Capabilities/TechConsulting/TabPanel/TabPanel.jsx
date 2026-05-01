import ContactModal from "@/components/FooterText/ContactModal";
import { CrossRightArrow, SmallArrowRight } from "@/icons";
import { Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
function TabPanel({ data }) {
  const { details, tabTitle, description } = data ?? {};
  const { card, relatedInfo } = details ?? {};
  const { buttonLabel } = card;
  return (
    <div className="bg-black-900 rounded-[8px] overflow-hidden md:h-[425px]">
      <div className="grid grid-cols-12 gap-8 h-full">
        <div className="col-span-12 h-full xl:col-span-9 md:col-span-7 lg:col-span-8">
          <div className="h-full p-8 md:max-h-[425px] overflow-auto no-scrollbar">
            {tabTitle && (
              <Typography size={30} as="h3" className="mb-3 text-white">
                {tabTitle}
              </Typography>
            )}
            {Boolean(description?.length) &&
              description?.map(({ title, paragraph }, index) => (
                <div className="mb-3" key={index}>
                  {title && (
                    <Typography size={20} className="text-white">
                      {title}
                    </Typography>
                  )}
                  {paragraph && (
                    <Typography size={18} className="text-grey-500">
                      {paragraph}
                    </Typography>
                  )}
                </div>
              ))}
            {Boolean(relatedInfo?.length) && (
              <div className="mt-1 mb-4 md:mt-10">
                <ul className="gap-8 lg:columns-2">
                  {relatedInfo?.map(({ title, path }) => {
                    return (
                      <li key={title} className="max-w-full word-break">
                        {path ? (
                          <Link
                            href={"/"}
                            className="flex mb-3 w-full text-white lg:text-body6 text-body7 md:mb-4 hover:text-indigo-800"
                          >
                            <SmallArrowRight className="mt-0.5 w-4 md:mt-1" />
                            <span className="inline-flex items-center ml-3 max-w-[calc(100%_-_40px)]">
                              {title}
                            </span>
                          </Link>
                        ) : (
                          <div className="flex flex-wrap mb-3 w-full text-white lg:text-body6 text-body7 md:mb-4 hover:text-indigo-800">
                            <SmallArrowRight className="mt-0.5 w-4 md:mt-1" />
                            <span className="inline-flex flex-wrap items-center ml-3 max-w-[calc(100%_-_40px)]">
                              {title}
                            </span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="col-span-12 h-full xl:col-span-3 md:col-span-5 lg:col-span-4">
          <div className="relative h-full md:min-h-[400px] min-h-[250px]">
            <div className="itemWrapper group">
              <div className="flex absolute top-0 left-0 flex-col p-8">
                {card?.title && (
                  <Typography
                    size={24}
                    className="z-10 pb-6 text-white md:mt-11 text-normal"
                  >
                    {card?.title}
                  </Typography>
                )}
                <ContactModal
                  button={buttonLabel || "Get Started Today"}
                  intent="label"
                  iconClass="!ml-1"
                  size="normal"
                  buttonWrapperClass="z-10"
                  endIcon={<CrossRightArrow className="w-5" />}
                  className="text-indigo-800 md:!text-body6 !text-body7 !p-0"
                />
              </div>
              <div className="absolute top-0 left-0 w-full h-full contents-[''] z-[1] card-shadow" />
              {card?.imgPath && (
                <div className="image">
                  <Image
                    src={getImageSrc(card?.imgPath)}
                    alt="image"
                    className="object-cover object-left-bottom transition-all ease-in-out md:object-left-bottom sliderImage"
                    fill
                    sizes="auto"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TabPanel;
