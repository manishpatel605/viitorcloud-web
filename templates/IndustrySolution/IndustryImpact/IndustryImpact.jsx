import { Animation } from "@/components";
import { ArrowRight } from "@/icons";
import { Section, Typography } from "@/packages/core";
import findIcons from "@/utils/icons";
import { getData } from "@/utils/useServer";
import Link from "next/link";
async function IndustryImpact({ sectionWrapper, arrowHide = "false" }) {
  const data = await getData();
  const { body } = data;
  const { title, description, industryList } = body?.industryImpact ?? {};
  return (
    <Section className={`${sectionWrapper}`}>
      <div className="container">
        {title && (
          <Typography className="mb-5" as="h2" size={54}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography
            className="mb-4 xl:mb-15 md:mb-10 text-black-600"
            size={20}
          >
            {description}
          </Typography>
        )}
        <Animation data-aos="fade-up">
          <ul className="gap-8 lg:columns-2">
            {industryList?.map(({ listTitle, path, icon }, index) => {
              let svgIcon = "";
              if (icon) {
                svgIcon = findIcons(icon, "w-8 h-8 mr-2");
              }
              return (
                <li key={index}>
                  <Link
                    href={path}
                    className="flex items-center justify-between pb-3 mb-3 border-b md:pb-4 lg:text-body4 text-body7 border-b-grey-100 md:mb-4 hover:text-crayola-900"
                  >
                    <span className="inline-flex items-center">
                      {icon && <>{svgIcon}</>}
                      {listTitle}
                    </span>
                    {arrowHide ? "" : <ArrowRight className="lg-[26px] w-4" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Animation>
      </div>
    </Section>
  );
}

export default IndustryImpact;
