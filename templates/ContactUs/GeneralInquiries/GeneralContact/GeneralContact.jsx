import { Typography } from "@/packages/core";
import Link from "next/link";
async function GeneralContact({ data }) {
  const { pathName, link, name, type } = data;
  return (
    <>
      {link && pathName && (
        <Link href={`${type}:${link}`}>
          <Typography
            size={22}
            className="text-indigo-900 break-words hover:text-verdigris-900">
            {pathName}
          </Typography>
        </Link>
      )}
      {name && (
        <Typography size={20} className="mt-2 text-black-700 lg:mt-4">
          {name}
        </Typography>
      )}
    </>
  );
}
export default GeneralContact;
