// app/layout.tsx
import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { ClerkProvider } from "@clerk/nextjs"          // ← Added
import { ThemeProvider } from "@/components/theme-provider"
import { InvestorFormProvider } from "@/components/investor-form-context"
import PageLoader from "@/components/page-loader"
import "./globals.css"

export const metadata: Metadata = {
  title: "Uponli - AI-Powered Stock Market Predictions",
  description:
    "Predict market trends using advanced AI models. Get daily forecasts, pattern recognition, and sentiment analysis.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: undefined, // let shadcn + tailwind handle everything
        variables: {
          colorPrimary: "#a78bfa",       // your purple accent (feel free to tweak)
          colorBackground: "hsl(240 10% 4%)",
          colorInputBackground: "hsl(240 10% 8%)",
          colorInputText: "hsl(0 0% 98%)",
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className="font-sans antialiased">
          <PageLoader />
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            <InvestorFormProvider>
              {children}
            </InvestorFormProvider>
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  )
}