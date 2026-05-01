import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import TechnologyServices from "../HomePage/TechnologyServices";

async function ThankYou() {
  return (
    <>
      <Banner />
      <TechnologyServices />
    </>
  );
}

export default ThankYou;
