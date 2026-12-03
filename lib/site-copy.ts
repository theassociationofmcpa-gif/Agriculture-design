import type { Language } from "@/lib/translations"

type ProductCopy = { name: string; category: string; packaging: string; formulations?: string; description: string; availability: string; format: string; imageAlt: string }
type SiteCopy = {
  products: ProductCopy[]
  quote: string
  delivery: string
  deliveryValue: string
  formulations: string
  legalLink: string
  credentials: { heading: string; intro: string; legalName: string; registration: string; vat: string; registered: string; date: string; address: string; director: string; activity: string; activityValue: string }
  notFound: { eyebrow: string; title: string; body: string; home: string; contact: string }
}

export const siteCopy: Record<Language, SiteCopy> = {
  en: {
    products: [
      { name: "Urea N46", category: "Nitrogen fertilizer", packaging: "Big bag · 1000 kg", description: "Granulated nitrogen fertilizer in 1000 kg big bags for wholesale buyers.", availability: "Year-round", format: "Granulated", imageAlt: "Urea big bags loaded inside a shipping container" },
      { name: "NPK Complex Fertilizer", category: "NPK fertilizer", packaging: "Big bag · 500-1000 kg", formulations: "NPK 15-15-15 · 8/20/30 · 10/26/26", description: "Granulated NPK formulations supplied wholesale across the Baltics.", availability: "Year-round", format: "Granulated", imageAlt: "NPK fertilizer granules on a green leaf" },
    ],
    quote: "Request quote", delivery: "Delivery", deliveryValue: "Flexible logistics (terms on enquiry)", formulations: "Formulations", legalLink: "Company details",
    credentials: { heading: "Legal & company info", intro: "Official company information for UAB Ruedus.", legalName: "Legal name", registration: "Registration code", vat: "VAT code", registered: "Date of registration", date: "February 9, 2016", address: "Registered address", director: "Director / Manager", activity: "Core business activity", activityValue: "Wholesale of chemical and agrochemical products, fertilizers, and general wholesale trade" },
    notFound: { eyebrow: "Page not found", title: "This page has wandered off.", body: "We couldn't find the page you're looking for. Let's get you back on the right path.", home: "Back to home", contact: "Contact us" },
  },
  ru: {
    products: [
      { name: "Карбамид N46", category: "Азотное удобрение", packaging: "Биг-бэг · 1000 кг", description: "Гранулированное азотное удобрение в биг-бэгах по 1000 кг для оптовых покупателей.", availability: "Круглый год", format: "Гранулы", imageAlt: "Биг-бэги с карбамидом в транспортном контейнере" },
      { name: "Комплексное удобрение NPK", category: "Удобрение NPK", packaging: "Биг-бэг · 500-1000 кг", formulations: "NPK 15-15-15 · 8/20/30 · 10/26/26", description: "Гранулированные удобрения NPK для оптовых поставок по Балтии.", availability: "Круглый год", format: "Гранулы", imageAlt: "Гранулы удобрения NPK на зеленом листе" },
    ],
    quote: "Запросить цену", delivery: "Доставка", deliveryValue: "По согласованию (условия по запросу)", formulations: "Составы", legalLink: "Реквизиты компании",
    credentials: { heading: "Реквизиты компании", intro: "Официальная информация о UAB «Ruedus».", legalName: "Юридическое название", registration: "Код компании", vat: "Код НДС", registered: "Дата регистрации", date: "9 февраля 2016 г.", address: "Юридический адрес", director: "Директор / руководитель", activity: "Основная деятельность", activityValue: "Оптовая торговля химической и агрохимической продукцией, удобрениями и другими товарами" },
    notFound: { eyebrow: "Страница не найдена", title: "Кажется, эта страница потерялась.", body: "Мы не нашли страницу, которую вы искали. Вернитесь на главную или свяжитесь с нами.", home: "На главную", contact: "Связаться с нами" },
  },
  lt: {
    products: [
      { name: "Karbamidas N46", category: "Azoto trąšos", packaging: "Didmaišis · 1000 kg", description: "Granuliuotos azoto trąšos 1000 kg didmaišiuose didmeniniams pirkėjams.", availability: "Visus metus", format: "Granulės", imageAlt: "Karbamido didmaišiai transportavimo konteineryje" },
      { name: "Kompleksinės NPK trąšos", category: "NPK trąšos", packaging: "Didmaišis · 500-1000 kg", formulations: "NPK 15-15-15 · 8/20/30 · 10/26/26", description: "Granuliuotos NPK trąšos didmenai Baltijos šalyse.", availability: "Visus metus", format: "Granulės", imageAlt: "NPK trąšų granulės ant žalio lapo" },
    ],
    quote: "Prašyti pasiūlymo", delivery: "Pristatymas", deliveryValue: "Pagal susitarimą (sąlygos pagal užklausą)", formulations: "Sudėtys", legalLink: "Įmonės rekvizitai",
    credentials: { heading: "Įmonės rekvizitai", intro: "Oficiali informacija apie UAB „Ruedus“.", legalName: "Juridinis pavadinimas", registration: "Įmonės kodas", vat: "PVM kodas", registered: "Registravimo data", date: "2016 m. vasario 9 d.", address: "Registruotas adresas", director: "Direktorius / vadovas", activity: "Pagrindinė veikla", activityValue: "Didmeninė prekyba chemijos ir agrochemijos produktais, trąšomis ir kitomis prekėmis" },
    notFound: { eyebrow: "Puslapis nerastas", title: "Šis puslapis kažkur nuklydo.", body: "Ieškomo puslapio neradome. Grįžkite į pradžią arba susisiekite su mumis.", home: "Į pradžią", contact: "Susisiekite" },
  },
}
