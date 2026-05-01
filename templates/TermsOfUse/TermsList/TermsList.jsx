import PageSectionNavbarVertical from "@/components/PageSectionNavbarVertical";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import TermsContent from "../TermsContent";

async function TermsList() {
  const data = await getData();
  const { body } = data;
  const { description, termsOfUse } = body?.terms ?? {};

  return (
    <Section size="small">
      <div className="container">
        {description && (
          <Typography size={18} className="pb-5 text-black-700 md:pb-10">
            {description}
          </Typography>
        )}

        <div className="flex gap-10 pt-8 terms-list md:pt-15 lg:gap-32">
          <div className="hidden md:block w-[283px]">
            <PageSectionNavbarVertical data={termsOfUse} />
          </div>
          <div className="flex-1 right-list">
            <TermsContent />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default TermsList;
