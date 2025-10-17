import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { PWARegister } from "@/components/pwa-register"
import { PWAInstall } from "@/components/pwa-install"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "Mon Bilan - Gestion Financière",
  description: "Gérez vos entrées et dépenses en FCFA",
  generator: "Next.js",
  manifest: "/manifest.json",
  keywords: ["finance", "budget", "FCFA", "dépenses", "revenus"],
  authors: [{ name: "Mon Bilan" }],
  icons: [
    { rel: "apple-touch-icon", url: "/icons/icon-192x192.jpg" },
    { rel: "icon", url: "/icons/icon-192x192.jpg" },
  ],
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0055ff" },
    { media: "(prefers-color-scheme: dark)", color: "#0055ff" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <PWARegister />
          <PWAInstall />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
