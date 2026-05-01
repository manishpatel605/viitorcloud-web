import {
  Animation,
  ResponsiveContentRenderer,
  VerticalTab,
} from "@/components";
import { Accordion, Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import TabPanel from "./TabPanel";

export default async function Capabilities() {
  const data = await getData();
  const {
    body: {
      capabilities: { title, description, tabs },
    },
  } = data;

  return (
    <Section className="overflow-hidden bg-violet-700/40" size="medium">
      <div className="container">
        {title && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-anchor-placement="top-bottom"
            className=""
          >
            <Typography
              size={54}
              as="h2"
              className="text-center text-black-900 text-wrap"
            >
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <Animation
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-anchor-placement="top-bottom"
          >
            <Typography
              size={20}
              className="mt-4 text-center text-black-600 xl:mt-6"
            >
              {description}
            </Typography>
          </Animation>
        )}
        {Boolean(tabs?.length) && (
          <div className="pt-8 xl:pt-15 md:pt-10">
            <ResponsiveContentRenderer showInDesktop={true} showInTablet={true}>
              <VerticalTab
                tabs={tabs}
                buttonClassName="hover:text-crayola-900 hover:after:border-s-crayola-900 relative text-left py-3 rounded text-body7 xl:text-body4 flex items-center w-full border-b border-grey-100 transition duration-300 ease-in-out text-black-900  after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-black-900 after:right-0 "
                buttonWrapperClass="xl:col-span-3 md:col-span-4"
                tabPanelWrapperClass="xl:col-span-9 md:col-span-8"
                activeButton="text-crayola-900 after:border-s-crayola-900 "
                spanClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                gridWrapperClass="grid md:grid-cols-12 xl:gap-8 md:gap-8 gap-8"
              >
                {tabs?.map((tabData, index) => (
                  <Animation
                    key={index}
                    data-aos="fade-left"
                    data-aos-duration="500"
                    className="min-h-auto lg:min-h-[425px] h-full"
                  >
                    <TabPanel data={tabData} />
                  </Animation>
                ))}
              </VerticalTab>
            </ResponsiveContentRenderer>
            <ResponsiveContentRenderer showInMobile={true}>
              <Accordion
                accordionData={tabs}
                iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
                titleWrapper="text-left py-[10px] px-4 flex items-center w-full border-b border-grey-100 transition duration-300 ease-in-out after:block after:content[''] after:absolute after:w-2 after:h-2 after:border-y-8 after:border-e-0  after:border-s-8 after:border-t-transparent  after:border-e-transparent after:border-b-transparent after:border-s-black-900 after:right-10"
                activeClass="after:border-s-crayola-900 after:rotate-90 bg-white !border-crayola-900 "
                activeTextClass="text-crayola-900"
                titleWidth="w-full"
                numberIndexClass="xl:text-h5 xl:mr-10 mr-5 font-light"
                titleSize={30}
              >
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
