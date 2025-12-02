// Email template wrapper with styling
export function getEmailTemplate(content: string, isConfirmation = false): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Uponli</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f5f5f5;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 30px; text-align: center; background: linear-gradient(135deg, #0ecb81 0%, #0a8a5c 100%); border-radius: 12px 12px 0 0;">
              <h1 style="margin: 0; font-size: 32px; font-weight: 700; color: #ffffff; letter-spacing: 1px;">Uponli</h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              ${content}
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 30px 40px; background-color: #f8f9fa; border-radius: 0 0 12px 12px; border-top: 1px solid #e9ecef;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td style="text-align: center; color: #6c757d; font-size: 14px; line-height: 1.6;">
                    <p style="margin: 0 0 10px; font-weight: 600; color: #212529;">Uponli</p>
                    <p style="margin: 0 0 10px;">AI-powered stock market predictions for smarter investing.</p>
                    <p style="margin: 0; font-size: 12px; color: #adb5bd;">
                      © ${new Date().getFullYear()} Uponli Inc. All rights reserved.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()
}

// Contact form confirmation email
export function getContactConfirmationEmail(name: string): string {
  const content = `
    <div style="color: #212529;">
      <h1 style="margin: 0 0 20px; font-size: 28px; font-weight: 700; color: #0ecb81;">Thank you, ${name}!</h1>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #495057;">
        We've received your message and truly appreciate you reaching out to us.
      </p>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #495057;">
        Our team will review your inquiry and get back to you as soon as possible, typically within 24-48 hours.
      </p>
      <div style="margin: 30px 0; padding: 20px; background-color: #f8f9fa; border-radius: 8px; border-left: 4px solid #0ecb81;">
        <p style="margin: 0; font-size: 14px; color: #6c757d; font-style: italic;">
          💡 <strong>Tip:</strong> While you wait, explore our platform to see how AI-powered predictions can transform your trading strategy.
        </p>
      </div>
      <p style="margin: 30px 0 0; font-size: 16px; line-height: 1.6; color: #495057;">
        Best regards,<br>
        <strong style="color: #0ecb81;">The Uponli Team</strong>
      </p>
    </div>
  `
  return getEmailTemplate(content, true)
}

// Careers confirmation email
export function getCareersConfirmationEmail(firstName: string, position: string): string {
  const content = `
    <div style="color: #212529;">
      <h1 style="margin: 0 0 20px; font-size: 28px; font-weight: 700; color: #0ecb81;">Thank you, ${firstName}!</h1>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #495057;">
        We've successfully received your application for the <strong style="color: #0ecb81;">${position}</strong> position.
      </p>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #495057;">
        Our hiring team will carefully review your qualifications and experience. We'll be in touch within the next 5-7 business days to discuss next steps.
      </p>
      <div style="margin: 30px 0; padding: 20px; background-color: #f8f9fa; border-radius: 8px; border-left: 4px solid #0ecb81;">
        <p style="margin: 0; font-size: 14px; color: #6c757d; font-style: italic;">
          🚀 <strong>What's next?</strong> Keep an eye on your email for updates. In the meantime, feel free to learn more about our mission and values.
        </p>
      </div>
      <p style="margin: 30px 0 0; font-size: 16px; line-height: 1.6; color: #495057;">
        We're excited about the possibility of you joining our team!<br><br>
        Best regards,<br>
        <strong style="color: #0ecb81;">The Uponli Team</strong>
      </p>
    </div>
  `
  return getEmailTemplate(content, true)
}

// Investor confirmation email
export function getInvestorConfirmationEmail(name: string): string {
  const content = `
    <div style="color: #212529;">
      <h1 style="margin: 0 0 20px; font-size: 28px; font-weight: 700; color: #0ecb81;">Thank you, ${name}!</h1>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #495057;">
        We've received your request for the Uponli investor deck and appreciate your interest in our company.
      </p>
      <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #495057;">
        Our team will review your inquiry and prepare the relevant materials. We'll get back to you at your provided email address within 2-3 business days.
      </p>
      <div style="margin: 30px 0; padding: 20px; background-color: #f8f9fa; border-radius: 8px; border-left: 4px solid #0ecb81;">
        <p style="margin: 0; font-size: 14px; color: #6c757d; font-style: italic;">
          📊 <strong>About Uponli:</strong> We're building the next evolution of AI-powered market intelligence, reshaping the $8B+ fintech sector with cutting-edge technology.
        </p>
      </div>
      <p style="margin: 30px 0 0; font-size: 16px; line-height: 1.6; color: #495057;">
        We look forward to sharing our vision with you!<br><br>
        Best regards,<br>
        <strong style="color: #0ecb81;">The Uponli Team</strong>
      </p>
    </div>
  `
  return getEmailTemplate(content, true)
}

