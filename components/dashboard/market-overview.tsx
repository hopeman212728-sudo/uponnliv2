"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import AnimatedNumber from "./animated-number"

interface MarketMetric {
  label: string
  value: number
  change: number
  isPositive: boolean
}

const metrics: MarketMetric[] = [
  { label: "S&P 500", value: 5847.82, change: 2.34, isPositive: true },
  { label: "NASDAQ", value: 18462.19, change: 1.89, isPositive: true },
  { label: "Dow Jones", value: 43839.11, change: 0.45, isPositive: true },
  { label: "Market Sentiment", value: 78, change: 5.2, isPositive: true },
]

export default function MarketOverview() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-4">Live Market Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, idx) => (
          <Card key={idx} className="p-4 bg-card hover:bg-secondary/50 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
              {metric.isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">
              <AnimatedNumber value={metric.value} />
            </p>
            <p className={`text-sm font-medium ${metric.isPositive ? "text-green-500" : "text-red-500"}`}>
              {metric.isPositive ? "+" : ""}
              {metric.change.toFixed(2)}%
            </p>
          </Card>
        ))}
      </div>
    </div>
  )
}
