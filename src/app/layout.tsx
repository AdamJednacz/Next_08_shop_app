import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.scss";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import UserProvider from "@/components/auth/UserProvider";
import CartProvider from "@/components/cart/CartProvider";
import { getSessionUser } from "@/lib/auth/session";
import type { RootLayoutProps } from "@/types/pages";

import { variables } from "@/styles/variables";
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Fasco — sklep z odzieżą", template: "%s | Fasco" },
  description: "Sklep internetowy z odzieżą: t-shirty, koszule, bluzy, spodnie i czapki. Projekt demo w Next.js.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: variables.bg,
};

const RootLayout = async ({ children }: Readonly<RootLayoutProps>) => {
  const user = await getSessionUser();

  return (
    <html lang="pl" className={`${inter.variable} ${serif.variable}`}>
      <body>
        <UserProvider user={user}>
          <CartProvider>
            <Header />
            <main id="main" tabIndex={-1}>{children}</main>
            <Footer />
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
};

export default RootLayout;
