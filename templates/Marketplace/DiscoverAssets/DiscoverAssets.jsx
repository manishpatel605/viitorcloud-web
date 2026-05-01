import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";
import AssetsCardList from "./AssetsCardList";

async function DiscoverAssets() {
  const { body } = await getData();
  const { title, button, assetList } = body?.assets ?? {};

  return (
    <Section className="pt-10 md:pt-20" id="assets">
      <div className="container">
        <AssetsCardList
          title={title}
          button={button}
          assetList={assetList}
          star={body?.star}
        />
      </div>
    </Section>
  );
}

export default DiscoverAssets;
