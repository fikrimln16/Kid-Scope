import "./globals.css";

import { Inter } from "next/font/google";

import { AssessmentProvider } from "@/context/assessment-context";

const inter = Inter({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-slate-50`}>
        <AssessmentProvider>{children}</AssessmentProvider>
      </body>
    </html>
  );
}
