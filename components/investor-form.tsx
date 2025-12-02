"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Loader2, Briefcase, CheckCircle2, XCircle, TrendingUp, Users } from "lucide-react"

export default function InvestorForm({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setShowSuccessDialog(false)
    setShowErrorDialog(false)

    try {
      const response = await fetch("/api/investors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmittedEmail(formData.email)
        setShowSuccessDialog(true)
        // Reset form
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          message: "",
        })
        // Close the form dialog after a short delay
        setTimeout(() => {
          onOpenChange(false)
        }, 2000)
      } else {
        const errorData = await response.json()
        setErrorMessage(errorData.error || "Error submitting request. Please try again.")
        setShowErrorDialog(true)
      }
    } catch (error) {
      setErrorMessage("Error submitting request. Please try again.")
      setShowErrorDialog(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="inline-flex p-3 rounded-lg bg-accent/10 mb-4">
              <Briefcase className="w-6 h-6 text-accent" />
            </div>
            <DialogTitle className="text-3xl font-bold">For Investors</DialogTitle>
            <DialogDescription className="text-base pt-2">
              Uponli is building the next evolution of AI-powered market intelligence for retail, professional, and
              institutional investors.
            </DialogDescription>
          </DialogHeader>

          {/* Investor Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
            <div className="p-4 rounded-lg bg-background/50 border border-border/40">
              <TrendingUp className="w-6 h-6 text-accent mb-3" />
              <p className="font-semibold mb-1 text-sm">High-Growth Market</p>
              <p className="text-xs text-muted-foreground">AI-driven investing is reshaping an $8B+ fintech sector.</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border border-border/40">
              <Users className="w-6 h-6 text-accent mb-3" />
              <p className="font-semibold mb-1 text-sm">Experienced Team</p>
              <p className="text-xs text-muted-foreground">
                Built by former Wall Street traders, AI engineers, and fintech builders.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border border-border/40">
              <Briefcase className="w-6 h-6 text-accent mb-3" />
              <p className="font-semibold mb-1 text-sm">Scalable Monetization</p>
              <p className="text-xs text-muted-foreground">
                Subscription plans, premium AI add-ons, and enterprise licensing.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Company/Organization <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Phone Number <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Message <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full py-3 font-semibold flex items-center justify-center gap-2 mt-6"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Briefcase className="w-4 h-4" />
                  Request Investor Deck
                </>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
            </div>
            <DialogTitle className="text-center text-2xl">Request Submitted!</DialogTitle>
            <DialogDescription className="text-center pt-2">
              Your investor deck request has been successfully submitted. We will reach out to you at{" "}
              <span className="font-semibold text-foreground">{submittedEmail}</span> soon.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center mt-4">
            <Button onClick={() => setShowSuccessDialog(false)} className="min-w-24">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={showErrorDialog} onOpenChange={setShowErrorDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 mx-auto mb-4">
              <XCircle className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
            <DialogTitle className="text-center text-2xl">Submission Failed</DialogTitle>
            <DialogDescription className="text-center pt-2">{errorMessage}</DialogDescription>
          </DialogHeader>
          <div className="flex justify-center mt-4">
            <Button onClick={() => setShowErrorDialog(false)} variant="destructive" className="min-w-24">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

