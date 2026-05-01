import React, { useEffect } from "react";

export default function Popup({
  showModal,
  setShowModal,
  width,
  height,
  children,
  bgColor,
}) {
  const closeModal = () => {
    setShowModal(false);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      const isModalContent =
        e.target.classList.contains("modal-content") ||
        e.target.closest(".modal-content");

      if (showModal && !isModalContent) {
        closeModal();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    const handleBodyScroll = () => {
      document.body.style.overflow = showModal ? "hidden" : "auto";
    };

    // Set the initial body scroll when the component mounts
    handleBodyScroll();
    if (showModal) {
      document.addEventListener("scroll", handleBodyScroll, { passive: false });
    } else {
      document.removeEventListener("scroll", handleBodyScroll);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.body.style.overflow = "auto";
      document.removeEventListener("scroll", handleBodyScroll);
    };
  }, [showModal, closeModal]);

  return (
    <>
      {showModal ? (
        <>
          <div className="justify-center items-center flex overflow-x-hidden overflow-y-hidden fixed inset-0 z-[101] outline-none focus:outline-none ">
            <div
              className={`relative my-6 mx-5 xl:mx-auto max-h-[900px] max-pop-up-height   ${
                width ? width : "w-max"
              } ${height ? height : "h-max"}`}
            >
              <div
                className={`border-0 rounded-[8px] relative flex flex-col w-full h-full  text-white outline-none focus:outline-none  modal-content ${bgColor}`}
              >
                <div className="relative flex-auto w-full h-full">
                  {children}
                </div>
              </div>
            </div>
          </div>
          <div
            className="fixed inset-0 z-[100] opacity-40 bg-black-900"
            onClick={() => setShowModal(false)}
          />
        </>
      ) : null}
    </>
  );
}
