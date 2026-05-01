import { ResponsiveContentRenderer, VerticalTab } from "@/components";
import { Accordion, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";
import TabPanel from "./TabPanel";

export default async function TechInnovation() {
  const data = await getData();
  const { body } = data;
  const { title, description, tabs } = body?.capabilities ?? {};
  return (
    <Section
      size="small"
      className="bg-[linear-gradient(110deg,rgba(58,119,238,0.05)_0%,rgba(103,40,245,0.05)_32.73%,rgba(12,179,183,0.05)_64.29%,rgba(0,235,210,0.05)_100%)]">
      <div className="container">
        {title && (
          <Typography
            className="font-light xl:mb-10 md:mb-8 mb-6"
            as="h2"
            size={54}>
            {title}
          </Typography>
        )}
        {description && <Typography size={20}>{description}</Typography>}
        {Boolean(tabs?.length) && (
          <div className="xl:pt-15 md:mt-8 mt-6 lg:mt-15 border-t border-grey-100 md:pt-10 pt-8">
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <VerticalTab
                tabs={tabs}
                buttonClassName="capitalize w-fit relative text-left py-3 text-body6 xl:text-body6 flex items-center w-full transition duration-300 ease-in-out text-black-800 uppercase hover:text-crayola-900"
                buttonWrapperClass="md:col-span-4"
                tabPanelWrapperClass="md:col-span-7 md:col-start-6"
                activeButton="text-crayola-900 after:border-s-crayola-900 border-b border-crayola-900"
                spanClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                gridWrapperClass="grid md:grid-cols-12 xl:gap-8 md:gap-8 gap-8">
                {tabs?.map((tabData, index) => (
                  <div key={index}>
                    <TabPanel tabData={tabData} />
                  </div>
                ))}
              </VerticalTab>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true}>
              <Accordion
                accordionData={tabs}
                iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
                titleWrapper="capitalize text-left py-[10px] px-4 flex items-center w-full border-b border-grey-100 transition duration-300 ease-in-out after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-black-900 after:right-10 uppercase"
                activeClass="after:border-s-crayola-900 after:rotate-90 bg-white !border-crayola-900 "
                activeTextClass="text-crayola-900 "
                titleWidth="w-full"
                numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                titleSize={20}>
                {tabs.map((tabData, index) => (
                  <div className="w-full mt-5 border-b pb-5" key={index}>
                    <TabPanel tabData={tabData} />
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
