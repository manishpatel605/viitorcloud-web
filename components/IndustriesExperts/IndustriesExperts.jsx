import { HorizontalTab } from "@/components";
import { Section, Typography } from "@/packages/core";
import TabPanel from "./TabPanel/TabPanel";
import HireSection from "@/templates/ManageImpactTeams/HireSection";

function IndustriesExperts({ industriesExpertise }) {
  const { title, tabs, hire } = industriesExpertise;

  return (
    <>
      <Section>
        <div className="container">
          <div className="xl:mb-[60px] md:mb-10 mb-8  text-center">
            {title && (
              <Typography
                size={54}
                as="h2"
                className=" text-center text-black-900"
              >
                {title?.first} {title?.second}
              </Typography>
            )}
          </div>
          {Boolean(tabs?.length) && (
            <HorizontalTab
              tabs={tabs}
              buttonWrapperClass="pb-3 xl:pb-0"
              buttonClassName="xl:px-5 xl:py-3.5 px-5 py-2 md:mx-4 mx-1.5 rounded-[3px]  xl:text-body6 text-body8 min-w-fit uppercase text-black-600 hover:bg-black-800 hover:text-white"
              activeButton="bg-black-800 text-white"
              tabPanelWrapperClass="xl:mt-15  mt-8"
            >
              {tabs.map((tabData, index) => (
                <TabPanel key={index} tabData={tabData} />
              ))}
            </HorizontalTab>
          )}
        </div>
      </Section>
      {hire && <HireSection hire={hire} />}
    </>
  );
}

export default IndustriesExperts;
