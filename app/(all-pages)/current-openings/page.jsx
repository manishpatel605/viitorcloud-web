import { CareerTemplate } from "@/templates";
import getMetadata from "@/utils/getMetadata";
import { getData } from "@/utils/useServer";
import React from "react";

export default function Career() {
  return <CareerTemplate />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
