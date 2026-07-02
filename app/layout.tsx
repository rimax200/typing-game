import type { Metadata } from "next";
import "./globals.css";
import DesktopGate from "@/components/DesktopGate";

export const metadata: Metadata = {
  title: "Typing Game",
  description: "A fast, beautiful typing game for desktop and iPad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <DesktopGate>{children}</DesktopGate>
      </body>
    </html>
  );
}
