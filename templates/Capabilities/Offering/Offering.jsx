import {
  Animation,
  HorizontalTab,
  ResponsiveContentRenderer,
} from "@/components";
import { Accordion, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Panel from "./Panel";

export default async function Offering({ id }) {
  const { body } = await getData();
  const { title, tabs } = body?.offerings ?? {};

  return (
    <Section className="bg-grey-100/40" id={id}>
      <div className="container">
        <Typography className="text-black-900" as="h2" size={54}>
          {title}
        </Typography>
        <div className="mt-4 xl:mt-10 md:mt-6">
          {Boolean(tabs?.length) && (
            <>
              <ResponsiveContentRenderer
                showInDesktop={true}
                showInTablet={true}>
                <HorizontalTab
                  tabs={tabs}
                  buttonWrapperClass="pb-3 xl:pb-0 ml-0"
                  buttonClassName="xl:text-body6 text-body8 min-w-fit uppercase mr-6 relative text-black-900 py-[14px] px-5 rounded-[3px] hover:bg-black-800 hover:!text-white"
                  activeButton="bg-black-800 !text-white before:!bg-grey-100 focus:before:bg-grey-100"
                  tabPanelWrapperClass="xl:mt-15  mt-8 rounded-[3px]">
                  {tabs.map((tabData, index) => (
                    <Panel key={index} data={tabData} />
                  ))}
                </HorizontalTab>
              </ResponsiveContentRenderer>
              <ResponsiveContentRenderer showInMobile={true}>
                <Accordion
                  accordionData={tabs}
                  iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
                  titleWrapper="text-left xl:p-2 p-2 text-body7 xl:text-body5 flex items-center w-full border-b md:border-grey-100 md:after:hidden after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-black-900 after:right-10"
                  activeClass="border-crayola-900 after:border-s-crayola-900 after:rotate-90 bg-white md:bg-black-900"
                  titleClass="text-black-900"
                  activeTextClass="text-crayola-900 md:!text-indigo-800"
                  titleWidth="w-full"
                  numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                  titleSize={20}
                  defaultAllFalse={true}>
                  {tabs.map((tabData, index) => (
                    <div className="w-full pb-5 mt-5 border-b" key={index}>
                      <Panel data={tabData} />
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
