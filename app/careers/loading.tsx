"use client"

import { useState, useEffect } from "react"
import { Spinner } from "@/components/ui/spinner"
import Image from "next/image"

export default function Loading() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)

    // Listen for theme changes
    const observer = new MutationObserver(() => {
      const isDarkMode = document.documentElement.classList.contains("dark")
      setIsDark(isDarkMode)
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
        {mounted && (
          <div className="relative">
            <Image
              src={isDark ? "/logo1.1.png" : "/logo1.1-light.png"}
              alt="Uponli Logo"
              width={200}
              height={60}
              className="h-16 md:h-20 w-auto object-contain animate-pulse"
              priority
            />
          </div>
        )}
        
        {/* Spinner */}
        <div className="flex items-center gap-3">
          <Spinner className="w-8 h-8 text-accent" />
          <span className="text-sm text-muted-foreground">Loading Careers Page...</span>
        </div>
      </div>
    </div>
  )
}

