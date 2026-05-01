import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import CommonAccordion from "../CommonAccordion";

async function RealLifeApplication() {
  const data = await getData();
  const { body } = data;
  const { title, accordionData } = body?.realLifeApp ?? {};
  return (
    <Section>
      <div className="container">
        {title && (
          <Typography className="mb-6 text-black-900" as="h2" size={54}>
            {title}
          </Typography>
        )}
        <div className="grid grid-cols-12 gap-8">
          <CommonAccordion accordionData={accordionData} />
        </div>
      </div>
    </Section>
  );
}

export default RealLifeApplication;
