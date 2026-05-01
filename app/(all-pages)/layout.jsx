import { Footer, Navbar } from "@/components";
import PageLoader from "@/components/core/pageLoader";
import { getData } from "@/utils/useServer";
import dynamic from "next/dynamic";
import Script from "next/script";
import { Suspense } from "react";
const DynamicCommonScripts = dynamic(() =>
  import("@/components/CommonScripts")
);
const DynamicPageScript = dynamic(() => import("@/components/PageScript"));
const DynamicChatBox = dynamic(() => import("@/components/ChatBox"));
const DynamicFaqSchema = dynamic(() => import("@/components/FaqSchema"));
export default async function Layout({ children }) {
  const data = await getData();
  const { body } = data ?? {};
  return (
    <>
      <Navbar />
      {children}
      <Footer />
      {Boolean(
        process && process.env.NEXT_PUBLIC_CURRENT_ENVIRONMENT === "production"
      ) && (
        <>
          <DynamicPageScript body={body} />
          <DynamicCommonScripts />
          {(body?.faq ?? body?.faqData) && (
            <DynamicFaqSchema faq={body?.faq ?? body?.faqData ?? {}} />
          )}
          <Script
            id="gtagMain"
            src="https://www.googletagmanager.com/gtag/js?id=G-7JP3S7GTS4"
            strategy="beforeInteractive"
          />
          <Script
            id="gtagMain2"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: `
          window.dataLayer = window.dataLayer || [];   function gtag(){dataLayer.push(arguments);}   gtag('js', new Date());   gtag('config', 'G-7JP3S7GTS4');`,
            }}
          />
        </>
      )}
      <DynamicChatBox />
    </>
  );
}
