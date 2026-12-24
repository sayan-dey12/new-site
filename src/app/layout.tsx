import {
  Caveat,
  Inter,
  JetBrains_Mono,
  Patrick_Hand,
  Kalam,
  Architects_Daughter,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ToastProvider from "@/components/toast-provider";
import GridBackgroundDemo from "@/components/grid-background-demo";

import { siteIdentity } from "@/lib/siteIdentity";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

//new style fonts

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// note style fonts

const patrick = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-patrick",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-kalam",
});

const architects = Architects_Daughter({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-architects",
});


const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"

export const metadata = {
  metadataBase: new URL(baseUrl),

  title: {
    default: siteIdentity.title,
    template: "%s | Sayan Builds",
  },

  description: siteIdentity.description,

  keywords: siteIdentity.keywords,

  authors: [{ name: "Sayan Dey" }],
  creator: "Sayan Dey",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  openGraph: {
    title: siteIdentity.title,
    description: siteIdentity.description,
    url: baseUrl,
    siteName: "Sayan Builds",
    images: [
      {
        url: `${baseUrl}/default.jpg`,
        width: 1200,
        height: 630,
        alt: "Sayan Builds",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: siteIdentity.title,
    description: siteIdentity.description,
    images: [`${baseUrl}/default.jpg`],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"  suppressHydrationWarning>
      <body
        className={`${kalam.variable} ${patrick.variable} ${architects.variable} ${caveat.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground flex flex-col min-h-screen overflow-x-hidden`}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <GridBackgroundDemo>
            <Navbar/>
              {children}
            <Footer/>
          </GridBackgroundDemo>
          

          <ToastProvider/>
        </ThemeProvider>
      </body>
    </html>
  );
}
