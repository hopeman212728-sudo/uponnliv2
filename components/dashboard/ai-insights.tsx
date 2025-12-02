"use client"

import { Card } from "@/components/ui/card"
import { Brain, TrendingUp } from "lucide-react"

export default function AIInsights() {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">AI Insights</h3>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-card rounded-lg border border-border">
          <p className="text-sm text-muted-foreground mb-2">Prediction Score</p>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-gradient-to-r from-primary to-accent"></div>
            </div>
            <span className="text-lg font-bold text-primary">78/100</span>
          </div>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <p className="text-sm text-muted-foreground mb-2">Trend Direction</p>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <span className="font-bold text-foreground">Bullish</span>
          </div>
        </div>

        <div className="p-4 bg-card rounded-lg border border-border">
          <p className="text-sm text-muted-foreground mb-2">Confidence</p>
          <p className="text-2xl font-bold text-primary">92%</p>
        </div>

        <div className="p-3 bg-accent/10 rounded-lg border border-accent/20 text-xs text-foreground">
          Based on recent market data and ML analysis. Updated in real-time.
        </div>
      </div>
    </Card>
  )
}
