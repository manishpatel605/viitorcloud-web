import { Typography } from "@/packages/core";
import findIcons from "@/utils/icons";
import Link from "next/link";
async function ContactDetail({ data }) {
  const { title, description, pathName, path, icon } = data;
  const svgIcon = findIcons(icon);
  return (
    <>
      {title && (
        <Typography size={24} className="text-black-900">
          {title}
        </Typography>
      )}
      {description && (
        <Typography size={18} className="text-black-700 my-3 lg:my-5">
          {description}
        </Typography>
      )}
      {path && pathName && (
        <Link href={`mailto: ${path}`} passHref legacyBehavior target="_blank">
          <a
            aria-label={pathName}
            target="_blank"
            className="my-1 hover:text-verdigris-900 flex items-center mt-auto underline"
          >
            {svgIcon}
            <Typography
              size={20}
              className="text-black-900 ml-3 hover:text-verdigris-900"
            >
              {pathName}
            </Typography>
          </a>
        </Link>
      )}
    </>
  );
}
export default ContactDetail;
