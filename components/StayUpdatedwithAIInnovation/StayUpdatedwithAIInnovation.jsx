"use client";
import { useForm } from "react-hook-form";
import Animation from "../Animation";
import { Typography } from "@/packages/core";
import { useState } from "react";
import { API_SUBSCRIBE_URL } from "@/config";

function StayUpdatedWithAIInnovation({ stayUpdatedwithAIInnovationData }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [subscribed, setSubscribed] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    try {
      const response = await fetch(
        `${API_SUBSCRIBE_URL}blog/wp-json/api/v1/subscribe/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: data.email }),
        }
      );
      if (response.ok) {
        setSubscribed(true);
        setMessage("Thank you for subscribing!");
        reset();
      } else {
        const resData = await response.json();
        setMessage(resData.error || "Subscription failed. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    }
  };

  const handleUnsubscribe = () => {
    setSubscribed(false);
    setMessage("You have unsubscribed.");
    reset();
  };

  return (
    <section className="flex flex-col items-center py-16 w-full bg-black-900">
      <Animation
        data-aos="fade-up"
        data-aos-duration="500"
        className="mb-4 text-center xl:mb-10 md:mb-6"
      >
        <Typography className="text-white" as="h3" size={40}>
          {stayUpdatedwithAIInnovationData?.title}
        </Typography>
      </Animation>
      <Animation data-aos="fade-up" data-aos-duration="500">
        <p className="px-10 mb-6 text-center text-gray-300 text-body5">
          {stayUpdatedwithAIInnovationData?.subtitle}
        </p>
      </Animation>
      <Animation data-aos="fade-up" data-aos-duration="500" className="w-full">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-2 justify-center items-center px-10 mb-2 w-full md:flex-row"
        >
          <input
            type="email"
            className="px-4 py-2 rounded bg-[#333333] text-[#A7A7A7] focus:outline-none w-full md:w-96"
            placeholder={stayUpdatedwithAIInnovationData?.placeholder}
            disabled={subscribed}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                message: "Please enter a valid email address.",
              },
            })}
          />
          <button
            type="submit"
            className="px-6 py-2 font-normal text-black bg-white rounded transition hover:bg-gray-200"
            disabled={subscribed}
          >
            {stayUpdatedwithAIInnovationData?.subscribeBtn}
          </button>
          {/* {subscribed && (
            <button
              type="button"
              className="px-6 py-2 ml-2 font-semibold text-white bg-red-500 rounded transition hover:bg-red-600"
              onClick={handleUnsubscribe}
            >
              {stayUpdatedwithAIInnovationData?.unsubscribeBtn}
            </button>
          )} */}
        </form>
      </Animation>
      {errors.email && (
        <div className="mt-2 text-sm text-red-400">{errors.email.message}</div>
      )}
      {message && <div className="mt-2 text-sm text-teal-400">{message}</div>}
      {stayUpdatedwithAIInnovationData?.privacy && (
        <Animation data-aos="fade-up" data-aos-duration="500">
          <div className="text-xs text-[#A7A7A7] mt-4 text-center">
            {stayUpdatedwithAIInnovationData?.privacy}
          </div>
        </Animation>
      )}
    </section>
  );
}

export default StayUpdatedWithAIInnovation;
