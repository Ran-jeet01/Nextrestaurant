import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata = {
  title: "Zenko - Premium Catering Services",
  description:
    "Boutique food and beverage firm in the heart of midtown Manhattan",
  keywords: "catering, food, beverage, Manhattan, corporate events",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
