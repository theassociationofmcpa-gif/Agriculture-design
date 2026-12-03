"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/site-copy"

export function NotFoundContent() {
  const { language } = useLanguage()
  const copy = siteCopy[language].notFound
  return <main className="flex min-h-screen flex-col bg-cream text-forest">
    <div className="mx-auto w-[min(100%-36px,1180px)] md:w-[min(1180px,calc(100%-48px))]"><SiteNav light /></div>
    <section className="mx-auto flex w-[min(100%-36px,1180px)] flex-1 flex-col justify-center py-20 md:w-[min(1180px,calc(100%-48px))] md:py-28">
      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-olive">{copy.eyebrow}</p>
      <div className="mt-8 grid items-end gap-8 md:grid-cols-[1fr_1fr] md:gap-16">
        <span aria-hidden="true" className="text-[clamp(8rem,25vw,18rem)] font-semibold leading-[0.75] tracking-[-0.09em] text-lime">404</span>
        <div><h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.065em]"><span className="sr-only">404. </span>{copy.title}</h1><p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{copy.body}</p><div className="mt-8 flex flex-wrap items-center gap-6"><Link href="/" className="inline-flex items-center gap-6 rounded-full bg-forest px-7 py-4 text-sm font-semibold text-cream transition-colors hover:bg-olive">{copy.home}<ArrowUpRight size={17} aria-hidden="true" /></Link><Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">{copy.contact}<ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
      </div>
    </section>
    <SiteFooter />
  </main>
}
