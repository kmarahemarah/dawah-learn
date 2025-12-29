import type { Metadata } from "next";
import { Geist, Geist_Mono,Amiri } from "next/font/google";
import { Toaster } from 'react-hot-toast';
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const amiri = Amiri({
  subsets: ["arabic"], // دعم العربية
  weight: ["400", "700"], // عادي وغامق (Bold)
});


export const metadata: Metadata = {
 title: "تعلم الدعوة",
  description: "مصدر موثوق للشبهات وأجوبتها",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${amiri.className}${geistSans.variable} ${amiri.className} ${geistMono.variable} antialiased`}      >
        {children}
        <Toaster position="bottom-left" />
      </body>
    </html>
  );
}
