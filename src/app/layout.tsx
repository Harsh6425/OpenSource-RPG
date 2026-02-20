import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "OpenSource RPG — Contributor Gamification Platform",
  description:
    "Turn every contribution into progress. Level up, unlock achievements, maintain streaks, and compete on leaderboards.",
  keywords: ["open source", "gamification", "RPG", "GitHub", "contributors", "leaderboard"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
