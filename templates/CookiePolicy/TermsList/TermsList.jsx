import PageSectionNavbarVertical from "@/components/PageSectionNavbarVertical";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import TermsContent from "../TermsContent";
import { Animation } from "@/components";

async function TermsList() {
  const data = await getData();
  const { body } = data;
  const { termsOfUse } = body?.policy ?? {};

  return (
    <Section size="small">
      <div className="container">
        <Typography size={18} className="pb-5 text-black-700 md:pb-10">
          As of the latest revision, this cookie policy is current as of [Date].
          Please note that we may periodically update this policy to ensure it
          aligns with our practices and applicable regulations.
        </Typography>

        <Typography size={18} className="pb-5 text-black-700 md:pb-10">
          ViitorCloud Technologies is committed to protecting your personal data
          and honoring your rights to privacy. This “Cookies Policy” is intended
          to explain how ViitorCloud Technologies Pvt. Ltd., our worldwide
          affiliates and service providers (“We”) use cookies and other similar
          technologies when you visit this website.
        </Typography>

        <Typography size={18} className="text-black-700 ">
          This Cookie Policy explains what these Cookies and similar
          technologies are, why we need to use them, and what rights you have to
          control their usage on our website.
        </Typography>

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
