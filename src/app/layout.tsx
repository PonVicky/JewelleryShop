import type { Metadata } from "next";
import {
  Fraunces,
  Great_Vibes,
  Instrument_Sans,
  Kaisei_HarunoUmi,
  Libre_Baskerville,
} from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const kaiseiHarunoUmi = Kaisei_HarunoUmi({
  variable: "--font-kaisei",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "S.M. Jewellers | Gold, Silver & Diamond Showroom – Lakshmipuram, Madurai",
  description:
    "Madurai's trusted destination for BIS 916 hallmarked gold, certified diamonds, pure silverware, custom bridal commissions, and monthly gold chit schemes at Munichalai Road, Lakshmipuram.",
  icons: {
    icon: "/sites/sm/images/sm-jewellers-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${fraunces.variable} ${libreBaskerville.variable} ${kaiseiHarunoUmi.variable} ${greatVibes.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-white text-[#2C2C2C] font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
