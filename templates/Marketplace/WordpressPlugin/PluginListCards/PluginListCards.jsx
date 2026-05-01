// ... (other imports)
"use client";

import { Button, Typography } from "@/packages/core";
import Image from "next/image";
import { useEffect, useState } from "react";
import PluginCard from "./PluginCard";
import { IMAGE_URL } from "@/config";

function PluginListCards({ pluginList, title, button }) {
  const initialVisibleItems = 9;
  const lazyLoadItems = 6;
  const [visibleItems, setVisibleItems] = useState(initialVisibleItems);
  const [items, setItems] = useState(pluginList.slice(0, initialVisibleItems));
  const [hasMore, setHasMore] = useState(
    pluginList.length > initialVisibleItems
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setHasMore(pluginList.length > visibleItems);
  }, [visibleItems, pluginList.length]);

  const fetchMoreData = () => {
    setLoading(true);

    setTimeout(() => {
      const newVisibleItems = visibleItems + lazyLoadItems;
      const newItems = pluginList.slice(0, newVisibleItems);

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

      <div className="grid grid-cols-12 mt-5 md:gap-8 gap-y-4 md:gap-x-8 gap-x-0 md:mt-10">
        {Boolean(items?.length) &&
          items.map((data, index) => (
            <div
              className="flex flex-col col-span-12 md:col-span-6 lg:col-span-4"
              key={index}>
              <PluginCard pluginDetail={data} />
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

export default PluginListCards;
