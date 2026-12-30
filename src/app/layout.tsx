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
    "Sahil Nayak LinkedIn",
    "sahil-nayak-dev",
    "Sahil Nayak Full Stack Developer",
    "Sahil Nayak AI Engineer",
    "Sahil Nayak Bhubaneswar",
    "Sahil Nayak Odisha",
    "Sahil Nayak BEC",
    "Sahil Nayak BPUT",
    "Sahil Nayak OSP",
    "Sahil Nayak Software Engineer",
    "Sahil Nayak Resume",
    "Full Stack Developer Odisha",
    "Full Stack Developer Bhubaneswar",
    "AI Developer India",
    "React Developer Odisha",
    "Next.js Developer India",
    "MERN Stack Developer Bhubaneswar",
    "Computer Science and Data Science Portfolio",
    "Odisha Service Point Founder",
    "BPUT Exhibition 1st Place Winner",
    "Python OpenCV Developer",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.linkedinClean }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  classification: "Portfolio & Software Engineering",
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
    siteName: "Sahil Nayak Portfolio & Tech Space",
    locale: "en_US",
    images: [
      {
        url: `${siteConfig.url}/profile.jpg`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Full Stack Developer & AI Engineer (LinkedIn: sahil-nayak-dev)`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${siteConfig.url}/profile.jpg`],
    creator: "@sahilnayakdev",
    site: "@sahilnayakdev",
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      "en-US": siteConfig.url,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/profile.jpg", sizes: "180x180", type: "image/jpeg" },
    ],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "IN-OR",
    "geo.placename": "Bhubaneswar, Odisha, India",
    "geo.position": "20.2961;85.8245",
    "ICBM": "20.2961, 85.8245",
    "format-detection": "telephone=yes, address=yes, email=yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Comprehensive Schema.org JSON-LD structured data for Google Knowledge Graph & Rich Results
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
          "Sahil Nayak LinkedIn",
          "Sahil Nayak OSP",
          "nayaksahil445",
        ],
        url: siteConfig.url,
        image: `${siteConfig.url}/profile.jpg`,
        sameAs: [
          siteConfig.linkedin,
          siteConfig.linkedinClean,
          siteConfig.github,
          "https://github.com/nayaksahil445-hue",
        ],
        jobTitle: "Full Stack Developer & AI Engineer",
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        nationality: "Indian",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bhubaneswar",
          addressRegion: "Odisha",
          postalCode: "751001",
          addressCountry: "India",
        },
        knowsAbout: [
          "Full Stack Web Development",
          "Artificial Intelligence & Machine Learning",
          "Next.js",
          "React.js",
          "TypeScript",
          "JavaScript",
          "Python",
          "OpenCV & Computer Vision",
          "MERN Stack",
          "Node.js",
          "Express.js",
          "FastAPI",
          "MySQL",
          "SQLite",
          "Tailwind CSS",
          "Docker",
          "Cloud Deployment",
        ],
        worksFor: {
          "@type": "Organization",
          name: "Odisha Service Point (OSP)",
          url: "https://osp24.vercel.app/",
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Bhubaneswar Engineering College (BEC)",
            url: "http://becbbsr.ac.in/",
          },
          {
            "@type": "EducationalOrganization",
            name: "Biju Patnaik University of Technology (BPUT)",
            url: "https://www.bput.ac.in/",
          },
          {
            "@type": "EducationalOrganization",
            name: "National Institute of Electronics & Information Technology (NIELIT)",
            url: "https://nielit.gov.in/",
          },
        ],
        award: [
          "1st Place - BPUT Project Exhibition 2025 (SDG-focused OSP platform)",
          "Winner - TECHSPIRE 1.0 Hackathon (NIT BBSR, Team Alpha Coders, Tourism Tech theme)",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "Sahil Nayak Dev Portfolio",
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profilepage`,
        url: siteConfig.url,
        name: `${siteConfig.name} - Full Stack Developer & AI Engineer Portfolio`,
        mainEntity: {
          "@id": `${siteConfig.url}/#person`,
        },
        dateCreated: "2025-01-01T00:00:00Z",
        dateModified: "2026-03-01T00:00:00Z",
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
            author: {
              "@id": `${siteConfig.url}/#person`,
            },
            ...(p.liveUrl ? { url: p.liveUrl } : {}),
            ...(p.githubUrl ? { downloadUrl: p.githubUrl } : {}),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Sahil Nayak",
            item: `${siteConfig.url}/#about`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Projects",
            item: `${siteConfig.url}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Contact",
            item: `${siteConfig.url}/#contact`,
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="me" href={siteConfig.linkedin} />
        <link rel="me" href={siteConfig.linkedinClean} />
        <link rel="me" href={siteConfig.github} />
        <link rel="canonical" href={siteConfig.url} />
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
