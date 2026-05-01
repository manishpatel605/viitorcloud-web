import { Check } from "@/icons";
import { Button } from "@/packages/core";

function TabPanel({
  tabData,
  setSelectedtab,
  selectedTab,
  filterInsights,
  onClearAll = () => {},
}) {
  const { catList } = tabData ?? {};
  return (
    <>
      <div className="flex flex-wrap py-2 md:p-0 gap-x-2 gap-y-5">
        {Boolean(catList?.length) &&
          catList.map((catData, index) => (
            <Button
              key={catData?.name}
              intent="blackOutline"
              className={`mb-0  ${
                selectedTab.includes(catData?.name)
                  ? "text-indigo-900 border border-black-900"
                  : "border-grey-500 border"
              }`}
              onClick={() => {
                if (!selectedTab.includes(catData?.name)) {
                  setSelectedtab((prevSelectedTab) => [
                    ...prevSelectedTab,
                    catData?.name,
                  ]);
                } else {
                  setSelectedtab(
                    selectedTab?.length > 0 &&
                      selectedTab.filter((data) => data !== catData?.name)
                  );
                }
              }}
              label={catData?.name}
              startIcon={
                selectedTab.includes(catData?.name) && <Check className="w-4" />
              }
            />
          ))}
      </div>
      <div className="pb-6 my-10 text-right border-b border-grey-500">
        <Button
          label="Clear all"
          className="mr-2 border-0 w-fit hover:bg-transparent focus:bg-transparent"
          size="medium"
          intent="blackOutline"
          disabled={selectedTab?.length === 0}
          onClick={onClearAll}
        />
        <Button
          label="Show Results"
          className={`!text-white ${
            selectedTab?.length > 0
              ? "bg-indigo-900  hover:!bg-black-900 focus:!bg-black-900"
              : "!bg-grey-500 hover:!bg-grey-500 focus:!bg-grey-500"
          }`}
          disabled={!(selectedTab?.length > 0)}
          size="medium"
          intent="primaryFill"
          onClick={
            selectedTab?.length > 0 ? () => filterInsights(selectedTab) : null
          }
        />
      </div>
    </>
  );
}

export default TabPanel;
