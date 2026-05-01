import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Form from "./Form";

async function ContactUs() {
  const data = await getData();
  const { body } = data;
  const { title, content, steps } = body?.contactUs ?? {};
  return (
    <Section className="bg-black-800" id="contact">
      <div className="container">
        <div className="xl:mb-10 mb-10">
          {title && (
            <Typography
              className="xl:mb-6 mb-4 text-white font-light"
              as="h4"
              size={54}>
              {title}
            </Typography>
          )}
          {content && (
            <Typography className=" text-grey-100" size={20}>
              {content}
            </Typography>
          )}
        </div>
        <div className="md:flex md:flex-wrap">
          <div className=" relative xl:w-1/3 w-full  text-white xl:px-5  md:px-0 px-5 md:pb-0 pb-10">
            <div className="md:flex xl:block block xl:pr-20">
              {steps?.map((step, index) => {
                return (
                  <div
                    className={`relative ${
                      index === 0 ? "pb-10 " : " xl:pl-0 md:pl-[15px] pl-0"
                    } md:w-1/2 xl:w-full w-[270px]  md:mt-16 xl:mt-0 `}
                    key={index}>
                    {index === 0 ? (
                      <div className="absolute contents[' '] bg-verdigris-900 xl:w-0.5 xl:h-full md:h-[1px] md:w-full xl:top-[24px] md:-top-[46px] md:left-[20px] xl:left-[-11px] w-0.5 h-full top-[10px] left-[-11px]"></div>
                    ) : (
                      ""
                    )}
                    <div className="xl:mb-6 mb-3 flex xl:pl-5 md:pl-0 md:mb-0 pl-5 items-center relative">
                      <div className="absolute content[' '] w-[20px] h-[20px] rounded-full bg-verdigris-900 xl:left-[-20px] xl:top-[10px] top-[3px] left-[-20px] md:left-0 md:-top-[56px]"></div>
                      <Typography className="text-grey-100 mr-3" size={30}>
                        {step?.no}
                      </Typography>
                      <Typography size={22} className=" text-grey-100">
                        {step?.title}
                      </Typography>
                    </div>
                    <Typography
                      size={18}
                      className="text-grey-100 xl:pl-5 md:pl-0 pl-5">
                      {step?.content}
                    </Typography>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="xl:w-2/3 w-full text-white">
            <Form />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default ContactUs;
