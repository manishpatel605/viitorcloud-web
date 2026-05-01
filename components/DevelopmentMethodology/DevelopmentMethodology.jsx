import { Accordion, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";

import ResponsiveContentRenderer from "../ResponsiveContentRenderer";
import VerticalTab from "../VerticalTab";
import TabPanel from "./TabPanel";

async function DevelopmentMethodology() {
  const data = await getData();
  const { body } = data;
  const {
    developmentMethodologies: { title, content, tabs },
  } = body;

  return (
    <Section>
      <div className="container">
        <div className="mb-8 xl:mb-20 md:mb-10">
          {title && (
            <Typography
              className="mb-5 font-light text-black-900"
              as="h4"
              size={54}>
              {title?.first} {title?.second}
            </Typography>
          )}
          {content && (
            <Typography className=" text-black-700" size={20}>
              {content}
            </Typography>
          )}
        </div>
        {tabs && (
          <>
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <VerticalTab
                tabs={tabs}
                buttonClassName="text-left xl:p-8 p-5 rounded text-body7 xl:text-body5 flex items-center w-full border-b border-grey-100 transition duration-300 ease-in-out text-black-800"
                activeButton="bg-blue-200/40 text-black-800"
                spanClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                gridWrapperClass="grid md:grid-cols-2 xl:gap-28 md:gap-12 gap-8"
                spanIndex={true}>
                {tabs.map((tabData, index) => (
                  <TabPanel key={index} tabData={tabData} index={index} />
                ))}
              </VerticalTab>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true}>
              <Accordion
                accordionData={tabs}
                iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
                titleWrapper="text-left xl:p-8 p-4 rounded text-body7 xl:text-body5  flex items-center w-full border-b border-grey-100 transition duration-300 ease-in-out"
                activeClass="bg-blue-200/40 text-black-800"
                titleWidth="w-full"
                numberIndex={true}
                numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light "
                beforeIndex="0"
                titleSize={20}>
                {tabs.map((tabData, index) => (
                  <TabPanel key={index} tabData={tabData} index={index} />
                ))}
              </Accordion>
            </ResponsiveContentRenderer>
          </>
        )}
      </div>
    </Section>
  );
}

export default DevelopmentMethodology;
