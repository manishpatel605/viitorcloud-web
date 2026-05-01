"use client";
import { API_URL } from "@/config";
import { useIntersectionObserver } from "@/hooks";
import { ArrowTriangle } from "@/icons";
import {
  Button,
  SelectInput,
  TextAreaField,
  TextFieldInput,
  Typography,
} from "@/packages/core";
import { fetcher } from "@/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Controller, useForm } from "react-hook-form";

const defaultValues = {
  name: "",
  email: "",
  comment: "",
  company: "",
  phone: "",
  reCaptchaCode: "",
  interest: "",
};

function Form() {
  const reCaptchaRef = useRef(null);
  const { push } = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    register,
    formState: { errors },
  } = useForm({
    defaultValues,
  });
  const ref = useRef(null);
  const entry = useIntersectionObserver(ref);
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);
  const isVisible = !!entry?.isIntersecting;

  useEffect(() => {
    register("reCaptchaCode", { required: "ReCaptcha is required" });
  }, [register]);

  const onReCAPTCHAChange = useCallback(
    (captchaCode) => {
      setValue("reCaptchaCode", captchaCode, { shouldValidate: true });
    },
    [setValue]
  );

  const onSubmit = async (data) => {
    setApiError("");
    setLoading(true);

    const newFormData = new FormData();
    newFormData.append("payload[name]", data?.name);
    newFormData.append("payload[email]", data?.email);
    newFormData.append("payload[contact_no]", data?.phone);

    newFormData.append("payload[company]", data?.company);
    newFormData.append("payload[interest]", data?.interest);
    newFormData.append("payload[brief]", data?.comment);

    newFormData.append("payload[page_url]", window.location.href);
    newFormData.append("g-recaptcha-response", data?.reCaptchaCode);
    try {
      await fetcher({
        request: `${API_URL}/contact-request`,
        data: newFormData,
        method: "POST",
      });
      reset({ ...defaultValues });
      reCaptchaRef.current.reset();
      push("/thank-you");
    } catch (error) {
      setApiError(error?.message);
    } finally {
      setLoading(false);
    }
  };

  const reCaptchaError = errors?.reCaptchaCode?.message;

  return (
    <form ref={ref} onSubmit={handleSubmit(onSubmit)}>
      <div className="grid md:grid-cols-2 grid-cols-1 md:gap-[30px] gap-0">
        <div className="mb-6 md:mb-0">
          <Controller
            name="name"
            control={control}
            rules={{ required: "Name is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                // label="Name"
                id="name"
                size="medium"
                intent="secondary"
                labelClass="text-white"
                placeholder="Name"
                error={error?.message}
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="company"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent="secondary"
                id="company"
                placeholder="Company"
                error={error?.message}
                size="medium"
                className="w-full"
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="email"
            control={control}
            type="email"
            rules={{
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent="secondary"
                id="email"
                size="medium"
                error={error?.message}
                placeholder="Email"
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="phone"
            control={control}
            type="number"
            rules={{
              pattern: {
                value: /^(\+[1-9])?[1-9][0-9]{9,12}$/,
                message: "Invalid Contact Number",
              },
            }}
            render={({ field }) => (
              <TextFieldInput
                intent="secondary"
                labelClass="text-white"
                id="contactNumber"
                placeholder="Contact Number"
                size="medium"
                className="w-full"
                {...field}
              />
            )}
          />
        </div>
      </div>
      <div className="md:pt-[30px] pt-0 mb-6 md:mb-0">
        <Controller
          name="interest"
          control={control}
          rules={{
            required: "Interest is required",
          }}
          render={({ field, fieldState: { error } }) => (
            <SelectInput
              options={[
                "Request for Proposal",
                "Careers",
                "Media",
                "Partnership",
                "Other",
              ]}
              icon={<ArrowTriangle className="ml-3" />}
              intent="withoutRing"
              className={` flex w-full items-center bg-black-700 text-grey-500 justify-between text-body1 h-[38px] ${
                error ? "border border-error " : ""
              } `}
              iconClass="ml-3"
              optionWrapperClass="hover:bg-black-700 text-white text-body8 bg-black-900 text-grey-500 p-4"
              activeSelect="rounded-b-[0px]"
              menuClass="ring-black-600 ring-0 bg-black-900"
              selectedClass="text-white"
              size="medium"
              labelClass="text-white"
              error={error?.message}
              {...field}
              value="Interest"
            />
          )}
        />
      </div>
      <div className="grid grid-cols-1 gap-0 md:grid-row-1 xl:gap-0 md:gap-0">
        <div className="md:pt-[30px] pt-0 mb-6 md:mb-0">
          <Controller
            name="comment"
            control={control}
            rules={{ required: "Brief is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextAreaField
                intent="secondary"
                labelClass="text-white"
                id="comment"
                error={error?.message}
                placeholder="Brief"
                // label="Brief"
                size="medium"
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
      </div>
      {isVisible && (
        <div className="relative pt-0 mt-0 md:mt-8">
          <ReCAPTCHA
            ref={reCaptchaRef}
            sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
            onChange={onReCAPTCHAChange}
            className="reCaptcha"
          />
        </div>
      )}
      {(apiError || reCaptchaError) && (
        <Typography
          size={12}
          className={`text-body9 pl-1 sm:pl-0 md:pl-0 text-error`}>
          {apiError || reCaptchaError}
        </Typography>
      )}
      <div>
        <Typography size={20} className="py-0 text-grey-500 md:py-5">
          By clicking on the submit button, I agree with the{" "}
          <Link href="/privacy-policy" target="_blank" className="underline">
            Privacy Policy.
          </Link>
        </Typography>
        <div className="relative mt-6 overflow-hidden md:mt-0 w-fit">
          <Button
            label="submit"
            type="submit"
            intent="primaryFillWhite"
            size="medium"
          />
          {loading && (
            <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-black-900/50">
              <div className="small-loader" />
            </div>
          )}
        </div>
      </div>
    </form>
  );
}

export default Form;
