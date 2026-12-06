import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoleReady — Build a stronger application",
  description:
    "Understand your CV's fit, improve your evidence, and create a role-ready application with confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
