"use client";
import { BASE_API_URL } from "@/config";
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
import { useRef, useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Controller, useForm } from "react-hook-form";

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  brief: "",
  company: "",
  contactNumber: "",
  interest: "",
};

function Form({
  variant = "secondary",
  selectVariant = "withoutRing",
  privacyText = "text-grey-500",
  setModalState = () => {},
  buttonVariant = "primaryFill",
  onToggleMenu = () => {},
}) {
  const router = useRouter();
  const { control, handleSubmit, reset } = useForm({
    defaultValues,
  });
  const ref = useRef(null);
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setApiError("");
    setLoading(true);
    if (!executeRecaptcha) {
      setApiError("reCaptcha is not loaded");
      return;
    }

    const token = await executeRecaptcha("formSubmit");
    try {
      await fetcher({
        request: `${BASE_API_URL}/crm/contact-us`,
        data: JSON.stringify({ ...data, token, pageUrl: window.location.href }),
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      reset({ ...defaultValues });
      setModalState(false);
      // onToggleMenu();
      router.push("/thank-you");
    } catch (error) {
      setApiError(error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      ref={ref}
      onSubmit={handleSubmit(onSubmit)}
      className="bg-grey-200 rounded-lg px-4 py-7"
    >
      <div className="grid grid-cols-1 md:gap-3 gap-0">
        <div className="mb-3 md:mb-0">
          <Controller
            name="firstName"
            control={control}
            rules={{ required: "Please provide first name" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                // label="Name"
                id="firstName"
                size="medium"
                intent={variant}
                labelClass="text-white"
                placeholder="First Name"
                error={error?.message}
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-3 md:mb-0">
          <Controller
            name="lastName"
            control={control}
            rules={{ required: "Please provide last name" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                // label="Name"
                id="lastName"
                size="medium"
                intent={variant}
                labelClass="text-white"
                placeholder="Last Name"
                error={error?.message}
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-3 md:mb-0">
          <Controller
            name="company"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent={variant}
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
        <div className="mb-3 md:mb-0">
          <Controller
            name="email"
            control={control}
            type="email"
            rules={{
              required: "Please provide email",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent={variant}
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
        <div className="mb-3 md:mb-0">
          <Controller
            name="contactNumber"
            control={control}
            type="number"
            rules={{
              pattern: {
                value: /^(\+[1-9])?[1-9][0-9]{9,12}$/,
                message: "Please provide valid contact number",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent={variant}
                labelClass="text-white"
                id="contactNumber"
                placeholder="Contact Number"
                type="number"
                size="medium"
                error={error?.message}
                className={`${error ? "border-error" : ""} w-full`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-3 md:mb-0 w-full">
          <Controller
            name="interest"
            control={control}
            rules={{
              required: "Please select interest",
            }}
            render={({ field, fieldState: { error } }) => (
              <SelectInput
                options={[
                  "Request for Proposal",
                  "Partnership",
                  "Media",
                  "Careers",
                  "Request a call",
                ]}
                icon={<ArrowTriangle className="ml-3" />}
                intent={selectVariant}
                className={` flex w-full items-center justify-between text-body1 h-[38px] ${
                  (error ? "border border-error " : "",
                  variant === "secondary"
                    ? "bg-black-700 text-grey-500"
                    : "text-black-900 bg-white")
                } `}
                iconClass="ml-3"
                optionWrapperClass="hover:bg-black-700 text-white text-body8 bg-black-900 text-grey-500 p-4"
                activeSelect="rounded-b-[0px]"
                menuClass="ring-black-600 ring-0 bg-black-900"
                selectedClass={` ${
                  variant === "secondary" ? "text-white" : "text-black-900"
                }`}
                size="medium"
                labelClass="text-white"
                error={error?.message}
                {...field}
                value="Interest"
              />
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-0 md:grid-row-1 xl:gap-0 md:gap-0">
        <div className="md:pt-3 pt-0 mb-3 md:mb-0">
          <Controller
            name="brief"
            control={control}
            rules={{ required: "Please provide brief to serve you better" }}
            render={({ field, fieldState: { error } }) => (
              <TextAreaField
                intent={variant}
                labelClass="text-white"
                id="brief"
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
      {apiError && (
        <Typography
          size={12}
          className={`text-body9 pl-1 sm:pl-0 md:pl-0 text-error`}
        >
          {apiError}
        </Typography>
      )}
      <div>
        <Typography size={16} className={`py-0 md:pt-3 md:pb-5 ${privacyText}`}>
          By clicking on the submit button, I agree with the{" "}
          <Link
            href="/privacy-policy"
            target="_blank"
            className="text-crayola-900 hover:underline"
          >
            Privacy Policy.
          </Link>
        </Typography>
        <div className="relative mt-6 overflow-hidden md:mt-0 w-full">
          <Button
            label="Submit"
            type="submit"
            intent={buttonVariant}
            size="medium"
            className="w-full justify-center"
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
