import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchDrawer } from "@/components/SearchDrawer";
import { CartDrawer } from "@/components/CartDrawer";
import { ProductQuickView } from "@/components/ProductQuickView";
import { AccountModal } from "@/components/AccountModal";
import { MobileDock } from "@/components/NavigationMenu";

export const metadata: Metadata = {
  title: "DEE:WARS — Premium Wall Posters & Framed Wall Art",
  description:
    "Museum-grade matte and glossy wall posters across Anime, Movies, Football Legends, Cars, Music, Minimalist, Typography, Abstract Art, Vintage, and Gaming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700&family=Bayon&family=Lato:wght@400;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FBFAF8] text-[#171717]">
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          <main id="MainContent" className="flex-1 pb-16 md:pb-0">
            {children}
          </main>
          <Footer />
          <SearchDrawer />
          <CartDrawer />
          <ProductQuickView />
          <AccountModal />
          <MobileDock />
        </StoreProvider>
      </body>
    </html>
  );
}
