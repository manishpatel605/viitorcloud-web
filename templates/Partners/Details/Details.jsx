import { OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../../ContactUs/Banner";
import Expertise from "../Expertise";
import Helping from "../Helping";
import Technologies from "../Technologies";

export default async function Details() {
  const data = await getData();
  const { body } = data;
  const { ourSuccessStory } = body ?? {};
  return (
    <div>
      <Banner />
      <Helping />
      <Expertise />
      <Technologies />
      <div className="bg-grey-100/40">
        <OurSuccessStory
          data={ourSuccessStory}
          titleClass="text-black-900 group-hover:text-indigo-900 transition-colors duration-300"
          titleSize={22}
          descriptionClass="text-black-600 group-hover:text-black-900 transition-colors duration-300"
          descriptionSize={18}
        />
      </div>
    </div>
  );
}
