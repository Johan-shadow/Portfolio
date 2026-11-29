import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "وب لب سیتی | تیم توسعه و طراحی",
  description: "طراحی و توسعه سایت با Next.js، React و وردپرس؛ نمونه‌کارها، خدمات و راه‌های ارتباطی.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className="scroll-smooth" lang="fa">
      <body dir="rtl" className={`antialiased font-[dana] overflow-x-hidden max-w-full bg-[#090f1c] text-white scroll-smooth`}>
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}