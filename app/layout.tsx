import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = { title: 'Priyanka Bhatnagar | A practice of coming home to yourself', description: 'Astrology, tarot, and thoughtful spiritual guidance for a more intentional life.' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const enableFigmaCapture = process.env.NEXT_PUBLIC_FIGMA_CAPTURE === '1'

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        {enableFigmaCapture && (
          <Script src="https://mcp.figma.com/mcp/html-to-design/capture.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  )
}
