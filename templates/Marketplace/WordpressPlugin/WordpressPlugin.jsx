import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";
import PluginListCards from "./PluginListCards";

async function WordpressPlugin() {
  const { body } = await getData();
  const { title, button, pluginList } = body?.plugins ?? {};
  return (
    <Section className="pt-10 md:pt-20" id="wordpress-plugin">
      <div className="container">
        <PluginListCards
          pluginList={pluginList}
          title={title}
          button={button}
        />
      </div>
    </Section>
  );
}

export default WordpressPlugin;
