"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
  const { setTheme } = useTheme()
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  const ref = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    setMounted(true) // ✅ only render after hydration
    function onDoc(e: MouseEvent) {
      if (!ref.current) return
      if (!ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onDoc)
    return () => document.removeEventListener("mousedown", onDoc)
  }, [])

  if (!mounted) {
    // Prevent SSR mismatch
    return <div className="w-10 h-10" /> // placeholder to keep layout stable
  }

  return (
    <div className="relative inline-block" ref={ref}>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Toggle theme menu"
      >
        <Sun className="h-[1.2rem] w-[1.2rem] transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] transition-all dark:scale-100 dark:rotate-0" />
        <span className="sr-only">Toggle theme</span>
      </Button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-36 rounded-md border bg-white p-1 shadow-lg dark:bg-gray-800"
          role="menu"
        >
          <button
            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => {
              setTheme("light")
              setOpen(false)
            }}
          >
            Light
          </button>
          <button
            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => {
              setTheme("dark")
              setOpen(false)
            }}
          >
            Dark
          </button>
          <button
            className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => {
              setTheme("system")
              setOpen(false)
            }}
          >
            System
          </button>
        </div>
      )}
    </div>
  )
}

export default ModeToggle
