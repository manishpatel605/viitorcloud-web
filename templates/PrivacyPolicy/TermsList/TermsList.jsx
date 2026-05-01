import PageSectionNavbarVertical from "@/components/PageSectionNavbarVertical";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import TermsContent from "../TermsContent";

async function TermsList() {
  const data = await getData();
  const { body } = data;
  const { description, termsOfUse } = body?.policy ?? {};

  return (
    <Section size="small">
      <div className="container">
        <Typography size={18} className="pb-5 text-black-700 md:pb-10">
          At ViitorCloud Technologies Pvt. Ltd. (&quot;ViitorCloud,&quot;
          &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), we are committed
          to safeguarding your privacy and ensuring the security of your
          personal information. This Privacy Policy outlines how we collect,
          use, disclose, and protect your information when you visit our website
          or engage with our technology solutions and services.
        </Typography>
        <Typography size={18} className="pb-5 text-black-700 md:pb-10">
          We are proud to be a GDPR (General Data Protection Regulation)
          compliant company. Our adherence to the strictest data protection
          standards ensures your privacy is our top priority, offering you peace
          of mind and the assurance of a trusted technology partner.
        </Typography>
        <Typography size={18} className="text-black-700 ">
          By entrusting us with your personal and confidential information, you
          acknowledge your consent and commitment to adhere to the guidelines
          and regulations outlined in our Privacy Policy. Our privacy policy
          comprehensively addresses the following key areas:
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
