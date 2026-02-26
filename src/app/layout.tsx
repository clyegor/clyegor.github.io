import type { Metadata, Viewport } from 'next'
import { Syne, DM_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { meta } from '@/data/data'

// ─── Fonts ────────────────────────────────────────────────────────────────────
// Display: Syne — geometric, bold, distinctly engineered feel
const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

// Body: DM Sans — clean, readable, not generic
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

// Mono: IBM Plex Mono — terminal, precise, finance-coded
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
})

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: 'Egor Solomin — SWE × Quant',
    template: '%s · Egor Solomin',
  },
  description:
    'CS student at Bristol (First Class). Former SWE Intern at Man Group. Building low-latency infrastructure and quantitative research systems.',
  keywords: [
    'Egor Solomin',
    'Quantitative Developer',
    'Software Engineer',
    'Man Group',
    'HFT',
    'Low-Latency Systems',
    'Quant Research',
    'Bristol CS',
  ],
  authors: [{ name: 'Egor Solomin', url: meta.github }],
  creator: 'Egor Solomin',
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    title: 'Egor Solomin — SWE × Quant',
    description:
      'CS student at Bristol (First Class). Former SWE Intern at Man Group. Building low-latency infrastructure and quantitative research systems.',
    siteName: 'Egor Solomin Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Egor Solomin — SWE × Quant',
    description:
      'CS student at Bristol (First Class). Former SWE Intern at Man Group.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
  colorScheme: 'dark',
}

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${ibmPlexMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-base text-text-primary antialiased">
        {/* Fixed navigation */}
        <Navbar />

        {/* Page content — padded to clear fixed nav */}
        <main className="pt-[var(--nav-height)]">
          {children}
        </main>
      </body>
    </html>
  )
}