import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Link from "next/link";

async function Banner() {
  const data = await getData();
  const { body } = data;
  const { title, subTitle, path, pathName } = body?.hero ?? {};
  return (
    <Section className="pt-0 xl:pt-0 xl:pb-15" id="head-content">
      <div className="top-banner bg-grey-100/40 py-5 md:py-10">
        <div className="container">
          {title && (
            <Typography size={54} className="text-black-900">
              {title}
            </Typography>
          )}
          {subTitle && path && pathName && (
            <Typography size={18} className="text-black-700">
              {subTitle}{" "}
              <Link href={path} className="text-crayola-900">
                {pathName}
              </Link>
            </Typography>
          )}
        </div>
      </div>
    </Section>
  );
}

export default Banner;
