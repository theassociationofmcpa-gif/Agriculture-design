import type { MouseEvent } from "react"

export function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  const { hash } = event.currentTarget
  const target = hash ? document.getElementById(hash.slice(1)) : null
  if (!target) return
  event.preventDefault()
  target.scrollIntoView({ behavior: "smooth" })
  history.replaceState(null, "", hash)
}
