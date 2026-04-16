import type { Metadata } from 'next'
import { Poppins, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins'
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'Shashtri - Your Digital Companion for Sacred Rituals',
  description: 'Book verified priests, learn rituals, and perform poojas with confidence. Shashtri modernizes access to traditional Hindu rituals.',
  keywords: ['puja', 'priest', 'hindu rituals', 'spiritual', 'pandit', 'booking', 'pooja'],
  openGraph: {
    title: 'Shashtri - Your Digital Companion for Sacred Rituals',
    description: 'Book verified priests, learn rituals, and perform poojas with confidence.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
