"use server";

import * as z from "zod";
import { LoginSchema, RegisterSchema } from "./schemas";
import { getApps, initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { firebaseConfig } from "@/firebase/config";

// Initialize Firebase
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export const login = async (values: z.infer<typeof LoginSchema>) => {
  const validatedFields = LoginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { email, password } = validatedFields.data;

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    switch (error.code) {
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return { error: "Invalid email or password!" };
      default:
        return { error: "Something went wrong. Please try again." };
    }
  }

  return { success: "Login successful! Redirecting..." };
};

export const register = async (values: z.infer<typeof RegisterSchema>) => {
  const validatedFields = RegisterSchema.safeParse(values);

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { name, email, mobileNumber, password, accessLevel, secretKey } = validatedFields.data;

  const adminSecret = "#SCAP-2025-WTR";
  const executiveSecret = "#20-SCAP-25";

  if (accessLevel === "admin" && secretKey !== adminSecret) {
    return { error: "Invalid secret key for admin role." };
  }

  if (accessLevel === "executive" && secretKey !== executiveSecret) {
    return { error: "Invalid secret key for executive role." };
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      id: user.uid,
      name,
      email,
      mobileNumber,
      accessLevel,
    });

    if (accessLevel === 'admin') {
      await setDoc(doc(db, "roles_admin", user.uid), { role: "admin" });
    } else if (accessLevel === 'executive') {
      await setDoc(doc(db, "roles_executive", user.uid), { role: "executive" });
    }

  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
      return { error: "Email is already in use." };
    }
    return { error: "Something went wrong during registration." };
  }

  return { success: "Registration successful! You can now log in." };
};
