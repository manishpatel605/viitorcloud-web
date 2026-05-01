import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import { getData } from "@/utils/useServer";
import Image from "next/image";

async function GlobalEnterprise() {
  const data = await getData();
  const { body } = data;
  const { title, logos, description } = body?.globalEnterprise ?? {};
  return (
    <Section className="text-center">
      <div className="container">
        {title && (
          <Typography as="h2" size={54} className="text-black-900">
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="text-black-800">
            {description}
          </Typography>
        )}
        <div className="flex flex-wrap items-center justify-center h-full gap-x-4">
          {Boolean(logos?.length) &&
            logos.map(({ imgPath, alt }, index) => (
              <div
                key={index}
                className="inline-flex relative md:w-[160px] md:min-w-[160px] min-w-[150px]  w-[150px] xl:w-[178px] md:h-[130px] h-[90px]">
                <Image priority src={getImageSrc(imgPath)} alt={alt} fill />
              </div>
            ))}
        </div>
      </div>
    </Section>
  );
}

export default GlobalEnterprise;
