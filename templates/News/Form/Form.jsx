"use client";
import CheckBox from "@/components/CheckBox";
import { Button, TextFieldInput, Typography } from "@/packages/core";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";

const defaultValues = {
  name: "",
  email: "",
  comment: "",
  organization: "",
  budget: "",
  reCaptchaCode: "",
};
export default function Form() {
  const { control, handleSubmit } = useForm({
    defaultValues,
  });
  const onSubmit = () => {};
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-x-5">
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
              placeholder="*email"
              className={`w-full text-white ${error ? "border-error" : ""}`}
              {...field}
            />
          )}
        />
        <Button
          size="normal"
          label="Register"
          type="submit"
          intent="whiteFill"
        />
      </div>
      <div className="mt-5">
        <div className="flex items-start mb-3">
          <CheckBox
            defaultChecked
            label="policy-and-services"
            checkBoxId="any"
          />
          <label htmlFor="policy-and-services" className="ml-3 cursor-pointer">
            <Typography as="p" size={14} className="text-grey-500">
              I consent to processing of my personal data entered above for the
              purpose of receiving newsletter. refer to the{" "}
              <Link href={"/privacy-policy"} legacyBehavior>
                <Typography
                  as="span"
                  size={14}
                  className="underline text-crayola-900 text-body8 w-fit">
                  ViitorCloud Privacy Notice
                </Typography>
              </Link>
            </Typography>
          </label>
        </div>
      </div>
    </form>
  );
}
