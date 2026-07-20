import { z } from "zod";

export const subscriptionSchema = z.object({
  email: z.string().email("Invalid email address"),

  captchaToken: z.string().min(1, "Captcha verification required"),
});
