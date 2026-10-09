import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import Header from "@/components/nav/Header";
import Footer from "@/components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
      <html lang="en">
      <head>
        <meta name="facebook-domain-verification" content="udj9uqpoj9kapnfkb98yevd75tu9ep" />
        <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-gray-900 antialiased">
      <LanguageProvider>
        <Header />
        <main className="w-full">{children}</main>
        <Footer />
      </LanguageProvider>
      </body>
      </html>
  );
}
