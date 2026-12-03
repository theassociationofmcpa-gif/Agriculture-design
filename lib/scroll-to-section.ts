import type { MouseEvent } from "react"

export function scrollToHome(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || window.location.pathname !== "/") return

  event.preventDefault()
  if (window.location.hash || window.location.search) window.history.pushState(null, "", "/")
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
}

export function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  const { hash } = event.currentTarget
  const target = hash ? document.getElementById(hash.slice(1)) : null
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: "smooth" })
  history.replaceState(null, "", hash)
}
