import { Animation } from "@/components";
import { Typography } from "@/packages/core";

async function TermsContent() {
  return (
    <div>
      <div id="what-cookies">
        <Typography size={30} className="mb-4 font-light">
          What are cookies and how do they function?
        </Typography>

        <Typography size={18} className="mb-4 text-black-700">
          Cookies are small text files that websites send to your computer or
          mobile device when you visit them. These files store data that allows
          websites to recognize your device and remember certain information.
        </Typography>

        <Typography size={18} className="text-black-700">
          Please note that we may use cookies and similar technologies on your
          device to collect the following information :
        </Typography>

        <ul>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Your unique device identifier
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              The IP address of your mobile device
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Details about your device&apos;s operating system
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Information about your mobile carrier
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Location information (where permitted by applicable law)
            </Typography>
          </li>
        </ul>

        <Typography size={18} className="mb-4">
          There are two main types of cookies:
        </Typography>

        <div className="pl-10 my-5 md:my-10">
          <Typography size={18} className="mb-4 text-black-700 ">
            <span className="font-medium text-black-900">
              First-party cookies:
            </span>{" "}
            These are set by the website you are currently visiting, and they
            help improve your interaction with that specific site.
          </Typography>

          <Typography size={18} className="text-black-700 ">
            <span className="font-medium text-black-900">
              Third-party cookies:
            </span>{" "}
            These are set by domains other than the one you&apos;re visiting.
            They are often used for tracking and advertising purposes.
          </Typography>
        </div>

        <Typography size={18} className="text-black-700">
          It&apos;s important to note that you can manage and control cookies
          through your browser settings, allowing you to customize your online
          privacy preferences.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="similar-technologies">
        <Typography size={30} className="mb-4 font-light ">
          What is the purpose of using cookies and similar technologies?
        </Typography>

        <Typography size={18} className="mb-4">
          Cookies and similar technologies serve various functions aimed at
          enhancing your online experience. They perform a range of tasks,
          including:
        </Typography>

        <ul>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              <span className="text-black-900">
                Efficient Page Navigation:{" "}
              </span>
              They help you navigate between web pages smoothly, making your
              online interactions more convenient.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              <span className="text-black-900">Preference Storage: </span> They
              remember your preferences, ensuring that your settings and choices
              are saved for future visits.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              <span className="text-black-900">
                Enhancing User Experience:{" "}
              </span>{" "}
              They contribute to an improved overall user experience on
              websites.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              <span className="text-black-900">Personalized Advertising: </span>{" "}
              They can tailor the advertisements you encounter online to align
              with your interests and preferences.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              <span className="text-black-900">Website Analysis: </span>{" "}
              Analytics cookies assist us in assessing the usage of our websites
              and online content, enabling us to improve our offerings.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              <span className="text-black-900">Social Media Integration: </span>{" "}
              They facilitate and track interactions with social media on our
              websites, such as links to social media sites and like buttons.
            </Typography>
          </li>
        </ul>

        <Typography size={18} className="text-black-700">
          In summary, cookies and similar technologies play a crucial role in
          enhancing usability, personalization, and the relevance of content
          during your online journeys.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="utilized-types-of-cookies">
        <Typography size={30} className="mb-4 font-light">
          What types of cookies are utilized on ViitorCloud Website?
        </Typography>

        <Typography size={18} className="mb-4 text-black-700">
          The cookies employed on ViitorCloud website fall into several
          categories, as outlined below. However, it&apos;s important to note
          that not all cookies may be used in all regions or on all websites.
          Here is a list of the cookie categories used on this website:
        </Typography>

        <div className="pl-5 mb-4 md:pl-10">
          <Typography size={18} className="mb-1 font-medium">
            1. Strictly Necessary Cookies
          </Typography>

          <Typography size={18} className="text-black-700">
            These cookies are essential for enabling you to navigate the site
            and access its secure features. Without these cookies, certain
            requested services cannot be provided.
          </Typography>
        </div>
        <div className="pl-5 mb-4 md:pl-10">
          <Typography size={18} className="mb-1 font-medium">
            2. First-Party Analytics Cookies
          </Typography>

          <Typography size={18} className="text-black-700">
            These cookies allow us to utilize data analytics to measure and
            enhance the site&apos;s performance. They also help us deliver more
            relevant content to you. Importantly, these cookies do not collect
            information that can identify a visitor on an individual level. In
            some limited cases, when we engage a service provider to act on our
            behalf, they may have access to this data, but they are unable to
            use it for their own purposes. Examples of these cookies include
            Adobe’s Analytics, Target, and Audience Manager, Contentsquare, and
            Demandbase.
          </Typography>
        </div>
        <div className="pl-5 mb-4 md:pl-10">
          <Typography size={18} className="mb-1 font-medium">
            3. Performance Cookies{" "}
          </Typography>
          <Typography size={18} className="text-black-700">
            These cookies are typically third-party cookies provided by vendors
            we collaborate with or who work on our behalf. They collect
            information about your visits to and usage of the ViitorCloud
            website, such as which pages you visit most frequently and whether
            you encounter error messages on web pages. Importantly, these
            cookies do not identify individual visitors. All data collected by
            these cookies is anonymous and used solely to enhance website
            functionality. Third-party vendors may have access to this data,
            using it to improve their services and offerings.
          </Typography>
        </div>
        <div className="pl-5 mb-4 md:pl-10">
          <Typography size={18} className="mb-1 font-medium">
            4. Functionality Cookies
          </Typography>

          <Typography size={18} className="text-black-700">
            These cookies enable the site to remember your choices, such as your
            username, language preference, or region. They enhance the user
            experience by providing personalized features. Importantly, these
            cookies do not track your browsing activity on other websites, nor
            do they gather information for advertising or tracking purposes
            outside of our site.
          </Typography>
        </div>
        <div className="pl-5 mb-4 md:pl-10">
          <Typography size={18} className="mb-1 font-medium">
            5. Advertising and Social Media Cookies{" "}
          </Typography>

          <Typography size={18} className="text-black-700">
            Advertising and social media cookies, including web beacons and
            other tracking and storage technologies, serve several purposes:
          </Typography>

          <ul>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              {" "}
              <Typography size={20} className="text-black-700">
                Delivering advertisements that are more relevant to your
                interests
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Limiting the frequency of ad displays
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              {" "}
              <Typography size={20} className="text-black-700">
                Measuring the effectiveness of advertising campaigns
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              {" "}
              <Typography size={20} className="text-black-700">
                Retargeting to ViitorCloud website
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Understanding user behavior after viewing an advertisement
              </Typography>
            </li>
          </ul>

          <Typography size={18} className="text-black-700">
            These cookies are usually placed with the site operator&apos;s
            permission on behalf of advertising networks. They may also be
            linked to site functionality provided by other organizations. Please
            be aware that this may influence the content and messages you
            encounter on other websites you visit.
          </Typography>
        </div>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="cookie-stored-device">
        <Typography size={30} className="mb-4 font-light">
          How long will cookies remain stored on my device?
        </Typography>

        <Typography size={18} className="mb-5 text-black-700">
          The duration for which a cookie or similar technology remains on your
          device is determined by whether it is classified as a session cookie
          or a persistent cookie. Here&apos;s a breakdown:
        </Typography>

        <div className="pl-10 my-5 md:my-10">
          <Typography size={18} className="mb-4 text-black-700 ">
            <span className="font-medium text-black-900">
              Session Cookies:{" "}
            </span>
            These are temporary cookies that only exist on your device while
            your web browser is open. They are automatically deleted once you
            close your browser.
          </Typography>

          <Typography size={18} className="mb-4 text-black-700 ">
            <span className="font-medium text-black-900">
              Persistent Cookies:{" "}
            </span>
            These cookies remain on your device until they reach their
            expiration date or until you manually delete them through your
            browser settings.
          </Typography>
        </div>

        <Typography size={18} className="text-black-700 ">
          The website utilizes both session and persistent cookies.
          Additionally, the longevity of other similar technologies can vary,
          and it depends on their specific characteristics and purposes.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="similar-cookies">
        <Typography size={30} className="mb-4 font-light">
          Does ViitorCloud employ any tracking technologies similar to cookies?
        </Typography>

        <Typography size={18} className="text-black-700">
          In addition to cookies, we may utilize web beacons, including
          conversion pixels, and other similar technologies for purposes similar
          to those mentioned above. These technologies might be incorporated on
          our website, in marketing email messages, our newsletters, and
          affiliated website to assess whether messages have been opened and
          links have been clicked. Web beacons themselves do not store
          information on your device, but they may operate alongside cookies to
          monitor website activity. The information provided regarding cookies
          also pertains to web beacons and similar technologies. Conversion
          pixels are small codes placed on specific web pages, activated when
          someone visits the page, resulting in an increment in the conversion
          count.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="remove-cookies-similar-technologies">
        <Typography size={30} className="mb-4 font-light">
          How can you control and remove cookies and similar technologies from
          ViitorCloud Website?
        </Typography>

        <Typography size={18} className="text-black-700">
          You have the ability to modify your cookie preferences through our
          cookie consent manager. If you wish to delete cookies that are
          currently stored on your device, you can achieve this by adjusting
          your browser settings. Additionally, if you prefer to prevent future
          cookies from being placed on your device, you can utilize our cookie
          consent manager. However, it&apos;s important to be aware that
          deleting and blocking cookies may affect your overall user experience.
        </Typography>

        <div className="pl-0 my-10 md:pl-5">
          <Typography className="mb-4 font-medium text-black-900" size={20}>
            Utilize your browser settings to manage cookies
          </Typography>

          <Typography size={18} className="text-black-700">
            You can customize your browser settings to manage which cookies are
            stored on your device. Please be aware that disabling cookies may
            affect the proper functioning of certain parts of our website. For
            detailed instructions on adjusting these settings, consult your
            browser&apos;s support site.
          </Typography>

          <ul className="pl-0 md:pl-5">
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Google Chrome
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              {" "}
              <Typography size={20} className="text-black-700">
                Mozilla Firefox
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                MacOS Safari
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Microsoft Internet Explorer
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Microsoft Edge
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Safari (Desktop)
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Safari (Mobile)
              </Typography>
            </li>
            <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
              <Typography size={20} className="text-black-700">
                Android Browser
              </Typography>
            </li>
          </ul>
          <div className="my-10">
            <Typography className="mb-4 font-medium text-black-900" size={20}>
              Opt-Out of Tracking Requests
            </Typography>

            <Typography size={18} className="text-black-700">
              Opt-Out of Tracking or “OOT” is a browser setting that asks a web
              application to stop tracking an individual user. We do not comply
              with OOT requests because there is currently no industry or legal
              standard for recognizing or honoring such requests.
            </Typography>
          </div>
          <div className="my-10">
            <Typography className="mb-4 font-medium text-black-900" size={20}>
              Updates to Our Cookie Notice
            </Typography>

            <Typography size={18} className="text-black-700">
              This Cookie Notice is provided for your general information and
              use. While we may periodically update this Cookie Notice to align
              with changes in our use of cookies and similar technologies, or
              for other operational, legal, or regulatory reasons, please be
              aware that the information presented here may be subject to
              change.
            </Typography>
          </div>
          <div className="my-10">
            <Typography className="mb-4 font-medium text-black-900" size={20}>
              For Additional Information and Contact
            </Typography>

            <Typography size={18} className="text-black-700">
              If you have inquiries regarding our utilization of cookies or
              similar technologies on our website, or if you have any other
              questions related to this Cookie Policy, please feel free to reach
              out to ViitorCloud via email at support@viitorcloud.com .
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TermsContent;
