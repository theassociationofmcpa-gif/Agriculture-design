"use client"

import { ArrowUpRight } from "lucide-react"
import { SiteNav } from "@/components/site-nav"
import { useLanguage } from "@/components/language-provider"
import { scrollToSection } from "@/lib/scroll-to-section"

export function HeroSection() {
  const { t } = useLanguage()
  return (
    <section id="top" className="flex h-[100svh] min-h-[640px] max-h-[920px] flex-col justify-between bg-cream text-cream" style={{ backgroundImage: "linear-gradient(90deg, rgba(12,31,22,0.83), rgba(12,31,22,0.25)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85')", backgroundPosition: "center", backgroundSize: "cover" }}>
      <div className="mx-auto w-[min(100%-36px,1180px)] md:w-[min(1180px,calc(100%-48px))]"><SiteNav /></div>
      <div className="mx-auto my-auto w-[min(100%-36px,1180px)] py-12 md:w-[min(1180px,calc(100%-48px))] md:py-16">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#c9e07d]">{t.hero.eyebrow}</p>
        <h1 className="mt-5 text-[52px] font-bold leading-[1.02] tracking-tight sm:text-[60px] lg:leading-[1.03] lg:text-[80px]">
          {t.hero.line1}<br /><em className="not-italic text-[#bdd66a]">{t.hero.line2}</em>
        </h1>
        <p className="page-enter-delay-1 mt-4 max-w-md text-[17px] leading-relaxed text-white/78 sm:text-lg">{t.hero.body}</p>
        <div className="page-enter-delay-2 mt-7 flex flex-wrap items-center gap-5">
          <a href="#catalogue" onClick={scrollToSection} className="inline-flex max-w-full items-center gap-5 rounded-full bg-cream px-7 py-5 text-[13px] font-bold text-forest no-underline transition-transform motion-safe:hover:-translate-y-0.5">{t.hero.catalogue}<ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="mx-auto flex w-[min(100%-36px,1180px)] items-center gap-[18px] pb-[27px] text-[9px] uppercase tracking-[0.14em] text-white/60 md:w-[min(1180px,calc(100%-48px))] md:text-[10px]">
        <span>{t.hero.established}</span><span className="h-px w-[35px] bg-white/50 md:w-[100px]" /><span>{t.hero.scroll}</span>
      </div>
    </section>
  )
}
