"use client";
import ContactModal from "@/components/FooterText/ContactModal";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";
import { useState } from "react";
import DigitalCard from "../DigitalCard";
import Filter from "../Filter";
import PortfolioLargeCard from "../PortfolioLargeCard";
import PortfolioSmallCard from "../PortfolioSmallCard";

export default function Tabs({ storyCards, filterTab }) {
  const [originalData, setOriginalData] = useState([...storyCards]);
  const [filterData, setFilterData] = useState([...storyCards]);
  const [filter, setFilter] = useState([]);
  const [displayData, setDisplayData] = useState(13);
  const filterExecution = ({ search, offerings, industry }) => {
    let data = originalData;
    const offeringsCategories = offerings.map((item) => item.value);
    const industryCategories = industry.map((item) => item.value);
    let categories = [...offeringsCategories, ...industryCategories];

    if (search?.length > 0) {
      data = data?.filter((card) => {
        return (
          card?.title?.toLowerCase().includes(search?.toLowerCase()) ||
          card?.subTitle?.toLowerCase().includes(search?.toLowerCase())
        );
      });
    } else if (offerings?.length > 0 || industry?.length > 0) {
      data = data?.filter((card) => {
        return categories.some((category) => card.category.includes(category));
      });
    } else {
      data = originalData;
    }
    setFilterData(data);
  };
  const onClearAll = () => {
    setFilter([]);
    setFilterData(originalData);
  };

  return (
    <>
      <div>
        <Filter
          onClearAll={onClearAll}
          filter={filter}
          setFilter={setFilter}
          filterExecution={filterExecution}
          filterTab={filterTab}
        />
      </div>

      <div className="grid grid-cols-12 lg:gap-x-8 lg:gap-y-[80px] md:gap-x-8 md:gap-y-8 gap-y-4 gap-x-0">
        {Boolean(filterData.length) ? (
          <>
            {filterData?.slice(0, displayData)?.map((card, index) => {
              return (
                <div
                  className={`${
                    index % 4 === 0
                      ? "md:col-span-6 col-span-12 lg:col-span-12"
                      : "lg:col-span-4 md:col-span-6 col-span-12"
                  }`}
                  key={index}
                >
                  {
                    // card?.path ? (
                    // <Link href={card?.path} target="_blank">
                    //   <DigitalCard card={card} key={index} />
                    // </Link>
                    // ) : (
                    // <ContactModal>
                    index % 4 === 0 ? (
                      <PortfolioLargeCard
                        wrapperClass="cursor-pointer"
                        card={card}
                        key={index}
                      />
                    ) : (
                      <PortfolioSmallCard
                        wrapperClass="cursor-pointer"
                        card={card}
                        key={index}
                      />
                    )
                    // </ContactModal>
                    // )
                  }
                </div>
              );
            })}
          </>
        ) : (
          <div className="col-span-12 text-center">
            <Typography size={30} className="text-black-900">
              No data found
            </Typography>
          </div>
        )}
      </div>
      <div className="my-10">
        {filterData?.length >= displayData ? (
          <div className="flex justify-center w-full text-center">
            <Button
              label="Load more"
              onClick={() => setDisplayData(displayData + 8)}
              className="w-fit"
              size="medium"
              intent="blackFill"
            />
          </div>
        ) : null}
      </div>
    </>
  );
}
