import { Typography } from "@/packages/core";
import Link from "next/link";

async function TermsContent() {
  return (
    <div>
      <div id="information-we-collect">
        <Typography size={30} className="font-light mb-4">
          Information We Collect
        </Typography>
        <Typography size={18} className="text-black-700 mb-4">
          We may collect and process various types of information, including:
        </Typography>
        <Typography size={18} className="text-black-700 mb-4 pl-10">
          <span className="font-medium text-black-900">
            Personal Information :
          </span>{" "}
          When you visit our website, register, or engage with our services, we
          may collect personal information such as your name, email address,
          phone number, and company details.
        </Typography>
        <Typography size={18} className="text-black-700 mb-4 pl-10">
          <span className="font-medium text-black-900">Usage Data :</span> We
          automatically collect data about your interaction with our website and
          services. This includes your IP address, browser type, device
          information, and pages visited. We harness cookies and other tracking
          technologies to ensure enhanced user experience.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="how-we-use-your-information">
        <Typography size={30} className=" font-light mb-4">
          How We Use Your Information
        </Typography>
        <Typography size={18} className="mb-4">
          We use your data for the following purposes:
        </Typography>
        <Typography size={18} className="text-black-700 mb-4 pl-10">
          <span className="font-medium text-black-900">
            Offering Services :
          </span>{" "}
          We utilize your data to provide the technology solutions and services
          you've sought, manage your account, and keep you informed about any
          changes and updates.
        </Typography>
        <Typography size={18} className="text-black-700 mb-4 pl-10">
          <span className="font-medium text-black-900">
            Marketing and Communication :
          </span>{" "}
          With your consent, we may send you newsletters, updates, and
          promotional materials to inform you about our products and services.
        </Typography>
        <Typography size={18} className="text-black-700 mb-4 pl-10">
          <span className="font-medium text-black-900">Analytics :</span> We
          analyze usage data to understand how our website and services are
          used, improve user experience, and make data-driven decisions.
        </Typography>
        <Typography size={18} className="text-black-700 mb-4 pl-10">
          <span className="font-medium text-black-900">Legal Compliance :</span>{" "}
          We may use your data to comply with legal obligations, resolve
          disputes, and enforce our policies.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="intellectual-property">
        <Typography size={30} className="font-light mb-4">
          Intellectual Property
        </Typography>
        <Typography size={18} className="text-black-700">
          The Website and all of its contents, including but not limited to
          text, code, images, graphics, and logos, are protected by copyright,
          trademark, and other intellectual property laws. All rights reserved.
        </Typography>
        <Typography size={18} className="text-black-700">
          Unless otherwise stated, the contents of this site, including but not
          limited to the text and images contained herein and their arrangement,
          are the property of ViitorCloud. All trademarks used or referred to on
          this website are the property of their respective owners.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="security-liability-disclaimer">
        <Typography size={30} className="font-light mb-4">
          Security and Liability Disclaimer
        </Typography>
        <Typography size={18} className="text-black-700 mb-5">
          We take appropriate measures to protect your personally identifiable
          information from unauthorized access, loss, misuse, or changes. Our
          data is stored behind firewalls, with access restricted to authorized
          personnel only.
        </Typography>
        <Typography size={18} className="text-black-700 mb-5">
          As required by law, we have implemented 'Reasonable Security
          Practices.' By adhering to these terms, we ensure proper supervision
          and control over its security and IT operations. Therefore, by using
          this website, you acknowledge and confirm that we, ViitorCloud, shall
          not be held responsible for any cybercrime activity related to your
          data.
        </Typography>
        <Typography size={18} className="text-black-700 mb-5">
          You also accept that ViitorCloud shall not be held liable for any
          unforeseeable security breaches. In such cases, you acknowledge that
          ViitorCloud shall not be responsible for any economic, opportunity,
          legal, sales (lost profits), or reputation damages that may occur.
        </Typography>
        <Typography size={18} className="text-black-700 mb-5">
          Furthermore, you agree that ViitorCloud's top management shall not be
          held directly or indirectly responsible for any illegal liabilities
          related to cyber offenses associated with your data, as you
          acknowledge and accept that ViitorCloud's administration diligently
          adheres to its obligations.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="data-sharing">
        <Typography size={30} className="font-light mb-4">
          Data Sharing
        </Typography>
        <Typography size={18} className="text-black-700">
          We may share your personally identifiable information with third-party
          customer relationship management (CRM) tools, such as HubSpot, to
          manage our interactions with you. Non-personal information may be
          shared with data controllers like Google Analytics, which collects
          anonymous data to help us analyze website traffic and user behavior.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="cookies-tracking">
        <Typography size={30} className="font-light mb-4">
          Cookies and Tracking Technologies
        </Typography>
        <Typography size={18} className="text-black-700">
          We use cookies and similar technologies to enhance your experience on
          our website. You can manage cookie preferences through your browser
          settings. Please note that disabling cookies may affect certain
          functionalities of our website.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="third-party-disclosure">
        <Typography size={30} className="font-light mb-4">
          Third-Party Disclosure
        </Typography>
        <Typography size={18} className="text-black-700">
          ViitorCloud does not sell, rent, or lease your personal information to
          third parties. We may share your information with trusted partners who
          assist us in delivering our services and improving your experience on
          our website. Although, the third-party partners are obligated to
          maintain the confidentiality of your information.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="user-rights-choices">
        <Typography size={30} className="font-light mb-4">
          User Rights and Choices
        </Typography>
        <Typography size={18} className="text-black-700">
          Your privacy is important to us, and you have the following rights and
          choices:
        </Typography>
        <ul>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Review your personal information.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Update or correct any inaccuracies.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Delete or remove your personally identifiable information from our
              records, if needed.
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              If you no longer wish to receive future communications from us,
              you can easily opt out by using the unsubscribe link provided in
              our email communications.
            </Typography>
          </li>
        </ul>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="usage-of-trueDepth">
        <Typography size={30} className="font-light mb-4">
          Usage of TrueDepth API
        </Typography>
        <Typography size={18} className="text-black-700">
          At ViitorCloud, we leverage the TrueDepth API to create immersive and
          secure experiences, using advanced facial recognition technology. Your
          biometric data, captured by this API, remains exclusively on your
          device, guaranteeing the highest level of privacy and safeguarding
          your personal information.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="your-consent">
        <Typography size={30} className="font-light mb-4">
          Your Consent
        </Typography>
        <Typography size={18} className="text-black-700">
          By using our website and availing our services, you signify your
          consent to the terms of this Privacy Policy. If you do not agree with
          our practices, please refrain from using our website and services.
        </Typography>
      </div>
      <hr className="bg-grey-100 my-5 md:my-10" />
      <div id="changes-privacy-policy">
        <Typography size={30} className="font-light mb-4">
          Changes to this Privacy Policy
        </Typography>
        <Typography size={18} className="text-black-700">
          We may periodically revise this Privacy Policy to align with our
          evolving practices and legal obligations. Any updates will be
          published on our website, along with the date of the most recent
          revision. We encourage you to review the Privacy Policy periodically
          for any changes.
        </Typography>
      </div>
    </div>
  );
}

export default TermsContent;
