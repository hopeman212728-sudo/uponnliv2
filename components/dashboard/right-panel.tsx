"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, AlertCircle, Newspaper, Zap } from "lucide-react"

export default function RightPanel() {
  const [collapsed, setCollapsed] = useState(false)
  const [sentimentData] = useState({
    bullish: 62,
    neutral: 25,
    bearish: 13,
  })

  if (collapsed) {
    return (
      <div className="hidden lg:flex flex-col w-1 hover:w-12 bg-card border-l border-border transition-all">
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(false)} className="text-foreground">
          <ChevronDown className="w-4 h-4 rotate-90" />
        </Button>
      </div>
    )
  }

  return (
    <aside className="hidden lg:flex lg:w-80 bg-card border-l border-border overflow-y-auto flex-col">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Insights & News</h3>
        <Button variant="ghost" size="sm" onClick={() => setCollapsed(true)} className="text-foreground">
          <ChevronDown className="w-4 h-4 -rotate-90" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase">Market Sentiment</h4>
            <Card className="p-4 bg-background border-border">
              <div className="space-y-3">
                {/* Overall sentiment */}
                <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
                  <span className="text-sm font-semibold text-foreground">Overall</span>
                  <span className="text-sm font-bold text-green-500">Bullish</span>
                </div>

                {/* Sentiment bars */}
                <div className="space-y-2">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Bullish</span>
                      <span className="text-xs font-semibold text-green-500">{sentimentData.bullish}%</span>
                    </div>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: `${sentimentData.bullish}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Neutral</span>
                      <span className="text-xs font-semibold text-neutral">{sentimentData.neutral}%</span>
                    </div>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-neutral" style={{ width: `${sentimentData.neutral}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">Bearish</span>
                      <span className="text-xs font-semibold text-red-500">{sentimentData.bearish}%</span>
                    </div>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: `${sentimentData.bearish}%` }} />
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
                  Based on 2,847 social signals
                </p>
              </div>
            </Card>
          </div>

          {/* Price Alerts */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase">Price Alerts</h4>
            <div className="space-y-2">
              {[
                { symbol: "AAPL", alert: "Above $195", status: "active" },
                { symbol: "TSLA", alert: "Below $240", status: "active" },
                { symbol: "NVDA", alert: "Above $850", status: "triggered" },
              ].map((alert) => (
                <Card
                  key={alert.symbol}
                  className={`p-3 bg-background border-border hover:border-primary/50 transition-colors ${alert.status === "triggered" ? "border-red-500/30" : ""}`}
                >
                  <div className="flex items-start gap-2">
                    <AlertCircle
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${alert.status === "triggered" ? "text-red-500" : "text-yellow-500"}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-mono font-semibold text-sm text-foreground">{alert.symbol}</p>
                      <p className="text-xs text-muted-foreground">{alert.alert}</p>
                      <span
                        className={`text-xs font-semibold mt-1 inline-block ${
                          alert.status === "triggered" ? "text-red-500" : "text-green-500"
                        }`}
                      >
                        {alert.status === "triggered" ? "🔴 " : "✓ "}
                        {alert.status}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-2 mt-6">
            <h4 className="text-xs font-semibold text-muted-foreground uppercase">Market News</h4>
            <div className="space-y-2">
              {[
                { title: "Fed signals rate decision expected tomorrow", time: "2 min ago", sentiment: "neutral" },
                { title: "Tech stocks rally on positive earnings", time: "15 min ago", sentiment: "positive" },
                { title: "Market volatility spikes amid economic data", time: "1 hour ago", sentiment: "negative" },
              ].map((news, i) => (
                <Card key={i} className="p-3 bg-background border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-2">
                    <Newspaper className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-foreground leading-snug font-medium">{news.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{news.time}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-6 p-3 bg-background/50 rounded border border-border text-xs text-muted-foreground space-y-1">
            <div className="flex gap-2">
              <Zap className="w-3 h-3 flex-shrink-0 mt-0.5 text-yellow-500" />
              <span>Pre-production demo: Data is simulated</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
