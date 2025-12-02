import nodemailer from "nodemailer"
import { type NextRequest, NextResponse } from "next/server"
import { getInvestorConfirmationEmail } from "@/lib/email-templates"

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

    const { name, email, company, phone, message } = await request.json()

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
    }

    // Email content for company
    const emailContent = `
New Investor Deck Request from Uponli

Investor Information:
- Name: ${name}
- Email: ${email}
- Company/Organization: ${company || "Not provided"}
- Phone: ${phone || "Not provided"}

Message:
${message || "No additional message provided"}

---
Please reply to: ${email}
    `.trim()

    // Send email to company
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: process.env.CONTACT_EMAIL,
      replyTo: email,
      subject: `Investor Deck Request from ${name}${company ? ` - ${company}` : ""}`,
      text: emailContent,
      html: `
        <h2>New Investor Deck Request from Uponli</h2>
        
        <h3>Investor Information</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company/Organization:</strong> ${company || "Not provided"}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        
        <h3>Message</h3>
        <p>${message ? message.replace(/\n/g, "<br>") : "No additional message provided"}</p>
      `,
    })

    // Send confirmation to investor
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: "Thank you for your interest in Uponli",
      html: getInvestorConfirmationEmail(name),
    })

    return NextResponse.json({ message: "Investor deck request submitted successfully" }, { status: 200 })
  } catch (error) {
    console.error("Investor API error:", error)
    return NextResponse.json({ error: "Failed to submit request" }, { status: 500 })
  }
}

