import { z } from "zod";

const phoneRegex = new RegExp(
  /^\d{10}$/
);

export const contactSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().regex(phoneRegex, {
    message: "Phone number must be 10 digits.",
  }),
});
