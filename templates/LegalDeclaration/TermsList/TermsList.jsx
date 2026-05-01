import PageSectionNavbarVertical from "@/components/PageSectionNavbarVertical";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import TermsContent from "../TermsContent";

async function TermsList() {
  const data = await getData();
  const { body } = data;
  const { description, termsOfUse } = body?.policy ?? {};

  return (
    <Section className="pt-0 xl:pt-0 xl:pb-15">
      <div className="container">
        <Typography size={18} className="text-black-700 pb-5 md:pb-10">
          Welcome to the ViitorCloud website. The information, tools, and
          materials provided on this site are offered with the understanding
          that ViitorCloud and its affiliates (collectively "ViitorCloud") are
          not directing them to, or intended for distribution to or use by, any
          person or entity who is a citizen or resident of or located in any
          jurisdiction where such distribution, publication, availability, or
          use would be contrary to law or regulation or which would subject
          ViitorCloud to any registration or licensing requirement within such
          jurisdiction.
        </Typography>
        <Typography size={18} className="text-black-700 pb-5 md:pb-10">
          This site is subject to periodic update and revision. Materials should
          only be considered current as of the date of initial publication
          appearing thereon, without regard to the date on which you may access
          the information. ViitorCloud maintains the right to delete or modify
          information on this site without prior notice.
        </Typography>
        <Typography size={18} className="text-black-700 ">
          Past financial performance should not be taken as an indication or
          guarantee of future performance, and no representation or warranty,
          express or implied, is made regarding future performance.
        </Typography>

        <div className="terms-list pt-8 md:pt-15 flex gap-10 lg:gap-32">
          <div className="hidden md:block w-[283px]">
            <PageSectionNavbarVertical data={termsOfUse} />
          </div>
          <div className="right-list flex-1">
            <TermsContent />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default TermsList;
