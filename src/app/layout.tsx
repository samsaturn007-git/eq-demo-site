import type { Metadata } from "next";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Equator - AI Growth Engine for Every Small Business",
  description: "Agentic AI-powered growth platform connecting SMBs with content creators. Automate sales, match with creators, and grow your business.",
  keywords: ["SMB", "small business", "content creators", "AI", "growth", "WhatsApp", "Instagram", "India"],
  authors: [{ name: "Equator" }],
  openGraph: {
    title: "Equator - AI Growth Engine for Every Small Business",
    description: "Agentic AI-powered growth platform connecting SMBs with content creators.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-sans">
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
