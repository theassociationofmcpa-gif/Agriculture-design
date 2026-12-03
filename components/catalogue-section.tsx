"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Loader2, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { siteCopy } from "@/lib/site-copy"

const productImages = [
  ["/urea-container.jpeg", "/urea-field.jpeg", "/urea-rows.jpeg", "/urea-bag-closeup.jpeg"],
  ["/npk-fertilizer.jpeg"],
]

function addLoadedImage(loadedImages: ReadonlySet<string>, src: string) {
  return loadedImages.has(src) ? loadedImages : new Set(loadedImages).add(src)
}

export function CatalogueSection() {
  const { t, language } = useLanguage()
  const copy = siteCopy[language]
  const [activeProduct, setActiveProduct] = useState<number | null>(null)
  const [imageIndexes, setImageIndexes] = useState([0, 0])
  const [loadedImages, setLoadedImages] = useState<ReadonlySet<string>>(() => new Set())
  const lightboxRef = useRef<HTMLDialogElement>(null)
  const productIndex = activeProduct ?? 0
  const product = copy.products[productIndex]!
  const gallery = productImages[productIndex]!
  const activeImage = imageIndexes[productIndex]!
  const image = t.catalogue.products[productIndex]!.images[activeImage]!

  useEffect(() => {
    if (activeProduct !== null && lightboxRef.current && !lightboxRef.current.open) {
      lightboxRef.current.showModal()
    }
  }, [activeProduct])

  useEffect(() => {
    const preloaders = productImages.flat().map((src) => {
      const preloader = new window.Image()
      const markLoaded = () => setLoadedImages((current) => addLoadedImage(current, src))
      preloader.onload = markLoaded
      preloader.onerror = markLoaded
      preloader.src = src
      if (preloader.complete) markLoaded()
      return preloader
    })
    return () => {
      preloaders.forEach((preloader) => {
        preloader.onload = null
        preloader.onerror = null
      })
    }
  }, [])

  function isImageLoaded(src: string) {
    return loadedImages.has(src)
  }

  function markImageLoaded(src: string) {
    setLoadedImages((current) => addLoadedImage(current, src))
  }

  function selectImage(productIndex: number, imageIndex: number) {
    setImageIndexes((indexes) => indexes.map((current, index) => index === productIndex ? imageIndex : current))
  }

  function changeImage(productIndex: number, direction: number) {
    setImageIndexes((indexes) => indexes.map((current, index) => index === productIndex ? (current + direction + productImages[index]!.length) % productImages[index]!.length : current))
  }

  function openLightbox(index: number) {
    setActiveProduct(index)
  }

  return (
    <section id="catalogue" className="bg-[#e9e6d9] py-20 md:py-28 lg:py-32">
      <div className="mx-auto w-[min(100%-36px,1180px)] md:w-[min(1180px,calc(100%-48px))]">
        <div className="flex items-center gap-5 text-[10px] font-bold uppercase tracking-[0.15em] text-olive"><span>03</span><span className="text-muted-foreground">{t.catalogue.label}</span></div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-6 md:mt-12">
          <h2 className="max-w-[800px] text-[clamp(2.5rem,5.5vw,5.25rem)] font-semibold leading-[1.06] tracking-[-0.07em] text-forest">{t.catalogue.line1}<br /><span className="text-olive">{t.catalogue.line2}</span></h2>
          <p className="max-w-[390px] text-[15px] leading-[1.7] text-muted-foreground">{t.catalogue.intro}</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 items-stretch gap-8 md:mt-14 md:grid-cols-2">
          {copy.products.map((item, index) => {
            const images = productImages[index]!
            const current = imageIndexes[index]!
            const imageCopy = t.catalogue.products[index]!.images
            const specs = [[t.catalogue.category, item.category], ...(item.formulations ? [[copy.formulations, item.formulations]] : []), [t.catalogue.packaging, item.packaging], [t.catalogue.formulation, item.format], [t.catalogue.availability, item.availability], ...(index === 0 ? [[copy.delivery, copy.deliveryValue]] : [])]
            return <article key={item.name} className="flex min-w-0 flex-col rounded-[1.25rem] border border-forest/10 bg-cream p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EAE6DC]">
                <button type="button" onClick={() => openLightbox(index)} aria-label={`${t.catalogue.openImage}: ${item.name}`} className="group absolute inset-0 w-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-forest">
                  {images.map((url, imageIndex) => {
                    const isShown = imageIndex === current && isImageLoaded(url)
                    return <Image key={url} src={url} alt={imageCopy[imageIndex]!.alt} fill sizes="(min-width: 768px) 50vw, 100vw" loading="eager" decoding="async" aria-hidden={imageIndex !== current} onLoad={() => markImageLoaded(url)} onError={() => markImageLoaded(url)} className={`object-cover transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isShown ? "opacity-100 scale-100 group-hover:scale-[1.02]" : "opacity-0 scale-[1.01]"}`} />
                  })}
                  {!isImageLoaded(images[current]!) && <span className="absolute inset-0 grid place-items-center"><Loader2 size={28} className="animate-spin text-forest" aria-hidden="true" /></span>}
                  <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-forest/80 text-cream"><Expand size={16} aria-hidden="true" /></span>
                </button>
                {images.length > 1 && <>
                  <button type="button" onClick={() => changeImage(index, -1)} aria-label={`${t.catalogue.previousImage}: ${item.name}`} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-forest/80 text-cream transition-colors hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><ChevronLeft size={20} aria-hidden="true" /></button>
                  <button type="button" onClick={() => changeImage(index, 1)} aria-label={`${t.catalogue.nextImage}: ${item.name}`} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-forest/80 text-cream transition-colors hover:bg-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><ChevronRight size={20} aria-hidden="true" /></button>
                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-forest/70 px-1 py-0.5">{images.map((url, imageIndex) => <button type="button" key={url} onClick={() => selectImage(index, imageIndex)} aria-label={`${t.catalogue.view} ${imageCopy[imageIndex]!.label}: ${item.name}`} aria-pressed={current === imageIndex} className="grid size-3 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"><span className={`size-1.5 rounded-full ${current === imageIndex ? "bg-cream" : "bg-cream/45"}`} /></button>)}</div>
                </>}
              </div>
              <div className="flex flex-1 flex-col px-1 pb-1 pt-6">
                <h3 className="text-[clamp(1.35rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.04em] text-forest">{item.name}</h3>
                <p className="mt-3 text-sm leading-[1.6] text-muted-foreground">{item.description}</p>
                <dl className="mb-6 mt-5 text-[13px] leading-relaxed">{specs.map(([label, value]) => <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] gap-3 border-t border-forest/10 py-2.5"><dt className="text-muted-foreground">{label}</dt><dd className="font-medium text-forest">{value}</dd></div>)}</dl>
                <Link href="/contact" prefetch className="mt-auto flex min-h-12 items-center justify-between gap-4 rounded-full bg-forest px-5 py-4 text-sm font-semibold text-cream transition-colors hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest">{copy.quote}<ArrowUpRight size={17} className="shrink-0" aria-hidden="true" /></Link>
              </div>
            </article>
          })}
        </div>
      </div>
      {activeProduct !== null && <dialog ref={lightboxRef} aria-label={`${product.name}: ${t.catalogue.openImage}`} className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-[#0b1a14] p-0 text-cream backdrop:bg-black/90" onClose={() => setActiveProduct(null)} onClick={(event) => { if (event.target === event.currentTarget) lightboxRef.current?.close() }} onKeyDown={(event) => { if (event.key === "ArrowRight") { event.preventDefault(); changeImage(activeProduct, 1) } if (event.key === "ArrowLeft") { event.preventDefault(); changeImage(activeProduct, -1) } }}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-9 md:py-6"><span aria-live="polite" className="text-[11px] uppercase tracking-[0.16em] text-white/70">{activeImage + 1} / {gallery.length} · {image.label}</span><button type="button" onClick={() => lightboxRef.current?.close()} aria-label={t.catalogue.closeImage} className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 hover:bg-white/10"><X size={18} aria-hidden="true" /></button></div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 pb-4 md:px-20 md:pb-8">
            {gallery.length > 1 && <button type="button" onClick={() => changeImage(activeProduct, -1)} aria-label={t.catalogue.previousImage} className="absolute left-2 z-10 grid size-10 place-items-center rounded-full border border-white/25 hover:bg-white/10 md:left-6"><ChevronLeft size={20} aria-hidden="true" /></button>}
            <div className="relative h-full w-full max-w-6xl">
              {gallery.map((url, index) => {
                const isShown = index === activeImage && isImageLoaded(url)
                return <Image key={url} src={url} alt={t.catalogue.products[activeProduct]!.images[index]!.alt} fill sizes="100vw" quality={90} loading="eager" decoding="async" aria-hidden={index !== activeImage} onLoad={() => markImageLoaded(url)} onError={() => markImageLoaded(url)} className={`object-contain transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isShown ? "opacity-100 scale-100" : "opacity-0 scale-[1.01]"}`} />
              })}
              {!isImageLoaded(gallery[activeImage]!) && <span className="absolute inset-0 grid place-items-center"><Loader2 size={32} className="animate-spin text-cream/80" aria-hidden="true" /></span>}
            </div>
            {gallery.length > 1 && <button type="button" onClick={() => changeImage(activeProduct, 1)} aria-label={t.catalogue.nextImage} className="absolute right-2 z-10 grid size-10 place-items-center rounded-full border border-white/25 hover:bg-white/10 md:right-6"><ChevronRight size={20} aria-hidden="true" /></button>}
          </div>
          {gallery.length > 1 && <div className="mx-auto mb-6 flex gap-3 px-5">{gallery.map((url, index) => <button type="button" key={url} onClick={() => selectImage(activeProduct, index)} aria-label={`${t.catalogue.view} ${t.catalogue.products[activeProduct]!.images[index]!.label}`} aria-pressed={index === activeImage} className={`relative size-12 overflow-hidden rounded-md border md:size-14 ${index === activeImage ? "border-lime opacity-100" : "border-white/20 opacity-60 hover:opacity-100"}`}><Image src={url} alt="" fill sizes="56px" className="object-cover" /></button>)}</div>}
        </div>
      </dialog>}
    </section>
  )
}
