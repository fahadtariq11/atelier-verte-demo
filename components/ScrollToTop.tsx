"use client"

import { useLayoutEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { scrollWindowToTopInstant } from "@/lib/scroll"

export default function ScrollToTop() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const search = searchParams.toString()

  useLayoutEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    const { history } = window
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual"
    }

    scrollWindowToTopInstant()
  }, [pathname, search])

  return null
}
