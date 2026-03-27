import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Utkarsh Kumar | Software Developer",
  description:
    "Software Engineering undergraduate with hands-on experience building scalable web applications, analytics platforms, and data-driven tools. Skilled in backend development, API integrations, database optimization, and full-stack system design.",
  keywords: [
    "Utkarsh Kumar",
    "Software Developer",
    "Full Stack Developer",
    "React",
    "Node.js",
    "Python",
    "Web Development",
  ],
  authors: [{ name: "Utkarsh Kumar" }],
  openGraph: {
    title: "Utkarsh Kumar | Software Developer",
    description:
      "Software Engineering undergraduate building scalable web applications and data-driven tools.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
