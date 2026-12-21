import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AuthForm from "@/components/auth/AuthForm";
import { getSessionUser } from "@/lib/auth/session";
import type { LoginPageProps } from "@/types/pages";

export const metadata: Metadata = { title: "Logowanie", robots: { index: false } };

const LoginPage = async ({ searchParams }: LoginPageProps) => {
  if (await getSessionUser()) redirect("/");
  const { next } = await searchParams;
  return <AuthForm mode="signin" next={next} />;
};

export default LoginPage;
