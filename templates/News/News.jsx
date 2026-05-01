import { OurSuccessStory } from "@/components";
import { getData } from "@/utils/useServer";
import Banner from "../ContactUs/Banner";
import Details from "./Details";
import KeyPoints from "./KeyPoints";

export default async function News() {
  const { body } = await getData();
  const { ourSuccessStory, keyPoints } = body ?? {};
  return (
    <div>
      <Banner
        breadcrumb={false}
        titleSize={40}
        sectionHeight="min-h-[100vh] md:min-h-[580px] md:h-[580px]"
      />
      {keyPoints && <KeyPoints keyPoints={keyPoints} />}
      <Details />
      {ourSuccessStory && (
        <div className="bg-grey-100/40">
          <OurSuccessStory
            data={ourSuccessStory}
            titleClass="text-black-900"
            descriptionClass="text-black-600"
          />
        </div>
      )}
    </div>
  );
}
