import type { Metadata } from "next";
import { Bebas_Neue, Geist } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/pages/Layout/Header";
import { Footer } from "@/components/pages/Layout/Footer";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EastBike — Performance trifft Individualität",
  description: "Die Plattform für Rennradfahrer, die mehr erwarten als Standardlösungen.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${bebasNeue.variable} ${geist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header>
          <Header />
        </header>
        <div>
          {children}
        </div>
        <footer>
          <Footer />
        </footer>
      </body>
    </html>
  );
}
