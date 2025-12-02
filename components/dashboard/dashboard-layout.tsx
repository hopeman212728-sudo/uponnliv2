"use client"

import { useState } from "react"
import Sidebar from "@/components/dashboard/sidebar"
import MainPanel from "@/components/dashboard/main-panel"
import RightPanel from "@/components/dashboard/right-panel"
import { Menu } from "lucide-react"

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-[calc(100vh-64px)]">
      {/* Mobile menu toggle */}
      <div className="md:hidden p-4 flex items-center">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-card rounded-lg text-foreground">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Panel */}
      <MainPanel />

      {/* Right Panel */}
      <RightPanel />
    </div>
  )
}
