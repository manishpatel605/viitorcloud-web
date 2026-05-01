import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import GeneralContact from "./GeneralContact/GeneralContact";
import { Animation } from "@/components";
async function GeneralInquiries() {
  const data = await getData();
  const { body } = data;
  const { title, description, inquiryDetail } = body?.generalInquiries ?? {};
  return (
    <Section className="overflow-hidden bg-grey-100/20">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={54} className="text-black-900">
              {title}
            </Typography>
          </Animation>
        )}
        {description && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography size={22} className="mt-6 mb-6 text-black-600 lg:mb-16">
              {description}
            </Typography>
          </Animation>
        )}
        <div className="grid grid-cols-12 md:gap-8 gap-y-4 md:gap-x-8 gap-x-0">
          {Boolean(inquiryDetail?.length) &&
            inquiryDetail?.map((data, index) => (
              <Animation
                data-aos="fade-up"
                data-aos-duration="500"
                className="flex flex-col col-span-12 lg:col-span-3 md:col-span-6"
                key={index}>
                <GeneralContact data={data} />
              </Animation>
            ))}
        </div>
      </div>
    </Section>
  );
}
export default GeneralInquiries;
