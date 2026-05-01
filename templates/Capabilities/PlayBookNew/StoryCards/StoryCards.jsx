import { SmallArrowRight } from "@/icons";
import { Typography } from "@/packages/core";

function StoryCards({ data, panel, selectedIndex, index, lastIndex }) {
  const { title, subTitle, points } = data ?? {};

  return (
    <div className="flex inner-playbook">
      <div className="xl:min-w-[150px] md:min-w-[100px] relative">
        <div
          className={`${
            index <= selectedIndex
              ? "border-verdigris-900 bg-turquoise-700"
              : "border-grey-500 bg-white"
          } transition-all duration-1000 absolute left-[50%] translate-x-[-50%] border flex items-center justify-center top-0 content-[' '] w-10 h-10 mx-auto text-center rounded-full min-w-10 min-h-10 text-black-900  z-[6]`}>
          <Typography as="span">{panel}</Typography>
        </div>
        {index < lastIndex && (
          <>
            <div className="w-[1px] h-full bg-grey-100 absolute left-[50%] translate-x-[-50%] top-0 content-[' '] z-1" />
            <div
              className={`w-[1px] bg-verdigris-900 h-full absolute left-[50%] translate-x-[-50%] top-0 content-[' '] z-[5] max-height-transition ${
                index < selectedIndex ? "max-h-[500px]" : "max-h-0"
              }`}
            />
          </>
        )}
      </div>
      <div className="xl:w-[calc(100%_-_150px)] md:w-[calc(100%_-_100px)]">
          <div className="flex flex-col pb-5">
            {subTitle && (
              <div>
                <Typography
                  className={`${
                    index <= selectedIndex ? "text-black-900" : "text-grey-500"
                  } transition-colors duration-500 capitalize`}
                  size={30}>
                  {subTitle}
                </Typography>
              </div>
            )}
            <div className="h-[1px] my-5 w-full bg-grey-100 content-[' ']" />
            {title && (
              <Typography
                className={`${
                  index <= selectedIndex ? "text-black-600" : "text-grey-500"
                }  xl:leading-30 line-clamp-5 transition-colors duration-500`}
                size={18}>
                {title}
              </Typography>
            )}
          <div className="my-4 md:my-10">
            <ul className="gap-8">
              {points?.map((item) => (
                <li key={item} className="max-w-full word-break">
                  <div
                    className={`flex flex-wrap w-full mb-3  md:mb-4 ${
                      index <= selectedIndex
                        ? "text-indigo-800"
                        : "text-grey-500"
                    } `}>
                    <SmallArrowRight className="w-4 xl:mt-1 lg:mt-[3px] mt-0.5" />
                    <Typography
                      as="span"
                      size={18}
                      className={` ${
                        index <= selectedIndex
                          ? " text-black-700"
                          : "text-grey-500"
                      } inline-flex flex-wrap items-center ml-3 max-w-[calc(100%_-_40px)]`}>
                      {item}
                    </Typography>
                  </div>
                </li>
              ))}
            </ul>
          </div>{" "}
        </div>
      </div>
    </div>
  );
}

export default StoryCards;
