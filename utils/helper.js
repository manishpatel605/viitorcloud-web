import { IMAGE_URL } from "@/config";

export const sortByCountryName = (a, b) => {
  const nameA = a?.name?.common.toLowerCase();
  const nameB = b?.name?.common.toLowerCase();
  if (nameA < nameB) return -1;
  if (nameA > nameB) return 1;
  return 0;
};

export const getImageSrc = (img) => {
  return img?.startsWith("https://") ? img : `${IMAGE_URL}${img}`;
};
