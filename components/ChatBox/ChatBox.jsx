import Script from "next/script";
import React from "react";

function ChatBox() {
  return (
    <>
      <Script
        id="zsiqchat"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `var $zoho = $zoho || {};
          $zoho.salesiq = $zoho.salesiq || {
            widgetcode:
              "siq7615089bb0ec4be93117e1120fb63f5d729796ed362b6932417c5aa2616833c3",
            values: {},
            ready: function () {},
          };
          var d = document;
          s = d.createElement("script");
          s.type = "text/javascript";
          s.id = "zsiqchat";
          s.defer = true;
          s.src = "https://salesiq.zohopublic.in/widget";
          t = d.getElementsByTagName("script")[0];
          t.parentNode.insertBefore(s, t);
          `,
        }}
      />
      <Script
        strategy="lazyOnload"
        id="cookie"
        src="https://cdn-in.pagesense.io/js/viitorcloudtechnologiespvtltd/e1842d530a974108b0ccd1617251dbb4.js"
      />
      {/* <Script
        id="no-index"
        dangerouslySetInnerHTML={{
          __html: `if(location.hostname.indexOf("staging.viitorcloud.co") !== -1) {
            document.write('<meta name="robots" content="noindex , nofollow ">');
          }
          `,
        }}
      /> */}
    </>
  );
}

export default ChatBox;
