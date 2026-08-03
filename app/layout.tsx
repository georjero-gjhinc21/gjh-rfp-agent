import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RFP Response Agent — Docket",
  description:
    "Upload an RFP, extract requirements, answer targeted questions, and generate a compliant proposal response.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
