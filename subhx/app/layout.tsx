import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "SubHX Auth",
  description: "Secure OAuth 2.0 authentication system by SubHX",
  keywords: "subhx, auth, oauth, jwt, nextjs",
  authors: [{ name: "SubHX" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Suspense>{children}</Suspense>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
