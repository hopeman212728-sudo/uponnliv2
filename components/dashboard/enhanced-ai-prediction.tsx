"use client"

import { Card } from "@/components/ui/card"
import { Brain, TrendingUp, Zap, AlertCircle } from "lucide-react"
import { useState, useEffect } from "react"

export default function EnhancedAIPrediction() {
  const [sparkline, setSparkline] = useState<number[]>([])
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    const data = Array.from({ length: 20 }, () => Math.random() * 100)
    setSparkline(data)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setUpdating(true)
      setTimeout(() => setUpdating(false), 500)
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <Card
      className={`p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30 h-full flex flex-col transition-all ${updating ? "ring-2 ring-primary/50" : ""}`}
    >
      <div className="flex items-center gap-2 mb-6">
        <div className={`p-2 bg-primary/20 rounded-lg transition-transform ${updating ? "scale-110" : ""}`}>
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground">AI Prediction</h3>
          <p className="text-xs text-muted-foreground">Next 24H Forecast</p>
        </div>
        <div
          className={`w-2 h-2 rounded-full transition-all ${updating ? "bg-green-500 animate-pulse" : "bg-green-500/30"}`}
          title="Model updating"
        />
      </div>

      <div className="space-y-6 flex-1">
        {/* Prediction Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Model Confidence</p>
            <span className="text-lg font-bold text-primary">87/100</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full w-[87%] bg-gradient-to-r from-primary to-accent"></div>
          </div>
          <p className="text-xs text-muted-foreground">High confidence prediction based on 50+ market signals</p>
        </div>

        <div className="p-4 bg-gradient-to-br from-green-500/10 to-green-600/5 rounded-lg border border-green-500/20">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="font-bold text-foreground">Next 24H Outlook</span>
          </div>
          <p className="text-3xl font-bold text-green-500">BULLISH</p>
          <p className="text-xs text-muted-foreground mt-2">
            <span className="text-green-500 font-semibold">Expected upside: +2.3%</span> • Strong momentum detected
          </p>
        </div>

        {/* Trend Sparkline */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground">Expected Trend (24H)</p>
          <div className="h-16 flex items-end gap-0.5 bg-background/50 p-2 rounded-lg border border-primary/10">
            {sparkline.map((value, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-green-500 to-green-400 rounded-sm opacity-80 hover:opacity-100 transition-opacity"
                style={{ height: `${value}%` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-4 border-t border-primary/20">
          <div className="p-3 bg-background/50 rounded-lg border border-primary/10 hover:border-primary/30 transition-colors">
            <p className="text-xs text-muted-foreground font-medium">Momentum</p>
            <p className="text-sm font-bold text-green-500 mt-1">Strong ↑</p>
          </div>
          <div className="p-3 bg-background/50 rounded-lg border border-primary/10 hover:border-primary/30 transition-colors">
            <p className="text-xs text-muted-foreground font-medium">Volatility</p>
            <p className="text-sm font-bold text-foreground mt-1">Low</p>
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t border-primary/20">
          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <Zap className="w-3 h-3 text-yellow-500 flex-shrink-0 mt-0.5" />
            <span>Updated 2 seconds ago • ML v2.4</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-muted-foreground p-2 bg-background/50 rounded border border-primary/10">
            <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
            <span>Pre-production: Predictions are simulated for demo purposes</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
