import React from "react";

export default function BannerVideo({
  url = "/video/impact-teams.mp4",
  autoplay = true,
  muted = true,
  controls = false,
  width = "100%",
  height = "100%",
  className,
}) {
  return (
    <video
      playsInline
      preload="auto"
      autoPlay={autoplay}
      muted={muted}
      controls={controls}
      loop
      width={width}
      height={height}
      className={className}
    >
      <source src={url} type="video/webm" />
      <source src={url} type="video/ogg" />
      <source src={url} type="video/mp4" />
    </video>
  );
}
