import ContactModal from "@/components/FooterText/ContactModal";
import { getData } from "@/utils/useServer";
import ContactDetailCard from "./ContactDetailCard";
import { ArrowRight } from "@/icons";
import { Animation } from "@/components";
import { Section } from "@/packages/core";

async function ContactDetail() {
  const data = await getData();
  const { body } = data;
  const { details, button, smallDescription, smallTitle } =
    body?.contactDetails ?? {};

  return (
    <Section className="bg-gradient-to-r from-crayola-900/10 via-indigo-900/10 to-verdigris-900/10 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-12 md:gap-8 gap-y-4 md:gap-x-8 gap-x-0">
          {Boolean(details?.length) &&
            details?.map((data, index) => (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="flex flex-col col-span-12 md:col-span-6 lg:col-span-3"
                key={index}>
                <ContactDetailCard data={data} />
              </Animation>
            ))}
        </div>
        <ContactModal
          button={button?.text}
          endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
          buttonWrapperClass="flex justify-center mt-5 lg:mt-14"
          intent="primaryFillWhite"
          smallTitle={smallTitle}
          title=""
          smallDescription={smallDescription}
          className="w-full md:w-[350px] justify-center min-h-[48px] !md:px-6 !px-4 ml-0 md:ml-3 mr-3 md:mr-0"
        />
      </div>
    </Section>
  );
}
export default ContactDetail;
