"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import InvestorForm from "./investor-form"

type InvestorFormContextType = {
  openInvestorForm: () => void
  closeInvestorForm: () => void
}

const InvestorFormContext = createContext<InvestorFormContextType>({
  openInvestorForm: () => {},
  closeInvestorForm: () => {},
})

export function InvestorFormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY
      // Prevent scrolling
      document.body.style.position = "fixed"
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = "100%"
      document.body.style.overflow = "hidden"
    } else {
      // Restore scrolling
      const scrollY = document.body.style.top
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.width = ""
      document.body.style.overflow = ""
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1)
      }
    }
  }, [isOpen])

  const openInvestorForm = () => {
    // Prevent any default behavior and scrolling
    if (typeof window !== "undefined") {
      // Remove hash from URL if present
      if (window.location.hash === "#investors") {
        window.history.replaceState(null, "", window.location.pathname)
      }
    }
    setIsOpen(true)
  }

  const closeInvestorForm = () => {
    setIsOpen(false)
  }

  return (
    <InvestorFormContext.Provider
      value={{
        openInvestorForm,
        closeInvestorForm,
      }}
    >
      {children}
      <InvestorForm open={isOpen} onOpenChange={setIsOpen} />
    </InvestorFormContext.Provider>
  )
}

export function useInvestorForm() {
  return useContext(InvestorFormContext)
}

