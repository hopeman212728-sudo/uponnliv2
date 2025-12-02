"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

interface StockData {
  symbol: string
  price: number
  change: number
  volume: number
  marketCap: string
}

const mockStocks: Record<string, StockData> = {
  AAPL: { symbol: "AAPL", price: 182.45, change: 1.23, volume: 52000000, marketCap: "2.8T" },
  MSFT: { symbol: "MSFT", price: 417.89, change: 2.45, volume: 18000000, marketCap: "3.1T" },
  GOOGL: { symbol: "GOOGL", price: 178.92, change: 0.87, volume: 22000000, marketCap: "1.9T" },
  TSLA: { symbol: "TSLA", price: 242.36, change: -1.45, volume: 115000000, marketCap: "768B" },
  AMZN: { symbol: "AMZN", price: 198.72, change: 3.12, volume: 48000000, marketCap: "2.1T" },
}

export default function StockSearch() {
  const [symbol, setSymbol] = useState("")
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null)

  const handleSearch = () => {
    const upper = symbol.toUpperCase()
    if (mockStocks[upper]) {
      setSelectedStock(mockStocks[upper])
    }
    setSymbol("")
  }

  return (
    <Card className="p-6 bg-card">
      <h3 className="text-xl font-bold text-foreground mb-4">Stock Quick View</h3>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Enter stock symbol (e.g., AAPL)"
          className="flex-1 px-4 py-2 rounded-lg bg-secondary border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <Button onClick={handleSearch} className="bg-primary text-primary-foreground">
          <Search className="w-4 h-4 mr-2" />
          Search
        </Button>
      </div>

      {selectedStock && (
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Symbol</p>
            <p className="text-2xl font-bold text-foreground">{selectedStock.symbol}</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Price</p>
            <p className="text-2xl font-bold text-foreground">${selectedStock.price.toFixed(2)}</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Change</p>
            <p className={`text-2xl font-bold ${selectedStock.change > 0 ? "text-green-500" : "text-red-500"}`}>
              {selectedStock.change > 0 ? "+" : ""}
              {selectedStock.change.toFixed(2)}%
            </p>
          </div>
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Volume</p>
            <p className="text-lg font-bold text-foreground">{(selectedStock.volume / 1000000).toFixed(0)}M</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg col-span-2">
            <p className="text-sm text-muted-foreground mb-1">Market Cap</p>
            <p className="text-xl font-bold text-foreground">${selectedStock.marketCap}</p>
          </div>
        </div>
      )}
    </Card>
  )
}
