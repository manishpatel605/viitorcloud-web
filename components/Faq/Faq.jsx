import { Minus, Plus } from "@/icons";
import { Section, Typography, Accordion } from "@/packages/core";
import Panel from "./Panel";

async function Faq({ faq }) {
  const { title, accordionContent } = faq;
  return (
    <Section className="bg-grey-100/20">
      <div className="container">
        <div className="xl:mb-20 md:mb-10 mb-8">
          <Typography className=" text-black-900 font-light" as="h4" size={54}>
            {title?.first} {title?.second}
          </Typography>
          <Typography className=" text-black-700" size={20}>
            {faq?.content}
          </Typography>
        </div>
        <Accordion
          accordionData={accordionContent}
          accordionWrapperClass="xl:mb-10 mb-6 "
          iconWrapperClass="text-verdigris-900 xl:mr-5 mr-3"
          iconInactive={<Minus className="h-5 w-5" />}
          iconActive={<Plus className="h-5 w-5" />}
          titleWrapper="inline-flex justify-center"
          titleSize={20}
        >
          {accordionContent.map((tabData, index) => (
            <Panel key={index} tabData={tabData} />
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

export default Faq;
