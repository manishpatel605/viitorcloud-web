import Animation from "@/components/Animation";
import { getImageSrc } from "@/utils";
import Image from "next/image";
import React from "react";

function imageBlock({ data }) {
  return (
    <div className="w-full h-full rounded-[8px] overflow-hidden animate-op">
      <Image
        unoptimized
        src={getImageSrc(data?.img)}
        fill
        className="object-cover"
        alt={data?.title}
      />
    </div>
  );
}

export default imageBlock;
