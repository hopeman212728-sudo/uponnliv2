"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import TradingChartHero from "./trading-chart-hero"

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center  overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 pointer-events-none" />

      {/* Grid pattern background  hjkll */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-sm text-accent mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Powered by Advanced AI Models
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <span className="text-balance">
            AI-Powered Stock Market Predictions
            <span className="text-accent">  Before the Market Moves</span>
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Predict market trends with intelligent, data-driven AI — not guesswork. Uponli helps you stay ahead of market
          shifts with daily forecasts, pattern insights, and sentiment-driven signals for smarter investing.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => scrollToSection("contact")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base"
          >
            Join Early Access
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => scrollToSection("features")}
            className="border border-border rounded-full px-8 py-6 text-base"
          >
            Learn More
          </Button>
        </div>

        {/* Hero Visual - Trading Chart */}
        <div className="mt-16 relative w-full">
          <div className="relative h-screen sm:h-[600px] md:h-[700px] rounded-2xl border border-border/40 bg-card/50 backdrop-blur overflow-hidden shadow-2xl">
            <TradingChartHero />

            {/* Gradient border effect */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none bg-gradient-to-br from-accent/20 via-transparent to-primary/20" />
          </div>
        </div>
      </div>
    </section>
  )
}
