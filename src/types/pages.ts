import type { ReactNode } from "react";

export interface AdminLayoutProps {
  children: ReactNode;
}

export interface RootLayoutProps {
  children: ReactNode;
}

export interface LoginPageProps {
  searchParams: Promise<{ next?: string }>;
}

export interface RegisterPageProps {
  searchParams: Promise<{ next?: string }>;
}

export interface ShopPageProps {
  searchParams: Promise<{ type?: string }>;
}

export interface ProductPageProps {
  params: Promise<{ id: string }>;
}
