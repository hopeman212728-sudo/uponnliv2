"use client"

import { Brain, TrendingUp, Zap, Target, Shield, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Brain,
    title: "Predict Market Trends",
    description: "Daily AI-powered forecasts backed by machine learning and financial data models.",
  },
  {
    icon: Target,
    title: "Detect Hidden Patterns",
    description: "Identify signals and patterns human analysts often miss.",
  },
  {
    icon: Zap,
    title: "News & Sentiment Intelligence",
    description: "Real-time sentiment scoring to detect momentum early.",
  },
  {
    icon: TrendingUp,
    title: "For Everyone",
    description: "Designed for retail traders, analysts, and institutional portfolio teams.",
  },
  {
    icon: Shield,
    title: "Risk-Aware Predictions",
    description: "Confidence levels and risk context to support smarter decision-making.",
  },
  {
    icon: Sparkles,
    title: "Self-Improving AI",
    description: "Learns daily from real market conditions.",
  },
]

export default function ValueProposition() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Investors Choose <span className="text-accent">Uponli</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built with advanced AI research and real market data, Uponli focuses on accuracy, transparency, and
            risk-aware insights for both new and professional investors.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="p-8 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-accent/20 transition-all duration-300"
              >
                <div className="mb-4 inline-flex p-3 rounded-lg bg-accent/10">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
