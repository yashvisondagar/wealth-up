import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WealthUp Dashboard",
  description: "Your personalized wealth tracking dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
