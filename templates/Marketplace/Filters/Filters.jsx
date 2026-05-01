import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";
import FilterCardList from "./FilterCardList";

async function Filters() {
  const { body } = await getData();
  const { title, button, filterData } = body?.filters ?? {};
  return (
    <Section className="pt-10 md:pt-20" id="filters">
      <div className="container">
        <FilterCardList filterData={filterData} title={title} button={button} />
      </div>
    </Section>
  );
}

export default Filters;
