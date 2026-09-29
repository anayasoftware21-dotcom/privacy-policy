import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://sweetarrow-policy.vercel.app"),
  title: "Sweet Arrow - Privacy Policy | Anaya Software",
  description:
    "Official Privacy Policy for the Sweet Arrow mobile puzzle game developed by Anaya Software. Learn about how we handle data, advertising, and your privacy rights.",
  keywords: [
    "Sweet Arrow",
    "Privacy Policy",
    "Anaya Software",
    "com.anayasoftware.sweetarrow",
    "Puzzle Game Privacy",
    "AdMob Policy",
  ],
  authors: [{ name: "Anaya Software" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Sweet Arrow - Privacy Policy | Anaya Software",
    description: "Official Privacy Policy for Sweet Arrow puzzle game.",
    url: "https://sweetarrow-policy.vercel.app",
    siteName: "Sweet Arrow",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Sweet Arrow Game Icon",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
