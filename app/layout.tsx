import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grace For Impact | Admin Dashboard",
  description: "Management portal for job placements and applications.",
};

import { Inter } from "next/font/google";
import ReduxProvider from "@/lib/redux-provider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <ReduxProvider>
          {children}
          <Toaster position="top-right" richColors />
        </ReduxProvider>
      </body>
    </html>
  );
}
