"use client"

import { ImageCarousel } from "./image-carousel"
import TradingIntelligence from "./trading-intelligence"

export default function ProductPreview() {
  const slides = [
    {
      image: "/ai-stock-predictions.jpg",
      title: "Advanced AI Stock Predictions",
      description:
        "Our machine learning models analyze market trends and patterns to predict stock movements with 78%+ accuracy.",
    },
    {
      image: "/pattern-recognition.jpg",
      title: "Pattern Recognition Technology",
      description:
        "Detect complex market patterns across 100+ technical indicators to identify trading opportunities before they happen.",
    },
    {
      image: "/sentiment-analysis.jpg",
      title: "Real-Time Sentiment Analysis",
      description:
        "Monitor social media, news, and market data to gauge investor sentiment and predict market reactions instantly.",
    },
    {
      image: "/portfolio-optimization.jpg",
      title: "Smart Portfolio Optimization",
      description:
        "Get AI-powered recommendations to optimize your portfolio allocation based on risk tolerance and market conditions.",
    },
    {
      image: "/notifications-concept.png",
      title: "Intelligent Price Alerts",
      description:
        "Never miss a trading opportunity with customizable alerts that notify you of significant market moves and predictions.",
    },
  ]

  return (
    <>
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Uponli Features Showcase</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore how Uponli's advanced AI capabilities deliver predictive insights that traders and investors
              trust.
            </p>
          </div>

          {/* Carousel with feature slides */}
          <div className="relative rounded-2xl border border-border overflow-hidden shadow-2xl">
            <ImageCarousel slides={slides} autoPlayInterval={5000} />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-border bg-card/50">
              <h3 className="font-semibold mb-4">What Makes Uponli Different:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Advanced pattern recognition across 100+ technical indicators</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Real-time sentiment analysis from news and social signals</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Customizable alerts for market opportunities and risks</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Institutional-grade accuracy with 78%+ confidence scores</span>
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border border-border bg-card/50">
              <h3 className="font-semibold mb-4">Expanding Our Reach:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>US, International & Emerging Market stocks</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Cryptocurrency and blockchain assets</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Forex pairs and commodity predictions</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">•</span>
                  <span>Options, ETFs, and derivatives analysis</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TradingIntelligence />
    </>
  )
}
