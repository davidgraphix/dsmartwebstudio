import { z } from "zod";
import { QUOTE_SERVICE_OPTIONS } from "@/data/services";
import { TIMELINE_OPTIONS } from "@/data/pricing";
import { DETAILS_MAX, DETAILS_MIN, PHONE_PATTERN, WEBSITE_PATTERN } from "./enquiry-fields";

/**
 * Server-side schema for an enquiry. The form runs the same patterns from
 * `enquiry-fields.ts` for quick feedback, but this is the check that counts.
 */

const text = (min: number, max: number) => z.string().trim().min(min).max(max);

export const quoteSchema = z.object({
  service: z.enum(QUOTE_SERVICE_OPTIONS as unknown as [string, ...string[]]),
  name: text(2, 80),
  business: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().min(5).max(160).email(),
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN)
    .optional()
    .or(z.literal("")),
  website: z.string().trim().max(200).regex(WEBSITE_PATTERN).optional().or(z.literal("")),
  country: text(2, 60),
  details: text(DETAILS_MIN, DETAILS_MAX),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  timeline: z.enum(TIMELINE_OPTIONS as unknown as [string, ...string[]]).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/g;
const CONTROL_CHARS_EXCEPT_NEWLINE = /[\u0000-\u0009\u000B-\u001F\u007F]/g;

/** Strips control characters and collapses whitespace. Always a single line. */
export function sanitize(value: string): string {
  return value.replace(CONTROL_CHARS, " ").replace(/ {2,}/g, " ").trim();
}

/** Same, but keeps the paragraphs a person typed into a long-form field. */
export function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_CHARS_EXCEPT_NEWLINE, " ")
    .replace(/ {2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
