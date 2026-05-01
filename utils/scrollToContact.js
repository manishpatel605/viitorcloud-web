"use client";

export const scrollToContact = () => {
  document?.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  document?.getElementById("name")?.focus();
};
export default scrollToContact;
