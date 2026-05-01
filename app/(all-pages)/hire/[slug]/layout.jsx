import { getData } from "@/utils/useServer";
import dynamic from "next/dynamic";

const DynamicFaqSchema = dynamic(() => import("@/components/FaqSchema"));

async function DashboardLayout({ children }) {
  const data = await getData();
  const { body } = data;
  return (
    <>
      {children}
      {/* {Boolean(process && process.env.NODE_ENV === "production") && (
        <DynamicFaqSchema body={body} />
      )} */}
    </>
  );
}

export default DashboardLayout;
