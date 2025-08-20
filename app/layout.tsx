import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Analytics } from '@vercel/analytics/next';

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LNCT Group of Colleges - Engineering Excellence Since 1994",
  description:
    "Leading engineering education in Central India with cutting-edge technology, world-class infrastructure, and industry-aligned curriculum.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}   <Analytics /> </body>
    </html>
  )
}
