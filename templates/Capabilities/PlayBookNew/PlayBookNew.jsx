"use client";

import useGetCurrentBlock from "@/hooks/useGetCurrentBlock";
import { Section, Typography } from "@/packages/core";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import ResponsiveStoryCards from "./ResponsiveStoryCards";
import StoryCards from "./StoryCards";
import Animation from "@/components/Animation";
import ImageBlock from "./ImageBlock";

function PlayBookNew({ id, wrapperClass, vittorcloudPlayBook }) {
  const { title, description, storyCards } = vittorcloudPlayBook ?? {};
  const { currentIndex } = useGetCurrentBlock();
  const selectedIndex = Math.min(currentIndex, storyCards.length - 1);
  return (
    <Section id={id} className={`${wrapperClass}`}>
      <div className="container">
        {title && (
          <Typography
            className="mb-4 text-black-900 xl:mb-10 md:mb-6"
            as="h2"
            size={54}>
            {title}
          </Typography>
        )}
        {description && (
          <Typography size={20} className="mb-8 md:mb-15">
            {description}
          </Typography>
        )}
        <div className="hidden playbook lg:block">
          <div className="flex w-full gap-8">
            <div className="xl:w-[calc(50%_-_75px)] md:w-[calc(50%_-_50px)] sticky top-[250px] h-[322px]">
              {storyCards?.map((data, index) => {
                return (
                  index === selectedIndex && (
                    <ImageBlock key={index} data={data} />
                  )
                );
              })}
            </div>
            <div className="xl:w-[calc(50%_-_75px)] md:w-[calc(50%_-_50px)] relative">
              {storyCards?.map((slide, index) => (
                <StoryCards
                  selectedIndex={selectedIndex}
                  key={index}
                  data={slide}
                  panel={index + 1}
                  index={index}
                  lastIndex={storyCards.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="block lg:hidden">
          {storyCards?.map((slide, index) => (
            <div key={index} className={`w-full h-full flex justify-center`}>
              <ResponsiveStoryCards
                lastIndex={storyCards.length - 1}
                data={slide}
                panel={index + 1}
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default PlayBookNew;
