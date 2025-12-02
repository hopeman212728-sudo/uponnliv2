"use client"

import { AreaChart, Area, ResponsiveContainer } from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"

export default function TradingIntelligence() {
  const cryptoData = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      price: "$43,250.50",
      change: "+12.45%",
      volume: "28.5B",
      trend: "up",
      sparkdata: [
        { value: 38000 },
        { value: 39200 },
        { value: 38900 },
        { value: 41000 },
        { value: 42100 },
        { value: 41800 },
        { value: 43250 },
      ],
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      price: "$2,145.30",
      change: "+8.92%",
      volume: "15.2B",
      trend: "up",
      sparkdata: [
        { value: 1900 },
        { value: 1950 },
        { value: 2050 },
        { value: 2080 },
        { value: 2120 },
        { value: 2100 },
        { value: 2145 },
      ],
    },
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      price: "$189.45",
      change: "+5.32%",
      volume: "12.8B",
      trend: "up",
      sparkdata: [
        { value: 175 },
        { value: 180 },
        { value: 182 },
        { value: 186 },
        { value: 188 },
        { value: 187 },
        { value: 189 },
      ],
    },
    {
      symbol: "MSFT",
      name: "Microsoft",
      price: "$378.91",
      change: "-2.15%",
      volume: "9.4B",
      trend: "down",
      sparkdata: [
        { value: 390 },
        { value: 388 },
        { value: 385 },
        { value: 382 },
        { value: 380 },
        { value: 379 },
        { value: 379 },
      ],
    },
    {
      symbol: "GOOGL",
      name: "Alphabet",
      price: "$141.23",
      change: "+3.87%",
      volume: "8.6B",
      trend: "up",
      sparkdata: [
        { value: 132 },
        { value: 134 },
        { value: 137 },
        { value: 139 },
        { value: 140 },
        { value: 141 },
        { value: 141 },
      ],
    },
    {
      symbol: "TSLA",
      name: "Tesla",
      price: "$242.65",
      change: "+18.34%",
      volume: "14.2B",
      trend: "up",
      sparkdata: [
        { value: 200 },
        { value: 210 },
        { value: 215 },
        { value: 225 },
        { value: 235 },
        { value: 240 },
        { value: 243 },
      ],
    },
  ]

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">AI-Powered Trading Intelligence</h2>
          <p className="text-muted-foreground text-lg">Real-time market analysis with Uponli predictions</p>
        </div>

        {/* Trading table styled like Binance Pro */}
        <div className="rounded-lg border border-border overflow-hidden shadow-xl bg-card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-muted-foreground">Asset</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-muted-foreground">Price</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-muted-foreground">24h Change</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-muted-foreground">24h Volume</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">7-Day Trend</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-muted-foreground">AI Prediction</th>
                </tr>
              </thead>
              <tbody>
                {cryptoData.map((asset) => (
                  <tr
                    key={asset.symbol}
                    className="border-b border-border hover:bg-muted/30 transition-colors duration-200"
                  >
                    {/* Asset name and symbol */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent/50 to-primary/50 flex items-center justify-center">
                          <span className="font-bold text-sm">{asset.symbol[0]}</span>
                        </div>
                        <div>
                          <p className="font-semibold">{asset.symbol}</p>
                          <p className="text-xs text-muted-foreground">{asset.name}</p>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="px-6 py-4 text-right font-mono text-lg font-semibold">{asset.price}</td>

                    {/* 24h Change with color coding */}
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`font-semibold font-mono ${
                          asset.trend === "up" ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {asset.change}
                      </span>
                    </td>

                    {/* Volume */}
                    <td className="px-6 py-4 text-right text-sm text-muted-foreground font-mono">${asset.volume}</td>

                    {/* Sparkline chart */}
                    <td className="px-6 py-4">
                      <div className="h-12 w-32 min-h-[48px] min-w-[128px]">
                        <ResponsiveContainer width={128} height={48} minHeight={48}>
                          <AreaChart data={asset.sparkdata}>
                            <defs>
                              <linearGradient id={`gradient-${asset.symbol}`} x1="0" y1="0" x2="0" y2="1">
                                <stop
                                  offset="5%"
                                  stopColor={asset.trend === "up" ? "#10b981" : "#ef4444"}
                                  stopOpacity={0.8}
                                />
                                <stop
                                  offset="95%"
                                  stopColor={asset.trend === "up" ? "#10b981" : "#ef4444"}
                                  stopOpacity={0.1}
                                />
                              </linearGradient>
                            </defs>
                            <Area
                              type="monotone"
                              dataKey="value"
                              stroke={asset.trend === "up" ? "#10b981" : "#ef4444"}
                              fill={`url(#gradient-${asset.symbol})`}
                              dot={false}
                              isAnimationActive={false}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </td>

                    {/* AI Prediction */}
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-accent/10 border border-accent/30">
                        {asset.trend === "up" ? (
                          <>
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="text-sm font-semibold text-green-500">Bullish</span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="w-4 h-4 text-red-500" />
                            <span className="text-sm font-semibold text-red-500">Bearish</span>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Legend and info */}
        <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Bullish Trend</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Bearish Trend</span>
          </div>
          <div className="text-xs">*Data simulated for demonstration</div>
        </div>
      </div>
    </section>
  )
}
