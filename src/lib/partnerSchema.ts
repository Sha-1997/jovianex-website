import { z } from "zod";

export const partnerSchema = z.object({
  companyName: z.string().min(3, "company name is required"),

  website: z
    .string()
    .trim()
    .min(1, "Website is required")
    .regex(
      /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i,
      "Please enter a valid website URL",
    ),

  contactName: z.string().min(1, "contact name is required"),

  email: z.string().email("Invalid email address"),

  partnerType: z.string().min(1, "Enquiry type is required"),

  details: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message too long"),

  captchaToken: z.string().min(1, "Captcha verification required"),
});
