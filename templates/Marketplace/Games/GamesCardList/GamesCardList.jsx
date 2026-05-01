"use client";

import { IMAGE_URL } from "@/config";
import { Button, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const initialVisibleItems = 4;
const lazyLoadItems = 3;

export default function GamesCardList({ title, button, gamesData }) {
  const [visibleItems, setVisibleItems] = useState(initialVisibleItems);
  const [items, setItems] = useState(gamesData.slice(0, initialVisibleItems));
  const [hasMore, setHasMore] = useState(
    gamesData.length > initialVisibleItems
  );
  const [loading, setLoading] = useState(false);

  const fetchMoreData = () => {
    setLoading(true);

    setTimeout(() => {
      const newVisibleItems = visibleItems + lazyLoadItems;
      const newItems = gamesData.slice(0, newVisibleItems);

      setVisibleItems(newVisibleItems);
      setItems(newItems);
      setLoading(false);
      setHasMore(gamesData.length > newVisibleItems);
    }, 1500);
  };

  const handleButtonClick = () => {
    fetchMoreData();
  };

  return (
    <div>
      {title && (
        <Typography size={30} className="text-black-900">
          {title}
        </Typography>
      )}
      <div className="grid grid-cols-12 mt-5 md:gap-8 gap-y-4 md:gap-x-8 gap-x-0 md:mt-10">
        {Boolean(items?.length) &&
          items.map(
            (data, index) =>
              data?.img && (
                <div
                  className="col-span-12 md:col-span-4 xl:col-span-3"
                  key={title}>
                  <Link href={`${data?.path}`}>
                    <div className="h-[180px] relative rounded-[8px] overflow-hidden">
                      <Image
                        src={data?.img}
                        alt={title}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  </Link>
                </div>
              )
          )}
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
    </div>
  );
}
