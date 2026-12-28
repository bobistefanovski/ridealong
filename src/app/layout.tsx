import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { StoreProvider } from '@/store/StoreProvider'
import './globals.scss'

// Next.js puts these values in the <head> of the page: the browser tab title and the search description.
export const metadata: Metadata = {
  title: 'RideAlong',
  description: 'Shared car rides between cities, with seat requests and ratings.',
}

interface RootLayoutProps {
  children: ReactNode
}

// The root layout wraps every page of the app.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        {/* Every component inside StoreProvider can use the RTK Query hooks. */}
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
