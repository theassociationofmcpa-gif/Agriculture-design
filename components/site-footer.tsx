"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/site-copy"
import { scrollToHome } from "@/lib/scroll-to-section"

export function SiteFooter() {
  const { t, language } = useLanguage()
  return (
    <footer className="mx-auto w-[min(100%-36px,1180px)] text-forest md:w-[min(1180px,calc(100%-48px))]">
      <div className="flex flex-col gap-10 border-t border-forest/25 py-12 md:flex-row md:justify-between md:py-14">
        <div className="flex flex-col justify-between gap-4">
          <Link className="text-lg font-bold tracking-[-0.07em] text-forest no-underline" href="/" prefetch onClick={scrollToHome}>Ruedus</Link>
          <p className="text-xs text-muted-foreground">{t.footer}</p>
        </div>
        <address className="flex flex-col items-start gap-2.5 text-sm not-italic md:items-end">
          <a className="text-xs text-muted-foreground hover:underline" href="tel:+37065622765">+370 656 22765</a>
          <a className="text-xs text-muted-foreground hover:underline" href="mailto:info@ruedus.com">info@ruedus.com</a>
          <Link href="/legal" prefetch className="group inline-flex items-center gap-1 text-xs font-medium text-forest underline underline-offset-4 decoration-current/35 transition-colors hover:decoration-current">{siteCopy[language].legalLink}<span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span></Link>
        </address>
      </div>
    </footer>
  )
}
