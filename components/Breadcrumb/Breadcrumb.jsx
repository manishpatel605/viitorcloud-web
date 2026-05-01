"use client";
import { SliderArrow } from "@/icons";
import { Typography } from "@/packages/core";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Breadcrumb() {
  const pathname = usePathname();
  const pathNames = pathname.split("/").filter((path) => path);

  if (pathNames?.length !== 1) {
    return (
      <div className="flex">
        <Typography as="span" size={18} className="inline-flex items-center">
          <Link href={`/`} className="text-indigo-800">
            Home
          </Link>
          <Typography as="span" size={18} className=" text-grey-500">
            <SliderArrow className="w-3 h-3 mx-2" />
          </Typography>
        </Typography>

        {pathNames.map((path, index) => {
          return (
            <Typography
              as="span"
              size={18}
              key={index}
              className="inline-flex items-center"
            >
              {index === pathNames.length - 1 ? (
                <Typography
                  as="span"
                  size={18}
                  className="capitalize text-grey-100"
                >
                  {path
                    .replace(/-/g, " ") // Replace hyphens with spaces
                    .replace(
                      /\b(?:crm|kpmg sfdb|mbct|cscl|lcfs|jni|sbm|avms)\b/gi,
                      (match) => match.toUpperCase()
                    ) // Ensure always uppercase
                    .replace(/^\w/, (char) => char.toUpperCase())}
                </Typography>
              ) : (
                <Link href={`/${path}`} className="text-indigo-800">
                  {path
                    .replace(/-/g, " ")
                    .replace(/^\w/, (char) => char.toUpperCase())}
                </Link>
              )}
              {index < pathNames.length - 1 && (
                <Typography as="span" size={18} className=" text-grey-500">
                  <SliderArrow className="w-3 h-3 mx-2" />
                </Typography>
              )}
            </Typography>
          );
        })}
      </div>
    );
  } else
    return (
      <div className="flex">
        <Typography as="span" size={18} className="inline-flex items-center">
          <Link href={`/`} className="text-indigo-800">
            Home
          </Link>
          <Typography as="span" size={18} className=" text-grey-500">
            <SliderArrow className="w-3 h-3 mx-2" />
          </Typography>
        </Typography>

        {pathNames.map((path, index) => {
          return (
            <Typography
              as="span"
              size={18}
              key={index}
              className="inline-flex items-center"
            >
              {index === pathNames.length - 1 ? (
                <Typography
                  as="span"
                  size={18}
                  className="capitalize text-grey-500"
                >
                  {path
                    .replace(/-/g, " ") // Replace hyphens with spaces
                    .replace(/\b(?:csr)\b/gi, (match) => match.toUpperCase()) // Ensure always uppercase
                    .replace(/^\w/, (char) => char.toUpperCase())}
                </Typography>
              ) : (
                <Link href={`/${path}`} className="text-indigo-800">
                  {path
                    .replace(/-/g, " ")
                    .replace(/^\w/, (char) => char.toUpperCase())}
                </Link>
              )}
              {index < pathNames.length - 1 && (
                <Typography as="span" size={18} className=" text-grey-500">
                  <SliderArrow className="w-3 h-3 mx-2" />
                </Typography>
              )}
            </Typography>
          );
        })}
      </div>
    );
}

export default Breadcrumb;
