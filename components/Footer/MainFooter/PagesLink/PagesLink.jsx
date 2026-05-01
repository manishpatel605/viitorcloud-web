import Link from "next/link";

function PagesLink({ pages }) {
  const { name, path, pagesLink } = pages;

  return (
    <div className="inline-flex flex-col w-auto mb-3 md:mb-10 md:w-1/2 md:flex md:w-full">
      <Link
        href={path}
        className="px-1 mb-0 font-light text-grey-500 md:mb-4 xl:leading-30 md:px-0 text-body7 md:text-body5"
      >
        {name}
      </Link>
      <div className="flex flex-col hidden px-2 break-words md:px-0 md:flex">
        {pagesLink?.map((link, index) => {
          return (
            <Link
              href={`${link?.path}`}
              legacyBehavior
              key={index}
              target="_blank"
            >
              <a
                className="font-light capitalize break-words cursor-pointer max-w-fit xl:inline-flex w-max text-grey-100 text-body8 md:text-body6 xl:leading-40 hover:text-white "
                target={
                  link?.path?.includes("https://viitorcloud.com/")
                    ? "_self"
                    : "_blank"
                }
              >
                {link.name}
              </a>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default PagesLink;
