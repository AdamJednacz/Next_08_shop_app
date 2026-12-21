import type { ReactNode } from "react";
import type { User } from "@/types";

export interface AuthFormProps {
  mode: "signin" | "signup";
  next?: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: "text" | "email" | "password";
  autoComplete: string;
  hint?: string;
}

export interface UserProviderProps {
  user: User | null;
  children: ReactNode;
}
