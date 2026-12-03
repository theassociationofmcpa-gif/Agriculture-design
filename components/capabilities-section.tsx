"use client"

import { Leaf, ShieldCheck, Wheat } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const icons = [Leaf, ShieldCheck, Wheat]

export function CapabilitiesSection() {
  const { t } = useLanguage()

  return (
    <section id="capabilities" className="bg-forest py-20 text-cream md:py-28 lg:py-32">
      <div className="mx-auto w-[min(100%-36px,1180px)] md:w-[min(1180px,calc(100%-48px))]">
        <div className="flex items-center gap-5 text-[10px] font-bold uppercase tracking-[0.15em] text-lime"><span>02</span><span className="text-cream/65">{t.capabilities.label}</span></div>
        <h2 className="mb-12 mt-10 max-w-[920px] text-[clamp(2.2rem,5.5vw,5rem)] font-semibold leading-[1.08] tracking-[-0.065em] md:mb-16 md:mt-14">{t.capabilities.line1}<br /><span className="text-lime">{t.capabilities.line2}</span></h2>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {t.capabilities.items.map((item, i) => {
            const Icon = icons[i]!
            return <article key={item.title} className="flex min-w-0 flex-col rounded-[1.25rem] border border-white/10 bg-white/[0.055] p-8 shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
              <div className="flex items-start justify-between gap-4"><span className="grid size-12 place-items-center rounded-2xl bg-lime/15 text-lime"><Icon aria-hidden="true" size={23} strokeWidth={1.5} /></span><span className="text-[11px] font-semibold tracking-[0.14em] text-cream/50">0{i + 1}</span></div>
              <h3 className="mt-10 break-words text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.045em]">{item.title}</h3>
              <p className="mt-5 text-[15px] leading-[1.7] text-cream/75">{item.text}</p>
              <div className="mt-auto pt-8"><div className="flex flex-wrap gap-x-2 gap-y-1 border-t border-white/15 pt-5 text-xs leading-relaxed text-cream/70"><span>{item.bullets[0]}</span><span aria-hidden="true">·</span><span>{item.bullets[1]}</span></div></div>
            </article>
          })}
        </div>
      </div>
    </section>
  )
}
