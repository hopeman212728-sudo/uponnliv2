"use client"

import { Rocket, Code, Smartphone, Zap, BarChart3, Users, Building2, CheckCircle2 } from "lucide-react"

const roadmapMilestones = [
  {
    icon: Rocket,
    title: "Landing Page & Waitlist",
    description: "Launch our website and open early access registration for the first wave of users.",
    status: "current",
  },
  {
    icon: Users,
    title: "Beta Access Program",
    description: "Invite select early users to test our platform and provide valuable feedback.",
    status: "current",
  },
  {
    icon: Code,
    title: "Core AI Prediction Engine",
    description: "Deploy our foundational machine learning models for accurate market forecasting.",
    status: "current",
  },
  {
    icon: Zap,
    title: "Real-Time Prediction Tool",
    description: "Live AI-powered predictions with instant updates as market conditions change.",
    status: "upcoming",
  },
  {
    icon: Smartphone,
    title: "Mobile Web App",
    description: "Full-featured responsive platform optimized for seamless mobile trading experiences.",
    status: "upcoming",
  },
  {
    icon: BarChart3,
    title: "Advanced Pattern Recognition",
    description: "Enhanced algorithms detecting complex market patterns across 100+ technical indicators.",
    status: "upcoming",
  },
  {
    icon: Zap,
    title: "Smart Alerts & Signals",
    description: "Customizable notifications for market opportunities, risks, and AI-detected signals.",
    status: "upcoming",
  },
  {
    icon: BarChart3,
    title: "Portfolio AI Optimization",
    description: "Intelligent portfolio recommendations balancing risk, returns, and market conditions.",
    status: "upcoming",
  },
  {
    icon: Code,
    title: "Developer API Access",
    description: "RESTful API enabling developers to integrate Uponli predictions into their applications.",
    status: "upcoming",
  },
  {
    icon: Rocket,
    title: "Public Launch",
    description: "Official launch with subscription plans and full access to all core features.",
    status: "upcoming",
  },
  {
    icon: Smartphone,
    title: "Native Mobile Apps",
    description: "Dedicated iOS and Android applications with push notifications and offline capabilities.",
    status: "upcoming",
  },
  {
    icon: Building2,
    title: "Enterprise Features",
    description: "Advanced tools for institutional clients including custom models and dedicated support.",
    status: "upcoming",
  },
]

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-accent">Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Building the future of AI-powered investing. See what we're working on and what's coming next.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roadmapMilestones.map((milestone, index) => {
            const Icon = milestone.icon
            const isCurrent = milestone.status === "current"
            
            return (
            <div
              key={index}
                className={`group p-6 rounded-xl border border-border bg-card hover:border-accent hover:shadow-lg transition-all duration-300 ${
                  isCurrent ? "border-accent/50 bg-accent/5" : ""
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 p-3 rounded-lg ${
                    isCurrent ? "bg-accent/10" : "bg-muted/50"
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      isCurrent ? "text-accent" : "text-muted-foreground"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{milestone.title}</h3>
                      {isCurrent && (
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                    {isCurrent && (
                      <span className="inline-block mt-3 px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                        In Progress
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
