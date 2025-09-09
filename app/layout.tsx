import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Alex Johnson - Software Engineer Portfolio",
  description:
    "Personal portfolio of Alex Johnson, a software engineer with 5 years of experience in Java, Spring Boot, React.js, and Oracle DB. Currently pursuing Master's in Web Science.",
  generator: "v0.app",
  keywords: ["software engineer", "java", "spring boot", "react", "oracle db", "web science"],
  authors: [{ name: "Alex Johnson" }],
  openGraph: {
    title: "Alex Johnson - Software Engineer Portfolio",
    description: "Personal portfolio showcasing 5 years of software engineering experience",
    type: "website",
    locale: "en_US",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Alex Johnson",
              jobTitle: "Software Engineer",
              description:
                "Software engineer with 5 years of experience specializing in Java, Spring Boot, React.js, and Oracle DB",
              knowsAbout: ["Java", "Spring Boot", "React.js", "Oracle DB", "Web Science"],
              alumniOf: {
                "@type": "EducationalOrganization",
                name: "University (Master's in Web Science - In Progress)",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
