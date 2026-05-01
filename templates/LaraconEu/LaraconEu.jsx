import { getData } from "@/utils/useServer";
import Banner from "./Banner";
import Brands from "./Brands";
import LeaderShip from "./LeaderShip";
import Location from "./Location";
import NewContactSection from "../HomePage/NewContactSection";
import Innovation from "./Innovation";
import WhyChoose from "./WhyChoose";
import Products from "./Products";
import Capabilities from "./Capabilities";
import ReadyToGetStarted from "./ReadyToGetStarted";

export default async function LaraconEu() {
  const data = await getData();
  const { body } = data;
  const { hero, brands, contactBlock, leaderShip, innovation,readyToGetStarted } = body ?? {};
  return (
    <>
      <Banner hero={hero} />
      <Brands
        brands={brands}
        contactBlock={contactBlock}
        sectionWrapper="bg-grey-200"
      />
      <Innovation innovation={innovation} />
      <Capabilities />
      <WhyChoose />
      <ReadyToGetStarted
        imageSrc={readyToGetStarted?.background}
        buttonType="primaryFillWhite"
        isBtn
        chatWithUs={readyToGetStarted?.chatWithUs}
      />
      {/* <Products /> */}
      <LeaderShip id="leadership" leaderShip={leaderShip} />
      <Location />
      <NewContactSection sectionClass={"bg-white"} />
    </>
  );
}
