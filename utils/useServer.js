import { SERVER_URL } from "@/config";
import {
  capabilitiesPageData,
  caseStudiesPageData,
  industrySolutionsPageData,
  outSourcePageData,
  partnersPageData,
  povPageData,
  reportPageData,
  servicePageData,
  solutionsPageData,
  technologiesPageData,
} from "@/data/common/PageData";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import "server-only";
import fetcher from "./fetcher";

function slugFind(slug) {
  const inServicePage = servicePageData.includes(slug.toLocaleLowerCase());
  const inPartners = partnersPageData.includes(slug.toLocaleLowerCase());
  const inCapabilities = capabilitiesPageData.includes(
    slug.toLocaleLowerCase()
  );
  const inIndustry = industrySolutionsPageData.includes(
    slug.toLocaleLowerCase()
  );
  const inSolutions = solutionsPageData.includes(slug.toLocaleLowerCase());
  const inReport = reportPageData.includes(slug.toLocaleLowerCase());
  const inCaseStudies = caseStudiesPageData.includes(slug.toLocaleLowerCase());
  const inPov = povPageData.includes(slug.toLocaleLowerCase());
  const inTechnologies = technologiesPageData.includes(
    slug.toLocaleLowerCase()
  );
  const inProd = !slug.includes(",");
  const isCommonPage = [
    "technologies",
    "about-us",
    "laracon-eu",
    "services",
    "current-openings",
    "case-studies",
    "technology-services",
    "contact-us",
    "insights",
    "capabilities",
    "marketplace",
    "partners",
    "news",
    "report",
    "press-release",
    "industries",
    "terms-of-use",
    "privacy-policy",
    "cookie-policy",
    "legal-declaration",
    "sitemap",
    "leadership",
    "solutions",
    "csr",
    "thank-you",
    "portfolio",
    "hire",
    "services",
    "onboard-managed-impact-teams",
  ].includes(slug);
  switch (true) {
    case !inProd || isCommonPage:
      return slug;
    case inServicePage:
      return "services," + slug;
    case inCapabilities:
      return "capabilities," + slug;
    case inIndustry:
      return "industries," + slug;
    case inPartners:
      return "partners," + slug;
    case inSolutions:
      return "solutions," + slug;
    case inReport:
      return "report," + slug;
    case inCaseStudies:
      return "case-studies," + slug;
    case inPov:
      return "pov," + slug;
    case inTechnologies:
      return "technologies," + slug;
    default:
      return "hire," + slug.replace("hire-", "");
  }
}
function outSourceSlugFind(slug) {
  const slugMain = outSourcePageData?.find(({ source }) => source === slug);
  return slugMain?.destination;
}

export const getData = cache(async () => {
  const headersList = headers();
  const pathname = headersList.get("x-pathname") || "";
  const slug = pathname.replace("/", "").replaceAll("/", ",");
  let res;
  try {
    if (!slug) {
      res = await fetcher({ request: `${SERVER_URL}/api/home` });
    } else if (slug.includes("outsource-")) {
      res = await fetcher({
        request: `${SERVER_URL}/api/${outSourceSlugFind(slug)}`,
      });
    } else {
      res = await fetcher({ request: `${SERVER_URL}/api/${slugFind(slug)}` });
    }
    return JSON.parse(res);
  } catch (error) {
    notFound();
  }
});
