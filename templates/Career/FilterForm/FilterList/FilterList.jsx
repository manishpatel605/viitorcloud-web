import FilterListAccordion from "./FilterListAccordion/FilterListAccordion";

export default function FilterList({ filters, setFilters, listData }) {
  return (
    <>
      {listData?.map((item, index) => (
        <FilterListAccordion
          key={index}
          item={item}
          filters={filters}
          setFilters={setFilters}
        />
      ))}
    </>
  );
}
