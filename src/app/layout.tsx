import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "n8n Form Style Customizer",
  description: "Customize the colors of n8n forms with live preview",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
