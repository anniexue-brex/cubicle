import "@cubicle/ui/globals.css";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Hedvig_Letters_Sans, Hedvig_Letters_Serif, Space_Mono } from "next/font/google";
import type { ReactElement } from "react";

export const metadata: Metadata = {
  title: "Cubicle",
  description: "Backoffice experimentation sandbox",
};

const hedvigSans = Hedvig_Letters_Sans({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hedvig-sans",
});

const hedvigSerif = Hedvig_Letters_Serif({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hedvig-serif",
});

const spaceMono = Space_Mono({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-mono",
});

export default function RootLayout({
  children,
}: {
  children: ReactElement;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          `${hedvigSans.variable} ${hedvigSerif.variable} ${spaceMono.variable} font-sans`,
          "whitespace-pre-line overscroll-none antialiased",
        )}
      >
        {children}
      </body>
    </html>
  );
}
