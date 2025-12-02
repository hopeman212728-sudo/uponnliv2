"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Home, Star, Settings, Bell, BarChart3, LogOut } from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [watchlist, setWatchlist] = useState(["AAPL", "MSFT", "GOOGL", "TSLA", "NVDA"])

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 md:hidden z-40" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={`fixed md:static w-64 h-full bg-sidebar border-r border-sidebar-border overflow-y-auto transition-transform z-50 md:z-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 space-y-6 flex flex-col h-full">
          {/* Navigation */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider px-2 mb-3">
              Navigation
            </h3>
            <nav className="space-y-1">
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground bg-sidebar-accent/50"
              >
                <Home className="w-4 h-4 mr-3" />
                Dashboard
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <BarChart3 className="w-4 h-4 mr-3" />
                Markets
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <Bell className="w-4 h-4 mr-3" />
                Alerts
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <Settings className="w-4 h-4 mr-3" />
                Settings
              </Button>
            </nav>
          </div>

          <div className="space-y-2 flex-1">
            <h3 className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider px-2">
              Watchlist
            </h3>
            <div className="space-y-1">
              {watchlist.map((ticker, idx) => (
                <Button
                  key={ticker}
                  variant="ghost"
                  className="w-full justify-between text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground font-mono text-sm px-2"
                  title={`View ${ticker} details`}
                >
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    <span>{ticker}</span>
                  </div>
                  <span className="text-xs text-sidebar-foreground/70">
                    {idx === 0 ? "↑" : idx % 2 === 0 ? "↑" : "↓"}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-2 border-t border-sidebar-border pt-4">
            <p className="text-xs text-sidebar-foreground/60">Account: Pro</p>
            <Button
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <LogOut className="w-4 h-4 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
