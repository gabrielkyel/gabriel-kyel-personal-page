import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })
export const metadata: Metadata = { title: 'Gabriel Kyel | A little space on the internet', description: 'A little corner of the internet for things I love, thoughts I keep, and everything in between.' }
export const viewport: Viewport = { themeColor: '#edf4f8', colorScheme: 'light' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="bg-background"><body className={`${jakarta.variable} font-sans antialiased`}>{children}</body></html>
}
