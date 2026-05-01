"use client";
import {  BASE_API_URL } from "@/config";
import {
  Button,
  TextAreaField,
  TextFieldInput,
  Typography,
} from "@/packages/core";
import { fetcher } from "@/utils";
import { useRouter } from "next/navigation";
import {  useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { Controller, useForm } from "react-hook-form";

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  brief: "",
  contactNumber: "",
  budget: "",
};

function Form() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [apiError, setApiError] = useState("");
  const [isLoading, setLoading] = useState(false);

  const { push } = useRouter();
  const {
    control,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues,
  });

  const onSubmit = async(data) => {
    setApiError("");
    setLoading(true);
    if (!executeRecaptcha) {
      setApiError("reCaptcha is not loaded");
      return;
    }
    const token = await executeRecaptcha('hireFormSubmit');

    try {
      await fetcher({
        request: `${BASE_API_URL}/crm/inquiry-request`,
        data: JSON.stringify({
          ...data,
          token,
          pageUrl: window.location.href,
          budget: `$${data.budget}`,
        }),
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      reset({ ...defaultValues });
      push("/thank-you");
    } catch (error) {
      setApiError(error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form  onSubmit={handleSubmit(onSubmit)}>
      <div className="grid md:grid-cols-2 grid-cols-1 md:gap-[30px] gap-0">
        <div className="mb-6 md:mb-0">
          <Controller
            name="firstName"
            control={control}
            rules={{ required: "First name is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                label="First Name"
                id="firstName"
                size="full"
                intent="secondary"
                labelClass="text-white"
                placeholder=""
                error={error?.message}
                errorClass="text-grey-500 "
                className={error ? "border-error" : ""}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="lastName"
            control={control}
            rules={{ required: "Last Name is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                label="Last Name"
                id="lastName"
                size="full"
                intent="secondary"
                labelClass="text-white"
                placeholder=""
                error={error?.message}
                errorClass="text-grey-500 "
                className={error ? "border-error" : ""}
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
                labelClass="text-white"
                id="email"
                label="Email"
                size="full"
                error={error?.message}
                errorClass="text-grey-500 "
                placeholder=""
                className={error ? "border-error" : ""}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="budget"
            type="number"
            control={control}
            rules={{
              required: "Budget is required",
              pattern: {
                value: /^[0-9]+$/,
                message: "Invalid Budget",
              },
            }}
            render={({ field, fieldState: { error } }) => (
                <TextFieldInput
                  intent="secondary"
                  labelClass="text-white"
                  id="budget"
                  placeholder=" "
                  error={error?.message}
                  errorClass="text-grey-500 "
                  label="Budget (in Dollar)"
                  size="full"
                  icon="$"
                  className={`pl-8 ${error ? "border-error" : ""}`}
                  {...field}
                />
            )}
          />
        </div>
       
      </div>
      <div className="grid grid-cols-1 gap-0 md:grid-row-1 xl:gap-0 md:gap-0">
      <div className="md:pt-[30px] pt-0 mb-5 md:mb-0">
          <Controller
            name="contactNumber"
            control={control}
            type="contactNumber"
            rules={{
              required: "Contact Number is required",
              pattern: {
                value: /^(\+[1-9])?[1-9][0-9]{9,12}$/,
                message: "Invalid Contact Number",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent="secondary"
                labelClass="text-white"
                id="contactNumber"
                error={error?.message}
                errorClass="text-grey-500 "
                placeholder=""
                label="Contact Number"
                size="full"
                className={error ? "border-error" : ""}
                {...field}
              />
            )}
          />
        </div>
        <div className="md:pt-[30px] pt-0 mb-5 md:mb-0">
          <Controller
            name="brief"
            control={control}
            rules={{ required: "Brief is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextAreaField
                intent="secondary"
                errorClass="text-grey-500 "
                labelClass="text-white"
                id="brief"
                error={error?.message}
                placeholder=""
                label="brief"
                size="full"
                className={error ? "border-error" : ""}
                {...field}
              />
            )}
          />
        </div>
      </div>
      <div className="relative pt-0 ">
        {apiError && 
              <Typography
              size={12}
              className={`text-body9 pl-1 sm:pl-0 md:pl-0 text-grey-500 md:-bottom-[25px] -bottom-[21px]`}>
              {apiError}
            </Typography>
              
        }
        </div>
        <div className="relative mt-6 overflow-hidden md:mt-8 w-fit">
          <Button
            label="Submit"
            type="submit"
            intent="blackFill"
            className="bg-transparent border border-white"
          />
          {isLoading && (
            <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-black-900/50">
              <div className="small-loader" />
            </div>
          )}
        </div>
    </form>
  );
}

export default Form;
