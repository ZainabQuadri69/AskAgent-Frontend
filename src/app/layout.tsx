import type { Metadata } from "next";
import { Inter } from "next/font/google";
// @ts-ignore - allow side-effect import of global CSS without a .d.ts declaration
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import LayoutWrapper from "@/components/layout/LayoutWrapper";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const metadata: Metadata = {
  title: "AskAgent - Turn any website into a smart assistant",
  description:
    "AskAgent transforms any website into an AI-powered voice and chat assistant in seconds, providing instant answers to your visitors' questions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100 selection:bg-gray-900 selection:text-white dark:selection:bg-white dark:selection:text-black`}
      >
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
            <LayoutWrapper>{children}</LayoutWrapper>
          </ThemeProvider>
      </body>
    </html>
  );
}
