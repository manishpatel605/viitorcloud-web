import { Typography } from "@/packages/core";
import Link from "next/link";

async function TermsContent() {
  return (
    <div>
      <div id="grant-of-license">
        <Typography size={30} className="mb-4 font-light">
          Grant of License
        </Typography>
        <Typography size={18} className="text-black-700">
          ViitorCloud grants you a non-exclusive, non-transferable, revocable
          license to access and use the Website for your personal,
          non-commercial use. You may not use the Website for any commercial
          purpose, including but not limited to advertising, promoting, or
          selling products or services.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="restrictions-on-use">
        <Typography size={30} className="mb-4 font-light ">
          Restrictions on Use
        </Typography>
        <Typography size={24} className="">
          You may not:
        </Typography>
        <ul>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Modify, copy, distribute, transmit, display, perform, reproduce,
              publish, license, transfer, sell, or create derivative works of
              the Website or any of its contents
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Use the materials for any commercial purpose or for any public
              display, whether for commercial or non-commercial reasons
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Attempt to decompile or reverse engineer any software contained on
              ViitorCloud&apos;s website
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Change, copy or remove any copyright or other proprietary markings
              the materials
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            <Typography size={20} className="text-black-700">
              Transfer the materials to another individual or replicate the
              materials on any other server through mirroring
            </Typography>
          </li>
          <li className="relative my-4 pl-16 before:content-[''] before:absolute before:left-[40px] before:top-[8px] before:w-4 before:h-4 before:bg-verdigris-900 before:w-[10px] before:h-[10px] before:rounded-full">
            {" "}
            <Typography size={20} className="text-black-700">
              Interfere with the security or operation of the Website.
            </Typography>
          </li>
        </ul>
        <Typography size={18} className="mb-4 text-black-700">
          If you violate any of these restrictions, ViitorCloud has the right to
          terminate this license, either automatically or at any time. Upon
          termination, you must promptly delete any downloaded materials,
          whether in electronic or printed format, from your possession.
        </Typography>
        <Typography size={18} className="mb-4 text-black-700">
          The icons and graphics on the ViitorCloud website are protected by
          copyright and are legally licensed from the following websites:
        </Typography>
        <Link
          href="https://thenounproject.com/accounts/upgrade (Icons)"
          className="underline text-crayola-900">
          <Typography size={18} className="mb-4 text-crayola-900">
            https://thenounproject.com/accounts/upgrade (Icons)
          </Typography>
        </Link>
        <Link
          href="https://www.freepik.com/freepik-premium-vectors (Vectors)"
          className="underline text-crayola-900">
          <Typography size={18} className="text-crayola-900">
            https://www.freepik.com/freepik-premium-vectors (Vectors)
          </Typography>
        </Link>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="intellectual-property">
        <Typography size={30} className="mb-4 font-light">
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
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="disclaimer-of-warranties">
        <Typography size={30} className="mb-4 font-light">
          Disclaimer of Warranties
        </Typography>
        <Typography size={18} className="mb-4 text-black-700">
          The Website is provided &quot;as is&quot; and without any warranties
          of any kind, express or implied. ViitorCloud disclaims all warranties,
          including but not limited to the warranties of merchantability,
          fitness for a particular purpose, and non-infringement.
        </Typography>
        <Typography size={18} className="mb-4 text-black-700">
          In addition, ViitorCloud.com does not guarantee or provide any
          assurances regarding the accuracy, probable outcomes, or reliability
          of the materials on its website or their relevance to other linked
          sites.
        </Typography>
        <Typography size={18} className="pl-10 mb-4 text-black-700">
          <span className="font-medium text-black-900">
            Disclaimer of Materials :
          </span>{" "}
          You might come across technical, typographical, or photographic errors
          in the materials on our ViitorCloud website. While we strive for
          accuracy, we can&apos;t guarantee that everything you see here is
          always up-to-date, complete, or error-free. Please note that we
          reserve the right to make changes to the materials on our website at
          any time without prior notice. However, we don&apos;t commit to
          updating these materials regularly.
        </Typography>
        <Typography size={18} className="pl-10 text-black-700">
          <span className="font-medium text-black-900">
            Disclaimer of Links :
          </span>{" "}
          ViitorCloud has not conducted a comprehensive review of all websites
          linked to our own, and therefore, we do not assume responsibility for
          the content found on any linked site. It&apos;s important to note that
          the presence of a link on our website does not indicate our
          endorsement of the linked site. Users should exercise caution and
          understand that they visit linked websites at their own risks
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="limitation-of-liability">
        <Typography size={30} className="mb-4 font-light">
          Limitation of Liability
        </Typography>
        <Typography size={18} className="text-black-700">
          ViitorCloud and its third-party service providers are not responsible
          for any type of damages, whether direct or indirect, including but not
          limited to lost profits, business disruption, or data loss, regardless
          of the legal basis (contract, tort, negligence, strict liability,
          etc.), arising from the use of this site, its content, or any linked
          site or service.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="termination">
        <Typography size={30} className="mb-4 font-light">
          Termination
        </Typography>
        <Typography size={18} className="text-black-700">
          ViitorCloud may terminate your access to the Website at any time, for
          any reason, and without notice.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="governing-law">
        <Typography size={30} className="mb-4 font-light">
          Governing Law
        </Typography>
        <Typography size={18} className="text-black-700">
          ViitorCloud maintains this site in India, and you agree that these
          terms of use and any legal action or proceeding relating to this site
          shall be governed by the laws of the country India,without regard to
          its choice of law principles.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="entire-agreement">
        <Typography size={30} className="mb-4 font-light">
          Entire Agreement
        </Typography>
        <Typography size={18} className="text-black-700">
          These Terms constitute the entire agreement between you and
          ViitorCloud with respect to your use of the Website and supersede all
          prior or contemporaneous communications and agreements, whether oral
          or written.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="severability">
        <Typography size={30} className="mb-4 font-light">
          Severability
        </Typography>
        <Typography size={18} className="text-black-700">
          If any provision within these terms is deemed invalid or
          unenforceable, that particular provision will be removed from these
          Terms, while the remaining provisions will continue to be full
          effective.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="waiver">
        <Typography size={30} className="mb-4 font-light">
          Waiver
        </Typography>
        <Typography size={18} className="text-black-700">
          No waiver of any provision of these Terms shall be effective unless in
          writing and signed by both parties.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="changes-to-terms">
        <Typography size={30} className="mb-4 font-light">
          Changes to terms
        </Typography>
        <Typography size={18} className="text-black-700">
          ViitorCloud may change these Terms at any time by posting the revised
          Terms on the Website. Your continued use of the Website after the
          posting of the revised Terms constitutes your acceptance of the
          revised Terms.
        </Typography>
      </div>
      <hr className="my-5 bg-grey-100 md:my-10" />
      <div id="contact-us">
        <Typography size={30} className="mb-4 font-light">
          Contact Us
        </Typography>
        <Typography size={18} className="text-black-700">
          If you have any questions about these Terms, please contact
          ViitorCloud at [email protected]
        </Typography>
      </div>
    </div>
  );
}

export default TermsContent;
