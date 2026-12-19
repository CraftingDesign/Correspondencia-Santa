import type { Metadata } from "next";
import { Inter, Mountains_of_Christmas, Dancing_Script } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mountains = Mountains_of_Christmas({ 
  weight: ["400", "700"], 
  subsets: ["latin"], 
  variable: "--font-mountains" 
});
const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing"
});

export const metadata: Metadata = {
  title: "La Correspondencia de Santa",
  description: "Envía tu carta al Polo Norte",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${mountains.variable} ${dancing.variable} antialiased`}>
        <ul className="light-rope">
          {Array.from({ length: 20 }).map((_, i) => (
            <li key={i}></li>
          ))}
        </ul>
        {children}
      </body>
    </html>
  );
}
