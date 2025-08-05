
'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useLocale } from 'next-intl'

export function LanguageSwitcher() {
  const router = useRouter()
  const pathname = usePathname()
  const locale = useLocale()

  const switchLang = () => {
    const newLocale = locale === 'en' ? 'es' : 'en'
    router.push(`/${newLocale}${pathname}`)
  }

  return (
    <button onClick={switchLang} className="absolute top-6 right-6 text-sm font-medium bg-white/10 backdrop-blur px-3 py-1 rounded text-white hover:bg-white/20 transition">
      {locale === 'en' ? 'ES' : 'EN'}
    </button>
  )
}
