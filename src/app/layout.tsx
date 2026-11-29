import type { Metadata } from "next";
import Script from "next/script";
import { en } from "@/lib/i18n/en";
import "./globals.css";

export const metadata: Metadata = {
  title: en.meta.siteTitle,
  description: en.meta.siteDescription,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className="scroll-smooth" lang="en" dir="ltr">
      <body className={`antialiased overflow-x-hidden max-w-full bg-[#090f1c] text-white scroll-smooth`}>
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}
