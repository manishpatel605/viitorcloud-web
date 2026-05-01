import { NewsLetter, OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import Details from "./Details";

export default async function News() {
  const { body } = await getData();
  const { ourSuccessStory } = body ?? {};
  return (
    <div>
      <Banner breadcrumb={false} />
      <Details />
      <div className="bg-grey-100/40">
        <OurSuccessStory data={ourSuccessStory} />
      </div>
      <NewsLetter />
    </div>
  );
}
