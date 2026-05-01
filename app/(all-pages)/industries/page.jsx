import { IndustrySolution } from "@/templates";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";
import React from "react";
export default function IndustrySolutionPage() {
  return <IndustrySolution />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
