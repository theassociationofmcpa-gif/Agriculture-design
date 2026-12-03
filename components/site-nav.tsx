"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Menu, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import type { Language } from "@/lib/translations"
import { scrollToHome, scrollToSection } from "@/lib/scroll-to-section"

const languages: Language[] = ["en", "ru", "lt"]

function LanguageSwitcher({ onSelect }: { onSelect?: () => void }) {
  const { language, setLanguage, t } = useLanguage()
  return (
    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.08em]" role="group" aria-label={t.nav.language}>
      {languages.map((item, index) => <span key={item} className="flex items-center gap-2">
        {index > 0 && <span aria-hidden="true" className="opacity-35">|</span>}
        <button type="button" lang={item} onClick={() => { setLanguage(item); onSelect?.() }} aria-pressed={language === item} className={language === item ? "underline underline-offset-4" : "opacity-60 transition-opacity hover:opacity-100"}>{item.toUpperCase()}</button>
      </span>)}
    </div>
  )
}

export function SiteNav({ light = false }: { light?: boolean }) {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()
  const links = [{ href: "/#company", label: t.nav.company }, { href: "/#capabilities", label: t.nav.capabilities }, { href: "/contact", label: t.nav.contact }]
  return (
    <nav className={`relative border-b py-4 md:py-[26px] ${light ? "border-forest/25 text-forest" : "border-white/25 text-cream"}`} aria-label={t.nav.main}>
      <div className="flex items-center justify-between gap-4">
        <Link className="text-xl font-bold tracking-[-0.07em] no-underline md:text-[23px]" href="/" prefetch onClick={(event) => { scrollToHome(event); setOpen(false) }}>Ruedus</Link>
        <div className="hidden items-center gap-6 md:flex lg:gap-9">
          {light ? <Link href="/" prefetch className="flex items-center gap-2 text-xs no-underline"><ArrowLeft size={15} />{t.nav.back}</Link> : links.map((link) => <Link key={link.href} href={link.href} prefetch onClick={scrollToSection} className="text-[13px] no-underline">{link.label}</Link>)}
          <LanguageSwitcher />
        </div>
        <button type="button" className="relative grid size-10 place-items-center md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? t.nav.close : t.nav.menu}>
          <Menu size={22} aria-hidden="true" className={`absolute transition-all duration-300 motion-reduce:transition-none ${open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`} />
          <X size={22} aria-hidden="true" className={`absolute transition-all duration-300 motion-reduce:transition-none ${open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`} />
        </button>
      </div>
      <div id="mobile-navigation" inert={!open} aria-hidden={!open} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden"><div className={`flex flex-col gap-5 pb-3 pt-6 transition-transform duration-300 motion-reduce:transition-none ${open ? "translate-y-0" : "-translate-y-3"}`}>
          {light ? <Link href="/" prefetch onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm no-underline"><ArrowLeft size={15} />{t.nav.back}</Link> : links.map((link) => <Link key={link.href} href={link.href} prefetch onClick={(event) => { scrollToSection(event); setOpen(false) }} className="text-sm no-underline">{link.label}</Link>)}
          <LanguageSwitcher onSelect={() => setOpen(false)} />
        </div></div>
      </div>
    </nav>
  )
}
