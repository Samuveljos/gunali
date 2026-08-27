import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gunali Francis F | Frontend Developer",
  description: "Gunali Francis F — Frontend Developer and MCA graduate skilled in React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, and modern web development.",
  openGraph: {
    title: "Gunali Francis F | Frontend Developer",
    description: "Frontend Developer and MCA graduate skilled in React.js, Next.js, TypeScript, Tailwind CSS, and modern web development.",
    url: "https://gunali-francis-portfolio.vercel.app", // Placeholder, will update later if real url is known
    siteName: "Gunali Francis F Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased flex flex-col selection:bg-primary/20 selection:text-primary`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
