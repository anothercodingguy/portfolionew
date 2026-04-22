import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suyash Singh — Engineer. Researcher. Builder.",
  description: "Portfolio of Suyash Singh — Full-stack engineer, ML researcher, and builder based in Bengaluru, India. Specializing in scalable systems, AI interfaces, and deep learning research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
