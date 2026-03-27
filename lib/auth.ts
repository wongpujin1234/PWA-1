import { type CountryCode, parsePhoneNumberFromString } from "libphonenumber-js";

const DEFAULT_REGION = (process.env.DEFAULT_PHONE_REGION ?? "US") as CountryCode;

export type NormalizedIdentifier =
  | { type: "email"; value: string }
  | { type: "phone"; value: string };

export function normalizeIdentifier(raw: string): NormalizedIdentifier | null {
  const value = raw.trim();
  if (!value) return null;

  if (value.includes("@")) {
    const email = value.toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) return null;
    return { type: "email", value: email };
  }

  const phone = parsePhoneNumberFromString(value, DEFAULT_REGION);
  if (!phone || !phone.isValid()) return null;

  return { type: "phone", value: phone.number };
}
