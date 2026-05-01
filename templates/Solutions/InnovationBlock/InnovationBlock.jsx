import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Factors from "../Factors";

async function InnovationBlock({ wrapperClass = "bg-violet-700/40", id }) {
  const data = await getData();
  const { body } = data;
  const { title, description, multipleFactors, sources } =
    body?.innovation ?? {};

  return (
    <Section className={wrapperClass} id={id}>
      <div className="container">
        <div className="grid grid-cols-12 md:gap-8 gap-x-0 gapy-8">
          <div className="col-span-12 md:col-span-5">
            {title && (
              <Typography as="h2" size={54} className="text-black-900">
                {title}
              </Typography>
            )}
            {description && (
              <Typography size={20} className="my-3 text-black-800 md:my-5">
                {description}
              </Typography>
            )}
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            {Boolean(multipleFactors?.length) && (
              <Factors multipleFactors={multipleFactors} />
            )}
            {sources && (
              <div className="flex pt-2 mt-8 border-t md:mt-10 border-black-700 ">
                <Typography size={16} className="text-indigo-900 min-w-fit">
                  Sources:
                </Typography>
                <Typography size={16} className="text-black-800">
                  &nbsp;
                  {sources}
                </Typography>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

export default InnovationBlock;
