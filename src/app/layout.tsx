import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Kill the Slop — Developer's Guide to Killer UI/UX",
  description: 'Stop shipping AI-looking pages. 20 chapters, 12 lint rules, embedded RAG chatbot. The only guide built as a product.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
