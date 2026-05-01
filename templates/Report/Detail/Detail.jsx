import { OurSuccessStory } from "@/components";
import Banner from "@/templates/ContactUs/Banner";
import ConnectWithViitorcloud from "@/templates/HomePage/ConnectWithViitorcloud";
import { getData } from "@/utils/useServer";
import DetailPdf from "../DetailPdf";

export default async function Detail() {
  const data = await getData();
  const { body } = data;
  const { ourSuccessStory } = body ?? {};

  return (
    <div>
      <Banner
        breadcrumb={false}
        titleSize={40}
        bannerWrapper="responsive-shadow"
      />
      <DetailPdf />
      <div className="bg-grey-100/40">
        <OurSuccessStory
          sectionClass="bg-white"
          titleSize={22}
          descriptionClass="text-black-600"
          descriptionSize={18}
          data={ourSuccessStory}
        />
      </div>
      <ConnectWithViitorcloud />
    </div>
  );
}
