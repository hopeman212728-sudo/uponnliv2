"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2, Upload, Briefcase, CheckCircle2, XCircle } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB in bytes
const ALLOWED_FILE_TYPES = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]

export default function CareersForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    position: "",
    linkedin: "",
    portfolio: "",
    coverLetter: "",
  })
  const [resume, setResume] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [fileError, setFileError] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setFileError("")

    if (!file) {
      setResume(null)
      return
    }

    // Validate file type
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      setFileError("Please upload a PDF or Word document (.pdf, .doc, .docx)")
      setResume(null)
      return
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setFileError(`File size must be less than 5MB. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`)
      setResume(null)
      return
    }

    setResume(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setFileError("")
    setShowSuccessDialog(false)
    setShowErrorDialog(false)

    if (!resume) {
      setFileError("Please upload your resume")
      setLoading(false)
      return
    }

    try {
      const formDataToSend = new FormData()
      formDataToSend.append("firstName", formData.firstName)
      formDataToSend.append("lastName", formData.lastName)
      formDataToSend.append("email", formData.email)
      formDataToSend.append("phone", formData.phone)
      formDataToSend.append("position", formData.position)
      formDataToSend.append("linkedin", formData.linkedin)
      formDataToSend.append("portfolio", formData.portfolio)
      formDataToSend.append("coverLetter", formData.coverLetter)
      formDataToSend.append("resume", resume)

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formDataToSend,
      })

      if (response.ok) {
        setSubmittedEmail(formData.email)
        setShowSuccessDialog(true)
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          position: "",
          linkedin: "",
          portfolio: "",
          coverLetter: "",
        })
        setResume(null)
        // Reset file input
        const fileInput = document.getElementById("resume") as HTMLInputElement
        if (fileInput) fileInput.value = ""
      } else {
        const errorData = await response.json()
        setErrorMessage(errorData.error || "Error submitting application. Please try again.")
        setShowErrorDialog(true)
      }
    } catch (error) {
      setErrorMessage("Error submitting application. Please try again.")
      setShowErrorDialog(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex p-4 rounded-lg bg-accent/10 mb-6">
            <Briefcase className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-muted-foreground">
            We're looking for talented individuals to help build the future of AI-powered trading. Submit your application below.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/50 p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            {/* Email */}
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

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            {/* Position */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Position Applied For <span className="text-red-500">*</span>
              </label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              >
                <option value="">Select a position</option>
                <option value="frontend-developer">Frontend Developer</option>
                <option value="backend-developer">Backend Developer</option>
                <option value="full-stack-developer">Full Stack Developer</option>
                <option value="ai-engineer">AI/ML Engineer</option>
                <option value="data-scientist">Data Scientist</option>
                <option value="product-manager">Product Manager</option>
                <option value="ui-ux-designer">UI/UX Designer</option>
                <option value="devops-engineer">DevOps Engineer</option>
                <option value="qa-engineer">QA Engineer</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* LinkedIn */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                LinkedIn Profile <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <input
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            {/* Portfolio */}
            <div>
              <label className="block text-sm font-semibold mb-2">Portfolio/GitHub</label>
              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition"
              />
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Resume/CV <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-4">
                <label
                  htmlFor="resume"
                  className="flex items-center gap-2 px-4 py-3 rounded-lg border border-border bg-background/50 hover:bg-background cursor-pointer transition"
                >
                  <Upload className="w-4 h-4" />
                  <span className="text-sm">
                    {resume ? resume.name : "Choose file"}
                  </span>
                </label>
                <input
                  id="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  required
                />
                {resume && (
                  <span className="text-xs text-muted-foreground">
                    {(resume.size / 1024).toFixed(0)} KB
                  </span>
                )}
              </div>
              {fileError && (
                <p className="mt-2 text-sm text-red-500">{fileError}</p>
              )}
              <p className="mt-2 text-xs text-muted-foreground">
                Accepted formats: PDF, DOC, DOCX (Max size: 5MB)
              </p>
            </div>

            {/* Cover Letter */}
            <div>
              <label className="block text-sm font-semibold mb-2">Cover Letter</label>
              <textarea
                name="coverLetter"
                value={formData.coverLetter}
                onChange={handleChange}
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg py-3 font-semibold flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Briefcase className="w-4 h-4" />
                  Submit Application
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Success Dialog */}
        <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/20 mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <DialogTitle className="text-center text-2xl">Application Submitted!</DialogTitle>
              <DialogDescription className="text-center pt-2">
                Your application has been successfully submitted. We will reach out to you at{" "}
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
              <DialogDescription className="text-center pt-2">
                {errorMessage}
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center mt-4">
              <Button onClick={() => setShowErrorDialog(false)} variant="destructive" className="min-w-24">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

