"use client"

import { useEffect, useState } from "react"
import { Spinner } from "@/components/ui/spinner"
import Image from "next/image"

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    // Check initial theme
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

    // Hide loader when page is fully loaded
    const handleLoad = () => {
      // Add a small delay for smooth transition
      setTimeout(() => {
        setIsLoading(false)
      }, 500)
    }

    // Check if page is already loaded
    if (document.readyState === "complete") {
      handleLoad()
    } else {
      window.addEventListener("load", handleLoad)
    }

    return () => {
      observer.disconnect()
      window.removeEventListener("load", handleLoad)
    }
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background transition-opacity duration-500">
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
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
        
        {/* Spinner */}
        <div className="flex items-center gap-3">
          <Spinner className="w-8 h-8 text-accent" />
          <span className="text-sm text-muted-foreground">Loading...</span>
        </div>
      </div>
    </div>
  )
}





