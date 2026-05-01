import { GTM_ID } from "@/config";
import { GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";

export default function CommonScripts() {
  return (
    <>
      {/* <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-KK732BM"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}></iframe>
      </noscript> */}
      <GoogleTagManager gtmId={GTM_ID} />
      <Script
        id="common-web-script"
        strategy="afterInteractive"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: `{
            "@context": "https://schema.org/",
            "@type": "WebSite",
            "@id": "#website",
            "url": "https://viitorcloud.com/",
            "name": "ViitorCloud Technologies",
            "potentialAction": {
                "@type": "SearchAction",
                "target": "https://viitorcloud.com/?s={search_term_string}",
                "query-input": "required name=search_term_string"
            }
        }`,
        }}
      />
      <Script
        id="web-script"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `{
            "@context": "http://schema.org",
            "@graph": [{
                "@id": "https://viitorcloud.com/",
                "@type": "Organization",
                "name": "ViitorCloud Technologies",
                "url": "https://viitorcloud.com/",
                "logo": "/images/v-brand.svg",
                "sameAs": ["https://www.facebook.com/ViitorCloud/", "https://twitter.com/viitorcloud", "https://www.linkedin.com/company/viitorcloud", "https://in.pinterest.com/ViitorCloud/", "https://www.instagram.com/viitorcloud/"]
            }, {
                "@type": "ProfessionalService",
                "parentOrganization": {
                    "name": "ViitorCloud Technologies"
                },
                "name": "ViitorCloud Technologies USA",
                "image": "/images/v-brand.svg",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "13873 Park Center Road, Suite#155-1",
                    "addressLocality": "Herndon",
                    "addressRegion": "Virginia",
                    "postalCode": "20171",
                    "telephone": "+91 8488964723"
                },
                "openingHoursSpecification": [{
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    "opens": "09:00",
                    "closes": "21:00"
                }],
                "priceRange": "$"
            }, {
                "@type": "ProfessionalService",
                "parentOrganization": {
                    "name": "ViitorCloud Technologies"
                },
                "name": "ViitorCloud Technologies India",
                "image": "/images/v-brand.svg",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "303, Avdhesh House,Opposite Gurudwara, Bodakdev",
                    "addressLocality": "Ahmedabad",
                    "addressRegion": "Gujarat",
                    "postalCode": "380054",
                    "telephone": "+91-8488964723"
                },
                "openingHoursSpecification": [{
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    "opens": "09:00",
                    "closes": "21:00"
                }],
                "priceRange": "$"
            }, {
                "@type": "ProfessionalService",
                "parentOrganization": {
                    "name": "ViitorCloud Technologies"
                },
                "name": "ViitorCloud Technologies Mauritius",
                "image": "/images/v-brand.svg",
                "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "La Trobe Building, Old Post Office Road, Quartier Général",
                    "addressLocality": "St Pierre",
                    "addressRegion": "Mauritius",
                    "postalCode": "81406",
                    "telephone": "+91-8488964723"
                },
                "openingHoursSpecification": [{
                    "@type": "OpeningHoursSpecification",
                    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    "opens": "09:00",
                    "closes": "21:00"
                }],
                "priceRange": "$"
            }]
        }`,
        }}
      />

      {/* {Boolean(process && process.env.NODE_ENV === "production") && (
        <Script
          id="gtag-base"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer', '${GTM_ID}');
          `,
          }}
        />
      )} */}
    </>
  );
}
