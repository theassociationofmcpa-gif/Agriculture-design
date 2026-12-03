import type { Metadata } from "next"
import { ContactPageContent } from "@/components/contact-page-content"

export const metadata: Metadata = {
  title: "Contact",
  description: 'Reach the UAB "Ruedus" team in Vilnius for fertilizer, agrochemical, and agricultural goods wholesale enquiries.',
  alternates: { canonical: "https://www.ruedus.com/contact" },
  openGraph: {
    title: "Contact UAB Ruedus | Wholesale Enquiries",
    description: 'Reach the UAB "Ruedus" team in Vilnius for fertilizer, agrochemical, and agricultural goods wholesale enquiries.',
    type: "website",
    url: "https://www.ruedus.com/contact",
    images: [{ url: "/urea-container.jpeg", width: 1200, height: 630, alt: "UAB Ruedus wholesale enquiries" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact UAB Ruedus | Wholesale Enquiries",
    description: 'Reach the UAB "Ruedus" team in Vilnius for fertilizer, agrochemical, and agricultural goods wholesale enquiries.',
    images: ["/urea-container.jpeg"],
  },
}

export default function ContactPage() {
  return <ContactPageContent />
}
