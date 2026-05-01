import React from "react";
import Banner from "../ContactUs/Banner";
import TechnologyWrapper from "./TechnologyWrapper";
import { getData } from "@/utils/useServer";
import NewContactSection from "../HomePage/NewContactSection";

async function MainPage() {
  const data = await getData();
  const { body } = data;
  const {} = body ?? {};
  return (
    <>
      <Banner />
      <TechnologyWrapper />
      <NewContactSection sectionClass={"bg-white"} />
    </>
  );
}

export default MainPage;
