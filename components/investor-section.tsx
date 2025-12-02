"use client"

import { Button } from "@/components/ui/button"
import { Briefcase, TrendingUp, Users } from "lucide-react"
import { useInvestorForm } from "./investor-form-context"

export default function InvestorSection() {
  const { openInvestorForm } = useInvestorForm()

  return (
    <>
      <section id="investors" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border bg-gradient-to-br from-card to-card/50 p-12 md:p-16">
            {/* Icon */}
            <div className="inline-flex p-4 rounded-lg bg-accent/10 mb-6">
              <Briefcase className="w-8 h-8 text-accent" />
            </div>

            {/* Content */}
            <h2 className="text-4xl md:text-5xl font-bold mb-6">For Investors</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Uponli is building the next evolution of AI-powered market intelligence for retail, professional, and
              institutional investors.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 rounded-lg bg-background/50 border border-border/40">
                <TrendingUp className="w-8 h-8 text-accent mb-4" />
                <p className="font-semibold mb-2">High-Growth Market</p>
                <p className="text-sm text-muted-foreground">AI-driven investing is reshaping an $8B+ fintech sector.</p>
              </div>
              <div className="p-6 rounded-lg bg-background/50 border border-border/40">
                <Users className="w-8 h-8 text-accent mb-4" />
                <p className="font-semibold mb-2">Experienced Team</p>
                <p className="text-sm text-muted-foreground">
                  Built by former Wall Street traders, AI engineers, and fintech builders.
                </p>
              </div>
              <div className="p-6 rounded-lg bg-background/50 border border-border/40">
                <Briefcase className="w-8 h-8 text-accent mb-4" />
                <p className="font-semibold mb-2">Scalable Monetization</p>
                <p className="text-sm text-muted-foreground">
                  Subscription plans, premium AI add-ons, and enterprise licensing.
                </p>
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                openInvestorForm()
              }}
              className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 py-3"
            >
              Request Investor Deck
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
