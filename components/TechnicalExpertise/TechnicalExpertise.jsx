import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Expertise from "./Expertise";

async function TechnicalExpertise() {
  const data = await getData();
  const { body } = data;
  const {
    hireDeveloperWithExpertise: { title, content, expertiseList },
  } = body;

  return (
    <Section className="relative z-10 h-full overflow-hidden ">
      <div className="lg:top-0 lg:right-0 lg:left-auto contents[' ']  z-[-1] lg:h-full left-0 md:h-10 h-8 bottom-0 absolute lg:w-1/2 w-full bg-grey-100/40"></div>
      <div className="container">
        <div className="grid gap-0 lg:grid-cols-2">
          <div className="pb-6 xl:pr-16 lg:pr-8 lg:pb-0 ">
            {title && (
              <Typography
                className="mb-6 font-light text-black-900"
                as="h4"
                size={54}>
                {title?.first} {title?.second}
              </Typography>
            )}
            {content && (
              <Typography className="mb-5 lg:mb-0 text-black-700 " size={20}>
                {content}
              </Typography>
            )}
          </div>
          {expertiseList && (
            <div className="lg:bg-transparent  py-[30px] pb-0  lg:p-0 lg:mx-0 relative">
              <div className="lg:hidden z-[-1] top-0 bg-grey-100/40  h-full w-[calc(100%_+_50%)] -left-[25%] absolute content-[' ']"></div>
              <div className="xl:pl-[72px] lg:pl-8 [&>*:first-child]:pt-0 [&>*:last-child]:border-0 [&>*:last-child]:pb-0">
                {expertiseList?.map((expertise, index) => {
                  return <Expertise expertise={expertise} key={index} />;
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export default TechnicalExpertise;
