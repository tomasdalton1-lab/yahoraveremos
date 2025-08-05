
'use client'

import './globals.css'
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { appWithTranslation } from 'next-i18next'

export const metadata = {
  title: 'Geremiaco',
  description: 'Geremiaco landing page'
}

function RootLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    })
  }, [])

  return (
    <html lang="en" className="font-montserrat">
      <body className="min-h-screen font-montserrat bg-[#17293A]">
        {children}
      </body>
    </html>
  )
}

export default appWithTranslation(RootLayout)
