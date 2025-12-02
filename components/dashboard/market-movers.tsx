"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface Mover {
  symbol: string
  price: number
  change: number
  volume: string
}

const gainers: Mover[] = [
  { symbol: "NVDA", price: 875.43, change: 5.23, volume: "42.5M" },
  { symbol: "TSLA", price: 242.36, change: 4.87, volume: "115M" },
  { symbol: "AMD", price: 189.34, change: 3.92, volume: "28.3M" },
]

const losers: Mover[] = [
  { symbol: "IBM", price: 198.21, change: -2.34, volume: "12.1M" },
  { symbol: "INTC", price: 52.87, change: -1.89, volume: "45.2M" },
  { symbol: "GE", price: 165.43, change: -1.23, volume: "18.9M" },
]

export default function MarketMovers() {
  return (
    <Card className="p-6 bg-card">
      <h3 className="text-xl font-bold text-foreground mb-4">Market Movers</h3>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-500" />
            Top Gainers
          </h4>
          <div className="space-y-2">
            {gainers.map((mover, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="font-semibold text-foreground">{mover.symbol}</p>
                  <p className="text-xs text-muted-foreground">{mover.volume}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${mover.price.toFixed(2)}</p>
                  <p className="text-sm font-medium text-green-500">+{mover.change.toFixed(2)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-red-500" />
            Top Losers
          </h4>
          <div className="space-y-2">
            {losers.map((mover, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                <div>
                  <p className="font-semibold text-foreground">{mover.symbol}</p>
                  <p className="text-xs text-muted-foreground">{mover.volume}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">${mover.price.toFixed(2)}</p>
                  <p className="text-sm font-medium text-red-500">{mover.change.toFixed(2)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
