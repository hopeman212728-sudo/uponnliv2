"use client"

import { Card } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

interface NewsItem {
  id: number
  title: string
  source: string
  time: string
  sentiment: "positive" | "negative" | "neutral"
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Tech stocks rally on strong earnings reports",
    source: "Financial Times",
    time: "2 hours ago",
    sentiment: "positive",
  },
  {
    id: 2,
    title: "Fed signals potential interest rate cuts",
    source: "Bloomberg",
    time: "4 hours ago",
    sentiment: "positive",
  },
  {
    id: 3,
    title: "Market volatility increases amid economic concerns",
    source: "Reuters",
    time: "6 hours ago",
    sentiment: "negative",
  },
  {
    id: 4,
    title: "S&P 500 reaches new all-time high",
    source: "MarketWatch",
    time: "8 hours ago",
    sentiment: "positive",
  },
]

const sentimentColors = {
  positive: "bg-green-500/20 text-green-700 dark:text-green-400",
  negative: "bg-red-500/20 text-red-700 dark:text-red-400",
  neutral: "bg-gray-500/20 text-gray-700 dark:text-gray-400",
}

export default function NewsFeed() {
  return (
    <Card className="p-6 bg-card">
      <h3 className="text-xl font-bold text-foreground mb-4">Market News & Sentiment</h3>
      <div className="space-y-3">
        {newsItems.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors group cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1">
                <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                  {item.title}
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">{item.source}</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">{item.time}</span>
              <span className={`ml-auto px-2 py-1 rounded text-xs font-medium ${sentimentColors[item.sentiment]}`}>
                {item.sentiment.charAt(0).toUpperCase() + item.sentiment.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
