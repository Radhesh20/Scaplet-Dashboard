import * as z from "zod";

export const LoginSchema = z.object({
  email: z.string().email({
    message: "A valid email is required",
  }),
  password: z.string().min(1, {
    message: "Password is required",
  }),
});

export const RegisterSchema = z
  .object({
    name: z.string().min(2, {
      message: "Name must be at least 2 characters",
    }),
    gender: z.enum(["male", "female", "other"], {
      required_error: "Please select a gender",
    }),
    mobileNumber: z.string().min(10, {
      message: "Mobile number must be at least 10 digits",
    }),
    email: z.string().email({
      message: "A valid email is required",
    }),
    password: z.string().min(8, {
      message: "Password must be at least 8 characters",
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
