import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";
import GamesCardList from "./GamesCardList";
async function Games() {
  const { body } = await getData();
  const { title, button, gamesData } = body?.games ?? {};
  return (
    <Section className="py-10 md:py-20" id="games">
      <div className="container">
        <GamesCardList title={title} button={button} gamesData={gamesData} />
      </div>
    </Section>
  );
}
export default Games;
