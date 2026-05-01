"use client";
import { API_URL } from "@/config";
import { useIntersectionObserver } from "@/hooks";
import { ArrowTriangle } from "@/icons";
import {
  Button,
  SelectInput,
  TextFieldInput,
  Typography,
} from "@/packages/core";
import { fetcher, sortByCountryName } from "@/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Controller, useForm } from "react-hook-form";

const defaultValues = {
  firstName: "",
  lastName: "",
  companyName: "",
  businessEmail: "",
  jobTitle: "",
  reCaptchaCode: "",
  country: "India",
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
  const [countryList, setCountryList] = useState([]);
  const isVisible = !!entry?.isIntersecting;

  useEffect(() => {
    register("reCaptchaCode", { required: "ReCaptcha is required" });
  }, [register]);

  useEffect(() => {
    const fetchCountries = async () => {
      fetcher({
        request: "https://restcountries.com/v3.1/independent?status=true",
        cache: "no-store",
      }).then((data) => {
        setCountryList(data?.sort(sortByCountryName));
      });
    };

    fetchCountries();
  }, []);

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
    newFormData.append("payload[first_name]", data?.firstName);
    newFormData.append("payload[last_name]", data?.lastName);
    newFormData.append("payload[business_email]", data?.businessEmail);
    newFormData.append("payload[company_name]", data?.companyName);
    newFormData.append("payload[country]", data?.country);
    newFormData.append("payload[job_title]", data?.jobTitle);
    newFormData.append("payload[page_url]", window.location.href);
    newFormData.append("g-recaptcha-response", data?.reCaptchaCode);
    try {
      await fetcher({
        request: `${API_URL}/report-request`,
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
            name="firstName"
            control={control}
            rules={{ required: "Please provide first name" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                id="firstName"
                size="medium"
                intent="secondary"
                labelClass="text-white"
                placeholder="First name"
                error={error?.message}
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="lastName"
            control={control}
            rules={{ required: "Please provide last name" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                id="lastName"
                size="medium"
                intent="secondary"
                labelClass="text-white"
                placeholder="Last name"
                error={error?.message}
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="companyName"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent="secondary"
                id="companyName"
                placeholder="Company name"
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
            name="businessEmail"
            control={control}
            type="email"
            rules={{
              required: "Please provide business email",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid Business Email address",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent="secondary"
                id="businessEmail"
                size="medium"
                error={error?.message}
                placeholder="Business email"
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="jobTitle"
            control={control}
            rules={{ required: "Please provide job title" }}
            render={({ field }) => (
              <TextFieldInput
                intent="secondary"
                labelClass="text-white"
                id="jobTitle"
                placeholder="Job title"
                size="medium"
                className="w-full"
                {...field}
              />
            )}
          />
        </div>
        <div className="pt-0 mb-6 md:mb-0">
          <Controller
            name="country"
            control={control}
            rules={{
              required: "Please select country",
            }}
            render={({ field, fieldState: { error } }) => (
              <SelectInput
                options={countryList.map((country) => country.name.common)}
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
        <div>
          <Typography size={16} className="py-0 text-grey-500 md:py-5">
            By clicking on the submit button, I agree with the{" "}
            <Link href="/privacy-policy" target="_blank" className="underline">
              Privacy Policy.
            </Link>
          </Typography>
          <div className="relative mt-6 overflow-hidden md:mt-0 w-fit">
            <Button
              label="Get the report"
              type="submit"
              intent="primaryFill"
              size="medium"
            />
            {loading && (
              <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-black-900/50">
                <div className="small-loader" />
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}

export default Form;
