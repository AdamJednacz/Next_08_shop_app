import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { getSessionUser } from "@/lib/auth/session";
import type { RegisterPageProps } from "@/types/pages";

export const metadata: Metadata = { title: "Rejestracja", robots: { index: false } };

const RegisterPage = async ({ searchParams }: RegisterPageProps) => {
  if (await getSessionUser()) redirect("/");
  const { next } = await searchParams;
  return <AuthForm mode="signup" next={next} />;
};

export default RegisterPage;
