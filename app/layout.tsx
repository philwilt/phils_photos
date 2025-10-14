import type { Metadata } from "next";
import { Inconsolata } from "next/font/google";
import "./globals.css";
import Image from "next/image";

const inconsolata = Inconsolata({
  variable: "--font-inconsolata-sans",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Phil Takes Photos",
  description: "Photography Portfolio for Phil Wilt",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inconsolata.className} antialiased`}>
      <body>
        {children}
        <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://www.instagram.com/plentiphil/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/instagram.svg"
              alt="instagram icon"
              width={36}
              height={36}
            />
            Instragram
          </a>
        </footer>
      </body>
    </html>
  );
}
