import nodemailer from "nodemailer"
import { type NextRequest, NextResponse } from "next/server"
import { getContactConfirmationEmail } from "@/lib/email-templates"

// Validate required environment variables
const requiredEnvVars = {
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASSWORD: process.env.SMTP_PASSWORD,
  SMTP_FROM: process.env.SMTP_FROM,
  CONTACT_EMAIL: process.env.CONTACT_EMAIL,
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

export async function POST(request: NextRequest) {
  try {
    // Check if SMTP is configured
    const missingVars = Object.entries(requiredEnvVars)
      .filter(([_, value]) => !value)
      .map(([key]) => key)

    if (missingVars.length > 0) {
      console.error("Missing SMTP environment variables:", missingVars)
      return NextResponse.json(
        { error: "Email service is not configured. Please check server configuration." },
        { status: 500 }
      )
    }

    const { name, email, inquiryType, message } = await request.json()

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Email content
    const emailContent = `
New Inquiry from Uponli Landing Page

Name: ${name}
Email: ${email}
Type: ${inquiryType}

Message:
${message}

---
Please reply to: ${email}
    `.trim()

    // Send email
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `New ${inquiryType} Inquiry from ${name}`,
      text: emailContent,
      html: `
        <h2>New Inquiry from Uponli Landing Page</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Type:</strong> ${inquiryType}</p>
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    })

    // Send confirmation to user
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: "We received your message - Uponli",
      html: getContactConfirmationEmail(name),
    })

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("Email error:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
