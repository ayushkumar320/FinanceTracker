import type {Metadata} from "next";
import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/theme/ThemeProvider";
import AppDataProvider from "@/components/data/AppDataProvider";
import LayoutClient from "@/components/ui/LayoutClient";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Productivity & Finance Dashboard",
  description:
    "Unified productivity & finance manager: tasks, expenses, budgeting, goals in one modern dashboard.",
  metadataBase: new URL("https://localhost"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground`}
      >
        <ThemeProvider>
          <AppDataProvider>
            <LayoutClient>{children}</LayoutClient>
          </AppDataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
