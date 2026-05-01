import BannerForm from "./BannerForm";
import ContactDetail from "./ContactDetail";
import GeneralInquiries from "./GeneralInquiries";
import Location from "./Location";

export default async function ContactUs() {
  return (
    <>
      <BannerForm />
      {/* <NewContactSection sectionClass={"bg-white"} /> */}
      <ContactDetail />
      <GeneralInquiries />
      <Location />
    </>
  );
}
