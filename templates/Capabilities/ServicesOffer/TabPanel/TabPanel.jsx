import ContactModal from "@/components/FooterText/ContactModal";
import { CrossRightArrow, SmallArrowRight } from "@/icons";
import { Typography } from "@/packages/core";
import Link from "next/link";

function TabPanel({ data }) {
  const { details } = data ?? {};
  const { card, relatedInfo, blockTitle, blockLinkText } = details ?? {};
  return (
    <div className="flex flex-col h-full py-4 md:py-2">
      {card?.title && (
        <Typography size={30} className="hidden mb-3 text-white md:block">
          {card?.title}
        </Typography>
      )}
      {card?.description && (
        <Typography size={18} className="text-grey-500">
          {card?.description}
        </Typography>
      )}
      {Boolean(card?.keyPoints?.length) && (
        <div className="my-4 md:my-10">
          <ul className="gap-8 lg:columns-2 list-disc list-inside text-white">
            {card?.keyPoints?.map(({ title }, index) => {
              return (
                <li key={index} className="max-w-full word-break">
                  <span className="text-grey-500">{title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {Boolean(relatedInfo?.length) && (
        <div className="my-4 md:my-10">
          <ul className="gap-8 lg:columns-2">
            {relatedInfo?.map(({ title, path }, index) => {
              return (
                <li key={index} className="max-w-full word-break">
                  {path ? (
                    <Link
                      href={"/"}
                      className="flex w-full mb-3 text-white lg:text-body6 text-body7 md:mb-4 hover:text-indigo-800"
                    >
                      <SmallArrowRight className="w-4 mt-0.5 lg:mt-1" />
                      <span className="inline-flex items-center ml-3 max-w-[calc(100%_-_25px)]">
                        {title}
                      </span>
                    </Link>
                  ) : (
                    <div className="flex w-full mb-3 text-white lg:text-body6 text-body7 md:mb-4 hover:text-indigo-800">
                      <SmallArrowRight className="w-4 mt-0.5 lg:mt-1" />
                      <span className="inline-flex items-center ml-3 max-w-[calc(100%_-_25px)]">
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
      {/* <div className="py-[1px] bg-black-700 w-[80px] mb-2" /> */}
      <div className="mt-5 md:mt-auto flex items-center flex-wrap rounded-[8px] justify-between py-4 px-5 bg-[linear-gradient(150deg,rgba(58,119,238,1)_0%,rgba(103,40,245,1)_32.73%,rgba(12,179,183,1)_64.29%,rgba(0,235,210,1)_100%)]">
        {blockTitle && (
          <Typography size={18} className="mb-1 text-white lg:mb-0">
            {blockTitle}
          </Typography>
        )}
        <ContactModal
          button={blockLinkText ?? "Get Started Today"}
          intent="label"
          iconClass="!ml-1"
          size="normal"
          buttonWrapperClass=""
          endIcon={<CrossRightArrow className="w-5" />}
          className="text-white md:!text-body6 !text-body7 uppercase hover:!text-black-900"
        />
      </div>
    </div>
  );
}

export default TabPanel;
