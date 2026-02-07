import type { Metadata } from "next";
import { poppins, roboto } from "@/ui/fonts";
import Header from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cedro Adventures",
  description: "Unforgettable travel experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} ${roboto.className} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
