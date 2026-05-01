import { Section, Typography } from "@/packages/core";
import { getData } from "@/utils/useServer";
import React from "react";

async function MuseumOfArt() {
  const data = await getData();
  const {
    body: {
      museumOfArt: { title, subTitle, description },
    },
  } = data;
  return (
    <Section id="empowering">
      <div className="container">
        <Typography className="font-light mb-4 text-black-800">
          {subTitle}
        </Typography>
        <Typography
          size={80}
          className="font-light mb-6 bg-gradient-to-r from-crayola-900 from-3% via-indigo-900 via-30% to-verdigris-900 to-70% bg-clip-text text-transparent">
          {title}
        </Typography>
        <Typography size={20} className="font-light mb-6 text-black-800">
          {description}
        </Typography>
      </div>
    </Section>
  );
}

export default MuseumOfArt;
