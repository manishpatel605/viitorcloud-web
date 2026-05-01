import { ArrowRight } from "@/icons";
import { Button, Typography } from "@/packages/core";
import Link from "next/link";
import InsightSubmenu from "../InsightSubmenu";
import { usePathname } from "next/navigation";
import { useVisible } from "@/context/VisibleContext";

const SUBMENU_TYPES = {
  INSIGHTS: "Insights",
  SUCCESS_STORIES: "Success Stories",
  CAPABILITIES: "Capabilities",
};

const SubmenuLink = ({ href, onClick, isActive, className, children }) => (
  <Link
    href={href ?? ""}
    onClick={onClick}
    className={`flex w-full items-start justify-between hover:text-indigo-800 ${
      isActive ? "text-indigo-800" : ""
    } ${className}`}
  >
    {children}
  </Link>
);

const CapabilitiesSubmenu = ({ menu, onNavbarLinkClick }) => {
  const pathname = usePathname();
  return (
    <div className="container flex flex-col justify-between md:flex-row">
      {menu?.map(({ menuLink, path, subItems }, index) => (
        <div
          key={index}
          className={`capabilities-column md:px-5 mr-2 md:mr-0 ${
            index === menu?.length - 1
              ? "border-r-none"
              : "border-r-none md:border-r border-r-grey-500/20"
          } w-full `}
        >
          <SubmenuLink
            href={path}
            onClick={onNavbarLinkClick}
            isActive={path === pathname}
            className="mb-6 group"
          >
            <Typography className="mb-0" size={20}>
              {menuLink}
            </Typography>
            <ArrowRight className="hidden w-5 mt-2 transition-transform md:block group-hover:translate-x-1 shrink-0" />
          </SubmenuLink>
          <div className="hidden md:block">
            {subItems?.length > 0 && (
              <ul className="space-y-4">
                {subItems.map((subItem, subIndex) => (
                  <li key={subIndex}>
                    <Typography size={16}>{subItem}</Typography>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const DefaultSubmenu = ({
  title,
  description,
  exploreLink,
  menu,
  isIndustries,
  onNavbarLinkClick,
}) => {
  const pathname = usePathname();
  return (
    <div className="container flex justify-between">
      <div
        className={`hidden xl:block ${
          isIndustries ? `xl:w-4/12` : `xl:w-7/12`
        }`}
      >
        <Typography
          className="mb-6 font-light xl:mb-10 md:mb-8"
          as="h2"
          size={54}
        >
          {title}
        </Typography>
        <Typography size={20} className="mb-10">
          {description}
        </Typography>
        <Link href={exploreLink ?? ""} passHref>
          <Button
            label="Explore more"
            endIcon={<ArrowRight className="w-5" />}
            intent="label"
            size="extraSmall"
            className="text-indigo-800 bg-transparent xl:text-body5 text-body7 md:px-0"
          />
        </Link>
      </div>
      <div
        className={`w-full mt-2 xl:mt-0 ${
          isIndustries ? `xl:w-8/12` : `xl:w-4/12`
        }`}
      >
        {Boolean(menu?.length) && (
          <ul className={`${isIndustries ? "flex flex-wrap" : ""}`}>
            {menu?.map(({ menuLink, path }, index) => (
              <li
                key={index}
                className={`${
                  isIndustries ? `xl:px-3 min-w-full xl:min-w-[50%]` : ""
                }`}
              >
                <SubmenuLink
                  href={path}
                  onClick={onNavbarLinkClick}
                  isActive={path === pathname}
                  className="mb-5"
                >
                  <Typography className="mb-0" size={20}>
                    {menuLink}
                  </Typography>
                  <ArrowRight className="lg-[26px] w-5 xl:block hidden shrink-0" />
                </SubmenuLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const StripeDecoration = () => (
  <div className="absolute bottom-0 left-0 hidden w-full grid-cols-4 xl:grid">
    <div className="h-1 bg-indigo-900"></div>
    <div className="h-1 bg-crayola-900"></div>
    <div className="h-1 bg-verdigris-900"></div>
    <div className="h-1 bg-indigo-800"></div>
  </div>
);

const getSubmenuComponent = (type, props) => {
  switch (type) {
    case SUBMENU_TYPES.INSIGHTS:
    case SUBMENU_TYPES.SUCCESS_STORIES:
      return <InsightSubmenu {...props} />;
    case SUBMENU_TYPES.CAPABILITIES:
      return <CapabilitiesSubmenu {...props} />;
    default:
      return <DefaultSubmenu {...props} />;
  }
};

const Submenu = ({
  item,
  setSubmenuOpen,
  onNavbarLinkClick,
  isVisibleStripe,
}) => {
  const { subMenu: { title, description, exploreLink, menu } = {} } = item;
  const { visible } = useVisible();
  const submenuType = item?.blog?.title || title;

  return (
    <div
      className={`submenu xl:fixed relative xl:p-15 px-3 md:px-5 bg-black-800 w-full xl:w-screen ${
        visible ? "top-full xl:top-[130px]" : "md:top-[80px] top-0"
      } right-0`}
    >
      <div className="w-full xl:w-[1218px] mx-auto">
        {getSubmenuComponent(submenuType, {
          item,
          setSubmenuOpen,
          menu,
          title,
          description,
          exploreLink,
          isIndustries: false,
          onNavbarLinkClick,
        })}
        <StripeDecoration />
      </div>
    </div>
  );
};

export default Submenu;
