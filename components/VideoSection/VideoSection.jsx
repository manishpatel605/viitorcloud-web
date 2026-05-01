import { Video } from "@/components";
import { Section } from "@/packages/core";
import React from "react";

function VideoSection({ id, videoPath }) {
  return (
    <Section id={id} className="bg-black-900">
      <div className="container">
        <Video url={`${videoPath}`} autoplay={false} controls={true}></Video>
      </div>
    </Section>
  );
}

export default VideoSection;
