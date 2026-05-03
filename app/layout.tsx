import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IoT Security Update Compliance Tracker",
  description: "Track IoT device security update compliance automatically. Monitor devices, identify pending updates, and maintain regulatory compliance."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e2b70f86-94bb-40bb-9188-f98f2a809184"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
