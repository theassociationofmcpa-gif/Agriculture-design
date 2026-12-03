import type { Metadata } from "next"
import { LegalPageContent } from "@/components/legal-page-content"

export const metadata: Metadata = {
  title: "Legal & Company Info",
  description: 'Official company details for UAB "Ruedus", based in Vilnius, Lithuania.',
  alternates: { canonical: "https://www.ruedus.com/legal" },
}

export default function LegalPage() {
  return <LegalPageContent />
}
