import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Error Budget Monitor — Track SLA Compliance",
  description: "Monitor API error rates, calculate remaining error budgets, and get alerted before SLA breaches with customer impact analysis."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0aeb60fe-1ccf-484d-9482-9a5e0d964331"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
