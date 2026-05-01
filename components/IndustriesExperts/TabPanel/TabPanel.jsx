import { IMAGE_URL } from "@/config";
import { Chip, Typography } from "@/packages/core";
import Image from "next/image";
import Link from "next/link";

const TabPanel = ({ tabData = {}, show }) => {
  const {
    logo,
    logoAlt,
    content,
    contentList1,
    contentList2,
    contentList3,
    technology,
    buttonPath,
  } = tabData;
  return (
    <div>
      {logo && (
        <div className="mb-3 xl:mb-10 ">
          <Image
            src={`${IMAGE_URL}${logo}`}
            alt={`${logoAlt}`}
            height={60}
            width={140}
            style={{ width: "auto", height: "100%" }}
          />
        </div>
      )}
      {content && (
        <Typography size={20} className="text-black-700 xl:mb-[60px] mb-8 ">
          {content}{" "}
          {/* {buttonPath && (
            <Link
              href={buttonPath}
              passHref
              target="_blank"
              className="ml-1 group text-verdigris-900">
              Read more
            </Link>
          )} */}
        </Typography>
      )}
      <div className="clear-fix">
        <ul className="ul-cols-2 ">
          {contentList1 &&
            contentList1?.map((sentence, index) => {
              return (
                <li key={index} className="mb-4 ">
                  <Typography
                    size={20}
                    className="relative flex text-black-700 "
                  >
                    <span className="xl:mr-4 mr-3 xl:mt-[14px] mt-[9px] text-verdigris-900 bg-verdigris-900 rounded-full content-[' '] min-w-[12px] h-[12px]" />
                    <span className="pr-5">{sentence}</span>
                  </Typography>
                </li>
              );
            })}
          {contentList2 &&
            contentList2?.map((sentence, index) => {
              return (
                <li key={index} className="mb-4 ">
                  <Typography
                    size={20}
                    className="relative flex text-black-700 "
                  >
                    <span className="xl:mr-4 mr-3 xl:mt-[14px] mt-[9px] text-verdigris-900 bg-verdigris-900 rounded-full content-[' '] min-w-[12px] h-[12px]" />
                    <span className="pr-5">{sentence}</span>
                  </Typography>
                </li>
              );
            })}
          {contentList3 &&
            contentList3?.map((sentence, index) => {
              return (
                <li key={index} className="mb-4 ">
                  <Typography
                    size={20}
                    className="relative flex text-black-700 "
                  >
                    <span className="xl:mr-4 mr-3 xl:mt-[14px] mt-[9px] text-verdigris-900 bg-verdigris-900 rounded-full content-[' '] min-w-[12px] h-[12px]" />
                    <span className="pr-5">{sentence}</span>
                  </Typography>
                </li>
              );
            })}
        </ul>
      </div>
      <div className="mt-5">
        {technology?.map((technology, index) => {
          return (
            <Chip
              key={index}
              size="small"
              intent="greyOutline"
              label={technology?.name}
              className="inline-flex mb-3 mr-3"
            />
          );
        })}
      </div>
    </div>
  );
};

export default TabPanel;
