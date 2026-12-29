import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/next'
import { WEBSITE_URL } from '@/lib/constants'
import { Header } from './header'
import { Footer } from './footer'
import './globals.css'

const description =
  'Alfredo Zuniga is a software engineer building full-stack web applications and AI tools. Explore Alfredo Hub, AI Memory, Study Board, and Stockfolio.'
export const viewport: Viewport = { width: 'device-width', initialScale: 1 }
export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  title: {
    default: 'Alfredo Zuniga — Software Engineer',
    template: '%s | Alfredo Zuniga',
  },
  description,
  authors: [{ name: 'Alfredo Zuniga Diaz' }],
}

const geist = Geist({ variable: '--font-geist', subsets: ['latin'] })
const mono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top" className={`${geist.variable} ${mono.variable}`}>
        <ThemeProvider
          attribute="class"
          storageKey="portfolio-theme"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        {process.env.VERCEL_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
