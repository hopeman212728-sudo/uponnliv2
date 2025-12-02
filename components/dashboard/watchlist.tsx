"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

interface WatchlistItem {
  symbol: string
  price: number
  change: number
}

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("watchlist")
    if (saved) {
      setWatchlist(JSON.parse(saved))
    }
  }, [])

  const mockData: Record<string, WatchlistItem> = {
    AAPL: { symbol: "AAPL", price: 182.45, change: 1.23 },
    MSFT: { symbol: "MSFT", price: 417.89, change: 2.45 },
    GOOGL: { symbol: "GOOGL", price: 178.92, change: 0.87 },
  }

  const toggleWatchlist = (symbol: string) => {
    const newWatchlist = watchlist.find((item) => item.symbol === symbol)
      ? watchlist.filter((item) => item.symbol !== symbol)
      : [...watchlist, mockData[symbol]]

    setWatchlist(newWatchlist)
    localStorage.setItem("watchlist", JSON.stringify(newWatchlist))
  }

  return (
    <Card className="p-6 bg-card">
      <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
        <Star className="w-5 h-5" />
        Watchlist
      </h3>

      {watchlist.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">Add stocks to your watchlist</p>
      ) : (
        <div className="space-y-2">
          {watchlist.map((item) => (
            <div key={item.symbol} className="p-3 bg-secondary rounded-lg flex items-center justify-between">
              <div>
                <p className="font-semibold text-foreground">{item.symbol}</p>
                <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
              </div>
              <p className={`text-sm font-medium ${item.change > 0 ? "text-green-500" : "text-red-500"}`}>
                {item.change > 0 ? "+" : ""}
                {item.change.toFixed(2)}%
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 p-3 bg-secondary rounded-lg">
        <button
          onClick={() => toggleWatchlist("AAPL")}
          className="w-full text-left text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          + Add AAPL to watchlist
        </button>
      </div>
    </Card>
  )
}
