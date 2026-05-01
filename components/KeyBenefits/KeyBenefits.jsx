import { ArrowRight } from "@/icons";
import { Button, Section, Typography } from "@/packages/core";
import { scrollToContact } from "@/utils";
import { getData } from "@/utils/useServer";
import ContentBlock from "./ContentBlock";

async function KeyBenefits() {
  const data = await getData();
  const { body } = data;
  const {
    keyBenefits: { title, benefits, content },
  } = body;

  return (
    <Section className="bg-blue-800 !py-0">
      <div className="container">
        <div className="grid grid-cols-12 xl:gap-8">
          <div className="col-span-12 xl:col-span-5">
            <div className="py-8 xl:py-20 md:py-10">
              <div className="mb-5 md:mb-10">
                {title && (
                  <Typography
                    className="mb-5 font-light text-white"
                    as="h2"
                    size={54}>
                    {title?.first} {title?.second}
                  </Typography>
                )}

                {content && (
                  <Typography
                    className="font-light xl:leading-30 text-grey-100"
                    size={20}>
                    {content}
                  </Typography>
                )}
              </div>
              <Button
                label="let's Connect"
                onClick={scrollToContact}
                endIcon={<ArrowRight className="xl:w-[26px] w-5" />}
                size="medium"
                intent="whiteFill"
              />
            </div>
          </div>
          <div className="col-span-12 xl:col-span-7">
            <div className="xl:max-h-[850px] overflow-auto no-scrollbar">
              <div className="xl:py-20 md:py-0 md:pb-10  pb-8 [&>*:last-child]:mb-0">
                {benefits &&
                  benefits?.map((benefit, index) => {
                    let borderClassName = "";
                    switch (index) {
                      case 1:
                        borderClassName = "before:bg-blue-800";
                        break;
                      case 2:
                        borderClassName = "before:bg-verdigris-900";
                        break;
                      case 3:
                        borderClassName = "before:bg-white";
                        break;
                      default:
                        borderClassName = "before:bg-verdigris-900";
                    }
                    return (
                      <ContentBlock
                        key={index}
                        title={benefit?.title}
                        content={benefit?.content}
                        borderColor={benefit?.border}
                        borderClassName={borderClassName}
                      />
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default KeyBenefits;
