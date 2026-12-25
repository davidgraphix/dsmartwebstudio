/**
 * Enquiry field rules shared by the form and the API. Kept free of zod so the
 * browser bundle does not have to carry it.
 */

export const DETAILS_MIN = 20;
export const DETAILS_MAX = 3000;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PHONE_PATTERN = /^[+\d(][\d\s().+-]{5,29}$/;

/** "example.com", "www.example.com/page" or a full http(s) URL. */
export const WEBSITE_PATTERN = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([/?#]\S*)?$/i;

/**
 * Hidden form field that only a bot fills in. The name is deliberately not one
 * a browser would autofill, so a real enquiry is never discarded by mistake.
 */
export const HONEYPOT_FIELD = "contact_reference";

export const FIELD_MESSAGES: Record<string, string> = {
  service: "Select the service you need.",
  name: "Enter your full name.",
  business: "Company name is too long.",
  email: "Enter a valid email address, such as name@company.com.",
  phone: "Enter a valid phone number with its country code, or leave this blank.",
  website: "Enter a valid web address, such as example.com, or leave this blank.",
  country: "Select your country.",
  details: "Tell us a little more. We need at least 20 characters.",
  budget: "Select a budget range.",
  timeline: "Select a timeline.",
};
