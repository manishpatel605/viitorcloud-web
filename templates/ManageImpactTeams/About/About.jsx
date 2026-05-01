import { Typography } from "@/packages/core";

export default function About({ about }) {
  return (
    <section className="section xl:py-20 py-10 overflow-hidden bg-white">
      <div className="container">
        <Typography size={24} className="text-center max-w-[1288px] mx-auto">
          <span className="block w-full">{about?.description}</span>
          <span className="block w-full">{about?.author}</span>
        </Typography>
      </div>
    </section>
  );
}
