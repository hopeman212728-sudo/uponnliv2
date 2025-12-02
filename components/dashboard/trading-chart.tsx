"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Binance colors
const GREEN = "#0ecb81"
const RED = "#f6465d"

type TimeRange = "1M" | "5M" | "1H" | "1D" | "1W" | "1Y"

export default function TradingChart() {
  const [timeRange, setTimeRange] = useState<TimeRange>("1D")
  const [indicators, setIndicators] = useState({ sma: false, ema: false, rsi: false })
  const [showVolume, setShowVolume] = useState(true)
  const [candleData, setCandleData] = useState<any[]>([])
  const [currentPrice, setCurrentPrice] = useState(185.50)
  const priceRef = useRef(185.50)

  useEffect(() => {
    // Generate initial data
    const generateInitialData = () => {
      let price = 185.50
      const data: any[] = []
      
      for (let i = 0; i < 50; i++) {
        const trend = Math.sin(i / 12) * 0.015
        const randomWalk = (Math.random() - 0.48) * 0.01
        price = price * (1 + trend + randomWalk)
        price = Math.max(180, Math.min(190, price))

        const volatility = price * 0.003
        const change = (Math.random() - 0.45) * volatility

        const prevClose = i === 0 ? price : data[i - 1]?.close || price
        const open = prevClose
        const close = open + change
        const high = Math.max(open, close) + Math.random() * volatility * 0.6
        const low = Math.min(open, close) - Math.random() * volatility * 0.6

        const timestamp = new Date()
        timestamp.setMinutes(timestamp.getMinutes() - (50 - i))

        data.push({
          time: `${String(timestamp.getHours()).padStart(2, "0")}:${String(timestamp.getMinutes()).padStart(2, "0")}`,
          timestamp: timestamp.getTime(),
          open: Math.round(open * 100) / 100,
          close: Math.round(close * 100) / 100,
          high: Math.round(high * 100) / 100,
          low: Math.round(low * 100) / 100,
          volume: 1500000 + Math.random() * 1500000,
        })
      }
      setCandleData(data)
      priceRef.current = data[data.length - 1].close
      setCurrentPrice(data[data.length - 1].close)
    }

    generateInitialData()

    // Live update interval
    const updateInterval = setInterval(() => {
      setCandleData((prevData) => {
        if (prevData.length === 0) return prevData

        const lastCandle = prevData[prevData.length - 1]
        const now = new Date()
        const minutesDiff = Math.floor((now.getTime() - new Date(lastCandle.timestamp).getTime()) / 60000)

        if (minutesDiff >= 1) {
          // New candle
          const volatility = priceRef.current * 0.003
          const change = (Math.random() - 0.45) * volatility

          const open = lastCandle.close
          const close = open + change
          const high = Math.max(open, close) + Math.random() * volatility * 0.6
          const low = Math.min(open, close) - Math.random() * volatility * 0.6

          priceRef.current = close
          setCurrentPrice(close)

          const newCandle = {
            time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
            timestamp: now.getTime(),
            open: Math.round(open * 100) / 100,
            close: Math.round(close * 100) / 100,
            high: Math.round(high * 100) / 100,
            low: Math.round(low * 100) / 100,
            volume: 1500000 + Math.random() * 1500000,
          }

          const newData = [...prevData, newCandle]
          return newData.slice(-50)
        } else {
          // Update current candle
          const volatility = priceRef.current * 0.0015
          const change = (Math.random() - 0.45) * volatility

          const open = lastCandle.open
          const close = priceRef.current + change
          const high = Math.max(lastCandle.high, close + Math.random() * volatility * 0.4)
          const low = Math.min(lastCandle.low, close - Math.random() * volatility * 0.4)

          priceRef.current = close
          setCurrentPrice(close)

          return [
            ...prevData.slice(0, -1),
            {
              ...lastCandle,
              close: Math.round(close * 100) / 100,
              high: Math.round(high * 100) / 100,
              low: Math.round(low * 100) / 100,
              volume: lastCandle.volume + Math.random() * 30000,
            },
          ]
        }
      })
    }, 1000)

    return () => clearInterval(updateInterval)
  }, [])

  const prevPrice = candleData.length > 0 ? candleData[0]?.open || currentPrice : currentPrice
  const priceChange = currentPrice - prevPrice
  const percentChange = (priceChange / prevPrice) * 100

  return (
    <Card className="p-6 bg-card border border-border h-full flex flex-col w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-baseline gap-3">
            <h3 className="text-2xl font-bold text-foreground">AAPL</h3>
            <span className="text-xl font-mono text-foreground transition-all duration-300">
              ${currentPrice.toFixed(2)}
            </span>
            <span className={`text-sm font-mono font-semibold transition-all duration-300 ${priceChange >= 0 ? "text-green-500" : "text-red-500"}`}>
              {priceChange >= 0 ? "+" : ""}
              {priceChange.toFixed(2)} ({percentChange.toFixed(2)}%)
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Apple Inc. • NASDAQ</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(["1M", "5M", "1H", "1D", "1W", "1Y"] as TimeRange[]).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? "default" : "outline"}
              size="sm"
              onClick={() => setTimeRange(range)}
              className="font-mono text-xs transition-all"
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 mb-4 pb-4 border-b border-border flex-wrap">
        <div className="flex gap-2">
          {["SMA", "EMA", "RSI"].map((indicator) => (
            <Button
              key={indicator}
              variant={indicators[indicator.toLowerCase() as keyof typeof indicators] ? "default" : "outline"}
              size="sm"
              onClick={() =>
                setIndicators((prev) => ({
                  ...prev,
                  [indicator.toLowerCase()]: !prev[indicator.toLowerCase() as keyof typeof indicators],
                }))
              }
              className="text-xs transition-all"
            >
              {indicator}
            </Button>
          ))}
        </div>
        <div className="ml-auto">
          <Button
            variant={showVolume ? "default" : "outline"}
            size="sm"
            onClick={() => setShowVolume(!showVolume)}
            className="text-xs"
          >
            Volume {showVolume ? "▼" : "▲"}
          </Button>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full flex-1 min-h-[600px] relative">
        {candleData.length > 0 && (
          <CandlestickChart
            data={candleData}
            showVolume={showVolume}
            width="100%"
            height="100%"
          />
        )}
      </div>

      <div className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border">
        Live data • Updates every second
      </div>
    </Card>
  )
}

// Binance-style Candlestick Chart Component
function CandlestickChart({ data, showVolume, width, height }: { data: any[]; showVolume: boolean; width: string; height: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 1200, height: 600 })

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth || 1200,
          height: containerRef.current.offsetHeight || 600,
        })
      }
    }
    updateDimensions()
    const resizeObserver = new ResizeObserver(updateDimensions)
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    window.addEventListener("resize", updateDimensions)
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("resize", updateDimensions)
    }
  }, [])

  if (data.length === 0) return null

  const padding = 60
  const chartWidth = dimensions.width - padding * 2
  const chartHeight = dimensions.height - padding * 2 - (showVolume ? 100 : 0)

  // Reduced padding to make candles appear taller
  const minPrice = Math.min(...data.map((d) => d.low)) * 0.999
  const maxPrice = Math.max(...data.map((d) => d.high)) * 1.001
  const priceRange = maxPrice - minPrice

  const candleWidth = (chartWidth / data.length) * 0.75
  const spacing = chartWidth / data.length

  const maxVolume = Math.max(...data.map((d) => d.volume))

  return (
    <div ref={containerRef} className="w-full h-full">
      <svg width={dimensions.width} height={dimensions.height} className="w-full h-full">
        {/* Grid lines */}
        {[...Array(5)].map((_, i) => {
          const y = padding + (chartHeight / 4) * i
          return (
            <line
              key={`grid-${i}`}
              x1={padding}
              y1={y}
              x2={dimensions.width - padding}
              y2={y}
              stroke="var(--color-border)"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.3"
            />
          )
        })}

        {/* Candlesticks */}
        {data.map((d, i) => {
          const x = padding + spacing * i + spacing / 2
          const yHigh = padding + (1 - (d.high - minPrice) / priceRange) * chartHeight
          const yLow = padding + (1 - (d.low - minPrice) / priceRange) * chartHeight
          const yOpen = padding + (1 - (d.open - minPrice) / priceRange) * chartHeight
          const yClose = padding + (1 - (d.close - minPrice) / priceRange) * chartHeight

          const isUp = d.close >= d.open
          const candleColor = isUp ? GREEN : RED
          const bodyTop = Math.min(yOpen, yClose)
          const bodyHeight = Math.max(Math.abs(yClose - yOpen), 1)
          const bodyWidth = candleWidth * 0.85

          return (
            <g key={`candle-${i}`} className="transition-all duration-300">
              {/* Wick */}
              <line
                x1={x}
                y1={yHigh}
                x2={x}
                y2={yLow}
                stroke={candleColor}
                strokeWidth="1.5"
              />
              {/* Body */}
              <rect
                x={x - bodyWidth / 2}
                y={bodyTop}
                width={bodyWidth}
                height={bodyHeight}
                fill={isUp ? candleColor : "transparent"}
                stroke={candleColor}
                strokeWidth="1.5"
              />
            </g>
          )
        })}

        {/* Volume bars */}
        {showVolume &&
          data.map((d, i) => {
            const x = padding + spacing * i + spacing / 2
            const volumeHeight = (d.volume / maxVolume) * 100
            const volumeY = dimensions.height - padding - volumeHeight
            const volumeColor = d.close >= d.open ? GREEN : RED

            return (
              <rect
                key={`volume-${i}`}
                x={x - candleWidth / 2}
                y={volumeY}
                width={candleWidth}
                height={volumeHeight}
                fill={volumeColor}
                opacity="0.3"
              />
            )
          })}

        {/* Y-axis price labels */}
        {[...Array(5)].map((_, i) => {
          const price = minPrice + (priceRange / 4) * i
          const y = padding + chartHeight - (chartHeight / 4) * i
          return (
            <text
              key={`price-${i}`}
              x={padding - 8}
              y={y + 4}
              fontSize="11"
              fill="var(--color-muted-foreground)"
              textAnchor="end"
            >
              ${price.toFixed(2)}
            </text>
          )
        })}

        {/* X-axis time labels */}
        {data.map((d, i) => {
          if (i % Math.ceil(data.length / 6) !== 0) return null
          const x = padding + spacing * i + spacing / 2
          return (
            <text
              key={`time-${i}`}
              x={x}
              y={dimensions.height - padding + 20}
              fontSize="11"
              fill="var(--color-muted-foreground)"
              textAnchor="middle"
            >
              {d.time}
            </text>
          )
        })}
      </svg>
    </div>
  )
}
