"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Volume2 } from "lucide-react"

interface Mover {
  symbol: string
  price: number
  change: number
  changePercent: number
  volume: number
}

export default function TopMovers() {
  const gainers: Mover[] = [
    { symbol: "NVDA", price: 875.32, change: 28.45, changePercent: 3.36, volume: 45230000 },
    { symbol: "MSFT", price: 425.67, change: 12.34, changePercent: 2.98, volume: 28945000 },
    { symbol: "META", price: 489.21, change: 14.56, changePercent: 3.07, volume: 15674000 },
    { symbol: "TSLA", price: 242.45, change: 8.92, changePercent: 3.82, volume: 89234000 },
  ]

  const losers: Mover[] = [
    { symbol: "PG", price: 162.34, change: -5.23, changePercent: -3.12, volume: 12345000 },
    { symbol: "JNJ", price: 153.12, change: -4.56, changePercent: -2.89, volume: 9876000 },
    { symbol: "KO", price: 65.43, change: -1.92, changePercent: -2.85, volume: 5234000 },
    { symbol: "WMT", price: 78.92, change: -1.34, changePercent: -1.67, volume: 8543000 },
  ]

  return (
    <Card className="p-6 bg-card border border-border h-full">
      <h3 className="text-lg font-bold text-foreground mb-6">Market Movers</h3>

      <div className="grid grid-cols-2 gap-6">
        {/* Gainers */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-green-500 uppercase tracking-wider flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            Top Gainers
          </h4>
          {gainers.map((mover) => (
            <div
              key={mover.symbol}
              className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-secondary hover:border-green-500/30 transition-all cursor-pointer border border-transparent"
            >
              <div className="min-w-0">
                <p className="font-mono font-bold text-sm text-foreground">{mover.symbol}</p>
                <p className="text-xs text-muted-foreground">${mover.price.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-green-500 font-mono text-sm font-semibold">
                  +{mover.changePercent.toFixed(2)}%
                </div>
                <p className="text-xs text-muted-foreground flex items-center justify-end gap-0.5">
                  <Volume2 className="w-3 h-3" />
                  {(mover.volume / 1000000).toFixed(1)}M
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Losers */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-red-500 uppercase tracking-wider flex items-center gap-1">
            <TrendingDown className="w-4 h-4" />
            Top Losers
          </h4>
          {losers.map((mover) => (
            <div
              key={mover.symbol}
              className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-secondary hover:border-red-500/30 transition-all cursor-pointer border border-transparent"
            >
              <div className="min-w-0">
                <p className="font-mono font-bold text-sm text-foreground">{mover.symbol}</p>
                <p className="text-xs text-muted-foreground">${mover.price.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-red-500 font-mono text-sm font-semibold">
                  {mover.changePercent.toFixed(2)}%
                </div>
                <p className="text-xs text-muted-foreground flex items-center justify-end gap-0.5">
                  <Volume2 className="w-3 h-3" />
                  {(mover.volume / 1000000).toFixed(1)}M
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
