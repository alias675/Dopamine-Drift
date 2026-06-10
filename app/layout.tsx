import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dopamine-drift-weld.vercel.app"),
  title: "Dopamine Drift",
  description: "An interactive web poster drifting through dopamine, stimulus loops, and receptor noise.",
  authors: [{ name: "alias675" }],
  creator: "alias675",
  keywords: [
    "dopamine",
    "interactive poster",
    "frontend design",
    "stimulus loop",
    "reward system",
    "receptor noise"
  ],
  openGraph: {
    title: "Dopamine Drift",
    description: "An interactive web poster drifting through dopamine, stimulus loops, and receptor noise.",
    type: "website",
    images: [
      {
        url: "/preview.png",
        width: 1600,
        height: 1000,
        alt: "Dopamine Drift interactive web poster preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Dopamine Drift",
    description: "An interactive web poster drifting through dopamine, stimulus loops, and receptor noise.",
    images: ["/preview.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
