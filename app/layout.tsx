import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/nav/Header";
import Footer from "@/components/Footer";
import VisitorTracker from "@/components/analytics/VisitorTracker";

import PageTransition from "@/components/common/PageTransition";
import InitialMapLoader from "@/components/common/InitialMapLoader";
import ScrollProgressIndicator from "@/components/common/ScrollProgressIndicator";

export const viewport: Viewport = {
  themeColor: "#FF6500",
};

export const metadata: Metadata = {
  title: "Ominiyet Villa • Luxury Villa & Sri Lanka Expeditions",
  description: "Experience serene luxury, unmissable island tours, and authentic Sri Lankan hospitality at Ominiyet Villa.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" }
    ],
    apple: [
      { url: "/apple-icon.png" }
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en">
      <head>
        <meta name="theme-color" content="#FF6500" />
        <meta name="msapplication-navbutton-color" content="#FF6500" />
        <meta name="apple-mobile-web-app-status-bar-style" content="#FF6500" />
        <meta name="facebook-domain-verification" content="udj9uqpoj9kapnfkb98yevd75tu9ep" />
        <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
      <ScrollProgressIndicator />
      <LanguageProvider>
        <InitialMapLoader />
        <VisitorTracker />
        <Header />
        <main className="w-full flex-1 flex flex-col">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </LanguageProvider>
      </body>
      </html>
  );
}
