import { HorizontalTab, ResponsiveContentRenderer } from "@/components";
import { Accordion, Section, Typography } from "@/packages/core";
import TabPanel from "./TabPanel";

function TechConsulting({ id, techConsulting }) {
  // const { body } = await getData();
  const { title, tabs } = techConsulting ?? {};
  return (
    <Section className="bg-blue-200/40" id={id}>
      <div className="container">
        {title && (
          <Typography className="text-black-900" as="h2" size={54}>
            {title}
          </Typography>
        )}
        <div className="mt-4 xl:mt-10 md:mt-6">
          {Boolean(tabs?.length) && (
            <>
              <ResponsiveContentRenderer
                showInDesktop={true}
                showInTablet={true}
              >
                <HorizontalTab
                  tabs={tabs}
                  tabsWrapperClass="visible-scrollbar overflow-y-auto"
                  buttonWrapperClass="pb-3 md:pb-0 ml-0 border-b border-black-900 [&>*:last-child]:mr-0"
                  buttonClassName="xl:text-body6 text-body8 min-w-fit capitalize mr-2 relative text-black-900 py-3 px-5 rounded-t-[6px] hover:bg-turquoise-700 hover:text-black-900"
                  activeButton="bg-black-800 hover:!bg-black-800 !text-white hover:!text-white before:!bg-grey-100 focus:before:bg-grey-100"
                  tabPanelWrapperClass="xl:mt-10  mt-8 rounded-[3px]"
                >
                  {tabs.map((tabData, index) => (
                    <TabPanel key={index} data={tabData} />
                  ))}
                </HorizontalTab>
              </ResponsiveContentRenderer>
              <ResponsiveContentRenderer showInMobile={true}>
                <Accordion
                  accordionData={tabs}
                  iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
                  titleWrapper="text-left xl:p-2 p-2 text-body7 xl:text-body5 flex items-center w-full border-b md:border-grey-100 md:after:hidden after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-black-900 after:right-10"
                  activeClass="border-indigo-800 after:border-s-indigo-800 after:rotate-90 bg-white md:bg-black-900"
                  titleClass="text-black-900"
                  activeTextClass="text-indigo-800 md:!text-indigo-800"
                  titleWidth="w-full"
                  numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                  titleSize={20}
                  defaultAllFalse={true}
                >
                  {tabs.map((tabData, index) => (
                    <div className="pb-5 mt-5 w-full border-b" key={index}>
                      <TabPanel data={tabData} />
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

export default TechConsulting;
