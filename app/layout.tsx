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

  title: {
    default: "Rodrigo Sacco | Software Developer",
    template: "%s | Rodrigo Sacco",
  },

  description:
    "Software and ServiceNow Developer with over 4 years of experience in enterprise solutions, automation, integrations and artificial intelligence.",

  applicationName: "Rodrigo Sacco Portfolio",

  authors: [
    {
      name: "Rodrigo Sacco",
      url: "https://digrous.github.io",
    },
  ],

  creator: "Rodrigo Sacco",

  keywords: [
    "Rodrigo Sacco",
    "Digrous",
    "Software Developer",
    "Software Engineer",
    "ServiceNow Developer",
    "JavaScript",
    "TypeScript",
    "Python",
    "React",
    "Next.js",
    "Artificial Intelligence",
    "Enterprise Automation",
    "Portfolio",
  ],

  robots: {
    index: false,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://digrous.github.io",
    siteName: "Rodrigo Sacco Portfolio",
    title: "Rodrigo Sacco | Software Developer",
    description:
      "Explore my professional experience, personal projects and passion for software engineering, automation and artificial intelligence.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Rodrigo Sacco | Software Developer",
    description:
      "Software & ServiceNow Developer | Enterprise Solutions | Applied AI",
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
