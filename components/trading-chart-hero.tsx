"use client"

import { useState, useEffect, useRef } from "react"

export default function TradingChartHero() {
  const [chartData, setChartData] = useState<any[]>([])
  const [currentPrice, setCurrentPrice] = useState(47283.45)
  const [isMobile, setIsMobile] = useState(false)
  const priceRef = useRef(47283.45)

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    // Generate initial data
    const generateInitialData = () => {
      let price = 47283.45
      const data: any[] = []
      
      for (let i = 0; i < 60; i++) {
        // More realistic price movement
        const trend = Math.sin(i / 15) * 0.02
        const randomWalk = (Math.random() - 0.5) * 0.015
        price = price * (1 + trend + randomWalk)
        price = Math.max(44000, Math.min(51000, price))

        const volatility = price * 0.002 // 0.2% volatility
        const change = (Math.random() - 0.45) * volatility // Slight upward bias

        const prevClose = i === 0 ? price : data[i - 1]?.close || price
        const open = prevClose
        const close = open + change
        const high = Math.max(open, close) + Math.random() * volatility * 0.5
        const low = Math.min(open, close) - Math.random() * volatility * 0.5

        const volume = 800000 + Math.random() * 2500000

        const timestamp = new Date()
        timestamp.setMinutes(timestamp.getMinutes() - (60 - i))

        data.push({
          time: `${String(timestamp.getHours()).padStart(2, "0")}:${String(timestamp.getMinutes()).padStart(2, "0")}`,
          timestamp: timestamp.getTime(),
          price: Math.round(price * 100) / 100,
          open: Math.round(open * 100) / 100,
          close: Math.round(close * 100) / 100,
          high: Math.round(high * 100) / 100,
          low: Math.round(low * 100) / 100,
          volume,
        })
        }
      
      setChartData(data)
      priceRef.current = data[data.length - 1].close
      setCurrentPrice(data[data.length - 1].close)
    }

    generateInitialData()

    // Live update interval - update every 1 second like Binance
    const updateInterval = setInterval(() => {
      setChartData((prevData) => {
        if (prevData.length === 0) return prevData

        const lastCandle = prevData[prevData.length - 1]
        const now = new Date()
        
        // Create new candle or update current one
        const minutesDiff = Math.floor((now.getTime() - new Date(lastCandle.timestamp).getTime()) / 60000)
        
        if (minutesDiff >= 1) {
          // New minute candle
          const volatility = priceRef.current * 0.002
          const change = (Math.random() - 0.45) * volatility

          const open = lastCandle.close
          const close = open + change
          const high = Math.max(open, close) + Math.random() * volatility * 0.5
          const low = Math.min(open, close) - Math.random() * volatility * 0.5

          priceRef.current = close
          setCurrentPrice(close)

          const newCandle = {
            time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
            timestamp: now.getTime(),
            price: Math.round(close * 100) / 100,
            open: Math.round(open * 100) / 100,
            close: Math.round(close * 100) / 100,
            high: Math.round(high * 100) / 100,
            low: Math.round(low * 100) / 100,
            volume: 800000 + Math.random() * 2500000,
          }

          // Keep only last 60 candles
          const newData = [...prevData, newCandle]
          return newData.slice(-60)
        } else {
          // Update current candle (same minute)
          const volatility = priceRef.current * 0.001
          const change = (Math.random() - 0.45) * volatility

          const open = lastCandle.open
          const close = priceRef.current + change
          const high = Math.max(lastCandle.high, close + Math.random() * volatility * 0.3)
          const low = Math.min(lastCandle.low, close - Math.random() * volatility * 0.3)

          priceRef.current = close
          setCurrentPrice(close)

          const updatedCandle = {
            ...lastCandle,
            close: Math.round(close * 100) / 100,
            high: Math.round(high * 100) / 100,
            low: Math.round(low * 100) / 100,
            price: Math.round(close * 100) / 100,
            volume: lastCandle.volume + Math.random() * 50000,
          }

          return [...prevData.slice(0, -1), updatedCandle]
        }
      })
    }, 1000) // Update every second like live trading

    return () => clearInterval(updateInterval)
  }, [])

  // Binance colors
  const GREEN = "#0ecb81" // Binance green
  const RED = "#f6465d" // Binance red

  const mockPrice = currentPrice
  const mockChange = chartData.length > 0 ? ((mockPrice - (chartData[0]?.price || mockPrice)) / (chartData[0]?.price || mockPrice)) * 100 : 0
  const priceChangeColor = mockChange >= 0 ? "text-green-500" : "text-red-500"
  const volumeColor = mockChange >= 0 ? GREEN : RED

  const CandlestickChart = () => {
    if (chartData.length === 0) return null

    // Responsive dimensions - larger on mobile
    const width = isMobile ? 1200 : 1400
    const height = isMobile ? 800 : 700
    const padding = isMobile ? 50 : 60
    const chartWidth = width - padding * 2
    const chartHeight = height - padding * 2

    // Reduced padding to make candles appear taller
    const minPrice = Math.min(...chartData.map((d) => d.low)) * 0.999
    const maxPrice = Math.max(...chartData.map((d) => d.high)) * 1.001
    const priceRange = maxPrice - minPrice

    // Wider candles on mobile for better visibility
    const candleWidthMultiplier = isMobile ? 0.85 : 0.7
    const candleWidth = (chartWidth / chartData.length) * candleWidthMultiplier
    const spacing = chartWidth / chartData.length

    return (
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full"
      >
        <defs>
          <linearGradient id="volumeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b98150" />
            <stop offset="100%" stopColor="#10b98120" />
          </linearGradient>
        </defs>

        {/* Grid background */}
        <rect width={width} height={height} fill="transparent" />
        {[...Array(5)].map((_, i) => {
          const y = padding + (chartHeight / 4) * i
          return (
            <line
              key={`grid-h-${i}`}
              x1={padding}
              y1={y}
              x2={width - padding}
              y2={y}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          )
        })}

        {/* Support/Resistance levels */}
        {[
          { price: 45000, color: "#06b6d4", label: "Resistance" },
          { price: 46500, color: "#f59e0b", label: "Pivot" },
          { price: 48000, color: "#10b981", label: "Support" },
        ].map((ref, idx) => {
          const y = padding + (1 - (ref.price - minPrice) / priceRange) * chartHeight
          return (
            <g key={`ref-${idx}`}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke={ref.color}
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity="0.6"
              />
              <text x={width - padding + 10} y={y + 4} fontSize="11" fill={ref.color} opacity="0.7">
                {ref.label}
              </text>
            </g>
          )
        })}

        {chartData.map((d, i) => {
          const x = padding + spacing * i + spacing / 2
          const yHigh = padding + (1 - (d.high - minPrice) / priceRange) * chartHeight
          const yLow = padding + (1 - (d.low - minPrice) / priceRange) * chartHeight
          const yOpen = padding + (1 - (d.open - minPrice) / priceRange) * chartHeight
          const yClose = padding + (1 - (d.close - minPrice) / priceRange) * chartHeight

          const isUp = d.close >= d.open
          // Binance-style colors
          const candleColor = isUp ? GREEN : RED
          const bodyTop = Math.min(yOpen, yClose)
          const bodyHeight = Math.abs(yClose - yOpen)
          const bodyWidth = candleWidth * 0.8 // Slightly thinner body like Binance

          return (
            <g key={`candle-${i}`} className="transition-all duration-300 ease-out">
              {/* Wick line - Binance style (thinner, more precise) */}
              <line
                x1={x}
                y1={yHigh}
                x2={x}
                y2={yLow}
                stroke={candleColor}
                strokeWidth="1.5"
                opacity={isUp ? "0.9" : "0.9"}
              />
              {/* Body rectangle - Binance style (hollow for down, filled for up) */}
              <rect
                x={x - bodyWidth / 2}
                y={bodyTop}
                width={bodyWidth}
                height={Math.max(bodyHeight, 1)}
                fill={isUp ? candleColor : "transparent"}
                stroke={candleColor}
                strokeWidth="1.5"
                opacity={isUp ? "1" : "1"}
                className="transition-all duration-300"
              />
            </g>
          )
        })}

        {/* Y-axis labels (prices) */}
        {[...Array(5)].map((_, i) => {
          const price = minPrice + (priceRange / 4) * i
          const y = padding + chartHeight - (chartHeight / 4) * i
          return (
            <text
              key={`y-label-${i}`}
              x={padding - 10}
              y={y + 4}
              fontSize="11"
              fill="rgba(255,255,255,0.6)"
              textAnchor="end"
            >
              ${Math.round(price).toLocaleString()}
            </text>
          )
        })}

        {/* X-axis labels */}
        {chartData.map((d, i) => {
          if (i % 10 !== 0) return null
          const x = padding + spacing * i + spacing / 2
          return (
            <text
              key={`x-label-${i}`}
              x={x}
              y={height - padding + 20}
              fontSize="11"
              fill="rgba(255,255,255,0.6)"
              textAnchor="middle"
            >
              {d.time}
            </text>
          )
        })}
      </svg>
    )
  }

  const stockSymbols = [
    { symbol: "AAPL", color: "text-blue-500" },
    { symbol: "MSFT", color: "text-green-500" },
    { symbol: "GOOGL", color: "text-purple-500" },
    { symbol: "AMZN", color: "text-orange-500" },
    { symbol: "TSLA", color: "text-red-500" },
  ]

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-background to-background/80">
      {/* Stock Symbols Header */}
      <div className="px-6 py-4 border-b border-border/40 bg-card/30">
        <div className="flex items-center justify-center gap-8 flex-wrap">
          {stockSymbols.map((stock) => (
            <div
              key={stock.symbol}
              className={`text-lg font-semibold ${stock.color} transition-colors hover:scale-110`}
            >
              {stock.symbol}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-2 sm:p-4 overflow-hidden w-full bg-card/10 relative min-h-[600px] sm:min-h-[500px] md:min-h-[600px]">
        {/* Centered Title Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="text-center px-4 relative">
            {/* Backdrop blur for better readability */}
            <div className="absolute inset-0 bg-background/60 dark:bg-background/80 backdrop-blur-sm rounded-2xl -z-10" />
            
            <div className="relative px-4 sm:px-8 py-4 sm:py-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-2 sm:mb-3 bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent drop-shadow-lg">
                AI Powered Uponli
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-foreground/90 font-medium max-w-2xl mx-auto">
                Advanced market intelligence powered by cutting-edge AI technology
              </p>
            </div>
          </div>
        </div>
        
        <div className="w-full h-full flex items-center justify-center min-h-[500px] sm:min-h-[600px]">
          <div className="w-full h-full max-w-full">
            <CandlestickChart />
          </div>
        </div>
      </div>

      {/* Footer with timeframes and indicator info */}
      <div className="px-6 py-4 border-t border-border/40 bg-card/30">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex gap-2 flex-wrap">
            {["1H", "4H", "1D", "1W", "1M"].map((tf) => (
              <button
                key={tf}
                className={`px-4 py-2 rounded text-xs font-medium transition-all ${
                  tf === "1D"
                    ? "bg-accent/30 text-accent border border-accent/50"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/10 border border-transparent"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-green-500" />
              <span>Up Candle</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 bg-red-500" />
              <span>Down Candle</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-px bg-cyan-400" />
              <span>Support/Resistance</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
