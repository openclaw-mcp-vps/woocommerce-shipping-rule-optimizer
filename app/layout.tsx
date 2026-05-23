import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WooCommerce Shipping Rule Optimizer',
  description: 'Optimize WooCommerce shipping costs automatically. Analyze shipping data, identify profit leaks, and A/B test shipping strategies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9cb75105-a181-406f-af05-903ccde8c766"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
