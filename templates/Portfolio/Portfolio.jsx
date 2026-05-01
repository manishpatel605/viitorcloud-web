import React from "react";
import Banner from "../ContactUs/Banner";
import WinningDigital from "./WinningDigital";
import { getData } from "@/utils/useServer";

async function Portfolio() {
  const { body } = await getData();
  const { title, storyCards, filterTab } = body?.winningDigital ?? {};
  return (
    <>
      <Banner />
      <WinningDigital
        title={title}
        storyCards={storyCards}
        filterTab={filterTab}
      />
    </>
  );
}

export default Portfolio;
