import { Animation } from "@/components";
import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
async function WhyChoose() {
  const data = await getData();
  const { body } = data;
  const { title, whyChooseList } = body?.whychoose ?? {};
  return (
    <Section className="overflow-hidden bg-white">
      <div className="container">
        {title && (
          <Animation data-aos="fade-up" data-aos-duration="500">
            <Typography className="text-center text-black-900" size={54}>
              {title}
            </Typography>
          </Animation>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mt-8 md:mt-15">
          {whyChooseList?.map((item, index) => (
            <Animation key={index} data-aos="fade-up" data-aos-duration="500">
              <div className="pt-6 border-t border-verdigris-900">
                <Typography size={22} className="text-black-900">
                  {item.title}
                </Typography>
                <Typography size={20} className="text-black-700 mt-5">
                  {item.description}
                </Typography>
              </div>
            </Animation>
          ))}
        </div>
      </div>
    </Section>
  );
}
export default WhyChoose;
