import type { Metadata } from "next";
import "./globals.css";
import { siteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: siteSettings.name,
  description: siteSettings.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}
