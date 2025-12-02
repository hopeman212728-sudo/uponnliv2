"use client"

import { useState, useEffect } from "react"
import { Github, Linkedin, Twitter } from "lucide-react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { useInvestorForm } from "./investor-form-context"

export default function Footer() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"
  const { openInvestorForm } = useInvestorForm()

  const [availableSections, setAvailableSections] = useState({
    features: false,
    roadmap: false,
    investors: false,
    contact: false,
  })

  useEffect(() => {
    setMounted(true)
    const isDarkMode = document.documentElement.classList.contains("dark")
    setIsDark(isDarkMode)

    // Check which sections exist on the page
    const checkSections = () => {
      setAvailableSections({
        features: !!document.getElementById("features"),
        roadmap: !!document.getElementById("roadmap"),
        investors: !!document.getElementById("investors"),
        contact: !!document.getElementById("contact"),
      })
    }

    // Check sections after mount
    checkSections()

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

  const handleSectionClick = (id: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    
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
    <footer className="border-t border-border/40 bg-card/50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              {mounted && (
                <Image
                  src={isDark ? "/logo1.1.png" : "/logo1.1-light.png"}
                  alt="Uponli Logo"
                  width={300}
                  height={90}
                  className="h-16 md:h-20 lg:h-24 w-auto object-contain"
                />
              )}
            </div>
            <p className="text-sm text-muted-foreground">AI-powered stock market predictions for smarter investing.</p>
          </div>

          {/* Product - Show on home page if sections exist, always show on other pages */}
          {(isHomePage ? (availableSections.features || availableSections.roadmap) : true) && (
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                {(isHomePage ? availableSections.features : true) && (
                  <li>
                    <button
                      onClick={() => handleSectionClick("features")}
                      className="text-muted-foreground hover:text-foreground transition"
                    >
                      Features
                    </button>
                  </li>
                )}
                {(isHomePage ? availableSections.roadmap : true) && (
                  <li>
                    <button
                      onClick={() => handleSectionClick("roadmap")}
                      className="text-muted-foreground hover:text-foreground transition"
                    >
                      Roadmap
                    </button>
                  </li>
                )}
              </ul>
            </div>
          )}

          {/* Company - Always show */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              {(isHomePage ? availableSections.investors : true) && (
                <li>
                  <button
                    onClick={(e) => handleSectionClick("investors", e)}
                    className="text-muted-foreground hover:text-foreground transition"
                  >
                    Investors
                  </button>
                </li>
              )}
              <li>
                <Link
                  href="/careers"
                  className="text-muted-foreground hover:text-foreground transition"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact - Show on home page if section exists, always show on other pages */}
          {(isHomePage ? availableSections.contact : true) && (
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <button
                    onClick={() => handleSectionClick("contact")}
                    className="text-muted-foreground hover:text-foreground transition"
                  >
                    Get in Touch
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-sm text-muted-foreground">© 2025 Uponli Inc. All rights reserved.</p>

          {/* Social Links - Hidden until real links are added */}
          {/* Uncomment and add real URLs when available
          <div className="flex items-center gap-6">
            <a href="https://twitter.com/uponli" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/company/uponli" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com/uponli" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
          </div>
          */}
        </div>
      </div>
    </footer>
  )
}
