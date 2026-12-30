import type { Metadata } from "next";
import { Noto_Sans_Arabic, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-latin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "بيوت العقارية | Biyout Immobilier - منصة العقارات في الجزائر",
  description: "منصة بيوت العقارية — وجهتك الأولى للبحث عن العقارات في الجزائر. بيع، شراء، إيجار، عطل صيفية ومشاريع جديدة عبر جميع الولايات.",
  keywords: [
    "عقارات الجزائر",
    "بيوت العقارية",
    "شقق للبيع في الجزائر",
    "إيجار عقارات",
    "عطل صيفية الجزائر",
    "مشاريع سكنية جديدة",
    "immobilier Algerie",
    "Biyout Immobilier",
    "appartements Algerie",
    "location Algerie",
  ],
  authors: [{ name: "بيوت العقارية - Biyout Immobilier" }],
  openGraph: {
    title: "بيوت العقارية | Biyout Immobilier",
    description: "منصة عقارية جزائرية شاملة تغطي جميع الولايات",
    siteName: "بيوت العقارية",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${notoSansArabic.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
