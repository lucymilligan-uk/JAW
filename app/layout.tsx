import type { Metadata } from 'next'
import { Big_Shoulders_Display, Urbanist } from 'next/font/google'
import './globals.css'

const bigShoulders = Big_Shoulders_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-big-shoulders',
})

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-urbanist',
})

export const metadata: Metadata = {
  title: 'JAAQ at Work — Mental health support for your whole workforce',
  description: 'Expert-led mental health content for every employee. Set up in minutes. No IT team required.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bigShoulders.variable} ${urbanist.variable} bg-jaaq-black text-jaaq-white`}>
        {children}
      </body>
    </html>
  )
}
