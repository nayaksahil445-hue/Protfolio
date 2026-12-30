import type { Metadata, Viewport } from "next";
import { Anton, JetBrains_Mono, Plus_Jakarta_Sans, Satisfy } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site-config";
import { projects } from "@/data/projects";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const satisfy = Satisfy({
  variable: "--font-satisfy",
  subsets: ["latin"],
  weight: ["400"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0D0B0E" },
    { media: "(prefers-color-scheme: light)", color: "#0D0B0E" },
  ],
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Sahil Nayak",
  },
  description: siteConfig.description,
  applicationName: "Sahil Nayak Portfolio",
  keywords: [
    "Sahil Nayak",
    "Sahil Nayak Developer",
    "Sahil Nayak Portfolio",
    "Sahil Nayak LinkedIn",
    "sahil-nayak-dev",
    "Sahil Nayak Full Stack Developer",
    "Sahil Nayak AI Engineer",
    "Sahil Nayak Bhubaneswar",
    "Sahil Nayak Odisha",
    "Sahil Nayak BEC",
    "Sahil Nayak BPUT",
    "Sahil Nayak OSP",
    "Sahil Nayak Resume",
    "Odisha Service Point",
    "TechSpire 1.0 Winner",
    "Full Stack Developer Bhubaneswar",
    "Full Stack Developer Odisha",
    "AI ML Engineer India",
    "Next.js React Developer India",
    "Python OpenCV Developer",
    "Computer Science Data Science Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedinClean }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  classification: "Portfolio & Software Engineering",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: "Sahil Nayak — Portfolio",
    locale: "en_IN",
    alternateLocale: ["en_US"],
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Full Stack Developer & AI Engineer Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${siteConfig.url}/twitter-image`],
    creator: "@sahilnayakdev",
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "en-US": "/",
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
    apple: [{ url: "/profile.jpg", sizes: "180x180", type: "image/jpeg" }],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "IN-OR",
    "geo.placename": "Bhubaneswar, Odisha, India",
    "geo.position": "20.2961;85.8245",
    ICBM: "20.2961, 85.8245",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        givenName: "Sahil",
        familyName: "Nayak",
        alternateName: [
          "Sahil Nayak Dev",
          "sahil-nayak-dev",
          "Sahil Nayak OSP",
          "nayaksahil445-hue",
        ],
        url: siteConfig.url,
        image: [
          `${siteConfig.url}/hero-portrait.png`,
          `${siteConfig.url}/profile.jpg`,
        ],
        sameAs: [
          siteConfig.linkedinClean,
          siteConfig.github,
          "https://github.com/nayaksahil445-hue",
        ],
        jobTitle: "Full Stack Developer & AI Engineer",
        description: siteConfig.description,
        email: `mailto:${siteConfig.email}`,
        telephone: siteConfig.phone,
        nationality: {
          "@type": "Country",
          name: "India",
        },
        knowsLanguage: ["English", "Hindi", "Odia"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhubaneswar",
          addressRegion: "Odisha",
          postalCode: "751001",
          addressCountry: "IN",
        },
        knowsAbout: [
          "Full Stack Web Development",
          "Artificial Intelligence",
          "Machine Learning",
          "Computer Vision",
          "Next.js",
          "React.js",
          "TypeScript",
          "JavaScript",
          "Python",
          "Java",
          "C Programming",
          "OpenCV",
          "Node.js",
          "Express.js",
          "FastAPI",
          "MySQL",
          "SQLite",
          "MongoDB",
          "Docker",
          "Vercel",
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: "Full Stack Developer & AI Engineer",
          occupationLocation: {
            "@type": "City",
            name: "Bhubaneswar, Odisha, India",
          },
          skills: "React, Next.js, Node.js, Python, OpenCV, MySQL, Machine Learning",
        },
        worksFor: {
          "@type": "Organization",
          name: "Odisha Service Point (OSP)",
          url: "https://osp24.vercel.app/",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Bhubaneswar Engineering College (BEC)",
            url: "http://becbbsr.ac.in/",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Biju Patnaik University of Technology (BPUT)",
            url: "https://www.bput.ac.in/",
          },
          {
            "@type": "EducationalOrganization",
            name: "National Institute of Electronics & Information Technology (NIELIT)",
            url: "https://nielit.gov.in/",
          },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "AI & Machine Learning Internship Certificate",
            recognizedBy: {
              "@type": "Organization",
              name: "Central Tool & Training Center (CTTC), Govt. of India",
            },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Full-Stack Web Development Certification",
            recognizedBy: { "@type": "Organization", name: "Apna College" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Front-End Development Certification",
            recognizedBy: { "@type": "Organization", name: "Meta (Coursera)" },
          },
          {
            "@type": "EducationalOccupationalCredential",
            name: "Responsive Web Design Certification",
            recognizedBy: { "@type": "Organization", name: "freeCodeCamp" },
          },
        ],
        award: [
          "1st Place — BPUT Project Exhibition 2025 (Odisha Service Point)",
          "Winner — TECHSPIRE 1.0 Hackathon (NIT Bhubaneswar, Team Alpha Coders)",
          "2nd Place — College-Level Coding Competition 2024 (BEC)",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "Sahil Nayak — Portfolio",
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#person` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        mainEntity: { "@id": `${siteConfig.url}/#person` },
        dateCreated: "2025-01-01T00:00:00Z",
        dateModified: "2026-12-30T00:00:00Z",
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects-list`,
        name: "Featured Projects by Sahil Nayak",
        itemListElement: projects.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: p.title,
            description: p.description,
            applicationCategory: "WebApplication",
            operatingSystem: "Web Browser",
            author: { "@id": `${siteConfig.url}/#person` },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "INR",
            },
            ...(p.liveUrl ? { url: p.liveUrl } : {}),
            ...(p.githubUrl ? { codeRepository: p.githubUrl } : {}),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.url}/#about` },
          { "@type": "ListItem", position: 3, name: "Internships", item: `${siteConfig.url}/#experience` },
          { "@type": "ListItem", position: 4, name: "Work", item: `${siteConfig.url}/#work` },
          { "@type": "ListItem", position: 5, name: "Skills", item: `${siteConfig.url}/#skills` },
          { "@type": "ListItem", position: 6, name: "Journey", item: `${siteConfig.url}/#journey` },
          { "@type": "ListItem", position: 7, name: "Contact", item: `${siteConfig.url}/#contact` },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="me" href={siteConfig.linkedinClean} />
        <link rel="me" href={siteConfig.github} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${anton.variable} ${jetbrainsMono.variable} ${satisfy.variable} antialiased bg-[#0D0B0E] text-[#F7F2EF] min-h-screen flex flex-col overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
