"use client"

import { CompanyDetails } from "@/components/company-details"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { useLanguage } from "@/components/language-provider"
import { useScrollToTopOnMount } from "@/hooks/use-scroll-to-top-on-mount"
import { siteCopy } from "@/lib/site-copy"

export function LegalPageContent() {
  useScrollToTopOnMount()
  const { language } = useLanguage()
  const copy = siteCopy[language].credentials
  return <main className="min-h-screen bg-cream text-forest">
    <div className="mx-auto w-[min(100%-36px,1180px)] md:w-[min(1180px,calc(100%-48px))]"><SiteNav light /></div>
    <section className="mx-auto w-[min(100%-36px,1180px)] py-20 md:w-[min(1180px,calc(100%-48px))] md:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.15fr] md:gap-20"><div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-olive">UAB Ruedus / Est. 2016</p><h1 className="mt-6 max-w-lg text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[1.05] tracking-[-0.07em]">{copy.heading}</h1><p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">{copy.intro}</p></div><CompanyDetails /></div>
    </section>
    <SiteFooter />
  </main>
}
