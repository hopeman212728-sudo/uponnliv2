"use client"
import TradingChart from "@/components/dashboard/trading-chart"
import LiveTickersStrip from "@/components/dashboard/live-tickers-strip"
import TopMovers from "@/components/dashboard/top-movers"
import MarketHeatmap from "@/components/dashboard/market-heatmap"
import EnhancedAIPrediction from "@/components/dashboard/enhanced-ai-prediction"

export default function MainPanel() {
  return (
    <main className="flex-1 flex flex-col overflow-hidden">
      {/* Live Tickers Strip */}
      <LiveTickersStrip />

      <div className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Chart + AI Prediction */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TradingChart />
            </div>
            <div>
              <EnhancedAIPrediction />
            </div>
          </div>

          {/* Market Movers + Heatmap */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <TopMovers />
            <MarketHeatmap />
          </div>
        </div>
      </div>
    </main>
  )
}
