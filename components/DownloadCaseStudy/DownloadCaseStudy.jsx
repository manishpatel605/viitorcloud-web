import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { scrollToContact } from "@/utils";
import { getData } from "@/utils/useServer";

async function DownloadCaseStudy({
  id = "",
  sectionBackground = "bg-violet-700",
}) {
  const data = await getData();
  const { body } = data;
  const { caseStudy } = body ?? {};
  return (
    <Section id={id} className={sectionBackground} size="small">
      <div className="container">
        {caseStudy && (
          <Typography className="text-black-800 xl:leading-30" size={20}>
            {caseStudy?.content}
          </Typography>
        )}
        <div className="pt-8 xl:pt-10">
          <Button
            label="Download case Study"
            onClick={scrollToContact}
            endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
            size="medium"
            intent="whiteFill"
          />
        </div>
      </div>
    </Section>
  );
}

export default DownloadCaseStudy;
