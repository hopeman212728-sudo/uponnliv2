"use client"

import { Card } from "@/components/ui/card"

interface SectorData {
  name: string
  change: number
  color: string
}

export default function MarketHeatmap() {
  const sectors: SectorData[] = [
    { name: "Technology", change: 3.24, color: "from-green-500 to-green-600" },
    { name: "Healthcare", change: 1.89, color: "from-green-400 to-green-500" },
    { name: "Finance", change: 2.45, color: "from-green-500 to-green-600" },
    { name: "Energy", change: 0.34, color: "from-yellow-400 to-yellow-500" },
    { name: "Materials", change: -0.12, color: "from-yellow-300 to-yellow-400" },
    { name: "Industrial", change: -1.23, color: "from-orange-400 to-orange-500" },
    { name: "Consumer", change: -1.89, color: "from-red-400 to-red-500" },
    { name: "Utilities", change: -2.34, color: "from-red-500 to-red-600" },
  ]

  return (
    <Card className="p-6 bg-card border border-border h-full flex flex-col">
      <h3 className="text-lg font-bold text-foreground mb-6">Sector Heatmap</h3>

      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
        {sectors.map((sector) => (
          <div
            key={sector.name}
            className={`p-4 rounded-lg bg-gradient-to-br ${sector.color} text-white flex flex-col items-center justify-center cursor-pointer hover:shadow-lg transition-shadow`}
          >
            <p className="font-semibold text-sm text-center leading-tight">{sector.name}</p>
            <p className="text-lg font-bold mt-2">
              {sector.change > 0 ? "+" : ""}
              {sector.change.toFixed(2)}%
            </p>
          </div>
        ))}
      </div>
    </Card>
  )
}
