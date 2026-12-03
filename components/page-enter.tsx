"use client"

import { useLanguage } from "@/components/language-provider"

export function PageEnter({ children }: { children: React.ReactNode }) {
  const { language } = useLanguage()
  // Keying on the language remounts the page on a language switch, so the entry animation replays.
  return <div key={language} className="page-enter">{children}</div>
}
