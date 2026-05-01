"use client";
import { Button, Typography } from "@/packages/core";
import Image from "next/image";
import { useEffect, useState } from "react";
import UnityAssetsCard from "./UnityAssetsCard";
import { IMAGE_URL } from "@/config";

const initialVisibleItems = 2;
const lazyLoadItems = 2;

export default function UnityAssetsCardList({
  assetList,
  title,
  button,
  star,
}) {
  const [visibleItems, setVisibleItems] = useState(initialVisibleItems);
  const [items, setItems] = useState(assetList.slice(0, initialVisibleItems));
  const [hasMore, setHasMore] = useState(
    assetList.length > initialVisibleItems
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setHasMore(assetList.length > visibleItems);
  }, [visibleItems, assetList.length]);

  const fetchMoreData = () => {
    setLoading(true);
    setTimeout(() => {
      const newVisibleItems = visibleItems + lazyLoadItems;
      const newItems = assetList.slice(0, newVisibleItems);
      setVisibleItems(newVisibleItems);
      setItems(newItems);
      setLoading(false);
    }, 1500);
  };

  const handleButtonClick = () => {
    fetchMoreData();
  };

  // const handleShowMore = () => {
  //   setVisibleItems(assetList.length);
  // };

  return (
    <>
      {title && (
        <Typography size={30} className="text-black-900">
          {title}
        </Typography>
      )}
      <div className="grid grid-cols-12 mt-5 md:gap-8 gap-y-4 md:gap-x-8 gap-x-0 md:mt-10">
        {Boolean(items?.length) &&
          items.slice(0, visibleItems).map((data, index) => (
            <div
              className="col-span-12 md:col-span-6 lg:col-span-6 "
              key={index}>
              <UnityAssetsCard assetsDetail={data} star={star} />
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
