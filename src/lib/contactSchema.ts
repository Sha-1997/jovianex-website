import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),

  companyName: z.string().optional().default(""),

  email: z.string().email("Invalid email address"),

  phone: z.string().regex(/^[0-9+\-\s()]{7,20}$/, "Invalid phone number"),

  EnquiryType: z.string().min(1, "Enquiry type is required"),

  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message too long"),

  captchaToken: z.string().min(1, "Captcha verification required"),
});
