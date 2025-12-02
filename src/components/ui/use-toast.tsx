"use client"

import * as React from "react"

export type ToastOptions = {
  title?: string
  description?: string
  duration?: number
}

export function useToast() {
  const toast = React.useCallback((opts: ToastOptions) => {
    if (typeof document === "undefined") return

    const container = document.createElement("div")
    container.style.position = "fixed"
    container.style.right = "1rem"
    container.style.bottom = "1rem"
    container.style.zIndex = "9999"
    container.style.background = "rgba(0,0,0,0.8)"
    container.style.color = "white"
    container.style.padding = "0.6rem 0.8rem"
    container.style.borderRadius = "8px"
    container.style.boxShadow = "0 6px 18px rgba(0,0,0,0.2)"
    container.style.fontSize = "0.95rem"
    container.style.maxWidth = "320px"
    container.style.opacity = "1"

    const title = document.createElement("div")
    if (opts.title) {
      title.textContent = opts.title
      title.style.fontWeight = "600"
      title.style.marginBottom = opts.description ? "0.25rem" : "0"
      container.appendChild(title)
    }

    if (opts.description) {
      const desc = document.createElement("div")
      desc.textContent = opts.description
      desc.style.opacity = "0.95"
      desc.style.lineHeight = "1.25"
      container.appendChild(desc)
    }

    document.body.appendChild(container)

    const duration = typeof opts.duration === "number" ? opts.duration : 3000
    setTimeout(() => {
      container.style.transition = "opacity 200ms"
      container.style.opacity = "0"
      setTimeout(() => container.remove(), 220)
    }, duration)
  }, [])

  return { toast }
}

export default useToast
