import { ResponsiveContentRenderer, VerticalTab } from "@/components";
import { Accordion, Section, Typography } from "@/packages/core";
import React from "react";
import TabPanel from "./TabPanel";
import { getData } from "@/utils/useServer";

async function ServicesOffer({ id }) {
  const data = await getData();
  const { body } = data ?? {};
  const { tabs, title } = body?.offerings ?? {};
  return (
    <Section className="bg-black-800" id={id}>
      <div className="container">
        {title && (
          <Typography className="text-white" as="h2" size={54}>
            {title}
          </Typography>
        )}
        {Boolean(tabs?.length) && (
          <div className="pt-8 xl:pt-15 md:pt-10">
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <VerticalTab
                tabs={tabs}
                buttonClassName="hover:!text-indigo-800 hover:after:!border-s-indigo-800  relative text-left py-4 rounded text-body7 xl:text-body5 flex items-center w-full border-b border-black-700 transition duration-300 ease-in-out text-white  after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-white after:right-0 pe-2"
                buttonWrapperClass="xl:col-span-3 md:col-span-4"
                tabPanelWrapperClass=" xl:col-start-5 xl:col-span-8 md:col-span-8"
                activeButton="!text-indigo-800 after:!border-s-indigo-800"
                spanClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                gridWrapperClass="grid md:grid-cols-12 xl:gap-8 md:gap-8 gap-8">
                {tabs?.map((tabData, index) => (
                  <div key={index} className="h-full min-h-auto">
                    <TabPanel data={tabData} />
                  </div>
                ))}
              </VerticalTab>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true}>
              <Accordion
                accordionData={tabs}
                iconWrapperClass="text-white xl:mr-5 mr-3"
                titleClass="text-white xl:text-body6 text-body7"
                titleWrapper="text-left py-[10px] flex items-center w-full border-b border-grey-100 transition duration-300 ease-in-out after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-white after:right-10"
                activeClass="after:border-s-indigo-800 after:rotate-90 !border-indigo-800 "
                activeTextClass="text-indigo-800"
                titleWidth="w-full"
                numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                titleSize={30}>
                {tabs.map((tabData, index) => (
                  <div className="w-full pb-5 mt-0 border-b" key={index}>
                    <TabPanel data={tabData} />
                  </div>
                ))}
              </Accordion>
            </ResponsiveContentRenderer>
          </div>
        )}
      </div>
    </Section>
  );
}

export default ServicesOffer;
