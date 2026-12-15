import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { PawTrail } from "@/components/PawTrail";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lavanyathakre-com.vercel.app"),
  title: {
    default: "Lavanya Thakre · Health Data Analyst",
    template: "%s · Lavanya Thakre",
  },
  description:
    "Lavanya Thakre is a Melbourne-based health data analyst: SQL, Python and Power BI, clinical data governance, and a Master of Data Science from Monash.",
  openGraph: {
    title: "Lavanya Thakre · Health Data Analyst",
    description:
      "Biotech roots, a Master of Data Science from Monash, and dashboards people can trust.",
    url: "https://lavanyathakre-com.vercel.app",
    siteName: "Lavanya Thakre",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${instrument.variable} ${inter.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen">
        {children}
        <PawTrail />
      </body>
    </html>
  );
}
