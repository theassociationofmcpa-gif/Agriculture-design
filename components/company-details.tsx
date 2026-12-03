"use client"

import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/site-copy"

export function CompanyDetails() {
  const { language } = useLanguage()
  const copy = siteCopy[language].credentials
  const details = [[copy.legalName, 'UAB "Ruedus"'], [copy.registration, "304176326"], [copy.vat, "LT100009951710"], [copy.registered, copy.date], [copy.address, "Perkūnkiemio g. 19, LT-12120 Vilnius, Lithuania"], [copy.director, "Andrius Buteikis"], [copy.activity, copy.activityValue]]
  return <dl className="border-t border-forest/20">{details.map(([label, value]) => <div key={label} className="grid gap-2 border-b border-forest/15 py-5 sm:grid-cols-[1fr_1.5fr] sm:gap-8"><dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">{label}</dt><dd className="text-base font-medium leading-relaxed text-forest">{value}</dd></div>)}</dl>
}
