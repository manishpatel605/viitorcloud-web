import Link from "next/link";

function PagesLink({ pages }) {
  const { name, path, pagesLink } = pages;

  return (
    <div className="mb-3 md:mb-10 inline-flex flex-col w-auto md:w-1/2 md:flex md:w-full">
      <Link
        href={path}
        className="text-grey-500 mb-0 md:mb-4 xl:leading-30 md:px-0 px-1 font-light text-body7 md:text-body5">
        {name}
      </Link>
      <div className="flex flex-col md:px-0 px-2 break-words hidden md:flex">
        {pagesLink?.map((link, index) => {
          return (
            <Link
              href={`${link?.path}`}
              legacyBehavior
              key={index}
              target="_blank">
              <a
                className="font-light max-w-fit xl:inline-flex break-words cursor-pointer w-max text-grey-100 text-body8 md:text-body6 xl:leading-40 hover:text-white "
                target={
                  link?.path?.includes("https://viitorcloud.com/")
                    ? "_self"
                    : "_blank"
                }>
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
