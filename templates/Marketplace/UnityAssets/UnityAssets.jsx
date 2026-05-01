import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";
import UnityAssetsCardList from "./UnityAssetsCardList";

async function UnityAssets() {
  const { body } = await getData();
  const { title, button, assetList } = body?.unityAssets ?? {};

  return (
    <Section className="pt-10 md:pt-20" id="unity-assets">
      <div className="container">
        <UnityAssetsCardList
          title={title}
          button={button}
          assetList={assetList}
          star={body?.star}
        />
      </div>
    </Section>
  );
}

export default UnityAssets;
