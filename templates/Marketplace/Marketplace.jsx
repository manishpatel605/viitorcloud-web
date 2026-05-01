import { Footer, NewsLetter, PageSectionNavbar } from "@/components";
import { footerData } from "@/data/common/footer";
import { getData } from "@/utils/useServer";

import DiscoverAssets from "./DiscoverAssets";
import Filters from "./Filters";
import Games from "./Games";
import OpenSource from "./OpenSource";
import PluginSlider from "./PluginSlider";
import UnityAssets from "./UnityAssets";
import WordpressPlugin from "./WordpressPlugin";
import Banner from "../ContactUs/Banner";

async function Marketplace() {
  const data = await getData();
  const { body } = data;
  const { pageHeader } = body ?? {};
  const { socialLink, footerPagesLink } = footerData;
  return (
    <>
      {/* <Banner />
      <PageSectionNavbar data={pageHeader}>
        <Footer
          footerPagesLink={footerPagesLink}
          socialLink={socialLink}
          hideFooterText={true}
        />
      </PageSectionNavbar>
      <section id="all"></section>
      <PluginSlider />
      <WordpressPlugin />
      <DiscoverAssets />
      <Filters />
      <UnityAssets />
      <OpenSource />
      <Games />
      <NewsLetter /> */}
    </>
  );
}
export default Marketplace;
