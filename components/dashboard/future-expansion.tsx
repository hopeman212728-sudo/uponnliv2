"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Lock } from "lucide-react"

interface ExpandedFeature {
  title: string
  description: string
  icon: React.ReactNode
}

const features: ExpandedFeature[] = [
  {
    title: "AI Portfolio Optimizer",
    description: "Get AI-powered portfolio recommendations based on your risk profile",
    icon: <Lock className="w-6 h-6" />,
  },
  {
    title: "Alerts & Signals",
    description: "Real-time notifications for price targets and market signals",
    icon: <Lock className="w-6 h-6" />,
  },
  {
    title: "Backtesting Engine",
    description: "Test your trading strategies against historical market data",
    icon: <Lock className="w-6 h-6" />,
  },
]

export default function FutureExpansion() {
  return (
    <div>
      <h3 className="text-2xl font-bold text-foreground mb-4">Coming Soon</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {features.map((feature, idx) => (
          <Card key={idx} className="p-6 bg-card border-2 border-dashed border-primary/30 opacity-60">
            <div className="flex items-start gap-3 mb-3">
              <div className="text-primary/60">{feature.icon}</div>
              <h4 className="font-bold text-foreground">{feature.title}</h4>
            </div>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
            <div className="mt-4 px-3 py-1 bg-primary/10 rounded text-xs font-medium text-primary w-fit">
              Coming Soon
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
