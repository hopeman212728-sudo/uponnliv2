import nodemailer from "nodemailer"
import { type NextRequest, NextResponse } from "next/server"
import { getCareersConfirmationEmail } from "@/lib/email-templates"

// Validate required environment variables
const requiredEnvVars = {
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASSWORD: process.env.SMTP_PASSWORD,
  SMTP_FROM: process.env.SMTP_FROM,
  CONTACT_EMAIL: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
}

// Create SMTP transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number.parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

export async function POST(request: NextRequest) {
  try {
    // Check if SMTP is configured
    const missingVars = Object.entries(requiredEnvVars)
      .filter(([key, value]) => key !== "CONTACT_EMAIL" && !value)
      .map(([key]) => key)

    if (missingVars.length > 0) {
      console.error("Missing SMTP environment variables:", missingVars)
      return NextResponse.json(
        { error: "Email service is not configured. Please check server configuration." },
        { status: 500 }
      )
    }

    const formData = await request.formData()

    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const fullName = `${firstName} ${lastName}`.trim()
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const position = formData.get("position") as string
    const linkedin = formData.get("linkedin") as string
    const portfolio = formData.get("portfolio") as string
    const coverLetter = formData.get("coverLetter") as string
    const resume = formData.get("resume") as File

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !position || !resume) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate file size
    if (resume.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File size exceeds 5MB limit" }, { status: 400 })
    }

    // Convert file to buffer
    const arrayBuffer = await resume.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Email content for company
    const emailContent = `
New Job Application from Uponli Careers Page

Personal Information:
- First Name: ${firstName}
- Last Name: ${lastName}
- Full Name: ${fullName}
- Email: ${email}
- Phone: ${phone}

Application Details:
- Position: ${position}
- LinkedIn: ${linkedin || "Not provided"}
- Portfolio/GitHub: ${portfolio || "Not provided"}

Cover Letter:
${coverLetter || "Not provided"}

---
Please reply to: ${email}
    `.trim()

    // Send email to company with resume attachment
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      replyTo: email,
      subject: `New Job Application: ${position} - ${fullName}`,
      text: emailContent,
      html: `
        <h2>New Job Application from Uponli Careers Page</h2>
        
        <h3>Personal Information</h3>
        <p><strong>First Name:</strong> ${firstName}</p>
        <p><strong>Last Name:</strong> ${lastName}</p>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        
        <h3>Application Details</h3>
        <p><strong>Position:</strong> ${position}</p>
        <p><strong>LinkedIn:</strong> ${linkedin || "Not provided"}</p>
        <p><strong>Portfolio/GitHub:</strong> ${portfolio || "Not provided"}</p>
        
        <h3>Cover Letter</h3>
        <p>${coverLetter ? coverLetter.replace(/\n/g, "<br>") : "Not provided"}</p>
        
        <p><em>Resume attached below.</em></p>
      `,
      attachments: [
        {
          filename: resume.name,
          content: buffer,
          contentType: resume.type,
        },
      ],
    })

    // Send confirmation to candidate
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: "Application Received - Uponli",
      html: getCareersConfirmationEmail(firstName, position),
    })

    return NextResponse.json({ message: "Application submitted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Careers application error:", error)
    return NextResponse.json({ error: "Failed to submit application" }, { status: 500 })
  }
}

