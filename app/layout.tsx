import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const body = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-body" });
const head = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-head" });

export const metadata: Metadata = {
  title: "Ibrohim Tohirjonov — Energetika muhandisligi va Data Science",
  description: "Qayta tiklanuvchi energiya, gidroenergetika, sun'iy intellekt va ilmiy tadqiqotlar portfoliosi.",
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
      <body className={`${body.variable} ${head.variable} antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}