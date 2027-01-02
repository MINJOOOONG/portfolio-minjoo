import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./hand-font.css";
import "./globals.css";
import "./sketch.css";
import { LanguageProvider } from "@/lib/i18n/language-context";

export const metadata: Metadata = {
  title: {
    default: "MJ.dev | Developer Portfolio",
    template: "%s | MJ.dev",
  },
  description:
    "Portfolio of a developer with QA experience, focused on backend, testing, and quality.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MJ.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ backgroundColor: "#FFFFFF" }}>
      <head>
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/maclog-hand/latin.woff2" />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body
        className="font-sans antialiased"
        style={{ backgroundColor: "#FFFFFF" }}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
