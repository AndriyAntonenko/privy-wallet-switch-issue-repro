import "./globals.css";

import type { Metadata } from "next";
import { Lexend, Lexend_Peta } from "next/font/google";
import { headers } from "next/headers";

import { ReactQueryProvider } from "@/providers/ReactQuery";
import { WagmiProvider } from "@/providers/Wagmi";

const lexend = Lexend({
  variable: "--font-sans",
  subsets: ["latin"],
});

const lexendPeta = Lexend_Peta({
  variable: "--font-serif",
  subsets: ["latin"],
});

const lexendMono = Lexend({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Midas",
  description: "Superexchange on Base - Find first. Trade smarter. Win more.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerList = await headers();
  const pathname = headerList.get("x-current-path");
  const isLandingPage = pathname === "/";

  return (
    <html lang="en">
      <body
        className={`${lexend.variable} ${lexendPeta.variable} ${
          lexendMono.variable
        } antialiased ${
          isLandingPage
            ? "bg-gradient-to-b from-[#07071014] to-[#FFC52514]"
            : "bg-background"
        } `}
      >
        <ReactQueryProvider>
          <WagmiProvider>{children}</WagmiProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
