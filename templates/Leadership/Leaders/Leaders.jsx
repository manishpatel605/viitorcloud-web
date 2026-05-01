import { Section } from "@/packages/core";
import { getData } from "@/utils/useServer";
import LeaderCard from "./LeaderCard";

async function Leaders() {
  const { body } = await getData();
  const { leaderCard } = body?.leaders ?? {};
  return (
    <Section className="bg-grey-100/40">
      <div className="container">
        {Boolean(leaderCard?.length) && (
          <div className="grid grid-cols-12 gap-4 xl:gap-8">
            {leaderCard?.map((data, index) => (
              <div
                className="col-span-12 md:col-span-6 lg:col-span-4"
                key={data?.title}>
                <LeaderCard cardData={data} />
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

export default Leaders;
