import { footerData } from "@/data/common/footer";
import MainFooter from "./MainFooter";
import ScrollToTop from "./ScrollToTop/ScrollToTop";
function FooterMenu() {
  const { socialLink, footerPagesLink } = footerData;
  return (
    <footer className="relative top-0 -mt-[45px]">
      <ScrollToTop />
      <MainFooter footerPagesLink={footerPagesLink} socialLink={socialLink} />
      <div className="grid grid-cols-4">
        <div className="bg-indigo-900 h-1 "></div>
        <div className="bg-crayola-900 h-1"></div>
        <div className="bg-verdigris-900 h-1"></div>
        <div className="bg-indigo-800 h-1 "></div>
      </div>
    </footer>
  );
}

export default FooterMenu;
