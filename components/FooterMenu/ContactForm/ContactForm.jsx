"use client";
import CheckBox from "@/components/CheckBox";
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
import { useCallback, useEffect, useRef } from "react";
import { Controller, useForm } from "react-hook-form";

const defaultValues = {
  name: "",
  email: "",
  comment: "",
  organization: "",
  budget: "",
  reCaptchaCode: "",
};

function ContactForm() {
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
  const entry = useIntersectionObserver(ref, {
    threshold: 0.2,
    freezeOnceVisible: true,
  });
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

  const onSubmit = (data) => {
    const newFormData = new FormData();
    newFormData.append("payload[name]", data?.name);
    newFormData.append("payload[email]", data?.email);
    newFormData.append("payload[contact_no]", data?.phone);
    newFormData.append("payload[budget]", data?.budget);
    newFormData.append("payload[message]", data?.comment);
    newFormData.append("payload[type]", "keep-in-touch-form");
    newFormData.append("payload[page_url]", window.location.href);
    newFormData.append("g-recaptcha-response", data?.reCaptchaCode);
    fetcher({
      request: `${API_URL}/inquiry-request`,
      data: newFormData,
      method: "POST",
    })
      .then(() => {
        reset({ ...defaultValues });
        reCaptchaRef.current.reset();
        push("/thank-you");
      })
      .catch(() => {});
  };

  const reCaptchaError = errors?.reCaptchaCode?.message;
  return (
    <form ref={ref} onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-0 md:gap-y-4">
        <div className="mb-6 md:mb-0">
          <Controller
            name="name"
            control={control}
            rules={{ required: "Name is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                id="name"
                size="normal"
                intent="secondary"
                labelClass="text-white"
                placeholder="Name"
                className={`w-full ${error ? "border-error" : ""}`}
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
                size="normal"
                placeholder="*Business Email"
                className={`w-full ${error ? "border-error" : ""}`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="organization"
            control={control}
            rules={{
              required: "Organization is required",
            }}
            render={({ field, fieldState: { error } }) => (
              <TextFieldInput
                intent="secondary"
                labelClass="text-white"
                id="organization"
                placeholder="*Organization"
                size="small"
                className={`w-full ${error ? "border-error" : ""}`}
                {...field}
              />
            )}
          />
        </div>
        <div className="mb-6 md:mb-0">
          <Controller
            name="interest"
            type="number"
            control={control}
            rules={{
              required: "Interest is required",
              pattern: {
                value: /^[0-9]+$/,
                message: "Invalid interest",
              },
            }}
            render={({ field, fieldState: { error } }) => (
              <SelectInput
                options={["interest 1", "interest 2"]}
                icon={<ArrowTriangle className="ml-3" />}
                intent="withoutRing"
                className="flex items-center justify-between w-4/5 bg-black-700 text-grey-500 text-body1"
                iconClass="ml-3"
                optionWrapperClass="hover:bg-black-700 text-white text-body8 bg-black-900 text-grey-500 px-4 py-2"
                activeSelect="rounded-b-[0px]"
                menuClass="ring-black-600 ring-0 bg-black-900"
                selectedClass="text-white"
                defaultValue="*Interest"
                size="medium"
                {...field}
              />
            )}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-0 md:grid-row-1 xl:gap-0 md:gap-0">
        <div className="pt-0 mb-5 md:pt-4 md:mb-0">
          <Controller
            name="comment"
            control={control}
            rules={{ required: "Comment is required" }}
            render={({ field, fieldState: { error } }) => (
              <TextAreaField
                intent="secondary"
                labelClass="text-white"
                id="comment"
                placeholder="*Message"
                size="normal"
                className={`w-full ${error ? "border-error" : ""}`}
                {...field}
              />
            )}
          />
        </div>
      </div>
      <div className="mt-5">
        <div className="flex items-start mb-3">
          <CheckBox
            defaultChecked
            label="policy-and-services"
            checkBoxId="any"
          />
          <label htmlFor="policy-and-services" className="ml-3 cursor-pointer ">
            <Typography as="p" size={14} className="font-light text-grey-500">
              I would like to receive communications from ViitorCloud. I
              understand that I can unsubscribe at any time. I have read{" "}
              <Link href={"/privacy-policy"} legacyBehavior>
                <Typography
                  as="span"
                  size={14}
                  className="underline text-crayola-900 text-body8 w-fit">
                  Privacy Policy.
                </Typography>
              </Link>
            </Typography>
          </label>
        </div>
      </div>
      <div className="mt-4">
        <div className="mt-5 text-right">
          <Button
            size="normal"
            label="submit"
            type="submit"
            intent="whiteOutline"
          />
        </div>
      </div>
    </form>
  );
}

export default ContactForm;
