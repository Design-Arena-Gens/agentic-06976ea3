import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ORF API Cost Calculator - Speech-to-Text vs Gemini AI',
  description: 'Expert analysis and cost comparison for FLN assessment APIs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
