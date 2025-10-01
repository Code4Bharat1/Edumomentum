import "./globals.css";

export const metadata = {
  title: "Edu-Momentum | Empowering Education Through Innovation",
  description:
    "Edu-Momentum is dedicated to transforming education with innovative solutions, resources, and tools for learners and educators.",
  keywords: [
    "Edu-Momentum",
    "education",
    "learning platform",
    "teaching resources",
    "student tools",
    "innovative education",
  ],
  openGraph: {
    title: "Edu-Momentum | Empowering Education Through Innovation",
    description:
      "Explore Edu-Momentum – your trusted partner in education, offering resources and tools to empower learners and educators.",
    url: "https://www.edumomentum.com",
    siteName: "Edu-Momentum",
    images: [
      {
        url: "https://www.edumomentum.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Edu-Momentum Education Platform",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edu-Momentum | Empowering Education Through Innovation",
    description:
      "Edu-Momentum offers innovative solutions and resources for learners and teachers worldwide.",
    images: ["https://www.edumomentum.com/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.edumomentum.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        
      </head>
      <body>{children}</body>
    </html>
  );
}
