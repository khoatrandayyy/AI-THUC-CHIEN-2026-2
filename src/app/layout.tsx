import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Core Product & Engineering Team | PM · BA · FE · BE",
  description:
    "Website giới thiệu đội ngũ nòng cốt (PM, BA, FE, BE) — năng lực, kinh nghiệm, dự án tiêu biểu và kênh liên hệ hợp tác.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
