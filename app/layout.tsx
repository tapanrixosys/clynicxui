import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clynicx – Smart Clinic Management',
  description:
    'Clynicx is a modern doctor–patient clinic management platform that simplifies appointments, records, billing, and care – all in one stylish solution.',
  generator: 'Next.js',
  keywords: [
    'Clynicx',
    'clinic management',
    'doctor patient app',
    'healthcare software',
    'medical records',
    'appointment scheduling',
    'digital health',
  ],
  authors: [{ name: 'Clynicx Team' }],
  openGraph: {
    title: 'Clynicx – Smart Clinic, Simplified Care',
    description:
      'Manage your clinic with ease. Clynicx connects doctors and patients with appointments, billing, records, and more – in one powerful platform.',
    url: 'https://clynicx.com', // replace with your domain
    siteName: 'Clynicx',
    images: [
      {
        url: '/logo.png', 
        width: 1200,
        height: 630,
        alt: 'Clynicx App',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
