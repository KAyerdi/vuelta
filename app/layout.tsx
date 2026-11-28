import React from "react"
import type { Metadata, Viewport } from 'next'
import { Montserrat } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CursorSphere } from '@/components/cursor-sphere'
import './globals.css'

const montserrat = Montserrat({ subsets: ["latin"], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'VUELTA | Cada viaje tiene otra oportunidad',
  description: 'Inteligencia logística y optimización de rutas. Conectamos cargas de vuelta para que ningún camión regrese vacío.',
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#142B45',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
        <CursorSphere />
        <Analytics />
      </body>
    </html>
  )
}
