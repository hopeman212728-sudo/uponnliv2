"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const chartData = [
  { time: "09:30", price: 182.45, volume: 2100000 },
  { time: "10:00", price: 182.89, volume: 2210000 },
  { time: "10:30", price: 182.12, volume: 2290000 },
  { time: "11:00", price: 183.45, volume: 2000000 },
  { time: "11:30", price: 183.92, volume: 2181000 },
  { time: "12:00", price: 184.56, volume: 2500000 },
  { time: "12:30", price: 184.12, volume: 2100000 },
  { time: "13:00", price: 185.23, volume: 2123000 },
  { time: "13:30", price: 185.89, volume: 2562000 },
  { time: "14:00", price: 186.45, volume: 2234000 },
]

type TimeRange = "1D" | "5D" | "1M" | "6M" | "1Y"

export default function StockChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>("1D")
  const [chartType] = useState("line")

  return (
    <Card className="p-6 bg-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-foreground">AAPL Chart</h3>
        <div className="flex gap-2">
          {(["1D", "5D", "1M", "6M", "1Y"] as TimeRange[]).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeRange(range)}
              className={timeRange === range ? "bg-primary text-primary-foreground" : ""}
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      <div className="w-full h-80 min-h-[320px]">
        <ResponsiveContainer width="100%" height={320} minHeight={320}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="time" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Line type="monotone" dataKey="price" stroke="var(--color-primary)" dot={false} isAnimationActive={true} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
