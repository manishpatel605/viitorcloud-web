import { getData } from "@/utils/useServer";

async function TechnologyServices() {
  const data = await getData();
  const {
    body: { ourCustomer },
  } = data;
  return <></>;
}

export default TechnologyServices;
