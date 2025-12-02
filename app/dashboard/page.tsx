// app/dashboard/page.tsx
import { currentUser } from "@clerk/nextjs/server"
import DashboardHeader from "@/components/dashboard/dashboard-header"
import DashboardLayout from "@/components/dashboard/dashboard-layout"

export default async function DashboardPage() {
  // Optional: Fetch user data here (e.g., for personalized dashboard)
  const user = await currentUser()

  return (
    <div className="min-h-screen bg-background animate-in fade-in duration-500">
      {/* Pass user to header/layout if needed, e.g., <DashboardHeader user={user} /> */}
      <DashboardHeader />
      <DashboardLayout />
    </div>
  )
}