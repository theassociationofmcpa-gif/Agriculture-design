"use client"

import Link from "next/link"
import { ArrowUpRight, MapPin } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export function ContactCtaSection() {
  const { t } = useLanguage()
  return (
    <section id="contact" className="bg-lime py-20 text-forest md:py-[100px]">
      <div className="mx-auto flex w-[min(100%-36px,1180px)] flex-col gap-10 md:w-[min(1180px,calc(100%-48px))] md:flex-row md:items-end md:justify-between md:gap-[70px]">
        <div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-forest">{t.cta.label}</p><h2 className="mt-[22px] text-[clamp(2.6rem,7vw,6.25rem)] font-semibold leading-[1.08] tracking-[-0.07em]">{t.cta.line1}<br /><em className="font-normal not-italic">{t.cta.line2}</em></h2></div>
        <div className="max-w-[350px]"><p className="text-[15px] leading-[1.65] text-forest/70">{t.cta.body}</p><Link href="/contact" prefetch className="mt-6 inline-flex max-w-full items-center gap-3 rounded-full bg-forest px-5 py-4 text-[13px] font-bold text-cream no-underline transition-transform motion-safe:hover:-translate-y-0.5">{t.cta.link}<ArrowUpRight size={17} /></Link><span className="mt-[26px] flex items-center gap-2 text-xs"><MapPin size={16} />{t.cta.location}</span></div>
      </div>
    </section>
  )
}
