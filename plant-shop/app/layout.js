// Root layout: wraps every page in the app.
import { Playfair_Display, DM_Sans } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css"; // Bootstrap styles (loaded first)
import "./globals.css"; // our own theme (loaded after, so it can override Bootstrap)
import BootstrapClient from "@/components/BootstrapClient";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";

// Google Fonts, downloaded by Next.js at build time (no external request in the browser).
// Each font is exposed as a CSS variable that globals.css uses.
const headingFont = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

// Page title and description shown in the browser tab / search results
export const metadata = {
  title: "Plant Shop | Plants & Garden Supplies",
  description: "Healthy plants, garden tools, pots and soil from our local nursery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      {/* d-flex + min-vh-100 keeps the footer at the bottom on short pages */}
      <body className="d-flex flex-column min-vh-100">
        {/* AuthProvider shares the logged-in user; CartProvider shares the cart.
            Both are available to every page and the navbar. */}
        <AuthProvider>
          <CartProvider>
            <Navbar />
            {/* Each page's content goes inside this centred container */}
            <main className="container py-5 flex-grow-1">{children}</main>
            <Footer />
          </CartProvider>
        </AuthProvider>
        {/* Loads Bootstrap's JavaScript in the browser */}
        <BootstrapClient />
      </body>
    </html>
  );
}
