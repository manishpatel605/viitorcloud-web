import React, { useState } from "react";
import { toast } from "react-hot-toast";
import Animation from "../Animation";

export default function ProjectMatchForm({ seehowWeCanHelpYouReachYourGoals }) {
  function getRecommendedServices(q1, q2, q3) {
    const recs = serviceCards.filter((s) => s.isRecommended(q1, q2, q3));
    if (recs.length === 0) {
      // Always recommend Product-oriented delivery if nothing else matches
      return [serviceCards[0]];
    }
    return recs;
  }
  // Get data from home.json
  const { questions, services } = seehowWeCanHelpYouReachYourGoals;

  // Q1 Options
  const q1Options = questions[0].options;

  // Q2 Options – dynamic based on Q1
  const q2Options = questions[1].options;

  // Q3 Options – static across all Q1s
  const q3Options = questions[2].options;

  // Service cards from home.json
  const serviceCards = services.map((service) => ({
    ...service,
    isRecommended: (q1, q2, q3) => {
      // Custom AI Solutions
      if (service.title === "Custom AI Solutions") {
        return q2.includes("AI") || q3.includes("Custom AI Solution");
      }
      // SaaS Product Engineering
      if (service.title === "SaaS Product Engineering") {
        return (
          (q1 === "MVP/Prototype Ready" && q2.includes("go-to-market")) ||
          q3.includes("SaaS Engineering Support") ||
          q2.includes("Ensure scalable backend")
        );
      }
      // System Integration and Modernization
      if (service.title === "System Integration and Modernization") {
        return (
          q1 === "Legacy System Needing Modernization" ||
          q2.includes("Modernize architecture") ||
          q3.includes("Legacy System Modernization") ||
          q3.includes("Scalable Cloud Architecture")
        );
      }
      // AI-Driven Automation
      if (service.title === "AI-Driven Automation") {
        return (
          q1 === "Business Process Needing Automation" ||
          q2.includes("Automate business workflows") ||
          q3.includes("Process Automation")
        );
      }
      return false;
    },
  }));
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({ q1: "", q2: "", q3: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handlers
  const handleSelect = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
      ...(key === "q1" ? { q2: "", q3: "" } : {}),
      ...(key === "q2" ? { q3: "" } : {}),
    }));
    if (key === "q1") setStep(2);
    if (key === "q2") setStep(3);
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
    if (step === 4) setStep(3);
  };

  const handleSubmit = async () => {
    if (!answers.q1 || !answers.q2 || !answers.q3) {
      toast.error("Please answer all questions");
      return;
    }

    setIsSubmitting(true);
    try {
      // Here you would typically make an API call
      // For now, we'll simulate a successful submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Show success toast with custom styling
      toast.success("Thank you! We'll match you with the best solutions.", {
        duration: 4000,
        position: "top-right",
        style: {
          background: "#4F46E5",
          color: "#fff",
          padding: "16px",
          borderRadius: "8px",
        },
      });

      // Reset form
      setAnswers({ q1: "", q2: "", q3: "" });
      setStep(1);
    } catch (error) {
      toast.error("Something went wrong. Please try again.", {
        duration: 4000,
        position: "top-right",
        style: {
          background: "#EF4444",
          color: "#fff",
          padding: "16px",
          borderRadius: "8px",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // UI helpers
  const renderOptions = (options, key) => (
    <div className="flex flex-col gap-3 mt-6">
      {options.map((opt) => (
        <button
          key={opt}
          className={`px-6 py-3 rounded-full border text-lg font-medium transition-all
            ${
              answers[key] === opt
                ? "bg-white text-black border-indigo-600 shadow"
                : "bg-transparent text-white border-gray-500 hover:border-indigo-400"
            }
          `}
          onClick={() => handleSelect(key, opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );

  // Main render
  const recommendedServices = getRecommendedServices(
    answers.q1,
    answers.q2,
    answers.q3
  );
  const recommendedTitles = recommendedServices.map((s) => s.title);
  const recommendedCards = serviceCards.filter((s) =>
    recommendedTitles.includes(s.title)
  );
  const nonRecommendedCards = serviceCards.filter(
    (s) => !recommendedTitles.includes(s.title)
  );
  const orderedCards = [...recommendedCards, ...nonRecommendedCards];

  return (
    <div className="flex flex-col w-full">
      <Animation data-aos="fade-up" data-aos-duration="500">
        <p className="mb-6 font-normal text-left text-gray-200 text-body5">
          {seehowWeCanHelpYouReachYourGoals.description}
        </p>
      </Animation>
      <Animation data-aos="fade-up" data-aos-duration="500">
        <h3 className="text-[40px] leading-[48px] font-normal text-white mb-10 text-left">
          {seehowWeCanHelpYouReachYourGoals.title}
        </h3>
      </Animation>
      <Animation data-aos="fade-up" data-aos-duration="500">
        <div className="flex flex-col md:flex-row gap-8 w-full bg-[#333333]">
          {/* Left: Accordion Questions */}
          <div className="bg-white rounded-2xl shadow-lg w-full md:w-[40%]">
            {/* Q1 */}
            <div>
              <button
                className="flex justify-between items-center px-6 py-5 w-full rounded-t-2xl focus:outline-none"
                onClick={() => setStep(1)}
              >
                <span className="text-lg font-semibold text-left text-black -indent-4">
                  {questions[0].title}
                </span>
                <span
                  className={`text-body5 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors
                ${step === 1 ? "bg-black-900" : "bg-[#3A77EE]"}
              `}
                >
                  {step === 1 ? "–" : "+"}
                </span>
              </button>
              {step === 1 && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3 mt-4">
                    {q1Options.map((opt) => (
                      <button
                        key={opt}
                        className={`px-6 py-2 rounded-full border text-base font-medium transition-all
                        ${
                          answers.q1 === opt
                            ? "bg-black-900 text-white border-black"
                            : "bg-white text-black border-black hover:bg-gray-100"
                        }
                      `}
                        onClick={() => handleSelect("q1", opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Q2 */}
            <div className="border-t border-gray-200">
              <button
                className={`w-full flex justify-between items-center px-6 py-5 focus:outline-none
                ${step === 2 ? "bg-white" : "bg-gray-50"}
                ${!answers.q1 ? "opacity-50 cursor-not-allowed" : ""}
              `}
                onClick={() => answers.q1 && setStep(2)}
                disabled={!answers.q1}
              >
                <span className="text-lg font-semibold text-left text-black -indent-4">
                  {questions[1].title}
                </span>
                <span
                  className={`text-body5 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors
                ${step === 2 ? "bg-black-900" : "bg-[#3A77EE]"}
              `}
                >
                  {step === 2 ? "–" : "+"}
                </span>
              </button>
              {step === 2 && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3 mt-4">
                    {q2Options[answers.q1]?.map((opt) => (
                      <button
                        key={opt}
                        className={`px-6 py-2 rounded-full border text-base font-medium transition-all
                        ${
                          answers.q2 === opt
                            ? "bg-black-900 text-white border-black"
                            : "bg-white text-black border-black hover:bg-gray-100"
                        }
                      `}
                        onClick={() => handleSelect("q2", opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {/* Q3 */}
            <div className="rounded-b-2xl border-t border-gray-200">
              <button
                className={`w-full flex justify-between items-center px-6 py-5 focus:outline-none
                ${step === 3 ? "bg-white" : "bg-gray-50"}
                ${!answers.q2 ? "opacity-50 cursor-not-allowed" : ""}
              `}
                onClick={() => answers.q2 && setStep(3)}
                disabled={!answers.q2}
              >
                <span className="text-lg font-semibold text-left text-black -indent-4">
                  {questions[2].title}
                </span>
                <span
                  className={`text-body5 text-white w-8 h-8 flex items-center justify-center rounded-full transition-colors
                ${step === 3 ? "bg-black-900" : "bg-[#3A77EE]"}
              `}
                >
                  {step === 3 ? "–" : "+"}
                </span>
              </button>
              {step === 3 && (
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-3 mt-4">
                    {q3Options.map((opt) => (
                      <button
                        key={opt}
                        className={`px-6 py-2 rounded-full border text-base font-medium transition-all
                        ${
                          answers.q3 === opt
                            ? "bg-black-900 text-white border-black"
                            : "bg-white text-black border-black hover:bg-gray-100"
                        }
                      `}
                        onClick={() => handleSelect("q3", opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Right: Recommendations */}
          <div className="grid flex-1 grid-cols-1 gap-6 p-6 pl-0 md:grid-cols-2">
            {orderedCards.map((service) => {
              const isRecommended = recommendedTitles.includes(service.title);
              return (
                <div
                  key={service.title}
                  className={`relative rounded-xl p-0 shadow-lg flex flex-col transition-all overflow-hidden
                  ${isRecommended ? "bg-white" : "bg-[#232323]"}
                `}
                >
                  {isRecommended && (
                    <div className="relative top-0 bg-[#6728F5] text-white text-body7 font-normal px-3 py-2 shadow z-10 text-center rounded-t-xl">
                      Recommended
                    </div>
                  )}
                  <div className="p-6">
                    <div
                      className={`text-body5 font-bold mb-2 ${
                        isRecommended ? "text-gray-900" : "text-white"
                      }`}
                    >
                      {service.title}
                    </div>
                    <div
                      className={`mb-2 ${
                        isRecommended ? "text-gray-700" : "text-gray-400"
                      }`}
                    >
                      {service.description}
                    </div>
                    <a
                      href={service.path}
                      className={`mt-auto text-sm font-semibold flex items-center gap-1
                    ${isRecommended ? "text-indigo-600" : "text-cyan-400"}
                  `}
                    >
                      {service.button}{" "}
                      <span className="ml-2">
                        {" "}
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="10"
                            cy="10"
                            r="10"
                            fill={isRecommended ? "#4F46E5" : "#00EBD2"}
                          />
                          <path
                            d="M8.94141 5C9.08774 5.00012 9.22531 5.05726 9.32812 5.16016L13.7783 9.60938C13.8815 9.7126 13.9378 9.85086 13.9375 9.99805C13.9378 10.1445 13.8812 10.2825 13.7783 10.3857L9.32324 14.8398C9.22032 14.9429 9.08303 15 8.93652 15C8.79013 14.9999 8.65275 14.9428 8.5498 14.8398L8.22266 14.5127C8.1198 14.4097 8.06257 14.2725 8.0625 14.126C8.0625 13.9796 8.11973 13.8423 8.22266 13.7393L11.9629 9.99805L8.22656 6.26074C8.01338 6.04757 8.01334 5.70078 8.22656 5.4873L8.55371 5.16016C8.65664 5.05715 8.7949 5 8.94141 5Z"
                            fill={isRecommended ? "#fff" : "#000"}
                          />
                          <path d="M8.94141 5C9.08774 5.00012 9.22531 5.05726 9.32812 5.16016L13.7783 9.60938C13.8815 9.7126 13.9378 9.85086 13.9375 9.99805C13.9378 10.1445 13.8812 10.2825 13.7783 10.3857L9.32324 14.8398C9.22032 14.9429 9.08303 15 8.93652 15C8.79013 14.9999 8.65275 14.9428 8.5498 14.8398L8.22266 14.5127C8.1198 14.4097 8.06257 14.2725 8.0625 14.126C8.0625 13.9796 8.11973 13.8423 8.22266 13.7393L11.9629 9.99805L8.22656 6.26074C8.01338 6.04757 8.01334 5.70078 8.22656 5.4873L8.55371 5.16016C8.65664 5.05715 8.7949 5 8.94141 5Z" />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Animation>
    </div>
  );
}
