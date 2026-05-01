import { HorizontalTab, ResponsiveContentRenderer } from "@/components";
import { Accordion, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Panel from "./Panel";

async function CloudServices() {
  const data = await getData();
  const { body } = data;
  const { title, content, tabs } = body?.cloudServices ?? {};
  return (
    <Section className="bg-black-800">
      <div className="container">
        <Typography className="mb-6 text-grey-500" size={22}>
          {content?.first} 111111111
          <span className="text-grey-100"> {content?.second} </span>
          {content?.third}
        </Typography>
        <Typography className="text-white" as="h3" size={54}>
          {title}
        </Typography>
        <div className="xl:mt-15 mt-8 xl:mb-10 mb-6 bg-black-700 w-full h-[1px] block"></div>
        <div>
          {Boolean(tabs?.length) && (
            <>
              <ResponsiveContentRenderer
                showInDesktop={true}
                showInTablet={true}>
                <HorizontalTab
                  tabs={tabs}
                  buttonWrapperClass="pb-3 xl:pb-0 ml-0 "
                  buttonClassName="xl:text-body7 text-body8 min-w-fit uppercase mr-8 before:bg-black-600 before:h-[1px] before:w-full before:bottom-0 before:left-0 before:absolute  relative text-grey-500 hover:bg-black-500 hover:!text-indigo-800 hover:before:!bg-grey-100"
                  activeButton="bg-black-500 !text-indigo-800 before:!bg-grey-100 focus:before:bg-grey-100"
                  tabPanelWrapperClass="xl:mt-15  mt-8 xl:py-6 xl:px-10 p-4 bg-black-700 rounded-[3px]">
                  {tabs.map((tabData, index) => (
                    <Panel key={index} tabs={tabData?.details} />
                  ))}
                </HorizontalTab>
              </ResponsiveContentRenderer>
              <ResponsiveContentRenderer showInMobile={true}>
                <Accordion
                  accordionData={tabs}
                  iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
                  titleWrapper="text-left xl:p-2 p-2 text-body7 xl:text-body5 flex items-center w-full border-b border-grey-100 "
                  activeClass="after:border-s-crayola-900 after:rotate-90 bg-white"
                  titleClass="text-white"
                  activeTextClass="!text-black-900"
                  titleWidth="w-full"
                  numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                  titleSize={20}>
                  {tabs.map((tabData, index) => (
                    <div className="w-full pb-5 mt-5 border-b" key={index}>
                      <Panel tabs={tabData?.details} />
                    </div>
                  ))}
                </Accordion>
              </ResponsiveContentRenderer>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}

export default CloudServices;
