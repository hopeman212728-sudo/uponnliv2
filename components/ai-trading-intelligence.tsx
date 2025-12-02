"use client"

import { TrendingUp, TrendingDown, BarChart3, Activity } from "lucide-react"

interface StockPrediction {
  symbol: string
  price: number
  change: number
  prediction: number
  confidence: number
  volume: string
  trend: "up" | "down"
  sentiment: "bullish" | "neutral" | "bearish"
}

const predictions: StockPrediction[] = [
  {
    symbol: "AAPL",
    price: 189.45,
    change: 2.4,
    prediction: 195.32,
    confidence: 87,
    volume: "52.3M",
    trend: "up",
    sentiment: "bullish",
  },
  {
    symbol: "MSFT",
    price: 417.82,
    change: 1.8,
    prediction: 424.56,
    confidence: 84,
    volume: "28.4M",
    trend: "up",
    sentiment: "bullish",
  },
  {
    symbol: "TSLA",
    price: 242.91,
    change: -0.5,
    prediction: 251.3,
    confidence: 81,
    volume: "94.2M",
    trend: "up",
    sentiment: "neutral",
  },
  {
    symbol: "NVDA",
    price: 134.56,
    change: 3.2,
    prediction: 142.18,
    confidence: 89,
    volume: "156.8M",
    trend: "up",
    sentiment: "bullish",
  },
  {
    symbol: "GOOGL",
    price: 171.23,
    change: 1.2,
    prediction: 177.45,
    confidence: 82,
    volume: "19.5M",
    trend: "up",
    sentiment: "bullish",
  },
  {
    symbol: "AMZN",
    price: 192.34,
    change: -1.3,
    prediction: 198.72,
    confidence: 79,
    volume: "41.2M",
    trend: "down",
    sentiment: "neutral",
  },
]

export default function AITradingIntelligence() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card/50 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
            <Activity className="w-4 h-4 text-accent" />
            <span className="text-sm font-semibold text-accent">AI Intelligence Dashboard</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">See Uponli's AI Predictions in Action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time AI analysis across top stocks with confidence scores, sentiment analysis, and pattern recognition
          </p>
        </div>

        {/* Trading Table */}
        <div className="rounded-xl border border-border overflow-hidden shadow-xl">
          {/* Table Header */}
          <div className="bg-card/50 border-b border-border">
            <div className="grid grid-cols-12 gap-4 px-6 py-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              <div className="col-span-1">Symbol</div>
              <div className="col-span-2">Price</div>
              <div className="col-span-2">24h Change</div>
              <div className="col-span-2">AI Prediction</div>
              <div className="col-span-2">Confidence</div>
              <div className="col-span-2">Volume</div>
              <div className="col-span-1">Sentiment</div>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-border">
            {predictions.map((stock, idx) => (
              <div
                key={stock.symbol}
                className="group hover:bg-accent/5 transition-colors duration-200 border-b border-border/50 last:border-b-0"
              >
                <div className="grid grid-cols-12 gap-4 px-6 py-4 items-center">
                  {/* Symbol */}
                  <div className="col-span-1">
                    <span className="font-bold text-foreground">{stock.symbol}</span>
                  </div>

                  {/* Current Price */}
                  <div className="col-span-2">
                    <div className="font-mono text-sm font-semibold text-foreground">${stock.price.toFixed(2)}</div>
                  </div>

                  {/* 24h Change */}
                  <div className="col-span-2">
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
                        stock.change >= 0 ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {stock.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {stock.change >= 0 ? "+" : ""}
                      {stock.change}%
                    </div>
                  </div>

                  {/* AI Prediction */}
                  <div className="col-span-2">
                    <div className="font-mono text-sm font-semibold text-accent">${stock.prediction.toFixed(2)}</div>
                    <div className="text-xs text-muted-foreground">
                      {(((stock.prediction - stock.price) / stock.price) * 100).toFixed(1)}%
                    </div>
                  </div>

                  {/* Confidence Score */}
                  <div className="col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            stock.confidence >= 85
                              ? "bg-green-500"
                              : stock.confidence >= 80
                                ? "bg-blue-500"
                                : "bg-yellow-500"
                          }`}
                          style={{ width: `${stock.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-foreground">{stock.confidence}%</span>
                    </div>
                  </div>

                  {/* Volume */}
                  <div className="col-span-2">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <BarChart3 className="w-4 h-4 text-muted-foreground/60" />
                      {stock.volume}
                    </div>
                  </div>

                  {/* Sentiment */}
                  <div className="col-span-1">
                    <div
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
                        stock.sentiment === "bullish"
                          ? "bg-green-500/10 text-green-400"
                          : stock.sentiment === "bearish"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-blue-500/10 text-blue-400"
                      }`}
                    >
                      <div
                        className={`w-1.5 h-1.5 rounded-full ${
                          stock.sentiment === "bullish"
                            ? "bg-green-400"
                            : stock.sentiment === "bearish"
                              ? "bg-red-400"
                              : "bg-blue-400"
                        }`}
                      />
                      {stock.sentiment.charAt(0).toUpperCase() + stock.sentiment.slice(1)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Activity className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-semibold">Real-Time Analysis</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Our AI processes market data in milliseconds to deliver accurate predictions before markets move.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <BarChart3 className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-semibold">Multi-Signal Analysis</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Combines 100+ technical indicators, sentiment, and pattern recognition for comprehensive market insights.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card/50 hover:border-accent/50 transition-colors">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-semibold">Proven Track Record</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              78%+ accuracy rate with consistently high confidence scores across diverse market conditions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
