import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://digrous.github.io"),

  title: "Rodrigo Sacco | Software & ServiceNow Developer",

  description:
    "Software & ServiceNow Developer with 4+ years of experience in enterprise solutions, automation, integrations and applied AI.",

  authors: [
    { name: "Rodrigo Sacco" }
  ],

  openGraph: {
    title: "Rodrigo Sacco | Software & ServiceNow Developer",

    description:
      "Explore my professional experience, projects and technical expertise.",

    url: "https://digrous.github.io",
    siteName: "Rodrigo Sacco | Portfolio",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/images/opengraph-image.png",
        alt: "Rodrigo Sacco - Software & ServiceNow Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Rodrigo Sacco | Software & ServiceNow Developer",

    description:
      "Enterprise Solutions, Automation and Applied AI.",

    images: ["/images/opengraph-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />  
        {children}
      </body>
    </html>
  );
}
