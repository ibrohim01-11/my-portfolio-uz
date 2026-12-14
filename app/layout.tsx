import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body" });
const head = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-head" });

export const metadata: Metadata = {
  title: "Ibrohim Tohirjonov — Energetika muhandisligi talabasi va tadqiqotchi",
  description: "Qayta tiklanuvchi energiya, gidroenergetika, issiqlik texnikasi va ilmiy tadqiqotlar portfoliosi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`,
          }}
        />
      </head>
      <body className={`${body.variable} ${head.variable} antialiased`}>{children}</body>
    </html>
  );
}