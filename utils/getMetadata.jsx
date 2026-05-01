import { IMAGE_URL } from "@/config";

export default async function getMetadata(head) {
  const isProduction =
    process.env.NEXT_PUBLIC_CURRENT_ENVIRONMENT === "production";
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL),
    title: head?.title,
    description: head?.content,
    alternates: {
      canonical: head?.canonicalLink,
    },
    keywords: [head?.keywords || ""],
    robots: {
      index: isProduction,
      follow: isProduction,
      googleBot: {
        index: isProduction,
        follow: isProduction,
        noimageindex: isProduction,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: `${head?.ogTitle}`,
      description: `${head?.ogDescription}`,
      url: `${head?.ogUrl}`,
      siteName: "ViitorCloud",
      images: [
        {
          url: `${IMAGE_URL}/images/header/favicon.ico`,
        },
      ],
    },
    twitter: {
      card: `${head?.twitterCard}`,
      title: `${head?.twitterTitle}`,
      description: `${head?.twitterDescription}`,
      images: [`${IMAGE_URL}/images/header/favicon.ico`],
    },
  };
}
