import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import Openings from "./Openings";
import { Animation } from "@/components";

async function FilterForm() {
  const data = await getData();
  const { filterInfo } = data?.body ?? {};
  return (
    <Section className="bg-white overflow-hidden pt-28 md:pt-20">
      <div className="container">
        <Animation data-aos="fade-up" data-aos-duration="500">
          {/* <Typography as="h4" size={54} className="text-white">
            {filterInfo?.title}
          </Typography> */}
        </Animation>
        <Openings data={filterInfo} />
      </div>
    </Section>
  );
}

export default FilterForm;
