import { OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import Specialization from "./Specialization";

export default async function Partners() {
  const { body } = await getData();
  const { ourSuccessStory } = body ?? {};
  return (
    <div>
      <Banner />
      <Specialization />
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
