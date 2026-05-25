import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const tajawal = Tajawal({
  variable: "--font-sans",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "SNEK DZ — خفيف وظريف",
  description:
    "أسرع وجبة، ألذ طعم — برغر، شاورما، بطاطس... كل اللي تشتهيه بمكان واحد. التوصيل متاح في بني حواء.",
  openGraph: {
    title: "SNEK DZ — خفيف وظريف",
    description:
      "أسرع وجبة، ألذ طعم — برغر، شاورما، بطاطس... كل اللي تشتهيه بمكان واحد.",
    type: "website",
    locale: "ar_DZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <LangProvider>
          <Navbar />
          <main>{children}</main>
          <WhatsAppButton />
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
