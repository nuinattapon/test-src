import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from "next/font/local"

const oracleSans = localFont({
  src: [
    {
      path: "../../public/fonts/OracleSans_ULt.ttf",
      weight: "100 200",
      style: "normal",
    },
    {
      path: "../../public/fonts/OracleSans_Lt.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/OracleSans_Rg.ttf",
      weight: "400 500",
      style: "normal",
    },
    {
      path: "../../public/fonts/OracleSans_Bd.ttf",
      weight: "600 700",
      style: "normal",
    },
    {
      path: "../../public/fonts/OracleSans_XBd.ttf",
      weight: "800 900",
      style: "normal",
    },

    {
      path: "../../public/fonts/OracleSans_ULtIt.ttf",
      weight: "100 200",
      style: "italic",
    },
    {
      path: "../../public/fonts/OracleSans_LtIt.ttf",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/OracleSans_It.ttf",
      weight: "400 500",
      style: "italic",
    },
    {
      path: "../../public/fonts/OracleSans_BdIt.ttf",
      weight: "600 700",
      style: "italic",
    },
    {
      path: "../../public/fonts/OracleSans_XBdIt.ttf",
      weight: "800 900",
      style: "italic",
    },
  ],

  variable: "--font-oracle-sans",
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Test App",
  description: "Test App",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${oracleSans.className} ${geistMono.variable} antialiased dark`}
      >
        {/* <Header /> */}
        <main className="flex-1">
          {children}
        </main>
        {/* <Footer /> */}
      </body>
    </html>
  );
}
