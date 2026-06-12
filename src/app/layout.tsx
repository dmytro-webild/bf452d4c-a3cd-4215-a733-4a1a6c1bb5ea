import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Orlando Private School | Academic Excellence & Character',
  description: 'Discover Orlando Private School, offering personalized attention, strong academics, and a nurturing environment for student growth. Schedule a tour today!',
  keywords: ["private school, Orlando, Florida, academics, education, elementary, middle school, extracurriculars, admissions, tuition, character development"],
  openGraph: {
    "title": "Orlando Private School | Academic Excellence & Character",
    "description": "Discover Orlando Private School, offering personalized attention, strong academics, and a nurturing environment for student growth.",
    "url": "https://www.orlandoprivateschool.com",
    "siteName": "Orlando Private School",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/teacher-with-children-looking-screen-lesson_259150-60331.jpg",
        "alt": "Happy students collaborating on a project in a modern classroom"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Orlando Private School | Academic Excellence & Character",
    "description": "Discover Orlando Private School, offering personalized attention, strong academics, and a nurturing environment for student growth.",
    "images": [
      "http://img.b2bpic.net/free-photo/teacher-with-children-looking-screen-lesson_259150-60331.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
