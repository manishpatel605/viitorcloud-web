import {
  BrandingSection,
  MainPagesBanner,
  PageSectionNavbar,
} from "@/components";
import FooterMenu from "@/components/FooterMenu";
import { footerData } from "@/data/common/footer";
import { getData } from "@/utils/useServer";
import Banner from "../HomePage/Banner";
import Arise from "./Arise/Arise";
import CoreValues from "./CoreValues";
import LeaderShip from "./LeaderShip";
import OurBrand from "./OurBrand";
import OurMissionAndVision from "./OurMissionAndVision";
import OverView from "./OverView";
import RecognizedLeader from "./RecognizedLeader";

export default async function AboutUs() {
  const data = await getData();
  const { body } = data;
  const { pageHeader, partners, leaderShip, hero } = body ?? {};
  const { socialLink, footerPagesLink } = footerData;
  return (
    <>
      {/* <Banner titleSize={64} /> */}
      <MainPagesBanner hero={hero} />
      <PageSectionNavbar data={pageHeader}>
        <FooterMenu
          footerPagesLink={footerPagesLink}
          socialLink={socialLink}
          hideFooterText={true}
        />
      </PageSectionNavbar>
      <OverView />
      <OurBrand id="brand" />
      <OurMissionAndVision id="vision" />
      <RecognizedLeader id="recognitions" />
      <CoreValues id="coreValues" />
      <LeaderShip id="leadership" leaderShip={leaderShip} />
      <Arise id="csr" />
      <BrandingSection id="partners" data={partners} />
    </>
  );
}
