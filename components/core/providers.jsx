"use client";
import { VisibleProvider } from "@/context/VisibleContext";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";

export const Providers = ({ children }) => {
  return (
    <VisibleProvider>
      <GoogleReCaptchaProvider
        reCaptchaKey={process.env.NEXT_PUBLIC_GOOGLE_RECAPTCHA_SITE_KEY}>
        {children}
      </GoogleReCaptchaProvider>
    </VisibleProvider>
  );
};
