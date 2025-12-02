"use client"

import { useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import ValueProposition from "@/components/value-proposition"
import Features from "@/components/features"
import ProductPreview from "@/components/product-preview"
import Roadmap from "@/components/roadmap"
import InvestorSection from "@/components/investor-section"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"
import { useInvestorForm } from "@/components/investor-form-context"

export default function Home() {
  const { openInvestorForm } = useInvestorForm()

  useEffect(() => {
    // Handle hash navigation when arriving from other pages
    const hash = window.location.hash
    if (hash) {
      const id = hash.substring(1)
      // Special handling for investors - open modal instead (no scrolling)
      if (id === "investors") {
        // Remove hash to prevent scrolling
        window.history.replaceState(null, "", window.location.pathname)
        setTimeout(() => {
          openInvestorForm()
        }, 100)
      } else {
        setTimeout(() => {
          const element = document.getElementById(id)
          if (element) {
            element.scrollIntoView({ behavior: "smooth" })
          }
        }, 100)
      }
    }
  }, [openInvestorForm])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueProposition />
        <Features />
        <ProductPreview />
        <Roadmap />
        <InvestorSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
