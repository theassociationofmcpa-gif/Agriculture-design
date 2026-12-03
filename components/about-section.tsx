"use client"

import { useLanguage } from "@/components/language-provider"

export function AboutSection() {
  const { t } = useLanguage()
  return (
    <section id="company" className="mx-auto w-[min(100%-36px,1180px)] py-[82px] md:w-[min(1180px,calc(100%-48px))] md:py-[125px]">
      <div className="flex gap-5 text-[10px] font-bold uppercase tracking-[0.15em] text-olive">01 <span className="text-muted-foreground">{t.about.label}</span></div>
      <div className="mt-10 grid grid-cols-1 items-start gap-10 md:mt-[55px] md:grid-cols-2 md:gap-[100px]">
        <h2 className="m-0 pt-0 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.15] tracking-[-0.07em] text-foreground">{t.about.line1}<br /><span className="text-olive">{t.about.line2}</span></h2>
        <div className="mt-0 pt-0 md:pt-3 lg:pt-4"><p className="m-0 mb-[25px] pt-0 text-[23px] leading-[1.4] tracking-[-0.025em] text-foreground">{t.about.lead}</p><p className="max-w-[470px] text-[15px] leading-[1.65] text-muted-foreground">{t.about.body}</p></div>
      </div>
    </section>
  )
}
