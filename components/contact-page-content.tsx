"use client"

import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { useLanguage } from "@/components/language-provider"
import { useScrollToTopOnMount } from "@/hooks/use-scroll-to-top-on-mount"
export function ContactPageContent() {
  useScrollToTopOnMount()
  const { t } = useLanguage()
  const contactItems = [
    { label: t.contact.visit, value: <>Perkūnkiemio g. 19<br />LT-12120 Vilnius, {t.contact.country}</>, icon: MapPin },
    { label: t.contact.call, value: <a className="text-inherit no-underline hover:underline" href="tel:+37065622765">+370 656 22765</a>, icon: Phone },
    { label: t.contact.email, value: <a className="text-inherit no-underline hover:underline" href="mailto:info@ruedus.com">info@ruedus.com</a>, icon: Mail },
  ]
  return (
    <main className="min-h-screen bg-background text-forest">
      <div className="mx-auto w-[min(100%-36px,1180px)] md:w-[min(1180px,calc(100%-48px))]"><SiteNav light /></div>
      <section className="mx-auto grid w-[min(100%-36px,1180px)] grid-cols-1 gap-10 py-[78px] pb-[85px] md:w-[min(1180px,calc(100%-48px))] md:grid-cols-[1.1fr_0.9fr] md:gap-[100px] md:py-[110px] md:pb-[125px]">
        <div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-olive">{t.contact.label}</p><h1 className="my-[30px] text-[clamp(2.6rem,7vw,7.25rem)] font-semibold leading-[1.05] tracking-[-0.07em]">{t.contact.line1}<br /><em className="font-normal not-italic text-olive">{t.contact.line2}</em></h1><p className="max-w-[390px] text-[17px] leading-[1.6] text-muted-foreground">{t.contact.body}</p></div>
        <div className="min-w-0 pt-[45px] md:pt-[50px]">{contactItems.map(({ label, value, icon: Icon }) => <div key={label} className="flex gap-[18px] border-t border-line py-6"><Icon className="flex-none text-olive" size={19} /><div className="flex flex-col gap-2"><span className="text-[10px] uppercase tracking-[0.13em] text-muted-foreground">{label}</span><strong className="text-base font-medium leading-[1.5]">{value}</strong></div></div>)}</div>
      </section>
      <figure className="relative mx-auto mb-[100px] w-[min(100%-36px,1180px)] md:mb-[150px] md:w-[min(1180px,calc(100%-48px))]">
        <div className="relative aspect-[4/3] w-full shadow-[10px_10px_0_rgba(86,112,63,0.22)] sm:aspect-[16/10] md:aspect-auto md:h-[clamp(336px,calc(42vw+56px),576px)] md:shadow-[18px_18px_0_rgba(86,112,63,0.22)]"><Image src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=2200&q=85" alt={t.contact.imageAlt} fill className="object-cover object-[22%_88%] md:object-bottom" /></div>
        <figcaption className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] border border-[#bdd66a]/40 bg-[#0b1a14]/66 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#e8f0d2] backdrop-blur-[6px] max-[379px]:bottom-0 max-[379px]:tracking-normal max-[339px]:px-2 sm:bottom-5 sm:left-5 sm:max-w-none sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.2em] md:bottom-[18px] md:left-[18px] md:max-w-[calc(100%-36px)] md:px-[15px] md:py-[9px] md:text-[10px] md:tracking-[0.16em]">{t.contact.caption}</figcaption>
      </figure>
      <SiteFooter />
    </main>
  )
}
