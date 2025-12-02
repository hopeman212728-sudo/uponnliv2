"use client"

import { BarChart3, Network, MessageCircle, Bell, Wallet, Smartphone } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "AI Predictions",
    description:
      "Daily forecasts powered by neural networks trained on decades of historical and real-time market data.",
    image: "/ai-stock-predictions.jpg",
  },
  {
    icon: Network,
    title: "Pattern Recognition",
    description: "Advanced algorithms surface subtle market patterns faster than traditional technical analysis.",
    image: "/pattern-recognition.jpg",
  },
  {
    icon: MessageCircle,
    title: "Sentiment Intelligence",
    description: "Monitor news, social media, and market sentiment to understand what drives price movement.",
    image: "/sentiment-analysis.jpg",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Instant notifications when AI detects key market opportunities, risks, or shifts.",
    status: "Coming Soon",
    image: "/notifications-concept.png",
  },
  {
    icon: Wallet,
    title: "Portfolio AI",
    description: "AI-guided portfolio optimization balancing risk, volatility, and long-term returns.",
    status: "Coming Soon",
    image: "/portfolio-optimization.jpg",
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Your AI market assistant on the go for iOS and Android.",
    status: "Coming Soon",
    image: "/mobile-trading-app.jpg",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to make smarter, data-driven investment decisions — in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group p-6 rounded-xl border border-border bg-card hover:border-accent hover:shadow-lg transition-all duration-300"
              >
                <Icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2 text-balance">{feature.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{feature.description}</p>
                {feature.status && (
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                    {feature.status}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
