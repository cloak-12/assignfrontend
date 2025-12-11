import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tredence Org Management",
  description: "Frontend assignment - Organization Management UI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
