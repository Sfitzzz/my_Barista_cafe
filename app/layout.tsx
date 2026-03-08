import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Barista Cafe Shahpura Bhopal | Best Coffee Shop in Bhopal",
  description:
    "Barista Cafe in Shahpura Bhopal serving premium coffee, sandwiches, pizza, wraps and desserts with cozy seating and modern cafe vibes. Rated 4.8 ⭐ · ₹400–₹600 per person.",
  keywords: [
    "barista cafe bhopal", "barista cafe shahpura", "best coffee shop bhopal",
    "cafe shahpura bhopal", "coffee bhopal", "cafe near me bhopal",
    "बरिस्ता कैफे भोपाल",
  ],
  openGraph: {
    title: "Barista Cafe Shahpura Bhopal | Best Coffee Shop in Bhopal",
    description: "Premium coffee, fresh food & cozy vibes in Shahpura, Bhopal. Rated 4.8 ⭐",
    type: "website",
    locale: "en_IN",
    siteName: "Barista Cafe",
  },
  twitter: {
    card: "summary_large_image",
    title: "Barista Cafe | Best Coffee Shop in Bhopal",
    description: "Premium coffee & cafe experience in Shahpura, Bhopal.",
  },
  robots: { index: true, follow: true },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#2A1A16",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="bg-cream text-espresso antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
