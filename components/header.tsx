"use client"

import { useState, useEffect } from "react"
import { Menu, X, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useInvestorForm } from "./investor-form-context"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"
  const { openInvestorForm } = useInvestorForm()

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

  const toggleTheme = () => {
    const html = document.documentElement
    const newIsDark = !isDark

    if (newIsDark) {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }

    setIsDark(newIsDark)
    localStorage.setItem("theme", newIsDark ? "dark" : "light")
  }

  const handleNavigate = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setIsOpen(false)

    // Special handling for investors - open modal instead
    if (id === "investors") {
      openInvestorForm()
      return
    }

    if (isHomePage) {
      // If on home page, scroll to section
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // If on other pages, navigate to home with hash
      window.location.href = `/#${id}`
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src={isDark ? "/logo1.1.png" : "/logo1.1-light.png"}
              alt="Uponli Logo"
              width={300}
              height={90}
              className="h-16 md:h-20 lg:h-24 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavigate("features")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
            >
              Features
            </button>
            <button
              onClick={() => handleNavigate("roadmap")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
            >
              Roadmap
            </button>
            <button
              onClick={(e) => handleNavigate("investors", e)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
            >
              Investors
            </button>
            <Link
              href="/careers"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
            >
              Careers
            </Link>
            <button
              onClick={() => handleNavigate("contact")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition"
            >
              Contact
            </button>
          </nav>

          {/* Desktop CTA and Theme Toggle */}
          <div className="hidden md:flex items-center gap-4">
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-secondary transition"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-foreground" /> : <Moon className="w-5 h-5 text-foreground" />}
              </button>
            )}
            <Button
              onClick={() => handleNavigate("contact")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
            >
              Join Early Access
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-secondary transition"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-foreground" /> : <Moon className="w-5 h-5 text-foreground" />}
              </button>
            )}
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3 border-t border-border">
            <button
              onClick={() => handleNavigate("features")}
              className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Features
            </button>
            <button
              onClick={() => handleNavigate("roadmap")}
              className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Roadmap
            </button>
                <button
                  onClick={(e) => handleNavigate("investors", e)}
                  className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Investors
                </button>
            <Link
              href="/careers"
              onClick={() => setIsOpen(false)}
              className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Careers
            </Link>
            <button
              onClick={() => handleNavigate("contact")}
              className="block w-full text-left px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Contact
            </button>
            <Button
              onClick={() => handleNavigate("contact")}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
            >
              Join Early Access
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
