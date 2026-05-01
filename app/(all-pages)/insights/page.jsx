import { InsightsTemplate } from "@/templates";
import { getData } from "@/utils/useServer";
import React from "react";
import getMetadata from "@/utils/getMetadata";

export default function Insights() {
  return <InsightsTemplate />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
