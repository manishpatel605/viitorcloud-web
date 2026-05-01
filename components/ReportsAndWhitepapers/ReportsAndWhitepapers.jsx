"use client";
import { SliderComponent } from "@/packages/core";
import { useState } from "react";
import Popup from "@/components/Popup";
import { Close } from "@/icons";
import { IconButton, Typography } from "@/packages/core";
import Animation from "../Animation";
import { BASE_API_URL } from "@/config";

function ReportsAndWhitepapers({ reportsAndWhitepapersdata }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const settings = {
    className: "md:-mr-8 -mr-3 slider-component-full-height",
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    autoplay: true,
    arrows: false,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const handleDownload = (story) => {
    setSelectedStory(story);
    setShowModal(true);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${BASE_API_URL}/resources/request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: formData.name,
          email: formData.email,
          fileName: selectedStory?.title,
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to submit form");
      }
      const data = await response.json();
      // If successful, close modal and reset form
      setShowModal(false);
      setFormData({ name: "", email: "" });
      setErrors({});
      // You can add a success message or redirect to download here
      if (data.downloadUrl) {
        window.location.href = data.downloadUrl;
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrors((prev) => ({
        ...prev,
        submit: "Failed to submit form. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#EDF2F499] py-12">
      <div className="container mx-auto">
        <Animation data-aos="fade-up" data-aos-duration="500">
          <span className="inline-block px-4 py-1 bg-[#D1F0F1] text-black-800 rounded-full text-sm font-medium border border-[#0CB3B7]">
            {reportsAndWhitepapersdata?.subtitle}
          </span>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <div className="flex items-center justify-between my-7">
            <h3 className="heading xl:text-h5 text-body3 text-black-900">
              {reportsAndWhitepapersdata?.title}
            </h3>
            {/* <a
              href="#"
              className="flex items-center gap-1 font-medium text-blue-700 hover:underline xl:text-body5 text-body6 group"
            >
              {reportsAndWhitepapersdata?.viewAll}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="31"
                viewBox="0 0 14 31"
                fill="none"
                className="ml-2"
              >
                <path
                  d="M12.25 9.34961L12.3389 9.35449C12.4267 9.36318 12.5129 9.38504 12.5947 9.41895L12.6748 9.45605C12.7526 9.49767 12.8241 9.55067 12.8867 9.61328L12.9463 9.67969C13.0021 9.7478 13.0482 9.82363 13.082 9.90527L13.1113 9.98926C13.1369 10.0737 13.1504 10.1615 13.1504 10.25V18.6719L13.1465 18.7607C13.1412 18.82 13.1301 18.8785 13.1133 18.9355L13.084 19.0195C13.0505 19.1021 13.0051 19.1791 12.9492 19.248L12.8896 19.3145C12.8269 19.3779 12.755 19.4314 12.6768 19.4736L12.5967 19.5127C12.4869 19.5585 12.3689 19.582 12.25 19.582C12.1605 19.582 12.0716 19.5681 11.9863 19.542L11.9033 19.5127C11.8211 19.4784 11.7442 19.4316 11.6758 19.375L11.6094 19.3145C11.5468 19.2512 11.4944 19.179 11.4531 19.1006L11.415 19.0195C11.3703 18.9092 11.3484 18.7909 11.3496 18.6719V12.4238L2.37988 21.3936C2.23163 21.5385 2.03863 21.6274 1.83398 21.6465L1.74512 21.6504C1.53803 21.6492 1.33852 21.5764 1.17969 21.4463L1.11426 21.3867C0.967554 21.2402 0.875982 21.0482 0.854492 20.8438L0.849609 20.7559C0.848044 20.519 0.940198 20.2907 1.10547 20.1211L10.0762 11.1504H3.8252C3.61833 11.1474 3.41935 11.0736 3.26172 10.9424L3.19629 10.8828C3.03025 10.7143 2.9375 10.4865 2.9375 10.25C2.93761 10.0136 3.03037 9.78654 3.19629 9.61816L3.26172 9.55859C3.41936 9.42729 3.61829 9.35263 3.8252 9.34961H12.25Z"
                  fill="black"
                  stroke="black"
                  strokeWidth="0.3"
                />
              </svg>
            </a> */}
          </div>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <p className="mb-10 text-gray-600 text-body5">
            {reportsAndWhitepapersdata?.content}
          </p>
        </Animation>
        <Animation data-aos="fade-up" data-aos-duration="500">
          <SliderComponent size={3} sliderSettings={settings}>
            {reportsAndWhitepapersdata?.storyCards?.map((story, idx) => (
              <div
                key={idx}
                className="pr-3 overflow-hidden transition-shadow duration-300 group md:pr-8"
              >
                <div className="py-4 flex items-start justify-between bg-white rounded-lg flex-col px-6 border border-[#E0E0E0] min-h-[292px] h-full">
                  {story.tag && (
                    <span className="text-body8 font-medium text-gray-900 group-hover:text-blue-800 border bg-[#C6EEFF] border-[#0CB3B7] rounded-full px-4 py-1">
                      {story.tag}
                    </span>
                  )}
                  <div className="py-4 font-semibold transition-colors duration-300 text-body5 text-black-900 group-hover:text-blue-800">
                    {story.title}
                  </div>
                  <span className="font-medium text-gray-700 text-body6 ">
                    {story.description}
                  </span>
                  <div className="flex items-center justify-between w-full gap-2 pt-4 pb-4">
                    <span className="flex items-center font-medium text-gray-700 text-body7">
                      <span className="mr-2">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M8 4.66699V14.0003"
                            stroke="#666666"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M2.00065 12C1.82384 12 1.65427 11.9298 1.52925 11.8047C1.40422 11.6797 1.33398 11.5101 1.33398 11.3333V2.66667C1.33398 2.48986 1.40422 2.32029 1.52925 2.19526C1.65427 2.07024 1.82384 2 2.00065 2H5.33398C6.04123 2 6.71951 2.28095 7.2196 2.78105C7.7197 3.28115 8.00065 3.95942 8.00065 4.66667C8.00065 3.95942 8.2816 3.28115 8.7817 2.78105C9.2818 2.28095 9.96007 2 10.6673 2H14.0007C14.1775 2 14.347 2.07024 14.4721 2.19526C14.5971 2.32029 14.6673 2.48986 14.6673 2.66667V11.3333C14.6673 11.5101 14.5971 11.6797 14.4721 11.8047C14.347 11.9298 14.1775 12 14.0007 12H10.0007C9.47022 12 8.96151 12.2107 8.58644 12.5858C8.21136 12.9609 8.00065 13.4696 8.00065 14C8.00065 13.4696 7.78994 12.9609 7.41486 12.5858C7.03979 12.2107 6.53108 12 6.00065 12H2.00065Z"
                            stroke="#666666"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      {story.readTime}
                    </span>
                    <button
                      onClick={() => handleDownload(story)}
                      className="text-body6 font-medium text-[#6728F5] flex items-center"
                    >
                      <span className="text-body6 font-medium text-[#6728F5]">
                        {story.download}
                      </span>
                      <span className="ml-2">
                        <svg
                          width="17"
                          height="16"
                          viewBox="0 0 17 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M15.5327 9.59953C15.9745 9.59953 16.333 9.95808 16.333 10.3999V13.6001C16.3329 14.2365 16.0799 14.8469 15.6299 15.2969C15.1799 15.7469 14.5695 15.9999 13.9331 16H2.73289C2.09654 15.9999 1.48607 15.7469 1.0361 15.2969C0.642258 14.9031 0.399248 14.3863 0.344726 13.8368L0.333008 13.6001V10.3999C0.333008 9.95808 0.691553 9.59953 1.13336 9.59953C1.57517 9.59953 1.93371 9.95808 1.93371 10.3999V13.6001L1.94894 13.756C1.97962 13.9099 2.05543 14.0523 2.16807 14.1649C2.318 14.3149 2.52087 14.3992 2.73289 14.3993H13.9331C14.1451 14.3992 14.348 14.3149 14.4979 14.1649C14.6479 14.015 14.7322 13.8121 14.7323 13.6001V10.3999C14.7323 9.95808 15.0908 9.59953 15.5327 9.59953ZM8.33301 0C8.77481 0 9.13336 0.358545 9.13336 0.800352V8.4699L11.7688 5.83448L11.8942 5.73253C12.2045 5.52755 12.6262 5.56146 12.8996 5.83448C13.2118 6.1469 13.2119 6.65413 12.8996 6.96646L8.90017 10.9659C8.79743 11.0686 8.67246 11.1335 8.54159 11.1686C8.52434 11.1733 8.50772 11.1803 8.49003 11.1838C8.43818 11.1941 8.38567 11.1992 8.33301 11.1991V11.2002C8.30557 11.2002 8.27888 11.1947 8.25215 11.192C8.22826 11.1896 8.20431 11.1885 8.18067 11.1838C8.14177 11.1763 8.10486 11.164 8.06818 11.151C8.05585 11.1467 8.04282 11.1443 8.03068 11.1393C7.92582 11.0963 7.83237 11.0324 7.7553 10.9518L3.76878 6.96646L3.66683 6.84107C3.46151 6.53053 3.4953 6.10795 3.76878 5.83448C4.04225 5.56101 4.46482 5.52722 4.77537 5.73253L4.90075 5.83448L7.53266 8.46638V0.800352C7.53266 0.358545 7.8912 0 8.33301 0Z"
                            fill="#6A40EF"
                          />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </SliderComponent>
        </Animation>

        <Popup
          showModal={showModal}
          setShowModal={setShowModal}
          width="w-[1020px]"
          height="h-auto"
          bgColor="bg-black-800"
        >
          <div className="relative h-full px-5 py-5 overflow-auto md:py-10 md:px-20 modal-scrollbar">
            <div className="flex items-center justify-between mb-6">
              <Typography size={40} className="font-light text-white">
                {reportsAndWhitepapersdata?.form?.title} {selectedStory?.title}
              </Typography>
            </div>
            <div className="flex flex-col gap-6">
              <Typography size={20} className="text-white">
                {reportsAndWhitepapersdata?.form?.description}
              </Typography>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={reportsAndWhitepapersdata?.form?.name}
                    className={`w-full px-4 py-2 bg-black-700 text-white rounded border ${
                      errors.name ? "border-red-500" : "border-gray-600"
                    } focus:border-blue-500 focus:outline-none`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={reportsAndWhitepapersdata?.form?.email}
                    className={`w-full px-4 py-2 bg-black-700 text-white rounded border ${
                      errors.email ? "border-red-500" : "border-gray-600"
                    } focus:border-blue-500 focus:outline-none`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
                {errors.submit && (
                  <p className="text-sm text-red-500">{errors.submit}</p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-4 py-2 bg-[#6728F5] text-white rounded hover:bg-[#5a23d4] transition-colors ${
                    isSubmitting ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isSubmitting
                    ? "Submitting..."
                    : `${reportsAndWhitepapersdata?.form?.button}`}
                </button>
              </form>
            </div>
          </div>
          <div className="absolute flex items-center justify-end -top-5 -right-5">
            <IconButton
              className="rounded-full mt-auto border-0 !p-0 flex items-center justify-center w-[50px] h-[50px] text-white bg-verdigris-900 hover:bg-white hover:text-verdigris-900"
              size="small"
              onClick={() => {
                setShowModal(false);
                setFormData({ name: "", email: "" });
                setErrors({});
              }}
              icon={<Close className="xl:w-[26px] w-5" />}
            />
          </div>
        </Popup>
      </div>
    </section>
  );
}

export default ReportsAndWhitepapers;
