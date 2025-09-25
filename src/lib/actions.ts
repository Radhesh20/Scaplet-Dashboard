"use server";

import * as z from "zod";
import { LoginSchema, RegisterSchema } from "./schemas";

export const login = async (values: z.infer<typeof LoginSchema>) => {
  const validatedFields = LoginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  // In a real application, you would check user credentials against a database.
  // This is a mock implementation.
  const { email, password } = validatedFields.data;

  // Mock user check
  if (password !== "password") {
    return { error: "Invalid email or password!" };
  }
  
  // On successful login, you would create a session.
  return { success: "Login successful! Redirecting..." };
};

export const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedFields = RegisterSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { email, password, name, gender, mobileNumber } = validatedFields.data;

  // In a real application, you would hash the password and store the user in a database.
  // This is a mock implementation.
  console.log("Registering user:", { email, name, gender, mobileNumber });

  return { success: "Registration successful! You can now log in." };
};
