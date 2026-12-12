import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MBUL SUPER APP",
  description: "Satu platform untuk kebutuhan digital masyarakat, bisnis, pendidikan, dan layanan.",
  applicationName: "MBUL SUPER APP",
  manifest: "/manifest.json",
};
export const viewport: Viewport = { themeColor: "#07152e", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
