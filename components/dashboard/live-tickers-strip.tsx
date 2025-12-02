"use client"

import { useEffect, useState } from "react"
import { TrendingUp, TrendingDown, Volume2 } from "lucide-react"

interface Ticker {
  symbol: string
  price: number
  change: number
  changePercent: number
  volume?: string
}

export default function LiveTickersStrip() {
  const [tickers, setTickers] = useState<Ticker[]>([
    { symbol: "SPX", price: 5643.28, change: 45.32, changePercent: 0.81, volume: "2.1B" },
    { symbol: "NQ100", price: 18945.67, change: -125.43, changePercent: -0.66, volume: "1.8B" },
    { symbol: "DXY", price: 102.45, change: 0.28, changePercent: 0.27, volume: "892M" },
    { symbol: "BTC", price: 42850.0, change: 1250.0, changePercent: 3.01, volume: "1.2B" },
    { symbol: "GC=F", price: 2042.5, change: -8.5, changePercent: -0.41, volume: "156M" },
  ])

  const [updatingTicker, setUpdatingTicker] = useState<string | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const randomTicker = tickers[Math.floor(Math.random() * tickers.length)].symbol
      setUpdatingTicker(randomTicker)
      setTimeout(() => setUpdatingTicker(null), 500)

      setTickers((prev) =>
        prev.map((ticker) => ({
          ...ticker,
          price: ticker.price + (Math.random() - 0.5) * 10,
          change: ticker.change + (Math.random() - 0.5) * 5,
          changePercent: ticker.changePercent + (Math.random() - 0.5) * 0.1,
        })),
      )
    }, 3000)
    return () => clearInterval(interval)
  }, [tickers])

  return (
    <div className="bg-card border-b border-border overflow-x-auto sticky top-0 z-10">
      <div className="flex gap-4 p-3 min-w-max">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background text-xs text-muted-foreground border border-border">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="font-mono">MARKET OPEN</span>
        </div>

        {tickers.map((ticker) => (
          <div
            key={ticker.symbol}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg bg-background hover:bg-secondary transition-all cursor-pointer min-w-max border border-transparent hover:border-primary/30 ${
              updatingTicker === ticker.symbol ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <span className="font-mono font-bold text-foreground w-12">{ticker.symbol}</span>
            <span className="font-mono text-sm font-semibold text-foreground">${ticker.price.toFixed(2)}</span>
            <div
              className={`flex items-center gap-1 font-mono text-sm font-semibold min-w-fit ${
                ticker.change >= 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {ticker.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {ticker.changePercent > 0 ? "+" : ""}
              {ticker.changePercent.toFixed(2)}%
            </div>
            <div className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground font-mono">
              <Volume2 className="w-3 h-3" />
              {ticker.volume}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
