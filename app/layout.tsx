import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Shell from "@/components/Shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "EXTROWORLD — Archiv značky",
	description:
		"Archiv české streetwear značky Extroworld. Prodej jsme ukončili, kousky a komunita zůstávají.",
	icons: [
		{ rel: "icon", url: "/media/ikona%20webu.png", type: "image/png" },
		{ rel: "shortcut icon", url: "/media/ikona%20webu.png", type: "image/png" },
		{ rel: "apple-touch-icon", url: "/media/ikona%20webu.png" }
	],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
		<html lang="cs">
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}>
				<Shell>{children}</Shell>
      </body>
    </html>
  );
}
