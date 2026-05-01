"use client";
import { Button, Typography } from "@/packages/core";
import Image from "next/image";
import { useEffect, useState } from "react";
import FilterCard from "./FilterCard/FilterCard";
import { IMAGE_URL } from "@/config";

export default function FilterCardList({ title, button, filterData }) {
  const initialVisibleItems = 6;
  const lazyLoadItems = 6;
  const [visibleItems, setVisibleItems] = useState(initialVisibleItems);
  const [items, setItems] = useState(filterData.slice(0, initialVisibleItems));
  const [hasMore, setHasMore] = useState(
    filterData.length > initialVisibleItems
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setHasMore(filterData.length > visibleItems);
  }, [visibleItems, filterData.length]);

  const fetchMoreData = () => {
    setLoading(true);

    setTimeout(() => {
      const newVisibleItems = visibleItems + lazyLoadItems;
      const newItems = filterData.slice(0, newVisibleItems);

      setVisibleItems(newVisibleItems);
      setItems(newItems);
      setLoading(false);
    }, 1500);
  };

  const handleButtonClick = () => {
    fetchMoreData();
  };

  return (
    <>
      {title && (
        <Typography size={30} className="text-black-900">
          {title}
        </Typography>
      )}

      <div className="grid grid-cols-12 mt-5 md:gap-8 gap-y-4 gap-x-8 md:mt-10">
        {Boolean(items?.length) &&
          items.slice(0, visibleItems).map((data, index) => (
            <div
              className="flex flex-col col-span-6 md:col-span-4 xl:col-span-2"
              key={index}>
              <FilterCard filterDetail={data} />
            </div>
          ))}
      </div>
      {loading && (
        <div className="relative flex items-center justify-center mt-4">
          <div className="flex justify-center text-center py-15">
            <div className="loader" />
          </div>
        </div>
      )}
      {hasMore && button && (
        <div className="flex justify-center mt-8">
          <Button
            onClick={handleButtonClick}
            intent="whiteFill"
            className="bg-transparent border border-black-900"
            size="medium"
            label={button}
          />
        </div>
      )}
    </>
  );
}
