import { PartnersDetails } from "@/templates";
import getMetadata from "@/utils/getMetadata";
import getPageSlugs from "@/utils/getPageSlugs";
import { getData } from "@/utils/useServer";
import React from "react";

export async function generateStaticParams() {
  const slugs = await getPageSlugs("./data/partners");
  return slugs;
}

export default function PartnersDetailsPage() {
  return <PartnersDetails />;
}

export async function generateMetadata() {
  const data = await getData();
  const { head } = data;
  return getMetadata(head);
}
